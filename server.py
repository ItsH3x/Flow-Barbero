#!/usr/bin/env python3
"""
Flow Barbero - Servidor ligero Self-Hosted con SQLite
Negocios Electrónicos II

Uso:
    python3 server.py
    Abrir en navegador: http://127.0.0.1:8080
"""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse
import json
import random
import sqlite3

BASE_DIR = Path(__file__).resolve().parent
DB_PATH = BASE_DIR / "flow_barbero.db"
HOST = "0.0.0.0"
PORT = 8080


def get_db():
    conn = sqlite3.connect(DB_PATH, timeout=5.0)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA journal_mode = WAL;")
    conn.execute("PRAGMA foreign_keys = ON;")
    return conn


def init_db():
    with get_db() as conn:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS clientes (
                id_cliente INTEGER PRIMARY KEY AUTOINCREMENT,
                nombre_completo TEXT NOT NULL,
                telefono_whatsapp TEXT NOT NULL UNIQUE,
                direccion TEXT,
                puntos_flow INTEGER NOT NULL DEFAULT 0,
                fecha_registro TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
            );

            CREATE TABLE IF NOT EXISTS barberos (
                id_barbero INTEGER PRIMARY KEY AUTOINCREMENT,
                nombre_artistico TEXT NOT NULL UNIQUE,
                especialidad TEXT,
                activo INTEGER NOT NULL DEFAULT 1
            );

            CREATE TABLE IF NOT EXISTS servicios (
                id_servicio INTEGER PRIMARY KEY AUTOINCREMENT,
                slug TEXT NOT NULL UNIQUE,
                nombre TEXT NOT NULL,
                descripcion TEXT NOT NULL,
                duracion_min INTEGER NOT NULL,
                precio REAL NOT NULL,
                destacado INTEGER NOT NULL DEFAULT 0
            );

            CREATE TABLE IF NOT EXISTS productos (
                id_producto INTEGER PRIMARY KEY AUTOINCREMENT,
                codigo TEXT NOT NULL UNIQUE,
                nombre TEXT NOT NULL,
                categoria TEXT NOT NULL,
                categoria_label TEXT NOT NULL,
                presentacion TEXT NOT NULL,
                desc_corta TEXT NOT NULL,
                desc_larga TEXT NOT NULL,
                beneficios_json TEXT NOT NULL,
                precio REAL NOT NULL,
                stock INTEGER NOT NULL DEFAULT 0,
                imagen_url TEXT,
                activo INTEGER NOT NULL DEFAULT 1
            );

            CREATE TABLE IF NOT EXISTS pedidos (
                id_pedido INTEGER PRIMARY KEY AUTOINCREMENT,
                folio TEXT NOT NULL UNIQUE,
                id_cliente INTEGER NOT NULL,
                tipo_entrega TEXT NOT NULL,
                direccion_entrega TEXT,
                metodo_pago TEXT NOT NULL,
                subtotal REAL NOT NULL,
                costo_envio REAL NOT NULL DEFAULT 0,
                total REAL NOT NULL,
                puntos_generados INTEGER NOT NULL DEFAULT 0,
                estado TEXT NOT NULL DEFAULT 'Confirmado',
                fecha_creacion TEXT NOT NULL DEFAULT (datetime('now', 'localtime')),
                FOREIGN KEY (id_cliente) REFERENCES clientes(id_cliente)
            );

            CREATE TABLE IF NOT EXISTS detalle_pedido (
                id_detalle INTEGER PRIMARY KEY AUTOINCREMENT,
                id_pedido INTEGER NOT NULL,
                id_producto INTEGER NOT NULL,
                cantidad INTEGER NOT NULL,
                precio_unitario REAL NOT NULL,
                subtotal_linea REAL NOT NULL,
                FOREIGN KEY (id_pedido) REFERENCES pedidos(id_pedido) ON DELETE CASCADE,
                FOREIGN KEY (id_producto) REFERENCES productos(id_producto)
            );

            CREATE TABLE IF NOT EXISTS citas (
                id_cita INTEGER PRIMARY KEY AUTOINCREMENT,
                id_pedido INTEGER,
                id_cliente INTEGER NOT NULL,
                id_barbero INTEGER,
                id_servicio INTEGER NOT NULL,
                fecha_hora TEXT NOT NULL,
                estado TEXT NOT NULL DEFAULT 'Confirmada',
                FOREIGN KEY (id_pedido) REFERENCES pedidos(id_pedido) ON DELETE SET NULL,
                FOREIGN KEY (id_cliente) REFERENCES clientes(id_cliente),
                FOREIGN KEY (id_barbero) REFERENCES barberos(id_barbero),
                FOREIGN KEY (id_servicio) REFERENCES servicios(id_servicio)
            );
            """
        )

        # Poblar catálogos iniciales solo si las tablas están vacías
        if conn.execute("SELECT COUNT(*) FROM barberos").fetchone()[0] == 0:
            conn.executemany(
                "INSERT INTO barberos (nombre_artistico, especialidad) VALUES (?, ?)",
                [
                    ("Hex C", "Fades de precisión y diseño contemporáneo"),
                    ("Kaiho B", "Barbería clásica, navaja y ritual de barba"),
                    ("Cherry M", "Asesoría de imagen, tijera y styling"),
                ],
            )

        if conn.execute("SELECT COUNT(*) FROM servicios").fetchone()[0] == 0:
            conn.executemany(
                "INSERT INTO servicios (slug, nombre, descripcion, duracion_min, precio, destacado) VALUES (?, ?, ?, ?, ?, ?)",
                [
                    ("limpieza", "Limpieza Sencilla", "Retoque preciso para nuca, contorno de orejas y patillas.", 25, 100, 0),
                    ("corte", "Corte de Cabello", "Diseño de imagen personalizado con lavado capilar y styling.", 45, 180, 0),
                    ("barba", "Ritual de Barba", "Perfilado con navaja clásica, vapor ozono y toalla caliente.", 35, 140, 0),
                    ("completo", "Servicio Completo", "Corte premium + Ritual de barba + Exfoliación facial profunda.", 75, 300, 1),
                ],
            )

        if conn.execute("SELECT COUNT(*) FROM productos").fetchone()[0] == 0:
            productos_iniciales = [
                (
                    "prod-tonico", "Tónico Capilar Mentol", "cabello", "Cabello", "150 ml",
                    "Estimula la circulación del cuero cabelludo con un efecto ultra fresco y vigorizante.",
                    "Fórmula profesional enriquecida con mentol natural y extracto de romero. Ideal para revitalizar el folículo después del baño o corte.",
                    json.dumps([
                        "Sensación refrescante inmediata sin sensación grasosa",
                        "Fortalece la raíz y controla el exceso de grasa",
                        "Modo de uso: aplicar 6-8 gotas y masajear con las yemas",
                    ], ensure_ascii=False),
                    195, 14, "img/tonico-capilar.jpg"
                ),
                (
                    "prod-powder", "Texture Powder", "cabello", "Cabello", "30 g",
                    "Polvos de volumen instantáneo para peinados con mucha textura y acabado 100% mate.",
                    "Polvo texturizador ultraligero que aporta cuerpo, separación y fijación flexible durante todo el día sin dejar residuos blancos.",
                    json.dumps([
                        "Acabado totalmente mate y natural",
                        "Reactivable con las manos durante el día",
                        "Modo de uso: espolvorear sobre cabello seco y moldear",
                    ], ensure_ascii=False),
                    260, 9, "img/texture-powder.jpg"
                ),
                (
                    "prod-gel", "Gel Transparente 360", "barba", "Barba", "200 ml",
                    "Visibilidad total durante el afeitado. Ideal para delinear barbas con precisión quirúrgica.",
                    "Gel no espumoso con aloe vera que permite ver exactamente por dónde pasa la navaja, evitando cortes e irritaciones.",
                    json.dumps([
                        "Transparencia total para perfilado en mejillas y cuello",
                        "Suaviza el vello facial y protege pieles sensibles",
                        "Fácil enjuague con aroma fresco masculino",
                    ], ensure_ascii=False),
                    135, 18, "img/gel-360.jpg"
                ),
                (
                    "prod-cera-bigote", 'Cera de Bigote "Iron"', "barba", "Barba", "40 g",
                    "Fijación extrema para dar forma al bigote. Resiste humedad y viento sin perder el estilo.",
                    "Elaborada con cera de abeja natural y manteca de karité para domar vellos rebeldes incluso en el clima cálido de Culiacán.",
                    json.dumps([
                        "Fijación fuerte de larga duración (hasta 12 horas)",
                        "Nutre e hidrata sin endurecer en exceso",
                        "Lata metálica de bolsillo resistente",
                    ], ensure_ascii=False),
                    145, 11, "img/cera-bigote.jpg"
                ),
                (
                    "prod-perfume", "Perfume Midnight Oud", "fragancias", "Fragancias & Kits", "100 ml Eau de Parfum",
                    "Fragancia intensa con notas de madera quemada y cuero. Personalidad de alto impacto.",
                    "Perfume masculino de alta concentración con salida de pimienta negra, corazón de madera de oud y fondo ahumado de cuero y ámbar.",
                    json.dumps([
                        "Proyección elegante ideal para tarde y noche",
                        "Fijación prolongada de 8 a 10 horas en piel",
                        "Frasco de cristal oscuro con atomizador fino",
                    ], ensure_ascii=False),
                    580, 6, "img/midnight-oud.jpg"
                ),
                (
                    "prod-mascarilla", "Mascarilla Black Clay", "facial", "Cuidado Facial", "120 g",
                    "Arcilla negra que extrae impurezas y cierra los poros después de una limpieza profunda.",
                    "Mascarilla purificante de arcilla volcánica y carbón activado diseñada para piel masculina propensa a brillo y puntos negros.",
                    json.dumps([
                        "Desintoxica y matifica desde la primera aplicación",
                        "No reseca gracias a su extracto de té verde",
                        "Uso recomendado: 1 a 2 veces por semana",
                    ], ensure_ascii=False),
                    240, 12, "img/mascarilla-black-clay.jpg"
                ),
                (
                    "prod-protector", "Protector Térmico", "cabello", "Cabello", "150 ml",
                    "Protege el cabello del calor del secador mientras facilita el moldeado del peinado.",
                    "Spray ligero que crea una barrera térmica hasta 220°C, evitando el quiebre y dejando un acabado limpio y manejable.",
                    json.dumps([
                        "Reduce el frizz y acelera el tiempo de secado",
                        "Aporta brillo saludable sin apelmazar",
                        "Ideal como pre-styler antes de cera o polvo",
                    ], ensure_ascii=False),
                    190, 15, "img/protector-termico.jpg"
                ),
                (
                    "prod-kit", "Kit Tactical Grooming", "fragancias", "Fragancias & Kits", "Set 4 piezas",
                    "Estuche rígido con miniaturas de aceite, cera y peine para el hombre que siempre viaja.",
                    "Todo lo esencial para mantener tu imagen impecable fuera de casa. Incluye estuche resistente al agua y productos tamaño cabina.",
                    json.dumps([
                        "Incluye aceite de barba, cera matte, peine y tijera",
                        "Formato apto para equipaje de mano",
                        "Excelente opción de regalo",
                    ], ensure_ascii=False),
                    420, 7, "img/kit-tactical.jpg"
                ),
                (
                    "prod-jabon", "Jabón de Carbón Activado", "facial", "Cuidado Facial", "100 g",
                    "Limpieza facial diaria que elimina el exceso de grasa sin resecar la piel del rostro.",
                    "Barra artesanal con carbón activado de bambú y aceite de árbol de té para combatir impurezas y mantener el rostro fresco.",
                    json.dumps([
                        "Apto para rostro y barba en uso diario",
                        "Controla brillo y previene brotes post-afeitado",
                        "Libre de sulfatos agresivos",
                    ], ensure_ascii=False),
                    115, 22, "img/jabon-carbon.jpg"
                ),
                (
                    "prod-serum", "Serum Reparador Noche", "barba", "Barba", "50 ml",
                    "Tratamiento nocturno que fortalece la fibra capilar y suaviza la barba mientras duermes.",
                    "Concentrado de aceite de argán, jojoba y vitamina E de absorción rápida que repara puntas resecas y calma la piel bajo la barba.",
                    json.dumps([
                        "Absorción rápida que no mancha la almohada",
                        "Elimina la picazón y descamación en la barba",
                        "Resultados visibles de suavidad en 7 días",
                    ], ensure_ascii=False),
                    310, 10, "img/serum-noche.jpg"
                ),
            ]
            conn.executemany(
                """
                INSERT INTO productos
                (codigo, nombre, categoria, categoria_label, presentacion, desc_corta, desc_larga, beneficios_json, precio, stock, imagen_url)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                productos_iniciales,
            )


def consultar_catalogo():
    with get_db() as conn:
        barberos = [
            dict(r) for r in conn.execute("SELECT id_barbero, nombre_artistico, especialidad FROM barberos WHERE activo = 1")
        ]
        servicios = [
            dict(r) for r in conn.execute("SELECT id_servicio, slug, nombre, descripcion, duracion_min, precio, destacado FROM servicios")
        ]
        productos = []
        for r in conn.execute("SELECT * FROM productos WHERE activo = 1 ORDER BY id_producto"):
            try:
                precio_f = float(r["precio"])
                precio_val = int(precio_f) if precio_f.is_integer() else precio_f
            except (TypeError, ValueError):
                precio_val = 0

            try:
                beneficios = json.loads(r["beneficios_json"]) if r["beneficios_json"] else []
                if not isinstance(beneficios, list):
                    beneficios = [str(beneficios)]
            except (TypeError, ValueError):
                beneficios = [r["beneficios_json"]] if r["beneficios_json"] else []

            stock_val = int(r["stock"]) if str(r["stock"]).strip().isdigit() else 0
            productos.append({
                "id": r["codigo"],
                "nombre": r["nombre"],
                "categoria": r["categoria"],
                "categoriaLabel": r["categoria_label"],
                "precio": precio_val,
                "stock": stock_val,
                "presentacion": f"{r['presentacion']} · Stock: {stock_val} pzas",
                "descCorta": r["desc_corta"],
                "descLarga": r["desc_larga"],
                "beneficios": beneficios,
                "imagen": r["imagen_url"] or "img/icon.svg",
            })
    return {"barberos": barberos, "servicios": servicios, "productos": productos}


def consultar_pedidos():
    with get_db() as conn:
        filas = conn.execute(
            """
            SELECT p.*, c.nombre_completo, c.telefono_whatsapp
            FROM pedidos p
            JOIN clientes c ON c.id_cliente = p.id_cliente
            ORDER BY p.id_pedido DESC
            """
        ).fetchall()

        resultado = []
        for p in filas:
            detalles = conn.execute(
                """
                SELECT pr.codigo AS id, pr.nombre, d.precio_unitario AS precio, d.cantidad
                FROM detalle_pedido d
                JOIN productos pr ON pr.id_producto = d.id_producto
                WHERE d.id_pedido = ?
                """,
                (p["id_pedido"],),
            ).fetchall()

            cita = conn.execute(
                """
                SELECT ci.fecha_hora, s.slug, s.nombre AS servicio_nombre, s.precio AS servicio_precio,
                       b.nombre_artistico AS barbero_nombre
                FROM citas ci
                JOIN servicios s ON s.id_servicio = ci.id_servicio
                LEFT JOIN barberos b ON b.id_barbero = ci.id_barbero
                WHERE ci.id_pedido = ?
                """,
                (p["id_pedido"],),
            ).fetchone()

            items = [
                {
                    "id": d["id"],
                    "nombre": d["nombre"],
                    "precio": d["precio"],
                    "cantidad": d["cantidad"],
                    "tipo": "producto",
                }
                for d in detalles
            ]
            if cita:
                items.insert(0, {
                    "id": f"svc-{cita['slug']}",
                    "nombre": cita["servicio_nombre"],
                    "precio": cita["servicio_precio"],
                    "cantidad": 1,
                    "tipo": "servicio",
                })

            entrega_txt = (
                f"Envío a domicilio ({p['direccion_entrega']})"
                if p["tipo_entrega"] == "Domicilio" and p["direccion_entrega"]
                else ("Recoger en sucursal" if detalles else "Atención en sucursal")
            )

            resultado.append({
                "folio": p["folio"],
                "fechaCreacion": p["fecha_creacion"],
                "cliente": p["nombre_completo"],
                "telefono": p["telefono_whatsapp"],
                "items": items,
                "barbero": (cita["barbero_nombre"] or "Cualquier barbero disponible") if cita else None,
                "fechaCita": cita["fecha_hora"] if cita else None,
                "entrega": entrega_txt,
                "metodoPago": p["metodo_pago"],
                "total": int(p["total"]) if float(p["total"]).is_integer() else p["total"],
                "puntos": p["puntos_generados"],
                "estado": p["estado"],
            })
        return resultado


def crear_pedido(data):
    nombre = (data.get("cliente") or "").strip()
    telefono = (data.get("telefono") or "").strip()
    items = data.get("items") or []
    if not nombre or not telefono or not items:
        raise ValueError("Faltan datos obligatorios del pedido.")

    tipo_entrega = "Domicilio" if data.get("costoEnvio", 0) > 0 else "Sucursal"
    direccion = (data.get("direccion") or "").strip() or None
    metodo_pago = (data.get("metodoPago") or "Pago en Sucursal").strip()
    costo_envio = float(data.get("costoEnvio", 0))
    subtotal = sum(float(i["precio"]) * int(i.get("cantidad", 1)) for i in items)
    total = subtotal + costo_envio
    puntos = int(total // 10)
    folio = f"FB-2026-{random.randint(1000, 9999)}"

    with get_db() as conn:
        # 1. Crear o actualizar cliente
        cliente = conn.execute(
            "SELECT id_cliente FROM clientes WHERE telefono_whatsapp = ?", (telefono,)
        ).fetchone()
        if cliente:
            id_cliente = cliente["id_cliente"]
            conn.execute(
                """
                UPDATE clientes
                SET nombre_completo = ?, direccion = COALESCE(?, direccion), puntos_flow = puntos_flow + ?
                WHERE id_cliente = ?
                """,
                (nombre, direccion, puntos, id_cliente),
            )
        else:
            cur = conn.execute(
                "INSERT INTO clientes (nombre_completo, telefono_whatsapp, direccion, puntos_flow) VALUES (?, ?, ?, ?)",
                (nombre, telefono, direccion, puntos),
            )
            id_cliente = cur.lastrowid

        # 2. Insertar cabecera de pedido
        cur = conn.execute(
            """
            INSERT INTO pedidos
            (folio, id_cliente, tipo_entrega, direccion_entrega, metodo_pago, subtotal, costo_envio, total, puntos_generados, estado)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'Confirmado')
            """,
            (folio, id_cliente, tipo_entrega, direccion, metodo_pago, subtotal, costo_envio, total, puntos),
        )
        id_pedido = cur.lastrowid

        # 3. Insertar productos y descontar stock
        for item in items:
            if item.get("tipo") == "producto":
                prod = conn.execute(
                    "SELECT id_producto, stock, precio FROM productos WHERE codigo = ?", (item["id"],)
                ).fetchone()
                if not prod:
                    continue
                cantidad = max(1, int(item.get("cantidad", 1)))
                nuevo_stock = max(0, prod["stock"] - cantidad)
                conn.execute(
                    "UPDATE productos SET stock = ? WHERE id_producto = ?", (nuevo_stock, prod["id_producto"])
                )
                conn.execute(
                    """
                    INSERT INTO detalle_pedido (id_pedido, id_producto, cantidad, precio_unitario, subtotal_linea)
                    VALUES (?, ?, ?, ?, ?)
                    """,
                    (id_pedido, prod["id_producto"], cantidad, prod["precio"], prod["precio"] * cantidad),
                )

        # 4. Insertar cita si el pedido incluye servicio
        servicio_item = next((i for i in items if i.get("tipo") == "servicio"), None)
        if servicio_item and data.get("fechaCita"):
            slug = servicio_item["id"].replace("svc-", "")
            srv = conn.execute("SELECT id_servicio FROM servicios WHERE slug = ?", (slug,)).fetchone()
            barbero_nombre = data.get("barbero")
            barbero = conn.execute(
                "SELECT id_barbero FROM barberos WHERE nombre_artistico = ?", (barbero_nombre,)
            ).fetchone() if barbero_nombre else None
            if srv:
                conn.execute(
                    """
                    INSERT INTO citas (id_pedido, id_cliente, id_barbero, id_servicio, fecha_hora, estado)
                    VALUES (?, ?, ?, ?, ?, 'Confirmada')
                    """,
                    (id_pedido, id_cliente, barbero["id_barbero"] if barbero else None, srv["id_servicio"], data["fechaCita"]),
                )

    pedidos = consultar_pedidos()
    creado = next(p for p in pedidos if p["folio"] == folio)
    return creado


def cancelar_pedido(folio):
    with get_db() as conn:
        ped = conn.execute("SELECT id_pedido, estado FROM pedidos WHERE folio = ?", (folio,)).fetchone()
        if not ped:
            return False
        if ped["estado"] != "Cancelado":
            conn.execute("UPDATE pedidos SET estado = 'Cancelado' WHERE id_pedido = ?", (ped["id_pedido"],))
            conn.execute("UPDATE citas SET estado = 'Cancelada' WHERE id_pedido = ?", (ped["id_pedido"],))
            # Devolver stock al inventario
            detalles = conn.execute(
                "SELECT id_producto, cantidad FROM detalle_pedido WHERE id_pedido = ?", (ped["id_pedido"],)
            ).fetchall()
            for d in detalles:
                conn.execute(
                    "UPDATE productos SET stock = stock + ? WHERE id_producto = ?",
                    (d["cantidad"], d["id_producto"]),
                )
    return True


class FlowBarberoHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def address_string(self):
        # Evitar búsquedas DNS inversas lentas en cada petición
        return self.client_address[0]

    def end_headers(self):
        ruta = urlparse(self.path).path
        if not ruta.startswith("/api/") and any(
            ruta.endswith(ext) for ext in (".jpg", ".jpeg", ".png", ".svg", ".webp", ".css", ".js")
        ):
            self.send_header("Cache-Control", "public, max-age=86400")
        super().end_headers()

    def _send_json(self, status, payload):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        ruta = urlparse(self.path).path
        if ruta == "/favicon.ico":
            self.send_response(204)
            self.end_headers()
            return
        if ruta == "/api/catalogo":
            return self._send_json(200, consultar_catalogo())
        if ruta == "/api/pedidos":
            return self._send_json(200, {"pedidos": consultar_pedidos()})
        return super().do_GET()

    def do_POST(self):
        ruta = urlparse(self.path).path
        if ruta == "/api/pedidos":
            try:
                length = int(self.headers.get("Content-Length", 0))
                raw = self.rfile.read(length).decode("utf-8")
                data = json.loads(raw) if raw else {}
                pedido = crear_pedido(data)
                return self._send_json(201, {"pedido": pedido, "catalogo": consultar_catalogo()})
            except Exception as err:
                return self._send_json(400, {"error": str(err)})
        return self._send_json(404, {"error": "Ruta no encontrada"})

    def do_PATCH(self):
        ruta = urlparse(self.path).path
        if ruta.startswith("/api/pedidos/") and ruta.endswith("/cancelar"):
            folio = ruta.split("/")[3]
            if cancelar_pedido(folio):
                return self._send_json(200, {"ok": True, "catalogo": consultar_catalogo()})
            return self._send_json(404, {"error": "Pedido no encontrado"})
        return self._send_json(404, {"error": "Ruta no encontrada"})


if __name__ == "__main__":
    init_db()
    servidor = ThreadingHTTPServer((HOST, PORT), FlowBarberoHandler)
    print(f"Flow Barbero activo en http://127.0.0.1:{PORT}")
    print(f"Base de datos SQLite: {DB_PATH}")
    try:
        servidor.serve_forever()
    except KeyboardInterrupt:
        print("\nServidor detenido.")
        servidor.server_close()
