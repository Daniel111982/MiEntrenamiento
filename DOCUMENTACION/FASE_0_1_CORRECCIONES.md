# FASE 0.1 — Correcciones previas a la ampliación de nutrición

**Fecha:** 2026-11-23
**Estado:** completada. **Se detiene aquí a la espera de validación. No se ha iniciado la Fase 1.**
**Alcance:** corregir la coherencia de cálculo detectada en la Fase 0 e investigar (sin modificar) los 403, los duplicados, la cobertura de datos y la integración del asistente.
**Commit de partida:** `53bacb1bf31e430c0c11f64c77787194b7a964d9` (`53bacb1`, v2.17).
**Copia de seguridad previa:** `.tmp/fase0-1-backup-20261123-123450` (61 archivos, 7,62 MB, fuera del control de versiones).
**Restricción cumplida:** no se han ejecutado migraciones, no se han tocado tablas ni políticas RLS, no se han importado ni borrado productos, no se han modificado módulos de entrenamiento y se conserva la arquitectura JS nativa con módulos ES6 (sin npm, frameworks ni compilación).

---

## 1. Archivos creados

| Archivo | Contenido |
| --- | --- |
| `DOCUMENTACION/FASE_0_1_CORRECCIONES.md` | Este informe. |
| `.tmp/fase0-1-prueba-coherencia.js` | Arnés de prueba local, fuera del control de versiones. Ejecuta las funciones reales de `app.js` y `coach.js` sobre un estado mínimo; no escribe en la app ni en Supabase. |
| `.tmp/fase0-1-backup-20261123-123450/` | Copia de seguridad creada **antes** de cualquier edición (61 archivos, 7,62 MB). |

## 2. Archivos modificados

| Archivo | Motivo |
| --- | --- |
| `js/alimentos.js` | Única fuente de cálculo nutricional: nueva lógica compartida e import de `CLAVES_MICROS` desde `escaner.js`. |
| `js/app.js` | Diario, resumen, informes y rutas `nutricion/*` pasan a usar la función compartida; se eliminan las implementaciones locales duplicadas. |
| `js/coach.js` | `consumoDelDia()` usa la función compartida, conserva precisión y añade fibra y micros; el redondeo queda solo en presentación. |
| `sw.js` | `VERSION` de `dantal-v6.0` a `dantal-v6.1` porque tres módulos precacheados cambiaron. |
| `index.html` | `js/app.js?v=6.0` → `js/app.js?v=6.1`. El CSS no cambió y conserva `?v=6.0`. |
| `README.md` | Ajuste de la nota de versiones para reflejar la caché `dantal-v6.1`. |

No se han modificado datos, migraciones, SQL, credenciales, módulos de entrenamiento ni archivos de `supabase/`.

## 3. Funciones nuevas

Exportadas desde `js/alimentos.js`:

| Función | Responsabilidad |
| --- | --- |
| `entradaNutrientes(entrada)` | Interpreta cualquier entrada del diario (producto con `macros100`, receta con ingredientes propios, receta de biblioteca o alimento del catálogo) y devuelve `{ macros, micros }`. |
| `macrosEntrada(entrada)` | Envoltorio de `entradaNutrientes().macros`, compatible con la firma anterior. |
| `microsEntrada(entrada)` | Micronutrientes declarados, escalados por ración; ignora claves desconocidas. |
| `sumarMicros(lista)` | Suma de micros con las mismas claves que `CLAVES_MICROS`. |
| `consumoNutrientes(entradas)` | Agregado de macros y micros de un conjunto de entradas. |
| `hayMicros(m)` | Comprobación compartida (antes duplicada en `app.js`). |

Funciones internas no exportadas: `escalarMicros()` y `microsDeAlimento()`.

## 4. Funciones existentes modificadas

| Función | Cambio |
| --- | --- |
| `macrosEntrada()` (`app.js`) | Eliminada; ahora se importa desde `alimentos.js`. Misma firma y mismo significado. |
| `macrosEntradaCoach()` (`coach.js`) | Eliminada; alias del import `macrosEntrada as macrosEntradaCoach`. Antes omitía fibra y redondeaba distinto. |
| `consumoDelDia()` (`coach.js`) | Devuelve macros sin redondear, `fibra` y `micros`; mantiene `vasos` y `comidas`. |
| `resumenParaIA()` (`coach.js`) | La línea de consumo real incluye fibra y una línea opcional de micronutrientes declarados; redondea solo al formatear. |
| `responder()` (`coach.js`, rama nutrición) | Muestra la fibra del dato real y usa el mismo redondeo de presentación. |
| `informeNutriActual()` (`app.js`) | Pasa `macrosEntrada` y `microsEntrada` importados a `informeNutricional()`. |
| `microsComida()` / `microsDia()` (`app.js`) | Siguen en `app.js` (presentación del diario) pero consumen `microsEntrada()` compartida. |

`menu.js` y `informe-nutricion.js` no tenían lógica de cálculo duplicada: ya delegaban en `macrosDe`, `sumarMacros`, `resumenReceta` o en funciones inyectadas; no ha hecho falta tocarlos.

## 5. Cambios de base de datos

**Ninguno.** No se ha ejecutado DDL, DML, `GRANT`, `REVOKE` ni modificación de RLS. Los únicos accesos a Supabase fueron sondeos REST de **solo lectura** con la clave local `sb_secret_*` desde el entorno de desarrollo (nunca desde el frontend) para diagnosticar los 403. No se ha escrito en producción.

## 6. Migraciones necesarias

**Ninguna ejecutada ni necesaria para esta fase.** La propuesta de migración de la Fase 0 sigue pendiente y fuera de alcance.

### SQL mínimo propuesto para los 403 (NO EJECUTADO)

Solo si se decide que una tarea administrativa de servidor necesita leer estas tablas con `service_role`:

```sql
-- Ámbito: servidor. Ejecutar solo tras revisión y con justificación documentada.
grant select on public.datos to service_role;
grant select on public.perfiles to service_role;
-- Opcional, solo si existe un proceso de servidor que realmente lea avisos:
-- grant select on public.avisos to service_role;
-- No conceder ia_uso salvo auditoría expresa: no hay consumo legítimo previsto.
```

**No tocar** RLS, `anon` ni `authenticated`. `catalogos` ya funciona con `service_role` por el `grant select, insert, update` existente en `supabase/esquema-media-ejercicios.sql:49`.

## 7. Pruebas realizadas

### 7.1 Resumen de las seis tareas solicitadas

| Tarea | Resultado |
| --- | --- |
| 1. Analizar e unificar los cálculos | `macrosEntrada()` (diario) y `macrosEntradaCoach()` tenían la misma estructura para los tres tipos de entrada, pero Coach omitía `fibra` y redondeaba a enteros. Se unifican en `alimentos.js`. |
| 2. Investigar los 403 | Identificados rol, operación, tablas y permisos. Propuesta SQL mínima documentada arriba. **No ejecutada.** |
| 3. Revisar duplicados | 54 grupos de nombres normalizados repetidos, 173 filas implicadas de 563. **0 duplicados reales por EAN.** No se eliminó ni fusionó nada. |
| 4. Revisar cobertura | 26.856 productos analizados: 0 con `ingredientes`, 0 con `alergenos`, 0 con `azucares`/`saturada`/`sal`. No se inventaron datos. |
| 5. Revisar integración del asistente | `nutricion/ia` hoy solo muestra `generarInsightsDantal()`. Ya existe un único chat real (`Coach` → `coachEnviar()` → `chatear()` → Edge Function `coach-ia`). La conexión debe reutilizarlo, no crear otro asistente ni endpoint. |
| 6. Pruebas obligatorias | Repetidas las cinco funciones y añadida la comparación diario ↔ Coach. Todas pasan. |

### 7.2 Pruebas de funciones (servidor local `python -m http.server 8765`, navegador real)

| Prueba | Resultado |
| --- | --- |
| Exportaciones de `alimentos.js` | `entradaNutrientes`, `macrosEntrada`, `microsEntrada`, `consumoNutrientes`, `sumarMicros`, `hayMicros`, `macrosDe`, `buscarAlimentos`, `resumenReceta`: todas `function`. |
| `buscarAlimentos('pollo')` | `pollo-pechuga`, `off-20477455`, `off-24073875` (y más tras la sincronización de `catalogos`). |
| `buscarAlimentos('')` | 630 alimentos. |
| `buscarAlimentos('zzz-no-existe')` | 0 resultados. |
| `macrosDe(ALIMENTOS[0], 100)` | `{kcal:165, prot:31, carbs:0, grasa:3.6, fibra:0}`. |
| `macrosDe(ALIMENTOS[0], 150)` | `{kcal:247.5, prot:46.5, carbs:0, grasa:5.4, fibra:0}` (precisión decimal conservada). |
| `macrosDe(null, 100)` | Cero macros, sin excepciones. |
| `anadirEntrada()` | Tres entradas añadidas (escaneado con micros, receta, alimento del catálogo): 3 llamadas de guardado, estado actualizado correctamente. |
| `macrosDia()` | `{kcal:1065.1, prot:96.01, carbs:95.3, grasa:28.01, fibra:12.525}`. |
| `resumenReceta(RECETAS[0]).total.kcal` | 567,1. Con 2 raciones vía `entradaNutrientes()`: 1134,2. |
| Escalado de micros | 120 mg a 150 g → 180 mg; 4 mg a 150 g → 6 mg. Clave desconocida ignorada. |
| Coherencia diario ↔ Coach | `coincidenMacros = true`, `coincidenMicros = true` en los cinco nutrientes y en calcio/vitamina C. `kcal` = 1065,1 en ambos (no entero): precisión interna conservada. |
| Presentación | `resumenParaIA()` incluye fibra y la línea `Micronutrientes declarados hoy: calcio 180, vitC 6`. La línea de consumo real queda redondeada: «1065 kcal, 96 g proteína, 95 g hidratos, 28 g grasa, 13 g fibra, 3 vasos de agua (3 comidas anotadas)». `responder('qué he comido hoy')` devuelve «Nutrición para tu objetivo» con fibra en el dato real. |
| Consola del navegador | 0 mensajes y 0 errores tras recargar con `js/app.js?v=6.1`. SW sirve `dantal-v6.1`. Título y módulos cargan correctamente. |

### 7.3 Sondeos de solo lectura sobre Supabase

`GET /rest/v1/<tabla>?select=*&limit=1` con `apikey: sb_secret_*` y `Authorization: Bearer sb_secret_*`:

| Tabla | HTTP | Detalle |
| --- | --- | --- |
| `datos` | 403 | `42501`, `permission denied for table datos`, sugiere `GRANT SELECT ON public.datos TO service_role;` |
| `perfiles` | 403 | Igual, sobre `perfiles`. |
| `avisos` | 403 | Igual, sobre `avisos`. |
| `ia_uso` | 403 | Igual, sobre `ia_uso`. |
| `catalogos` | 206 | Acceso concedido explícitamente en `esquema-media-ejercicios.sql:49`. |

## 8. Errores detectados

### 8.1 Desvío diario ↔ Coach (corregido)

El Coach redondeaba cada macro a enteros en `consumoDelDia()` y no incluía fibra ni micronutrientes. Ya no hay doble implementación: ambos consumen `alimentos.js`. Queda pendiente la comprobación manual en la interfaz real (apartado 10).

### 8.2 Errores 403 de `sb_secret_*` (investigados, no modificados)

- **Rol:** `service_role` (clave `sb_secret_*`, usada únicamente en sondeos locales; nunca incluida en el frontend).
- **Operación:** lectura REST `GET /rest/v1/<tabla>?select=*&limit=1` con `apikey` y `Authorization: Bearer`.
- **Tablas afectadas:** `datos`, `perfiles`, `avisos`, `ia_uso`. `catalogos` funciona.
- **Permisos necesarios:** `SELECT` de tabla para `service_role` en las tablas que una tarea de servidor vaya a leer.
- **¿Debe hacerse con esa clave? No en el flujo normal.** La app usa la clave pública con RLS y el Edge Function `coach-ia` usa el JWT del usuario más la clave `anon` (ver `supabase/functions/coach-ia/index.ts:82-102`). La clave de servicio solo tiene sentido en procesos administrativos de servidor. La propuesta SQL del apartado 6 no se ejecutó.

### 8.3 Duplicados del catálogo (clasificados, no eliminados)

Muestra analizada: 563 filas globales de `catalogos`, con `id`, `ean`, `marca`, `origen` y `datos`.

| Clasificación | Grupos | Criterio |
| --- | ---: | --- |
| Duplicados reales | 0 | Ningún EAN repetido entre las filas analizadas. |
| Variantes del mismo producto | 28 | Mismo nombre normalizado, EAN distintos y una sola marca (o variante de marca). |
| Productos distintos con nombres similares | 26 | EAN distintos y marcas diferentes. |

Ejemplos: `aceite girasol` (Alteza / Condis, EAN `8480024002617` y `8426765110129`), `arroz con leche`, `100% integral`. **No se eliminó ni fusionó ningún registro.** La muestra queda en `%TEMP%\dantal-catalogos-alimentos.json` para reproducir el análisis.

### 8.4 Cobertura de ingredientes y alérgenos (26.856 productos)

| Métrica | Resultado |
| --- | ---: |
| Con `ingredientes` | 0 |
| Sin `ingredientes` | 26.856 |
| Con `alergenos` | 0 |
| Sin `alergenos` | 26.856 |
| Sin macros básicas (`kcal`, `prot`, `carbs`, `grasa`, `fibra`) o con `kcal <= 0` | 0 |
| Con `azucares`, `saturada` o `sal` | 0 (campos inexistentes en el archivo) |
| `prot` declarado como 0 | 1.494 |
| `carbs` declarado como 0 | 1.619 |
| `grasa` declarado como 0 | 2.738 |
| `fibra` declarado como 0 | 18.761 |

Campos disponibles: `id, ean, nombre, marca, cat, kcal, prot, carbs, grasa, fibra, porcion, origen`.
**Un campo vacío o a cero no se interpreta como ausencia confirmada de alérgenos ni de nutrientes.** No se han inventado valores.

### 8.5 Integración del asistente (propuesta, no implementada)

Hoy `#nutricion/ia` → `nutricionIA()` (`js/app.js:2684`) llama solo a `generarInsightsDantal(estado, metas, consumo)` y pinta avisos estáticos. El chat real ya existe: `coachEnviar()` (`js/app.js:1375`) construye `coachContexto()` → `resumenParaIA(ctx)` y llama a `chatear()` (`js/llm.js:207`), que decide entre clave propia, Edge Function `coach-ia` (si hay sesión) y motor local.

Integración propuesta sin duplicar nada:

1. Añadir en `nutricionIA()` un enlace/botón «Preguntar al coach» que navegue a `#coach` con una pregunta sugerida (por ejemplo, usando el mecanismo ya existente de chips de `coach()`).
2. Si se quiere contexto nutricional ampliado, pasar `extras` a `coachContexto(extras)` desde la ruta de nutrición; `construirContextoCoach()` ya incluye `consumoHoy` con macros, fibra, micros y vasos reales.
3. Reutilizar `resumenParaIA()` como `contexto` de `chatear()`. No crear otro prompt de sistema, otro asistente ni otro endpoint.
4. Mantener la distinción Dato real vs. Estimación y el aviso de no consejo médico.

Esto queda para Fase 1 o posterior, previa validación de esta fase.

## 9. Riesgos pendientes

1. **Caché PWA:** se ha subido a `dantal-v6.1`; conviene verificar en un dispositivo real que el service worker sustituye `dantal-v6.0` y que la app abre sin conexión.
2. **Presentación del Coach:** los números mostrados cambian respecto a v2.17 (fibra visible y redondeo uniforme). Puede alterar respuestas esperadas en pruebas de texto; es el cambio buscado, pero requiere validación visual.
3. **Micronutrientes:** solo se muestran los declarados explícitamente por la etiqueta. Como el catálogo comercial no trae `ingredientes` ni `alergenos`, no se puede informar de alérgenos; no debe interpretarse como «sin alérgenos».
4. **Datos a cero:** 18.761 productos con `fibra: 0` y miles con otras macros a 0; pueden ser valores declarados o ausencia de dato. No se han alterado.
5. **Duplicados:** 54 grupos con nombres repetidos siguen en el catálogo. Fusionarlos podría perder información de marca/origen; se recomienda revisión semántica antes de cualquier cambio.
6. **403 de `service_role`:** siguen presentes. No afectan al funcionamiento actual (app con RLS y Edge Function con JWT), pero bloquearían futuras tareas administrativas de servidor. Cualquier `GRANT` debe decidirse y ejecutarse en el servidor, nunca desde frontend.
7. **IA:** `nutricion/ia` todavía no es conversacional; la integración propuesta no está implementada.
8. **Sin commit:** estos cambios están en el árbol de trabajo; no se ha creado una versión nueva ni `commit`. La copia de seguridad permite revertir.

## 10. Instrucciones para validar manualmente

1. Comprobar que `git status --short` muestra `M js/alimentos.js`, `M js/app.js`, `M js/coach.js`, `M sw.js`, `M index.html`, `M README.md` y `?? DOCUMENTACION/`.
2. Verificar que `.tmp/fase0-1-backup-20261123-123450` contiene 61 archivos y se puede abrir.
3. Servir la carpeta con `python -m http.server 8765 --bind 127.0.0.1` y abrir `http://127.0.0.1:8765/index.html`; confirmar que no hay errores en la consola y que el module script apunta a `js/app.js?v=6.1`.
4. En `#nutricion`: registrar una entrada de prueba (producto, receta y alimento del catálogo), comprobar que el diario, el resumen, el informe semanal y el menú muestran los mismos valores, y borrar la entrada de prueba. **No hacerlo en la cuenta de producción.**
5. En `#coach`, preguntar «¿qué he comido hoy?» y confirmar que aparece la fibra y que los números coinciden con el diario (redondeados a enteros solo en el texto).
6. Repetir en consola: `const m = await import('./js/alimentos.js'); m.buscarAlimentos('pollo'); m.macrosDe(m.ALIMENTOS[0], 100); m.resumenReceta(m.RECETAS[0]).total;` y comparar con los valores del apartado 7.2.
7. Repetir el arnés de coherencia con `import('/.tmp/fase0-1-prueba-coherencia.js').then(x => x.ejecutar())`; `coincidenMacros` y `coincidenMicros` deben ser `true`.
8. Comprobar en Application → Service Workers que la caché activa es `dantal-v6.1` y que la app abre sin conexión.
9. **No ejecutar** el SQL del apartado 6 sin una decisión explícita. Revisar en Supabase que RLS sigue igual y que `anon` no tiene permisos de tabla.
10. Validar este informe y autorizar (o no) el inicio de la Fase 1. **No se ha comenzado la Fase 1.**

**Estado final de la Fase 0.1:** completada y detenida a la espera de validación.
