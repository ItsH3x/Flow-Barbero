# Flow Barbero — Plataforma de Reservas y E-Commerce

> *"Tú ya tienes el flow, nosotros ponemos el barbero."*

Plataforma web integral (**O2O / B2C**) para reserva de citas de barbería y tienda en línea de productos de *grooming* masculino, construida sin frameworks pesados utilizando **HTML5, CSS3, JavaScript puro (ES6+)** en el frontend y **Python 3 + SQLite** en el backend.

**Demo interactiva en vivo (GitHub Pages):** https://itsh3x.github.io/Flow-Barbero/

> **Aviso de demostración:** La versión publicada funciona 100% de forma estática en tu navegador (usando catálogos embebidos y `localStorage`, sin cobros reales ni datos personales). Todas las ubicaciones (Sinaloa, ubicación de demostración), teléfonos y datos bancarios mostrados son ficticios.

---

## Características principales

- **Reserva de citas y tienda en un mismo carrito:** Combina servicios en sucursal (con selección de barbero, fecha y hora) y productos de cuidado personal en una sola transacción.
- **Regla inteligente *Auto-Upgrade*:** Si el cliente agrega *Corte de Cabello* (\$180) y *Ritual de Barba* (\$140) por separado, el carrito los convierte automáticamente en **Servicio Completo** (\$300), aplicando el ahorro y sumando exfoliación facial.
- **Catálogo interactivo con búsqueda y filtros:** Buscador instantáneo y filtros por categoría (*Cabello*, *Barba*, *Cuidado Facial*, *Fragancias & Kits*) con control de stock en tiempo real.
- **Programa de lealtad (*Puntos Flow*):** Calcula y acumula automáticamente `1 punto por cada $10 MXN` vinculado al WhatsApp del cliente.
- **Logística y checkout flexible (modo demo):** *Click & Collect* gratis en sucursal o envío local simulado con tarifa fija (+\$45 MXN), y selección de método de pago en demostración (Tarjeta simulada, Transferencia SPEI con CLABE ficticia o Pago en Sucursal).
- **Simulación de pedido por WhatsApp (`wa.me`):** Botón dinámico *"Enviar pedido por WhatsApp (Demo)"* desde el carrito, checkout, confirmación e historial que redacta automáticamente el resumen completo (servicios, productos, cantidades, barbero/cita o modalidad y total) con `encodeURIComponent` y abre `https://wa.me/?text=...` sin destinatario fijo para previsualizar el mensaje sin contactar a nadie real.
- **Gestión de pedidos con folios:** Genera folios únicos (`FB-2026-XXXX`), permite consultar historial en `localStorage` (o SQLite en modo local) y cancelar pedidos con restauración de estado/inventario.
- **Modo estático limpio + backend local opcional:** Arranca directamente en modo estático sin lanzar peticiones `/api/*` ni errores 404 en consola cuando corre en GitHub Pages (`*.github.io`), `file://` o servidores estáticos puros; cuando se ejecuta `server.py` en `localhost:8080` o `127.0.0.1:8080`, sincroniza automáticamente con la API REST sobre SQLite.

---

## Capturas de la aplicación

| Página inicial y servicios | Catálogo con buscador y filtros |
| :---: | :---: |
| ![Página inicial](docs/preview-home.png) | ![Catálogo de productos](docs/preview-catalog.png) |

| Carrito con Auto-Upgrade y Puntos Flow | Checkout y métodos de pago |
| :---: | :---: |
| ![Carrito de compras](docs/preview-cart.png) | ![Checkout y pagos](docs/preview-checkout.png) |

---

## Stack tecnológico

- **Frontend:** HTML5 semántico, CSS3 puro (tema oscuro responsivo, tipografía *Outfit*, íconos SVG embebidos), JavaScript ES6+ (`Fetch API` + `localStorage` fallback).
- **Backend:** Python 3 (`http.server.ThreadingHTTPServer` de biblioteca estándar, cero dependencias externas).
- **Base de datos:** SQLite 3 en modo `WAL` con integridad referencial (`PRAGMA foreign_keys = ON`) y esquema portátil en `schema.sql` compatible con MySQL/MariaDB.

---

## Arquitectura de la base de datos

```mermaid
erDiagram
    CLIENTES ||--o{ PEDIDOS : realiza
    CLIENTES ||--o{ CITAS : agenda
    PEDIDOS ||--o{ DETALLE_PEDIDO : contiene
    PRODUCTOS ||--o{ DETALLE_PEDIDO : se_incluye_en
    PEDIDOS ||--o| CITAS : genera
    BARBEROS ||--o{ CITAS : atiende
    SERVICIOS ||--o{ CITAS : corresponde_a
```

Las 7 tablas (`clientes`, `barberos`, `servicios`, `productos`, `pedidos`, `detalle_pedido`, `citas`) se inicializan y poblan automáticamente al ejecutar `server.py` por primera vez.

---

## Cómo ejecutarlo localmente

### Opción 1: Modo demo estático (GitHub Pages o servidor estático local)
Ideal para probar la demo de portafolio sin backend ni base de datos:

```bash
git clone https://github.com/ItsH3x/Flow-Barbero.git
cd Flow-Barbero
python3 -m http.server 8000
```

Abre en tu navegador: `http://127.0.0.1:8000` (también funciona abriendo `index.html` directamente o en GitHub Pages, usando el catálogo embebido y `localStorage` sin peticiones 404).

### Opción 2: Modo local completo opcional (Python 3 + SQLite)
No requiere instalar librerías adicionales (`pip` no es necesario):

```bash
python3 server.py
```

Abre en tu navegador: `http://127.0.0.1:8080` (al detectarse el puerto `8080` local, el frontend activa la sincronización con `/api/catalogo` y `/api/pedidos`).

---

## Estructura del proyecto

```text
flow-barbero/
├── index.html          # Interfaz principal, banner demo y modales
├── style.css           # Tema oscuro responsivo, glassmorphism y animaciones
├── main.js             # Carrito, Auto-Upgrade, filtros, WhatsApp demo y fallback estático
├── server.py           # Servidor HTTP opcional + API REST + SQLite (puerto 8080)
├── schema.sql          # Esquema SQL portátil opcional (MySQL / MariaDB)
├── AGENTS.md           # Reglas de contexto del workspace
├── img/                # Imágenes locales de productos, hero e ícono SVG
└── docs/               # Capturas para documentación
```

---

## Autor

**[@ItsH3x](https://github.com/ItsH3x)**
