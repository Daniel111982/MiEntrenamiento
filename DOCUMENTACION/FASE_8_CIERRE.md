# FASE 8 · Cierre del análisis nutricional por fotografía

**Fecha:** 27/11/2026 · **Versión de caché:** `dantal-v8.9` (anterior: `dantal-v8.8`, FASE 7).

## 1. Estado real del reconocimiento visual

**El reconocimiento visual real NO está completado.** El contrato actual de
`coach-ia` y `llm.js` transporta únicamente texto (`parts:[{text}]`, máximo
12 mensajes, 4000 caracteres por mensaje y 6000 de contexto). No hay visión,
upload ni storage en el navegador ni en la Edge Function. No se ha modificado
Supabase, SQL, RLS, `.env`, migraciones ni sincronización en nube.

Por tanto **no se ha simulado ninguna identificación de alimentos**: no se
envía la imagen a ningún servicio, no se usa una respuesta IA falsa y la
pantalla de análisis informa de la limitación antes de permitir el registro
manual. La interfaz, la validación, la corrección, el cálculo y la integración
con el Diario sí quedan operativos y probados.

## 2. Funcionalidades implementadas

- Cámara con `getUserMedia` **solo al pulsar** el botón, cierre de tracks al
  capturar, repetir, descartar, cancelar, cerrar o guardar.
- Galería mediante `input type="file"`; validación de formato (JPG/PNG/WebP),
  tamaño (≤ 12 MB) y compresión temporal a 1400 px / JPEG 0,82.
- Previsualización con repetir, descartar y autorización expresa previa a
  cualquier envío externo. Aviso de "sin conexión" sin resultados ficticios.
- Pantalla editable: cambiar o añadir alimentos del catálogo, quitar
  incorrectos, gramos o porción orientativa (50/100/150/200 g), confianza
  (alta / probable / no verificable), cantidad (estimada / confirmada),
  preparación e ingredientes no visibles. Totales recalculados en cada cambio.
- Guardado expresso tras confirmación, en `desayuno`, `comida`, `snack`
  (merienda) o `cena`, con `origen: 'analisis_fotografico'`, `id` y `fuente`
  del catálogo, `macros100`/`micros100`, `snapshot` autocontenido y
  `analisisId` idempotente que evita duplicados. Nada se escribe antes de
  confirmar.
- La foto solo vive en memoria (blob + object URL): nunca en `localStorage`,
  IndexedDB ni como recurso cacheado. No se incluye en errores ni telemetría.

## 3. Archivos

| Archivo | Cambio |
|---|---|
| `js/foto-comida.js` | **Nuevo.** Módulo de cámara/galería, validación, compresión, edición y entry del Diario. Solo calcula con `alimentos.js`. |
| `js/app.js` | Importa y configura el módulo con el mismo `modal`, `toast`, `render`, `anadirEntrada` y catálogo. Botón en Nutrición y en cada comida; caso `fotoComidaAbrir`. |
| `css/estilos.css` | Estilos `.fc-*` del flujo, sin dependencias nuevas. |
| `sw.js` | `dantal-v8.9` y `./js/foto-comida.js` en la precarga atómica (53 archivos). |
| `index.html` | Versionado `?v=8.9` en CSS y `app.js`. |
| `DOCUMENTACION/FASE_8_CIERRE.md` | **Nuevo.** Este documento. |

No se han tocado `js/alimentos.js`, `js/hsn-catalogo.js`, `js/coach.js`,
`js/contexto-ia.js`, `js/llm.js`, catálogos USDA/OpenFoodFacts, suplementos,
snapshots antiguos, informes de FASE 5 ni la coherencia offline de FASE 6.
Tampoco el cuestionario, las calculadoras ni los objetivos (FASE 9).

## 4. Pruebas

Arnés aislado: `cdp_f8.py` + `probar_f8.py` (perfil de Chrome propio,
`--use-fake-device-for-media-stream`, datos y Diario sintéticos). Resultado:
`resultado_f8.json` con **30/30 OK** y `errores: {"js": [], "red": []}`.
Las 30 comprobaciones cubren cámara, galería, previsualización, imágenes
inválidas y grandes, permisos, cámara ausente, conexión, identificación
desconocida, gramos desconocidos, correcciones, recálculo, datos no
disponibles, confirmación, snapshot, comidas del Diario, duplicados, informes,
liberación de object URLs, offline, Coach IA, cancelación, reintento, platos
mezclados, ingredientes ocultos, privacidad y registros anteriores.

Clasificación: interfaz, cálculo, persistencia e integración. **Ninguna prueba
de IA utilizó una respuesta simulada**: el único servicio externo simulado fue
la autenticación de Supabase para poder abrir la app en el perfil de pruebas;
`coach-ia` se hizo fallar a propósito para garantizar que no se envía imagen.
Los dispositivos de cámara son falsos y los datos del Diario son inventados.

**PENDIENTE (no marcado como superado):** prueba real del servicio de IA con
visión por ordenador. Requiere ampliar el contrato de `coach-ia` con contenido
multimodal autorizado por el backend; hasta entonces no existe reconocimiento
visual funcional.

## 5. Limitaciones y dependencia concreta de backend

- La app identifica alimentos **manualmente**; no propone automáticamente.
- Ingredientes ocultos y preparación se conservan como texto declarado por el
  usuario; no se deducen de la imagen.
- Los nutrientes no declarados se muestran como «—» y se listan como no
  disponibles, nunca como cero.
- Dependencia pendiente: contrato multimodal en `supabase/functions/coach-ia`
  ( mensajes con parte de imagen), límite/coste revisado y autorización de
  backend. Sin eso, el paso «Analizar con IA» no puede completarse.
