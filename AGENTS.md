# AGENTS.md — Reglas de contexto para Flow Barbero

## Propósito del repositorio
- **Flow Barbero** es una demo pública e interactiva de portafolio desplegada en GitHub Pages (`https://itsh3x.github.io/Flow-Barbero/`).
- El frontend funciona 100% de forma estática **sin dependencias externas de compilación ni frameworks** (HTML5, CSS3 y JavaScript ES6+ puro).
- `server.py` y `schema.sql` se conservan **intactos** como modo local opcional (SQLite + API REST en puerto `8080`). No modificarlos salvo instrucción explícita del usuario.

## Reglas de modo estático y GitHub Pages
- **Cero errores en consola y cero 404 de red** en hosts estáticos (`*.github.io`, `file://`, o servidores estáticos locales como `python3 -m http.server`).
- `sincronizarConServidor()` en `main.js` solo puede consultar `/api/catalogo` cuando la página corre explícitamente en `localhost:8080` o `127.0.0.1:8080` (puerto del `server.py` local). En cualquier otro host/puerto debe operar en modo estático (`modoServidor = false`) usando los catálogos embebidos y `localStorage`.
- Todas las referencias a recursos (`img/`, `style.css`, `main.js`, favicon `img/icon.svg`) deben ser **rutas relativas** sin `/` inicial para que funcionen correctamente bajo el subpath `/Flow-Barbero/` de GitHub Pages.

## Privacidad y datos de demostración
- **Prohibido** incluir datos personales reales en el frontend o la documentación (`index.html`, `main.js`, `style.css`, `README.md`):
  - No incluir nombres completos personales, correos privados ni materias escolares; usar el handle público `@ItsH3x` si se requiere atribución.
  - No referenciar una ciudad específica real; usar **Sinaloa (ubicación de demostración)** o referencias genéricas de demostración.
  - No incluir teléfonos reales ni con ladas reales; usar placeholders ficticios (ej. `(555) 000-0000`).
  - No incluir direcciones específicas ni CLABEs/bancos reales; usar valores claramente marcados como demo (ej. `0000 0000 0000 0000 00`, `Banco Demo`).
- Los enlaces de WhatsApp deben usar `https://wa.me/?text=...` **sin número telefónico fijo** y con mensajes construidos mediante `encodeURIComponent`, para previsualizar el mensaje en modo demo sin contactar a nadie real.
- Mantener visible y claro el aviso discreto de **Demo interactiva** indicando que los pedidos y cobros son locales/simulados.

## Verificación y flujo Git
- Antes de concluir cambios, levantar un servidor estático puro (por ejemplo `python3 -m http.server`, **sin** `server.py`) y verificar en escritorio y móvil (`<= 1060px`):
  - Cero errores en consola y cero respuestas 404.
  - Carga correcta de todas las imágenes y tarjetas.
  - Funcionamiento completo de buscador, filtros, modal de detalle, carrito + auto-upgrade, checkout demo, botón dinámico de WhatsApp e historial *Mis Pedidos* en `localStorage`.
- **Confirmación obligatoria antes de publicar:** nunca ejecutar `git push` (ni publicar cambios en el remoto) sin mostrar primero el resumen de cambios y recibir aprobación explícita del usuario.
