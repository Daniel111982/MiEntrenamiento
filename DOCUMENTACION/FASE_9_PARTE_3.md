# DANTAL — FASE 9 · PARTE 3/5 — Seguimiento corporal, medidas y evolución

**Fecha:** 27/11/2026 · **Versión de caché:** `dantal-v9.2` (anterior: `dantal-v9.1`, PARTE 2) · **Versión de app:** `2.19` (anterior: `2.18`).

**Alcance:** se amplía el sistema de peso y medidas que ya existía en `estado.medidas`, sin reconstruir la PARTE 1 ni la PARTE 2, sin tocar sus cálculos y sin iniciar la PARTE 4. Los datos históricos quedan preparados para esa parte, pero **no se ha añadido ningún ajuste automático ni recomendación inteligente**.

## Decisiones de alcance

- `estado.medidas` sigue siendo la **única** persistencia (dentro de `mientrenamiento:u:<id>`). No se crea otra clave, otro array ni un modelo paralelo. `guardar()`, `ultimoPeso()`, `valoresMedida()`, `medidasDe()` y la navegación existente se reutilizan sin cambiar su firma.
- El campo `nota` existente pasa a ser la observación de la medición; se añade `hora` opcional. Cuando un campo no se mide se guarda `null` / origen `desconocido`, **nunca cero**.
- `MEDIDAS_CAMPOS` se amplía con masa muscular, masa grasa, hombro, gemelo y muñeca. `COMPOSICION_CAMPOS` (`grasa`, `masaMuscular`, `masaGrasa`) registra por registro si el dato es `medido`, `estimado` o `desconocido`.
- Los duplicados por fecha se detectan: se pide confirmación y solo se actualizan los campos rellenados, conservando fecha, medidas, hora y nota anteriores. El registro rápido de peso no pone a `null` las medidas no enviadas.
- Los valores fuera de rango se advierten, requieren confirmación, se guardan marcados en `anomalias` y se excluyen de series y gráficos **hasta que se corrijan**; nunca se borran automáticamente.
- `resumenEvolucion()` expone a la PARTE 4 último peso, evolución, media semanal, tendencia de varias semanas, cambios entre periodos y últimas medidas con su evolución.

## Funcionalidades implementadas

### Módulo puro (`js/evolucion.js`, nuevo)

- `fechaValida()`, `horaValida()`, `horaNormalizada()` y `hayDuplicado()`: fechas ISO reales (rechaza `2026-02-30` y fechas futuras), horas `HH:MM` opcionales y control de duplicados.
- `validarMedicion()`: convierte vacíos en dato desconocido, rechaza negativos/imposibles con error concreto y devuelve advertencias recuperables para valores anómalos o duplicados.
- `normalizarRegistros()` y `serie()`: ordenan y filtran sin mutar el original; omiten datos anómalos y respetan el origen `medido` / `estimado` / `desconocido`. Nunca rellenan un hueco con cero ni con un valor inventado.
- `conHuecos()`: detecta saltos largos entre fechas para que el gráfico corte la línea.
- `mediasPorPeriodo()`, `tendencia()` y `compararPeriodos()`: medias semanales (lunes) y mensuales naturales solo con registros existentes; tendencia con dirección y ritmo por semana; comparación de dos rangos con delta de final y de media. Sin datos devuelven `null` / `suficiente: false`, nunca cero.
- `ultimasMedidas()` y `resumenEvolucion()`: superficie única de lectura para la PARTE 4.

### Registro (`js/app.js`)

- Formulario de **peso rápido** en la vista de seguimiento: solo peso, fecha, hora y nota opcional, sin obligar a introducir medidas adicionales.
- Formulario completo con fecha, hora, notas, los doce campos del catálogo y selector de origen en los tres campos de composición corporal. Muestra el historial con chips de origen y avisos de revisión.
- Edición de registros antiguos: la fecha original queda fija y los campos no tocados se conservan. No se elimina ningún registro previo.
- Subnavegación **Registro / Evolución** y celda de acceso a «Evolución corporal» desde Seguimiento, sin duplicar la sección de medidas.

### Vista de evolución (`js/app.js`, ruta `#seguimiento/evolucion`)

- Gráfica reutilizable con selector de métrica y periodo (todo / semanal / mensual): círculos = dato medido o media del periodo, trazo discontinuo = tendencia calculada, con cortes y etiqueta «sin dato» donde no hay registros.
- Comparación de periodos, tablas de medias semanales y mensuales (solo con al menos dos registros), últimas medidas con cambio y tabla de valores por fechas.
- Toda la vista funciona con los datos ya guardados en `localStorage`, también sin conexión.

### Gráficos, estilos y versionado

- `js/graficos.js`: nueva exportación `evolucionMedidas()` dentro de la familia SVG existente, con tooltips `<title>` y leyenda que distingue dato de tendencia.
- `css/estilos.css`: estilos `.g-evo-*`, `.origen-select`, `.peso-rapido`, `.medida-chip` y `.evo-tabla`.
- `sw.js`: `dantal-v9.2`, con `./js/evolucion.js` añadido a la precarga atómica. `index.html`: `?v=9.2` en CSS y `app.js`.

## Archivos modificados

| Archivo | Cambio |
| --- | --- |
| `js/evolucion.js` | **Nuevo.** Validación, normalización, series, huecos, medias, tendencias, comparación, últimas medidas y `resumenEvolucion()`. |
| `js/app.js` | Importaciones, `APP_VERSION = '2.19'`, catálogo ampliado, `SUBNAV_CUERPO`, peso rápido, `guardarMedida()` con fusión/avisos, `puntosPorPeriodo()` delegado, `graficaMedidasHTML()`, `dibujarGraficaEvolucion()`, `segEvolucion()`, ruta y eventos. |
| `js/graficos.js` | **Nueva** exportación `evolucionMedidas()`. Sin tocar los gráficos anteriores. |
| `css/estilos.css` | Estilos de evolución, origen, peso rápido y tablas. |
| `sw.js` | Caché `dantal-v9.2`; precarga de `js/evolucion.js`. |
| `index.html` | Versionado `?v=9.2`. |
| `DOCUMENTACION/FASE_9_PARTE_3.md` | **Nuevo.** Este cierre. |

**Sin tocar:** Supabase, SQL, Edge Functions, RLS, `.env`, sincronización en nube, Coach IA, catálogos, módulo fotográfico ni módulos protegidos (`alimentos.js`, `hsn-catalogo.js`, `foto-comida.js`, `coach.js`, `llm.js`, verificados por SHA-256). Sin dependencias nuevas, sin commits y sin push.

## Pruebas ejecutadas

Arnés aislado `probar_f9_p3.py` + `cdp_f9.py` (perfil de Chrome propio, datos sintéticos UID `…0093`, sin red externa), resultado en `resultado_f9_p3.json`:

**41/41 OK** · `errores: {"js": [], "red": []}`

Cobertura: API del módulo, validación (válido, negativo, futuro, fecha imposible, hora incorrecta, desconocido ≠ cero, anómalo, duplicado), series y medias semanales/mensuales, tendencia, comparación, `resumenEvolucion()`, detección de huecos, subnavegación, compatibilidad con `ultimoPeso()`, alta rápida con hora y nota, fusión de duplicados sin borrar, registro en semana anterior, edición antigua, origen medido/estimado, campos no medidos, exclusión de anómalos, rechazo de negativo y fecha futura, persistencia tras recarga, gráfica con tendencia cortada, comparación y medias en interfaz, nutrición, regresiones de las PARTE 1 y 2, offline, versionado, huellas SHA-256 y ausencia de errores JS/de red.

Arnés de regresión `probar_f9_p1.py`, resultado en `resultado_f9_p1.json`: **40/40 OK** · `errores: {"js": [], "red": []}`.

Arnés de regresión `probar_f9_p2.py`, resultado en `resultado_f9_p2.json`: **34/34 OK** · `errores: {"js": [], "red": []}`.

Las tres baterías se ejecutaron en secuencial (perfiles y puertos Chrome distintos) para evitar interferencia del servidor local. Durante el desarrollo se detectó y corrigió un fallo real: `mediasPorPeriodo()` usaba `iso()` sin importarlo desde `js/generador.js`; quedó resuelto y verificado.

## Estado final

PARTE 3/5 cerrada. No se han detectado problemas funcionales pendientes. Las medias semanales/mensuales y las comparaciones solo aparecen cuando hay registros suficientes, y los valores anómalos requieren corrección manual: son decisiones deliberadas, no defectos.

Queda pendiente únicamente la **PARTE 4/5**, que **no se ha iniciado**; se espera su recepción expresa antes de continuar.
