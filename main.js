/* =========================================
   FLOW BARBERO - Lógica principal
   ========================================= */

const SERVICIOS_INFO = {
    limpieza: {
        id: 'svc-limpieza',
        nombre: 'Limpieza Sencilla',
        titulo: 'LIMPIEZA DE CORTE',
        precio: 100,
        duracion: '25 min',
        desc: 'Retoque preciso para nuca, contorno de orejas y patillas para mantener tu corte impecable.',
        detalles: [
            'Corte de contornos con máquina profesional',
            'Perfilado a navaja de un solo uso',
            'Aplicación de Aftershave refrescante'
        ]
    },
    corte: {
        id: 'svc-corte',
        nombre: 'Corte de Cabello',
        titulo: 'CORTE PROFESIONAL',
        precio: 180,
        duracion: '45 min',
        desc: 'Asesoría de estilo personalizada según tu tipo de rostro, remolinos y textura de cabello.',
        detalles: [
            'Lavado capilar con masaje relajante',
            'Corte con técnica tijera, fade o máquina',
            'Styling final con cera matte o pomada'
        ]
    },
    barba: {
        id: 'svc-barba',
        nombre: 'Ritual de Barba',
        titulo: 'RITUAL TRADICIONAL DE BARBA',
        precio: 140,
        duracion: '35 min',
        desc: 'Afeitado y perfilado de lujo con técnica clásica de vapor ozono y toalla caliente.',
        detalles: [
            'Apertura de poros con vapor y toalla caliente',
            'Delineado con navaja clásica y gel transparente',
            'Bálsamo hidratante y aceite nutritivo final'
        ]
    },
    completo: {
        id: 'svc-completo',
        nombre: 'Servicio Completo',
        titulo: 'EXPERIENCIA COMPLETA FLOW',
        precio: 300,
        duracion: '75 min',
        desc: 'El paquete definitivo de cuidado masculino: ahorras $20 respecto a contratar por separado.',
        detalles: [
            'Corte de cabello premium con lavado y styling',
            'Ritual de barba completo con toalla caliente',
            'Mascarilla exfoliante de carbón activado'
        ]
    }
};

let PRODUCTOS = [
    {
        id: 'prod-tonico',
        nombre: 'Tónico Capilar Mentol',
        categoria: 'cabello',
        categoriaLabel: 'Cabello',
        precio: 195,
        presentacion: '150 ml · Stock: 14 pzas',
        descCorta: 'Estimula la circulación del cuero cabelludo con un efecto ultra fresco y vigorizante.',
        descLarga: 'Fórmula profesional enriquecida con mentol natural y extracto de romero. Ideal para revitalizar el folículo después del baño o corte.',
        beneficios: [
            'Sensación refrescante inmediata sin sensación grasosa',
            'Fortalece la raíz y controla el exceso de grasa',
            'Modo de uso: aplicar 6-8 gotas y masajear con las yemas'
        ],
        imagen: 'img/tonico-capilar.jpg'
    },
    {
        id: 'prod-powder',
        nombre: 'Texture Powder',
        categoria: 'cabello',
        categoriaLabel: 'Cabello',
        precio: 260,
        presentacion: '30 g · Stock: 9 pzas',
        descCorta: 'Polvos de volumen instantáneo para peinados con mucha textura y acabado 100% mate.',
        descLarga: 'Polvo texturizador ultraligero que aporta cuerpo, separación y fijación flexible durante todo el día sin dejar residuos blancos.',
        beneficios: [
            'Acabado totalmente mate y natural',
            'Reactivable con las manos durante el día',
            'Modo de uso: espolvorear sobre cabello seco y moldear'
        ],
        imagen: 'img/texture-powder.jpg'
    },
    {
        id: 'prod-gel',
        nombre: 'Gel Transparente 360',
        categoria: 'barba',
        categoriaLabel: 'Barba',
        precio: 135,
        presentacion: '200 ml · Stock: 18 pzas',
        descCorta: 'Visibilidad total durante el afeitado. Ideal para delinear barbas con precisión quirúrgica.',
        descLarga: 'Gel no espumoso con aloe vera que permite ver exactamente por dónde pasa la navaja, evitando cortes e irritaciones.',
        beneficios: [
            'Transparencia total para perfilado en mejillas y cuello',
            'Suaviza el vello facial y protege pieles sensibles',
            'Fácil enjuague con aroma fresco masculino'
        ],
        imagen: 'img/gel-360.jpg'
    },
    {
        id: 'prod-cera-bigote',
        nombre: 'Cera de Bigote "Iron"',
        categoria: 'barba',
        categoriaLabel: 'Barba',
        precio: 145,
        presentacion: '40 g · Stock: 11 pzas',
        descCorta: 'Fijación extrema para dar forma al bigote. Resiste humedad y viento sin perder el estilo.',
        descLarga: 'Elaborada con cera de abeja natural y manteca de karité para domar vellos rebeldes incluso en climas cálidos y húmedos.',
        beneficios: [
            'Fijación fuerte de larga duración (hasta 12 horas)',
            'Nutre e hidrata sin endurecer en exceso',
            'Lata metálica de bolsillo resistente'
        ],
        imagen: 'img/cera-bigote.jpg'
    },
    {
        id: 'prod-perfume',
        nombre: 'Perfume Midnight Oud',
        categoria: 'fragancias',
        categoriaLabel: 'Fragancias & Kits',
        precio: 580,
        presentacion: '100 ml Eau de Parfum · Stock: 6 pzas',
        descCorta: 'Fragancia intensa con notas de madera quemada y cuero. Personalidad de alto impacto.',
        descLarga: 'Perfume masculino de alta concentración con salida de pimienta negra, corazón de madera de oud y fondo ahumado de cuero y ámbar.',
        beneficios: [
            'Proyección elegante ideal para tarde y noche',
            'Fijación prolongada de 8 a 10 horas en piel',
            'Frasco de cristal oscuro con atomizador fino'
        ],
        imagen: 'img/midnight-oud.jpg'
    },
    {
        id: 'prod-mascarilla',
        nombre: 'Mascarilla Black Clay',
        categoria: 'facial',
        categoriaLabel: 'Cuidado Facial',
        precio: 240,
        presentacion: '120 g · Stock: 12 pzas',
        descCorta: 'Arcilla negra que extrae impurezas y cierra los poros después de una limpieza profunda.',
        descLarga: 'Mascarilla purificante de arcilla volcánica y carbón activado diseñada para piel masculina propensa a brillo y puntos negros.',
        beneficios: [
            'Desintoxica y matifica desde la primera aplicación',
            'No reseca gracias a su extracto de té verde',
            'Uso recomendado: 1 a 2 veces por semana'
        ],
        imagen: 'img/mascarilla-black-clay.jpg'
    },
    {
        id: 'prod-protector',
        nombre: 'Protector Térmico',
        categoria: 'cabello',
        categoriaLabel: 'Cabello',
        precio: 190,
        presentacion: '150 ml · Stock: 15 pzas',
        descCorta: 'Protege el cabello del calor del secador mientras facilita el moldeado del peinado.',
        descLarga: 'Spray ligero que crea una barrera térmica hasta 220°C, evitando el quiebre y dejando un acabado limpio y manejable.',
        beneficios: [
            'Reduce el frizz y acelera el tiempo de secado',
            'Aporta brillo saludable sin apelmazar',
            'Ideal como pre-styler antes de cera o polvo'
        ],
        imagen: 'img/protector-termico.jpg'
    },
    {
        id: 'prod-kit',
        nombre: 'Kit Tactical Grooming',
        categoria: 'fragancias',
        categoriaLabel: 'Fragancias & Kits',
        precio: 420,
        presentacion: 'Set 4 piezas · Stock: 7 pzas',
        descCorta: 'Estuche rígido con miniaturas de aceite, cera y peine para el hombre que siempre viaja.',
        descLarga: 'Todo lo esencial para mantener tu imagen impecable fuera de casa. Incluye estuche resistente al agua y productos tamaño cabina.',
        beneficios: [
            'Incluye aceite de barba, cera matte, peine y tijera',
            'Formato apto para equipaje de mano',
            'Excelente opción de regalo'
        ],
        imagen: 'img/kit-tactical.jpg'
    },
    {
        id: 'prod-jabon',
        nombre: 'Jabón de Carbón Activado',
        categoria: 'facial',
        categoriaLabel: 'Cuidado Facial',
        precio: 115,
        presentacion: '100 g · Stock: 22 pzas',
        descCorta: 'Limpieza facial diaria que elimina el exceso de grasa sin resecar la piel del rostro.',
        descLarga: 'Barra artesanal con carbón activado de bambú y aceite de árbol de té para combatir impurezas y mantener el rostro fresco.',
        beneficios: [
            'Apto para rostro y barba en uso diario',
            'Controla brillo y previene brotes post-afeitado',
            'Libre de sulfatos agresivos'
        ],
        imagen: 'img/jabon-carbon.jpg'
    },
    {
        id: 'prod-serum',
        nombre: 'Serum Reparador Noche',
        categoria: 'barba',
        categoriaLabel: 'Barba',
        precio: 310,
        presentacion: '50 ml · Stock: 10 pzas',
        descCorta: 'Tratamiento nocturno que fortalece la fibra capilar y suaviza la barba mientras duermes.',
        descLarga: 'Concentrado de aceite de argán, jojoba y vitamina E de absorción rápida que repara puntas resecas y calma la piel bajo la barba.',
        beneficios: [
            'Absorción rápida que no mancha la almohada',
            'Elimina la picazón y descamación en la barba',
            'Resultados visibles de suavidad en 7 días'
        ],
        imagen: 'img/serum-noche.jpg'
    }
];

const COSTO_ENVIO_LOCAL = 45;
const PUERTO_SERVIDOR_LOCAL = '8080';
let carrito = [];
let categoriaActual = 'todos';
let terminoBusqueda = '';
let toastTimer = null;
let modoServidor = false;

/* =========================================
   INICIALIZACIÓN Y CONEXIÓN CON FALLBACK
   ========================================= */
document.addEventListener('DOMContentLoaded', async () => {
    renderizarProductos('todos');
    inicializarFiltros();
    inicializarBuscador();
    actualizarInterfazCarrito();
    actualizarBadgePedidos();
    configurarFormularioCheckout();
    configurarFechaMinima();
    configurarTeclaEscape();
    configurarVolverArriba();
    await sincronizarConServidor();
});

function esServidorLocalPermitido() {
    const { protocol, hostname, port } = window.location;
    const esHttp = protocol === 'http:' || protocol === 'https:';
    const esHostLocal = hostname === 'localhost' || hostname === '127.0.0.1';
    return esHttp && esHostLocal && port === PUERTO_SERVIDOR_LOCAL;
}

async function sincronizarConServidor() {
    if (!esServidorLocalPermitido()) {
        modoServidor = false;
        return;
    }
    try {
        const res = await fetch('/api/catalogo', { cache: 'no-store' });
        if (!res.ok) {
            modoServidor = false;
            return;
        }
        const data = await res.json();
        if (Array.isArray(data.productos) && data.productos.length > 0) {
            PRODUCTOS = data.productos;
            modoServidor = true;
            renderizarProductos(categoriaActual);
            await actualizarBadgePedidos();
        }
    } catch {
        // Fallback automático: opera con catálogo embebido y localStorage
        modoServidor = false;
    }
}

function configurarVolverArriba() {
    const btn = document.getElementById('btn-volver-arriba');
    if (!btn) return;
    window.addEventListener('scroll', () => {
        btn.classList.toggle('visible', window.scrollY > 380);
    }, { passive: true });
}

function volverArriba() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function configurarTeclaEscape() {
    document.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        cerrarModales();
        document.getElementById('carrito-lateral').classList.remove('abierto');
        cerrarMenuMovil();
        actualizarBloqueoScroll();
    });
}

function actualizarBloqueoScroll() {
    const modalAbierto = document.getElementById('overlay-comun').classList.contains('activo');
    const carritoAbierto = document.getElementById('carrito-lateral').classList.contains('abierto');
    document.body.classList.toggle('sin-scroll', modalAbierto || carritoAbierto);
}

function configurarFechaMinima() {
    const inputFecha = document.getElementById('cita-fecha');
    if (!inputFecha) return;
    const ahora = new Date();
    ahora.setMinutes(ahora.getMinutes() - ahora.getTimezoneOffset());
    inputFecha.min = ahora.toISOString().slice(0, 16);
}

/* =========================================
   MENÚ MÓVIL Y TOAST
   ========================================= */
function toggleMenuMovil() {
    document.getElementById('nav-enlaces').classList.toggle('abierto');
}

function cerrarMenuMovil() {
    document.getElementById('nav-enlaces').classList.remove('abierto');
}

function cerrarBannerDemo() {
    const banner = document.getElementById('demo-banner');
    if (banner) banner.classList.add('oculto');
}

function mostrarToast(mensaje) {
    const toast = document.getElementById('toast-notificacion');
    toast.textContent = mensaje;
    toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('visible'), 2600);
}

/* =========================================
   CATÁLOGO DE PRODUCTOS Y FILTROS
   ========================================= */
function inicializarFiltros() {
    document.querySelectorAll('.filtro-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('activo'));
            btn.classList.add('activo');
            categoriaActual = btn.dataset.categoria;
            renderizarProductos(categoriaActual);
        });
    });
}

function inicializarBuscador() {
    const input = document.getElementById('buscar-producto');
    if (!input) return;
    input.addEventListener('input', (e) => {
        terminoBusqueda = e.target.value.trim().toLowerCase();
        renderizarProductos(categoriaActual);
    });
}

function renderizarProductos(categoria) {
    const grid = document.getElementById('grid-productos');
    const filtrados = PRODUCTOS.filter(p => {
        const coincideCat = categoria === 'todos' || p.categoria === categoria;
        const coincideTexto = !terminoBusqueda
            || p.nombre.toLowerCase().includes(terminoBusqueda)
            || p.descCorta.toLowerCase().includes(terminoBusqueda);
        return coincideCat && coincideTexto;
    });

    if (filtrados.length === 0) {
        grid.innerHTML = '<p class="carrito-vacio" style="grid-column: 1 / -1;">No encontramos productos con esa búsqueda.</p>';
        return;
    }

    grid.innerHTML = filtrados.map(prod => `
        <article class="tarjeta item-producto">
            <div class="producto-imagen-wrap" onclick="abrirDetalleProducto('${prod.id}')">
                <span class="badge-categoria">${prod.categoriaLabel}</span>
                <img src="${prod.imagen}" alt="${prod.nombre}" loading="lazy">
            </div>
            <div class="tarjeta-cuerpo">
                <h3>${prod.nombre}</h3>
                <p>${prod.descCorta}</p>
                <button type="button" class="btn-info" onclick="abrirDetalleProducto('${prod.id}')">VER DETALLES</button>
            </div>
            <div class="tarjeta-pie">
                <span class="costo">$${prod.precio}</span>
                <button type="button" class="boton-tarjeta" onclick="agregarAlCarrito('${prod.id}', '${prod.nombre.replace(/'/g, "\\'")}', ${prod.precio}, 'producto', this)">AÑADIR</button>
            </div>
        </article>
    `).join('');
}

/* =========================================
   DETALLE DE SERVICIOS Y PRODUCTOS
   ========================================= */
function abrirModal(idModal) {
    cerrarMenuMovil();
    const overlay = document.getElementById('overlay-comun');
    document.querySelectorAll('.modal-ventana').forEach(m => m.classList.remove('visible'));
    overlay.classList.add('activo');
    document.getElementById(idModal).classList.add('visible');
    actualizarBloqueoScroll();
}

function cerrarModales() {
    document.getElementById('overlay-comun').classList.remove('activo');
    document.querySelectorAll('.modal-ventana').forEach(m => m.classList.remove('visible'));
    actualizarBloqueoScroll();
}

function abrirDetalleServicio(slug) {
    const info = SERVICIOS_INFO[slug];
    if (!info) return;

    document.getElementById('modal-detalle-imagen-wrap').classList.add('oculto');
    document.getElementById('modal-stock').classList.add('oculto');
    document.getElementById('modal-submeta').textContent = `Servicio en sucursal · Duración aprox. ${info.duracion}`;
    document.getElementById('modal-titulo').textContent = info.titulo;
    document.getElementById('modal-desc').textContent = info.desc;
    document.getElementById('modal-lista').innerHTML = info.detalles.map(d => `<li>• ${d}</li>`).join('');

    document.getElementById('modal-precio').textContent = `$${info.precio}`;
    document.getElementById('modal-detalle-footer').classList.remove('oculto');
    const btn = document.getElementById('modal-btn-agregar');
    btn.textContent = 'AGREGAR SERVICIO';
    btn.onclick = () => {
        agregarAlCarrito(info.id, info.nombre, info.precio, 'servicio');
        cerrarModales();
    };

    abrirModal('modal-detalle');
}

function abrirDetalleProducto(idProducto) {
    const prod = PRODUCTOS.find(p => p.id === idProducto);
    if (!prod) return;

    const imgWrap = document.getElementById('modal-detalle-imagen-wrap');
    const img = document.getElementById('modal-detalle-img');
    img.src = prod.imagen;
    img.alt = prod.nombre;
    document.getElementById('modal-detalle-badge').textContent = prod.categoriaLabel;
    imgWrap.classList.remove('oculto');

    document.getElementById('modal-submeta').textContent = prod.presentacion;
    document.getElementById('modal-stock').classList.remove('oculto');
    document.getElementById('modal-titulo').textContent = prod.nombre;
    document.getElementById('modal-desc').textContent = prod.descLarga;
    document.getElementById('modal-lista').innerHTML = prod.beneficios.map(b => `<li>• ${b}</li>`).join('');

    document.getElementById('modal-precio').textContent = `$${prod.precio}`;
    document.getElementById('modal-detalle-footer').classList.remove('oculto');
    const btn = document.getElementById('modal-btn-agregar');
    btn.textContent = 'AÑADIR AL CARRITO';
    btn.onclick = () => {
        agregarAlCarrito(prod.id, prod.nombre, prod.precio, 'producto');
        cerrarModales();
    };

    abrirModal('modal-detalle');
}

/* =========================================
   CARRITO DE COMPRAS
   ========================================= */
function toggleCarrito() {
    cerrarMenuMovil();
    document.getElementById('carrito-lateral').classList.toggle('abierto');
    actualizarBloqueoScroll();
}

function vaciarCarrito() {
    if (carrito.length === 0) return;
    carrito = [];
    actualizarInterfazCarrito();
    mostrarToast('Carrito vaciado');
}

function agregarAlCarrito(id, nombre, precio, tipo, btnEl = null) {
    let nuevoCarrito = [...carrito];
    let mensajeToast = `${nombre} agregado al carrito`;

    if (tipo === 'servicio') {
        const serviciosCabello = ['Limpieza Sencilla', 'Corte de Cabello', 'Servicio Completo'];

        // Si ya tiene Servicio Completo y agrega Barba, no duplicar
        if (nombre === 'Ritual de Barba' && nuevoCarrito.some(i => i.nombre === 'Servicio Completo')) {
            mostrarToast('Tu Servicio Completo ya incluye Ritual de Barba');
            return;
        }

        // Si agrega Servicio Completo, reemplaza cualquier servicio individual previo
        if (nombre === 'Servicio Completo') {
            nuevoCarrito = nuevoCarrito.filter(i => i.tipo !== 'servicio');
        } else if (serviciosCabello.includes(nombre)) {
            nuevoCarrito = nuevoCarrito.filter(i => !serviciosCabello.includes(i.nombre));
        }

        // Auto-Upgrade: Corte + Barba = Servicio Completo ($300 en vez de $320)
        if (nombre === 'Ritual de Barba' && nuevoCarrito.some(i => i.nombre === 'Corte de Cabello')) {
            nuevoCarrito = nuevoCarrito.filter(i => i.nombre !== 'Corte de Cabello');
            id = 'svc-completo';
            nombre = 'Servicio Completo';
            precio = 300;
            mensajeToast = '¡Auto-Upgrade! Combinamos Corte + Barba en Servicio Completo ($300)';
        } else if (nombre === 'Corte de Cabello' && nuevoCarrito.some(i => i.nombre === 'Ritual de Barba')) {
            nuevoCarrito = nuevoCarrito.filter(i => i.nombre !== 'Ritual de Barba');
            id = 'svc-completo';
            nombre = 'Servicio Completo';
            precio = 300;
            mensajeToast = '¡Auto-Upgrade! Combinamos Corte + Barba en Servicio Completo ($300)';
        }

        if (!nuevoCarrito.some(i => i.nombre === nombre)) {
            nuevoCarrito.push({ id, nombre, precio, tipo, cantidad: 1 });
        } else {
            mostrarToast(`${nombre} ya está en tu carrito`);
            return;
        }
    } else {
        // Productos: permite incrementar cantidad
        const existente = nuevoCarrito.find(i => i.id === id);
        if (existente) {
            existente.cantidad += 1;
            mensajeToast = `${nombre} (x${existente.cantidad}) en tu carrito`;
        } else {
            nuevoCarrito.push({ id, nombre, precio, tipo, cantidad: 1 });
        }
    }

    carrito = nuevoCarrito;
    actualizarInterfazCarrito();
    mostrarToast(mensajeToast);

    const btnNav = document.getElementById('btn-carrito-nav');
    btnNav.classList.add('pulso');
    setTimeout(() => btnNav.classList.remove('pulso'), 280);

    if (btnEl) {
        const textoOriginal = btnEl.textContent;
        btnEl.textContent = '✓ LISTO';
        btnEl.classList.add('agregado');
        setTimeout(() => {
            btnEl.textContent = textoOriginal;
            btnEl.classList.remove('agregado');
        }, 850);
    }
}

function cambiarCantidad(idx, delta) {
    const item = carrito[idx];
    if (!item) return;
    item.cantidad += delta;
    if (item.cantidad <= 0) {
        carrito.splice(idx, 1);
    }
    actualizarInterfazCarrito();
}

function eliminarItem(idx) {
    carrito.splice(idx, 1);
    actualizarInterfazCarrito();
}

function calcularSubtotalCarrito() {
    return carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
}

function actualizarInterfazCarrito() {
    const contador = document.getElementById('cart-count');
    const lista = document.getElementById('lista-carrito');
    const totalElemento = document.getElementById('precio-total');
    const puntosElemento = document.getElementById('puntos-flow');
    const btnFinalizar = document.getElementById('btn-finalizar');
    const btnWhatsApp = document.getElementById('btn-whatsapp-carrito');

    const totalUnidades = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    contador.textContent = totalUnidades;
    document.getElementById('btn-vaciar-carrito').classList.toggle('oculto', carrito.length === 0);

    if (carrito.length === 0) {
        lista.innerHTML = '<p class="carrito-vacio">Tu carrito está vacío.<br>Agrega un servicio o producto para comenzar.</p>';
        btnFinalizar.disabled = true;
        if (btnWhatsApp) {
            btnWhatsApp.disabled = true;
            btnWhatsApp.removeAttribute('data-wa-url');
        }
    } else {
        btnFinalizar.disabled = false;
        lista.innerHTML = carrito.map((item, index) => `
            <div class="item-lista">
                <div class="item-info">
                    <strong>${item.nombre}</strong>
                    <span class="item-tipo">${item.tipo === 'servicio' ? 'Servicio' : 'Producto'} · $${item.precio} c/u</span>
                </div>
                <div class="item-controles">
                    ${item.tipo === 'producto' ? `
                        <div class="qty-box">
                            <button type="button" class="qty-btn" onclick="cambiarCantidad(${index}, -1)">-</button>
                            <span class="qty-num">${item.cantidad}</span>
                            <button type="button" class="qty-btn" onclick="cambiarCantidad(${index}, 1)">+</button>
                        </div>
                    ` : ''}
                    <strong>$${item.precio * item.cantidad}</strong>
                    <button type="button" class="btn-eliminar" aria-label="Eliminar" onclick="eliminarItem(${index})">&times;</button>
                </div>
            </div>
        `).join('');
    }

    const subtotal = calcularSubtotalCarrito();
    totalElemento.textContent = `$${subtotal}`;
    puntosElemento.textContent = `${Math.floor(subtotal / 10)} pts`;

    if (btnWhatsApp && carrito.length > 0) {
        btnWhatsApp.disabled = false;
        btnWhatsApp.dataset.waUrl = construirUrlWhatsApp({
            items: carrito,
            total: subtotal,
            puntos: Math.floor(subtotal / 10)
        });
    }
}

/* =========================================
   SIMULACIÓN DE PEDIDO POR WHATSAPP (DEMO)
   ========================================= */
function escapeHtml(texto) {
    return String(texto ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function construirMensajeWhatsApp({
    folio = null,
    cliente = '',
    items = [],
    barbero = null,
    fechaCita = null,
    entrega = null,
    costoEnvio = 0,
    metodoPago = null,
    total = 0,
    puntos = 0
}) {
    const servicios = items.filter(i => i.tipo === 'servicio');
    const productos = items.filter(i => i.tipo === 'producto');
    const lineas = [
        'Hola Flow Barbero (Demo), te comparto el resumen de mi pedido:'
    ];

    if (folio) {
        lineas.push(`Folio: ${folio}`);
    }
    if (cliente) {
        lineas.push(`Cliente: ${cliente}`);
    }

    if (servicios.length > 0) {
        lineas.push('', 'Servicios:');
        servicios.forEach(s => {
            lineas.push(`- ${s.nombre} ($${s.precio * s.cantidad} MXN)`);
        });
        if (barbero) {
            lineas.push(`Barbero: ${barbero}`);
        }
        if (fechaCita) {
            const fechaObj = new Date(fechaCita);
            const fechaFormateada = Number.isNaN(fechaObj.getTime())
                ? fechaCita
                : fechaObj.toLocaleString('es-MX', { dateStyle: 'medium', timeStyle: 'short' });
            lineas.push(`Cita: ${fechaFormateada}`);
        }
    }

    if (productos.length > 0) {
        lineas.push('', 'Productos:');
        productos.forEach(p => {
            lineas.push(`- ${p.nombre} x${p.cantidad} ($${p.precio * p.cantidad} MXN)`);
        });
    }

    if (entrega) {
        lineas.push('', `Modalidad: ${entrega}`);
    } else if (servicios.length > 0 && productos.length > 0) {
        lineas.push('', 'Modalidad: Cita en sucursal + compra de productos');
    } else if (servicios.length > 0) {
        lineas.push('', 'Modalidad: Cita en sucursal');
    } else if (productos.length > 0) {
        lineas.push('', 'Modalidad: Recoger en sucursal o envío local (demo)');
    }

    if (costoEnvio > 0) {
        lineas.push(`Envío local (demo): $${costoEnvio} MXN`);
    }
    if (metodoPago) {
        lineas.push(`Método de pago: ${metodoPago}`);
    }

    lineas.push('', `Total: $${total} MXN (+${puntos} Puntos Flow)`);
    lineas.push('(Mensaje generado desde la demo interactiva de Flow Barbero)');

    return lineas.join('\n');
}

function construirUrlWhatsApp(datosPedido) {
    const mensaje = construirMensajeWhatsApp(datosPedido);
    return `https://wa.me/?text=${encodeURIComponent(mensaje)}`;
}

function obtenerDatosWhatsAppCheckout() {
    const tieneServicios = carrito.some(i => i.tipo === 'servicio');
    const tieneProductos = carrito.some(i => i.tipo === 'producto');
    const envio = obtenerCostoEnvio();
    const subtotal = calcularSubtotalCarrito();
    const total = subtotal + envio;
    const cliente = (document.getElementById('cliente-nombre')?.value || '').trim();
    const barbero = tieneServicios ? (document.getElementById('cita-barbero')?.value || null) : null;
    const fechaCita = tieneServicios ? (document.getElementById('cita-fecha')?.value || null) : null;
    const direccion = envio > 0 ? (document.getElementById('cliente-direccion')?.value || '').trim() : '';
    const metodoPago = document.querySelector('input[name="metodo-pago"]:checked')?.value || null;

    let entrega = 'Atención en sucursal';
    if (tieneProductos) {
        entrega = envio > 0
            ? (direccion ? `Envío local (demo) a ${direccion}` : 'Envío local (demo)')
            : 'Recoger en sucursal';
    }

    return {
        cliente,
        items: carrito,
        barbero,
        fechaCita,
        entrega,
        costoEnvio: envio,
        metodoPago,
        total,
        puntos: Math.floor(total / 10)
    };
}

function enviarPedidoWhatsAppDesdeCarrito() {
    if (carrito.length === 0) return;
    const subtotal = calcularSubtotalCarrito();
    const url = construirUrlWhatsApp({
        items: carrito,
        total: subtotal,
        puntos: Math.floor(subtotal / 10)
    });
    window.open(url, '_blank', 'noopener,noreferrer');
    mostrarToast('Abriendo resumen del carrito en WhatsApp (Demo)');
}

function actualizarUrlWhatsAppCheckout() {
    const btn = document.getElementById('btn-whatsapp-checkout');
    if (!btn) return;
    if (carrito.length === 0) {
        btn.disabled = true;
        btn.removeAttribute('data-wa-url');
        return;
    }
    btn.disabled = false;
    btn.dataset.waUrl = construirUrlWhatsApp(obtenerDatosWhatsAppCheckout());
}

function enviarPedidoWhatsAppDesdeCheckout() {
    if (carrito.length === 0) return;
    const url = construirUrlWhatsApp(obtenerDatosWhatsAppCheckout());
    window.open(url, '_blank', 'noopener,noreferrer');
    mostrarToast('Abriendo resumen del pedido en WhatsApp (Demo)');
}

/* =========================================
   CHECKOUT Y MÉTODOS DE PAGO
   ========================================= */
function irAFinalizar() {
    if (carrito.length === 0) return;

    document.getElementById('carrito-lateral').classList.remove('abierto');

    const tieneServicios = carrito.some(i => i.tipo === 'servicio');
    const tieneProductos = carrito.some(i => i.tipo === 'producto');

    const bloqueCita = document.getElementById('bloque-cita');
    const bloqueEnvio = document.getElementById('bloque-envio');
    const inputFecha = document.getElementById('cita-fecha');
    const tituloCheckout = document.getElementById('checkout-titulo');
    const btnSubmit = document.getElementById('btn-submit-checkout');

    bloqueCita.classList.toggle('oculto', !tieneServicios);
    bloqueEnvio.classList.toggle('oculto', !tieneProductos);
    inputFecha.required = tieneServicios;

    if (tieneServicios && tieneProductos) {
        tituloCheckout.textContent = 'CONFIRMAR CITA Y PEDIDO';
        btnSubmit.textContent = 'CONFIRMAR CITA Y COMPRA';
    } else if (tieneServicios) {
        tituloCheckout.textContent = 'AGENDAR CITA';
        btnSubmit.textContent = 'CONFIRMAR CITA';
    } else {
        tituloCheckout.textContent = 'FINALIZAR COMPRA';
        btnSubmit.textContent = 'CONFIRMAR PEDIDO';
    }

    actualizarResumenCheckout();
    cambiarMetodoPago();
    abrirModal('modal-reserva');
}

function obtenerCostoEnvio() {
    const tieneProductos = carrito.some(i => i.tipo === 'producto');
    if (!tieneProductos) return 0;
    const entrega = document.querySelector('input[name="entrega"]:checked');
    return entrega && entrega.value === 'domicilio' ? COSTO_ENVIO_LOCAL : 0;
}

function actualizarResumenCheckout() {
    const resumen = document.getElementById('resumen-final');
    const subtotal = calcularSubtotalCarrito();
    const envio = obtenerCostoEnvio();
    const total = subtotal + envio;

    const campoDirWrap = document.getElementById('campo-direccion-wrap');
    const inputDir = document.getElementById('cliente-direccion');
    const esDomicilio = envio > 0;
    campoDirWrap.classList.toggle('oculto', !esDomicilio);
    inputDir.required = esDomicilio;

    const lineas = carrito.map(i => `
        <div class="linea-resumen">
            <span>${i.nombre} ${i.cantidad > 1 ? `(x${i.cantidad})` : ''}</span>
            <span>$${i.precio * i.cantidad}</span>
        </div>
    `).join('');

    const lineaEnvio = envio > 0
        ? `<div class="linea-resumen"><span>Envío local (demo)</span><span>$${envio}</span></div>`
        : '';

    resumen.innerHTML = lineas + lineaEnvio + `
        <div class="linea-resumen total-row">
            <span>TOTAL A PAGAR (+${Math.floor(total / 10)} Puntos Flow)</span>
            <span class="precio-destacado">$${total}</span>
        </div>
    `;
    actualizarUrlWhatsAppCheckout();
}

function cambiarMetodoPago() {
    const seleccionado = document.querySelector('input[name="metodo-pago"]:checked').value;
    const esTarjeta = seleccionado.includes('Tarjeta');
    const esSpei = seleccionado.includes('SPEI');
    const esSucursal = seleccionado.includes('Sucursal');

    document.getElementById('pago-tarjeta-campos').classList.toggle('oculto', !esTarjeta);
    document.getElementById('pago-spei-info').classList.toggle('oculto', !esSpei);
    document.getElementById('pago-sucursal-info').classList.toggle('oculto', !esSucursal);

    document.getElementById('tarjeta-numero').required = esTarjeta;
    document.getElementById('tarjeta-exp').required = esTarjeta;
    document.getElementById('tarjeta-cvv').required = esTarjeta;
    actualizarUrlWhatsAppCheckout();
}

function configurarFormularioCheckout() {
    const form = document.getElementById('form-checkout');
    const inputTarjeta = document.getElementById('tarjeta-numero');

    ['cliente-nombre', 'cita-barbero', 'cita-fecha', 'cliente-direccion'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('input', actualizarUrlWhatsAppCheckout);
            el.addEventListener('change', actualizarUrlWhatsAppCheckout);
        }
    });

    // Formato amigable para número de tarjeta (grupos de 4)
    inputTarjeta.addEventListener('input', (e) => {
        const limpio = e.target.value.replace(/\D/g, '').slice(0, 16);
        e.target.value = limpio.replace(/(\d{4})(?=\d)/g, '$1 ');
    });

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (carrito.length === 0) return;

        const nombre = document.getElementById('cliente-nombre').value.trim();
        const telefono = document.getElementById('cliente-telefono').value.trim();
        const tieneServicios = carrito.some(i => i.tipo === 'servicio');
        const tieneProductos = carrito.some(i => i.tipo === 'producto');
        const envio = obtenerCostoEnvio();
        const direccion = envio > 0 ? document.getElementById('cliente-direccion').value.trim() : '';
        const total = calcularSubtotalCarrito() + envio;
        const metodoPago = document.querySelector('input[name="metodo-pago"]:checked').value;
        const barbero = tieneServicios ? document.getElementById('cita-barbero').value : null;
        const fechaCita = tieneServicios ? document.getElementById('cita-fecha').value : null;

        let pedidoConfirmado = null;

        if (modoServidor) {
            try {
                const res = await fetch('/api/pedidos', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        cliente: nombre,
                        telefono,
                        direccion,
                        costoEnvio: envio,
                        metodoPago,
                        barbero,
                        fechaCita,
                        items: carrito.map(i => ({ ...i }))
                    })
                });
                if (res.ok) {
                    const data = await res.json();
                    pedidoConfirmado = data.pedido;
                    if (data.catalogo && Array.isArray(data.catalogo.productos)) {
                        PRODUCTOS = data.catalogo.productos;
                        renderizarProductos(categoriaActual);
                    }
                    await actualizarBadgePedidos();
                }
            } catch {
                // Si el servidor no responde, usa fallback local
            }
        }

        if (!pedidoConfirmado) {
            pedidoConfirmado = {
                folio: `FB-2026-${Math.floor(1000 + Math.random() * 9000)}`,
                fechaCreacion: new Date().toLocaleString('es-MX', { dateStyle: 'medium', timeStyle: 'short' }),
                cliente: nombre,
                telefono,
                items: carrito.map(i => ({ ...i })),
                barbero,
                fechaCita,
                entrega: tieneProductos
                    ? (envio > 0 ? `Envío local demo (${direccion})` : 'Recoger en sucursal')
                    : 'Atención en sucursal',
                costoEnvio: envio,
                metodoPago,
                total,
                puntos: Math.floor(total / 10),
                estado: 'Confirmado'
            };
            guardarPedidoLocal(pedidoConfirmado);
        }

        carrito = [];
        actualizarInterfazCarrito();
        form.reset();
        mostrarConfirmacion(pedidoConfirmado);
    });
}

function mostrarConfirmacion(pedido) {
    const fechaCitaTxt = pedido.fechaCita
        ? `<br><strong>Cita:</strong> ${escapeHtml(new Date(pedido.fechaCita).toLocaleString('es-MX', { dateStyle: 'medium', timeStyle: 'short' }))} con ${escapeHtml(pedido.barbero)}`
        : '';

    document.getElementById('detalle-confirmacion').innerHTML = `
        <strong>Folio:</strong> ${escapeHtml(pedido.folio)}<br>
        <strong>Cliente:</strong> ${escapeHtml(pedido.cliente)} (${escapeHtml(pedido.telefono)})${fechaCitaTxt}<br>
        <strong>Entrega:</strong> ${escapeHtml(pedido.entrega)}<br>
        <strong>Método de pago:</strong> ${escapeHtml(pedido.metodoPago)}<br>
        <strong>Total:</strong> $${pedido.total} MXN · <strong>+${pedido.puntos} Puntos Flow</strong>
    `;

    const btnWhatsAppExito = document.getElementById('btn-whatsapp-exito');
    if (btnWhatsAppExito) {
        btnWhatsAppExito.href = construirUrlWhatsApp({
            folio: pedido.folio,
            cliente: pedido.cliente,
            items: pedido.items || [],
            barbero: pedido.barbero,
            fechaCita: pedido.fechaCita,
            entrega: pedido.entrega,
            costoEnvio: pedido.costoEnvio || 0,
            metodoPago: pedido.metodoPago,
            total: pedido.total,
            puntos: pedido.puntos
        });
    }

    abrirModal('modal-exito');
}

/* =========================================
   GESTIÓN DE PEDIDOS (SQLITE + FALLBACK LOCAL)
   ========================================= */
function obtenerPedidosLocal() {
    try {
        return JSON.parse(localStorage.getItem('flowbarbero_pedidos')) || [];
    } catch {
        return [];
    }
}

function guardarPedidoLocal(pedido) {
    const pedidos = obtenerPedidosLocal();
    pedidos.unshift(pedido);
    localStorage.setItem('flowbarbero_pedidos', JSON.stringify(pedidos));
    actualizarBadgePedidos();
}

async function obtenerPedidos() {
    if (modoServidor) {
        try {
            const res = await fetch('/api/pedidos', { cache: 'no-store' });
            if (res.ok) {
                const data = await res.json();
                return data.pedidos || [];
            }
        } catch {
            // Fallback local
        }
    }
    return obtenerPedidosLocal();
}

async function actualizarBadgePedidos() {
    const pedidos = await obtenerPedidos();
    const activos = pedidos.filter(p => p.estado !== 'Cancelado').length;
    const badge = document.getElementById('orders-badge');
    badge.textContent = activos;
    badge.classList.toggle('oculto', activos === 0);
}

async function abrirMisPedidos() {
    await renderizarPedidos();
    abrirModal('modal-pedidos');
}

async function cancelarPedido(folio) {
    let canceladoEnServidor = false;

    if (modoServidor) {
        try {
            const res = await fetch(`/api/pedidos/${encodeURIComponent(folio)}/cancelar`, {
                method: 'PATCH'
            });
            if (res.ok) {
                const data = await res.json();
                canceladoEnServidor = true;
                if (data.catalogo && Array.isArray(data.catalogo.productos)) {
                    PRODUCTOS = data.catalogo.productos;
                    renderizarProductos(categoriaActual);
                }
            }
        } catch {
            // Fallback local
        }
    }

    if (!canceladoEnServidor) {
        const pedidos = obtenerPedidosLocal();
        const objetivo = pedidos.find(p => p.folio === folio);
        if (!objetivo) return;
        objetivo.estado = 'Cancelado';
        localStorage.setItem('flowbarbero_pedidos', JSON.stringify(pedidos));
    }

    await actualizarBadgePedidos();
    await renderizarPedidos();
    mostrarToast(`Pedido ${folio} cancelado`);
}

async function renderizarPedidos() {
    const contenedor = document.getElementById('lista-pedidos');
    const pedidos = await obtenerPedidos();

    if (pedidos.length === 0) {
        contenedor.innerHTML = '<p class="carrito-vacio">Aún no tienes citas ni pedidos registrados.</p>';
        return;
    }

    contenedor.innerHTML = pedidos.map(p => {
        const claseEstado = p.estado === 'Cancelado' ? 'estado-cancelado' : 'estado-confirmado';
        const resumenItems = (p.items || []).map(i => `${escapeHtml(i.nombre)}${i.cantidad > 1 ? ` x${i.cantidad}` : ''}`).join(', ');
        const citaHtml = p.fechaCita
            ? `<strong>Cita:</strong> ${escapeHtml(new Date(p.fechaCita).toLocaleString('es-MX', { dateStyle: 'medium', timeStyle: 'short' }))} · ${escapeHtml(p.barbero)}<br>`
            : '';
        const waUrl = construirUrlWhatsApp({
            folio: p.folio,
            cliente: p.cliente,
            items: p.items || [],
            barbero: p.barbero,
            fechaCita: p.fechaCita,
            entrega: p.entrega,
            costoEnvio: p.costoEnvio || 0,
            metodoPago: p.metodoPago,
            total: p.total,
            puntos: p.puntos
        });

        return `
            <div class="pedido-card">
                <div class="pedido-top">
                    <span class="pedido-folio">${escapeHtml(p.folio)}</span>
                    <span class="estado-badge ${claseEstado}">${escapeHtml(p.estado)}</span>
                </div>
                <div class="pedido-meta">
                    <strong>Artículos:</strong> ${resumenItems}<br>
                    ${citaHtml}
                    <strong>Entrega:</strong> ${escapeHtml(p.entrega)}<br>
                    <strong>Pago:</strong> ${escapeHtml(p.metodoPago)} · <strong>Fecha:</strong> ${escapeHtml(p.fechaCreacion)}
                </div>
                <div class="pedido-footer">
                    <strong class="precio-destacado">$${p.total} MXN (+${p.puntos} pts)</strong>
                    ${p.estado !== 'Cancelado'
                        ? `<div class="pedido-acciones">
                               <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp-pedido">WhatsApp</a>
                               <button type="button" class="btn-cancelar-pedido" onclick="cancelarPedido('${escapeHtml(p.folio)}')">Cancelar pedido</button>
                           </div>`
                        : ''}
                </div>
            </div>
        `;
    }).join('');
}
