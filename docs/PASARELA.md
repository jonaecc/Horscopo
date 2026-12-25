# Velo Violeta - pasarela de ensayo v1
Copia independiente de la web v5, no modifica la web activa ni PlantillaMake. No contiene secretos. Reutiliza paypal-core.mjs y paypal-mock.mjs de PlantillaMake-integracion; mp-core.mjs adapta vender.mjs y webhook.mjs al catálogo de informes, sin copiar datos de clientes, entregas comerciales ni credenciales de la tienda.

## Prueba local
Abrir public/checkout.html o public/index.html (enlace Informes premium). Los métodos se muestran deshabilitados hasta tener el catálogo HTTPS de ensayo configurado. Precio piloto de lista 2.99 / 4.99 USD; cada botón muestra el precio y moneda definidos por el servidor. Ejecutar npm test para simular ambos proveedores sin llamadas ni dinero real.

## Variables SOLO en Netlify Functions del sitio de ensayo
- CIELO_SANDBOX_ENABLED=si
- CIELO_SANDBOX_ORIGIN=https://<origen-exacto-de-preview>
- CIELO_SANDBOX_SESSION_SECRET (secreto aleatorio propio, mínimo 32 caracteres)
- PAYPAL_SANDBOX_ENABLED=si
- PAYPAL_SANDBOX_ORIGIN (mismo origen)
- PAYPAL_SANDBOX_CLIENT_ID, PAYPAL_SANDBOX_SECRET, PAYPAL_SANDBOX_MERCHANT_ID (vendedor sandbox)
- PAYPAL_SANDBOX_CURRENCY=USD
- PAYPAL_SANDBOX_PRECIO_PERSONAL=2.99
- PAYPAL_SANDBOX_PRECIO_DOS=4.99
- MP_SANDBOX_ENABLED=si
- MP_SANDBOX_ACCESS_TOKEN (vendedor de prueba que devuelve test_user)
- MP_SANDBOX_WEBHOOK_SECRET (clave de firma de la aplicación de prueba)
- MP_SANDBOX_PRECIO_PERSONAL y MP_SANDBOX_PRECIO_DOS: establecer precios ARS con punto decimal, no se aplica cambio automático.
Webhook de Mercado Pago, evento payment: https://<origen>/api/mp/webhook. Todos los secretos son privados del servidor, no guardar en Git ni en HTML. Usar despliegue preview dedicado HTTPS; no producción. Netlify Blobs almacena estados de ensayo separados, con consistencia fuerte. Esta sección describe únicamente sandbox. El modo live usa variables LIVE independientes; ver docs/PRODUCCION.md. Ninguna credencial se copió ni se llamó a los servicios de pago durante las pruebas locales.

## Referencias oficiales
- https://developer.paypal.com/api/rest/integration/orders-api
- https://www.mercadopago.com.ar/developers/es/reference/online-payments/checkout-pro-orders/overview
- https://www.mercadopago.com.ar/developers/es/docs/checkout-pro-preferences/configure-back-urls
- https://www.mercadopago.com.ar/developers/es/docs/checkout-bricks/additional-content/your-integrations/notifications/webhooks
- https://docs.netlify.com/build/data-and-storage/netlify-blobs/

Para una nueva aplicación Orders, ajustar MP_SANDBOX_API=orders y MP_SANDBOX_APPLICATION_ID; elegir el evento Order (Mercado Pago), no payment. Mantener credenciales prueba, firma y origen exacto HTTPS de preview. Para una app anterior conservar MP_SANDBOX_API=preferences.
