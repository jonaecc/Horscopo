# Cielo Propio
Web de experiencias astrológicas simbólicas. Versión consolidada: diseño v5 aprobado + acceso a pasarela de ensayo v1.

## Despliegue de la versión gratuita
1. Subir **esta carpeta completa** como repositorio GitHub (no solo public).
2. Importar el repositorio en Netlify. La configuración netlify.toml ya define directorio public, funciones netlify/functions y compilación npm test; Node 22.
3. No agregar credenciales en el repositorio. Por defecto los cobros están deshabilitados y se muestra la pantalla de informes como laboratorio.
4. Para un ensayo de pagos en un despliegue preview HTTPS separado, seguir docs/PASARELA.md y configurar las variables privadas de Functions. La publicación normal de la web gratuita no necesita esas variables. Producción de pagos seguirá bloqueada hasta que los informes completos estén implementados y aprobados.

## Estructura
- public/: web final autocontenida con el portal v5, experiencias, y pantalla de informes. Entrar por public/index.html.
- source/: fuentes editables, recursos y generadores de la versión visual actual. original.html es la fuente base necesaria para build.py, no una versión publicable alternativa.
- netlify/functions/: endpoints para los proveedores.
- Módulos .mjs raíz: catálogo, lógica de Checkout de ensayo y pruebas.
- tests/: regresión de navegador en un perfil Chrome aislado.
- docs/: plan comercial y configuración.
- .env.example: nombres de configuración sin secretos, únicamente ejemplo.

## Desarrollo local
Para reconstruir la web: `python source/build.py`. Actualiza public/index.html, que se incluye en el repositorio para despliegue sin dependencias Python.
`npm ci` y `npm test` validan pagos con proveedores simulados. Para verificar navegador en Windows con Chrome y websocket-client disponibles: `python tests/test_browser.py`, `python tests/test_mobile_flight.py`, `python tests/test_checkout.py`. Resultados locales y perfiles temporales se guardan en .qa/ (ignorado por Git).
 
No hay motor de carta natal completo ni entrega de PDF pago aún. El cálculo existente aproxima Sol/Luna; tarot por reglas, no IA ni predicción. Los dos atlas son propuestas de entretenimiento simbólico. La web gratis puede desplegarse; no habilitar cobros reales antes de completar la entrega prometida.
