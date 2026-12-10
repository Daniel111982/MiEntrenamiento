# DANTAL — FASE 9 · PARTE 4/5 — Adaptación inteligente y recordatorios

**Fecha:** 27/11/2026 · **Versión de caché:** `dantal-v9.3` (anterior: `dantal-v9.2`, PARTE 3) · **Versión de app:** `2.20` (anterior: `2.19`).

**Alcance:** se añade adaptación inteligente de objetivos y recordatorios sobre los datos reales que ya genera la app. **No se reconstruye** la PARTE 1 ni la PARTE 2, no se cambian sus cálculos, no se toca la PARTE 3 y **no se inicia la PARTE 5**. La petición recibida llegaba cortada en el último renglón del apartado 11; se ha interpretado según la intención inequívoca del apartado 9 sin volver a pedirla.

## Decisiones de alcance

- `js/calculadoras.js` y `js/evolucion.js` siguen siendo los únicos motores de energía/objetivos y de series/medias/tendencias. No se han movido ni reescrito. `calcularAdaptacion()` sigue en `js/app.js` y se **reutiliza**: el módulo nuevo solo decide si su resultado es suficiente y seguro.
- `estado.nutricion.objetivos` sigue siendo la **única** persistencia de objetivos. Al aceptar una propuesta se escribe por la integración de la PARTE 2 con origen `aceptado`, nunca `manual`. Los valores fijados a mano impiden generar propuestas nuevas.
- `estado.medidas` sigue siendo la única fuente de peso y medidas. La PARTE 4 consume `resumenEvolucion()` y no crea otro array de mediciones.
- Nueva persistencia **dentro del mismo registro por usuario**, sin claves globales nuevas: `estado.nutricion.adaptacion` (historial y último análisis) y `estado.ajustes.recordatoriosCorporales` / `avisadoAdaptacion` (configuración y control de avisos). Perfiles antiguos se normalizan al cargar.
- No se inventan datos: los días sin comidas son desconocidos, nunca `0 kcal`; los huecos entre pesajes no se rellenan; los registros anómalos se explican y no se usan en la lectura; la falta de registros no se interpreta como falta de progreso.
- No se cambia automáticamente ningún objetivo ni rutina: toda propuesta requiere una decisión explícita. La actividad y las sesiones programadas/realizadas son contexto; `estado.actividad.calorias` no se suma al TDEE y no hay doble conteo de NEAT o entrenamiento.

## Funcionalidades implementadas

### Módulo puro (`js/adaptacion.js`, nuevo)

No toca `localStorage`, no lee DOM y no crea un modelo paralelo. Recibe los datos ya leídos por `app.js`.

- `analizarEvolucion()`: combina `resumenEvolucion()` (último peso, origen medido/estimado, medias y tendencia semanales, comparaciones y medidas por campo) con ingesta real, actividad, sesiones programadas frente a realizadas, cambios recientes de perfil/objetivos, anomalías y huecos. Clasifica en `descendente`, `ascendente`, `estable`, `insuficiente` o `contradictoria`, calcula ritmo y devuelve el periodo y las limitaciones. Solo marca `suficiente` cuando hay lectura fiable y no contradictoria; nunca decide por una sola medición.
- `crearPropuesta()`: exige análisis suficiente **y** ajuste suficiente; bloquea objetivos manuales; usa `propuestaNutricionInicial()` y `aplicarObjetivosNutricion()` con el ajuste gradual de `calcularAdaptacion()` para recalcular calorías, proteínas, grasas e hidratos. Incluye situación, datos analizados, periodo, tendencia, objetivos actuales y propuestos, motivo, limitaciones, valores y origen. Si el cambio no es real o ya existe la misma huella, no la crea.
- `huellaPropuesta()` / `yaRegistrada()`: huella estable por periodo, señal y resultado; evita propuestas duplicadas sin depender de la hora ni del orden del historial.
- `decidir()`: registra `aceptada`, `rechazada` o `pospuesta` como evento con fecha, motivo y objetivos anteriores/propuestos. Posponer permite volver a decidir; rechazar es definitivo. El contenido original de la propuesta nunca se sobrescribe.
- `proximosRecordatorios()`: cuatro tipos (`peso`, `medidas`, `objetivos`, `evolucion`) con frecuencia `semanal`, `quincenal` o `mensual`. Calcula solo los avisos debidos, como máximo uno por periodo y tipo, sin repetir el mismo aviso y sin exigir registros diarios.
- `contextoParaCoach()`: resumen opcional con tendencia, número de pendientes y propuestas recientes, usando solo datos ya calculados.
- Constantes exportadas: `DECISIONES`, `TIPOS_RECORDATORIO`, `FRECUENCIAS_RECORDATORIO`, `ETIQUETAS_RECORDATORIO`.

### Integración y UI (`js/app.js`)

- Import del módulo, `APP_VERSION = '2.20'`, defaults y normalización defensiva de `adaptacion` y recordatorios.
- Generación de análisis y propuestas con los datos reales del estado: `generarAnalisisAdaptacion()`, `contextoAdaptacion()`, `generarPropuestaAdaptacion()` y `decidirAdaptacion()`.
- Ruta `#nutricion/adaptacion`, enlace en la subnavegación de Nutrición y acceso desde «Objetivos». La vista muestra:
  - explicación de qué se analiza y qué nunca se hace;
  - último análisis con datos, periodo, limitaciones y si es suficiente;
  - propuestas pendientes con toda la información exigida y botones **Aceptar y aplicar / Rechazar / Posponer**;
  - sección de propuestas **pospuestas** con botones para decidirlas más tarde;
  - histórico desplegable con cada decisión, fechas, motivos y objetivos anteriores/propuestos.
- Al aceptar se usa la vía de la PARTE 2: `estado.nutricion.objetivos` con origen `aceptado`, `aceptadoEn` y `grasaPct`; se limpia `kcalManual`. El objetivo aceptado sigue recalculándose desde el perfil si este cambia.
- Los objetivos manuales muestran una protección activa y bloquean nuevas propuestas con un mensaje claro.
- `js/coach.js`: **único cambio**, dos líneas dentro de `resumenParaIA()` para incluir la observación ya calculada y las propuestas pendientes. No cambia `chatear()`, no hay segundo chatbot, segundo prompt ni duplicación del contexto; el modelo no aplica nada por su cuenta.

### Recordatorios (`js/app.js`)

- En Ajustes → Recordatorios: una tarjeta nueva con los cuatro tipos, interruptor de activación y selector de frecuencia, más un botón «Comprobar avisos ahora» y el estado real del permiso.
- Reutilizan el mecanismo de notificaciones existente de la PWA (`Notification` / Service Worker). No se usa servidor externo y funcionan con la app abierta o instalada, también sin conexión.
- Si el permiso está denegado no se activa el recordatorio ni se simula que se ha avisado. Solo se marca `avisadoAdaptacion[tipo]` cuando el aviso se ha emitido realmente; cambiar la frecuencia limpia esa marca.

### Estilos y versionado

- `css/estilos.css`: estilos `.adapt-*`, chips de estado y columnas de objetivos; adaptación responsive en pantallas estrechas.
- `sw.js`: caché `dantal-v9.3`, con `./js/adaptacion.js` añadido a la precarga atómica.
- `index.html`: `?v=9.3` en CSS y `app.js`.

## Archivos modificados

| Archivo | Cambio |
| --- | --- |
| `js/adaptacion.js` | **Nuevo.** Módulo puro de análisis, propuestas, decisiones, recordatorios y contexto para Coach. |
| `js/app.js` | Import, normalizaciones, `APP_VERSION = '2.20'`, análisis/propuestas, vista `#nutricion/adaptacion`, decisiones e histórico, recordatorios corporales y `ctx.adaptacion`. |
| `js/coach.js` | Dos líneas en `resumenParaIA()`; contrato de `chatear()` intacto. |
| `css/estilos.css` | Estilos de adaptación, pospuestas y chips de decisión. |
| `sw.js` | Caché `dantal-v9.3`; precarga de `js/adaptacion.js`. |
| `index.html` | Versionado `?v=9.3`. |
| `DOCUMENTACION/FASE_9_PARTE_4.md` | **Nuevo.** Este cierre. |

**Sin tocar:** Supabase, SQL, RLS, Edge Functions, `.env`, sincronización en nube, catálogo de alimentos/recetas/suplementos, módulo de fotografía de alimentos, `js/calculadoras.js`, `js/evolucion.js`, `js/generador.js` ni módulos protegidos (`js/alimentos.js`, `js/hsn-catalogo.js`). Sin dependencias, npm, compilación, commits ni push.

## Backend y Coach IA

- Cambios de backend: **ninguno**. Si en el futuro se quiere sincronizar el historial de propuestas o los recordatorios entre dispositivos, haría falta trabajo de backend; queda **identificado como pendiente** y no se ha ejecutado.
- El Coach IA sigue siendo el mismo: motor local offline y modelo configurable previo. Solo recibe un resumen más dentro de su contexto existente; no se crean endpoints ni se modifica su contrato.

## Pruebas ejecutadas

Arnés aislado `probar_f9_p4.py` + `cdp_f9.py` (perfil de Chrome propio, datos 100 % sintéticos UID `…0094`, sin red externa ni datos personales), resultado en `resultado_f9_p4.json`:

**40/40 OK** · `errores: {"js": [], "red": []}`

Cobertura: carga del módulo; cinco clasificaciones; contradicciones por señales opuestas y cambio reciente de perfil; anomalías, huecos y peso estimado; bloqueo de manuales; propuesta completa; huella y duplicados; las tres decisiones y su histórico; recordatorios desactivados/debidos/no repetidos; contexto para Coach; ruta y UI; persistencia tras recarga; no duplicar; rechazar, posponer y aceptar después; aplicación por la PARTE 2; protección de manuales; insuficiencia sin propuesta; versionado y precarga; los cuatro recordatorios; permiso concedido y denegado; y ausencia de errores JS/de red.

Regresiones ejecutadas en secuencial para evitar interferencia del servidor local:

| Arnés | Resultado |
| --- | --- |
| `probar_f9_p1.py` | **40/40 OK** · `errores: {"js": [], "red": []}` |
| `probar_f9_p2.py` | **34/34 OK** · `errores: {"js": [], "red": []}` |
| `probar_f9_p3.py` | **41/41 OK** · `errores: {"js": [], "red": []}` |

Durante la validación se detectó y corrigió un fallo real de interfaz: las propuestas pospuestas no mostraban botones para decidirlas más tarde; ahora tienen su propia sección. También se ajustaron los arneses P2/P3 a la versión `9.3` y el arnés P4 para que una recarga sintética no fuera sobrescrita por el guardado en `pagehide`.

## Estado final

PARTE 4/5 cerrada. Las propuestas solo aparecen con datos suficientes y fiables, se explican con sus limitaciones y nunca se aplican sin consentimiento. Los recordatorios son configurables, discretos y respetan permisos y modo offline. No hay problemas funcionales pendientes dentro de esta parte.

Queda pendiente únicamente la **PARTE 5/5**, que **no se ha iniciado**; se espera su recepción expresa antes de continuar.
