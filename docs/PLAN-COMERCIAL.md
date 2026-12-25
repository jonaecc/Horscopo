# Velo Violeta | Plan comercial y de contenidos (v6)
Fecha: 22/12/2026
Estado: propuesta de trabajo. No cambia la versión visual v5 ni activa cobros.

## 1. Objetivo
Convertir visitas en compras digitales de bajo precio, con entrega automática y mínima fricción. La experiencia visual de viaje astral y las funciones gratuitas existentes son la puerta de entrada. No convertir la página en un escaparate saturado ni en un portal de publicidad.

## 2. Oferta inicial
| Producto | Valor entregado | Precio piloto (USD) |
|---|---|---|
| Atlas Astral Personal | Carta natal calculada con fecha, hora y lugar; Sol, Luna, Ascendente, planetas, casas e interpretación simbólica; informe ilustrado descargable. | 2,99 |
| Atlas de Dos Cielos | Dos cartas natales, comparación de posiciones/aspectos y lectura simbólica conjunta con temas de conexión, diferencias y reflexión; informe descargable. | 4,99 |

Precios de prueba, no definitivos ni promociones ficticias. Pago único, sin renovación automática ni registro obligatorio. El precio final, moneda e impuestos/cargos aplicables deben indicarse antes de confirmar. Revisar costos reales del procesador antes de fijar moneda/importe: ingreso neto por orden = precio - comisión porcentual - cargo fijo - impuestos asumidos - costos de entrega y devoluciones. Si no resulta sostenible, ajustar el precio por mercado. No lanzar un tercer producto, planes mensuales ni paquetes hasta tener datos de compra.

## 3. Contenido y relación con la compra
| Estación | Experiencia gratuita | Continuación natural |
|---|---|---|
| Observatorio / signos | Sol/Luna aproximados y explorador de los 12 signos; test y lectura existente de 20/40 respuestas | Atlas Astral Personal |
| Tarot | Tirada de tres arcanos, guía por reglas y reflexión contextual | Atlas Personal, enlace discreto después de la lectura |
| Dos personas | Comparación básica de fechas y tirada conjunta | Atlas de Dos Cielos |
| Carta del día (nuevo) | Arcano diario y mensaje simbólico compartible | Atlas Personal |
| Calendario lunar (nuevo) | Fases calculadas y calendario visual con zona horaria | Atlas Personal |
| Lectura semanal (nuevo) | 12 textos editoriales por semana, enlace directo por signo | Atlas Personal |
| Juegos | Trivia y memoria, sin bloqueo de resultados | Enlace discreto al portal de informes al terminar |

Cada experiencia es útil por sí misma. Preservar gratis las funciones existentes, incluida la ampliación del test a 40 respuestas; no confundirla con un atlas natal avanzado. Para nuevas lecturas, presentar interpretación simbólica/entretenimiento, no predicción ni diagnóstico. Nunca prometer resultados de salud, dinero o pareja.

## 4. Arquitectura de navegación y ventas
- Portada: mantener el portal v5, nebulosas, parallax y nubes. CTA principal "Iniciar mi viaje"; enlace secundario visible "Ver informes completos".
- Navegación: Inicio / Explorar / Tarot / Dos cielos / Informes premium. Agrupar juegos, carta diaria, calendario y lecturas bajo Explorar sin hacerlos desaparecer.
- En cada resultado gratuito: resumen real, un bloque breve de muestra del producto correspondiente y un CTA con precio visible ("Ver mi atlas · US$ 2,99" / "Explorar nuestros cielos · US$ 4,99"). En móvil se mantiene acceso a Informes premium sin tapar contenido ni competir con el CTA contextual.
- Portal premium: dos productos comparables, una muestra claramente rotulada como ejemplo, contenido incluido, formato, precio total, política de entrega y contacto. Sin ventanas emergentes de pago, urgencias falsas ni carritos innecesarios.
- Flujo objetivo: visita -> experiencia gratuita -> vista previa personal -> elegir atlas -> completar únicamente datos faltantes -> pago de invitado -> entrega/descarga. El visitante siempre puede volver o salir antes de pagar. Compra pendiente, rechazada o cancelada no equivale a cobro aprobado.

## 5. Trabajo por fases
1. Fijar oferta y navegación: catálogo central de dos productos, precios editables desde una fuente; CTA contextual y sección premium; conservar v5 y probar escritorio/móvil.
2. Motor de informes: integrar efemérides con licencia compatible, cálculo de fecha/hora/lugar, huso horario histórico y casas; detectar hora desconocida y no inventar ascendente/casas. Comparar resultados contra referencias de cálculo, revisar licencia y cobertura. Crear dos plantillas originales con salidas PDF reproducibles; vista previa con datos reales, muestra ficticia separada; interpretación por reglas declarada.
3. Contenidos de retorno: carta diaria, calendario lunar, lectura semanal. Generación local de textos por signo, calendario y enlace directo; incluir fecha y evitar duplicados. Desarrollar por módulos, no modificar la portada aprobada.
4. Pasarela de pagos (siguiente diseño): evaluar alternativas adecuadas al vendedor argentino y al público internacional, sus costos y monedas, y definir una tienda sin carrito. Backend mínimo: crear orden con ID, producto y precio validados por servidor, proveedor alojado, confirmación de pago firmada/verificada por servidor, idempotencia, entrega únicamente tras aprobación, recuperación de descarga, manejo de cancelación/reembolso. No confiar en parámetros del navegador ni incrustar claves privadas. Mantener modo sandbox hasta que se pruebe y autorice la activación.
5. Lanzamiento y medición: incorporar consentimientos/privacidad, términos y atención al cliente; prueba completa de orden, pago, entrega y recuperación. No cobrar antes de que ambos informes prometidos funcionen. No publicar ni activar producción sin decisión explícita.
6. Difusión: reutilizar motor de contenidos de Instagram una vez disponible el embudo; contenido diario/semana y enlaces específicos por signo/experiencia. No sacrificar calidad ni enviar spam.

## 6. Medición
Registrar eventos sin datos sensibles de nacimiento ni preguntas personales: entrada por campaña, inicio y fin de experiencia, clic premium, inicio de pago, pago confirmado por servidor, entrega y reembolso. Medir conversión de visita a compra, abandono de pago, ingreso neto por 100 visitas y proporción de compras por producto. No usar una tasa de conversión inventada. Comparar precios por períodos/grupos coherentes cuando exista tráfico suficiente; elegir por ingreso neto, no solo clics.

## 7. Criterios de aceptación
- El estilo v5 queda intacto; pasan las 56 comprobaciones existentes aplicables y las nuevas regresiones.
- Las dos ofertas son comprensibles desde el inicio y después de una experiencia gratuita; no hay CTAs duplicados dominantes ni obstáculos para usar lo gratuito.
- Informes correctos y descargables para los datos de prueba; mensajes claros si faltan datos o no se puede calcular.
- Un pago en sandbox confirmado produce exactamente una orden y acceso al informe correspondiente; uno fallido/cancelado no entrega nada; recargar no vuelve a cobrar.
- Compra cómoda en móvil, sin exigir creación de cuenta y con precio final visible.
- Se conserva respaldo de v5 y fuentes versionadas; cada etapa queda validada antes de sustituir la versión activa.
