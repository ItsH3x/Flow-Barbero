# Flow Barbero — Plataforma de Reservas y E-Commerce

> *"Tú ya tienes el flow, nosotros ponemos el barbero."*

Plataforma web integral (**O2O / B2C**) para reserva de citas de barbería y tienda en línea de productos de *grooming* masculino, construida sin frameworks pesados utilizando **HTML5, CSS3, JavaScript puro (ES6+)** en el frontend y **Python 3 + SQLite** en el backend.

**Demo en vivo (GitHub Pages):** https://itsh3x.github.io/flow-barbero/

---

## Características principales

- **Reserva de citas y tienda en un mismo carrito:** Combina servicios en sucursal (con selección de barbero, fecha y hora) y productos de cuidado personal en una sola transacción.
- **Regla inteligente *Auto-Upgrade*:** Si el cliente agrega *Corte de Cabello* (\$180) y *Ritual de Barba* (\$140) por separado, el carrito los convierte automáticamente en **Servicio Completo** (\$300), aplicando el ahorro y sumando exfoliación facial.
- **Catálogo interactivo con búsqueda y filtros:** Buscador instantáneo y filtros por categoría (*Cabello*, *Barba*, *Cuidado Facial*, *Fragancias & Kits*) con control de stock en tiempo real.
- **Programa de lealtad (*Puntos Flow*):** Calcula y acumula automáticamente `1 punto por cada $10 MXN` vinculado al WhatsApp del cliente.
- **Logística y checkout flexible:** *Click & Collect* gratis en sucursal o envío local con tarifa fija (+\$45 MXN), y selección de método de pago (Tarjeta en modo demo, Transferencia SPEI o Pago en Sucursal).
- **Gestión de pedidos con folios:** Genera folios únicos (`FB-2026-XXXX`), permite consultar historial y cancelar pedidos con **restauración automática de inventario**.
- **Modo dual (Full-Stack + Fallback estático):** Opera con API REST real sobre SQLite (`server.py`), y cae automáticamente a `localStorage` cuando se sirve como sitio estático (ideal para demo en **GitHub Pages**).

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

### Opción 1: Modo completo (Python 3 + SQLite)
No requiere instalar librerías adicionales (`pip` no es necesario):

```bash
git clone https://github.com/ItsH3x/flow-barbero.git
cd flow-barbero
python3 server.py
```

Abre en tu navegador: `http://127.0.0.1:8080`

### Opción 2: Modo estático (solo frontend)
Abre `index.html` directamente en tu navegador (o con Live Server / GitHub Pages). La aplicación funcionará de forma autónoma usando el catálogo embebido y `localStorage`.

---

## Estructura del proyecto

```text
flow-barbero/
├── index.html          # Interfaz principal y modales
├── style.css           # Tema oscuro responsivo y animaciones
├── main.js             # Carrito, Auto-Upgrade, filtros, API y fallback
├── server.py           # Servidor HTTP + API REST + SQLite
├── schema.sql          # Esquema SQL portátil (MySQL / MariaDB)
├── img/                # Imágenes locales de productos, hero e ícono
└── docs/               # Capturas para documentación
```

---

## Autor

**[Héctor Javier Caro Tarín](https://github.com/ItsH3x)** (`@ItsH3x`)
