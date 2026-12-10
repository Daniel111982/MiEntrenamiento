# DANTAL — FASE 9 · PARTE 5/5 — Integración final, validación funcional y cierre

**Fecha:** 27/11/2026 · **Versión de caché:** `dantal-v9.4` (anterior: `dantal-v9.3`, PARTE 4) · **Versión de app:** `2.21` (anterior: `2.20`).

**Alcance:** cierre de la Fase 9. Se valida el recorrido completo del usuario con los módulos ya entregados, sin reconstruir las Partes 1 a 4, sin modelos paralelos y sin cambiar las fuentes de datos existentes. La petición recibida estaba cortada en el último renglón («Compat»); se interpreta como compatibilidad/offline y persistencia, según la intención inequívoca del apartado 4, sin volver a pedirla.

## Decisiones de cierre

- `js/calculadoras.js` sigue siendo el único motor de energía, objetivos, repeticiones y fuerza; `js/evolucion.js`, el único motor de series, medias y tendencias; `js/adaptacion.js`, el único módulo de análisis, propuestas, decisiones y recordatorios. Ninguno se ha reescrito.
- `estado.nutricion.objetivos`, `estado.medidas`, `estado.comidas`, `estado.actividad`, `estado.historial`, `estado.nutricion.adaptacion` y `estado.ajustes.recordatoriosCorporales` conservan su papel de fuentes únicas. No se han añadido claves globales ni stores nuevos.
- El Coach IA mantiene su contrato: `resumenParaIA()` sigue recibiendo solo las dos líneas de contexto de la PARTE 4. No hay segundo chatbot, prompt nuevo ni endpoint.
- Backend: **ningún cambio**. Supabase, SQL, RLS, Edge Functions, `.env` y sincronización en nube quedan intactos. La sincronización futura del historial y los recordatorios entre dispositivos queda identificada como pendiente, pero **no se ha ejecutado**.
- No se han tocado los catálogos ni el módulo fotográfico (`js/alimentos.js`, `js/hsn-catalogo.js`, `js/foto-comida.js`). Sin dependencias, npm, compilación, commits ni push.

## Recorrido completo verificado

1. **Cuestionario:** perfil nuevo inicial; se calculan TMB y TDEE y se abre la revisión de objetivos con criterios y resultados.
2. **Cálculo inicial:** TMB `1699` kcal/día y objetivo calculado desde el mismo perfil; el desglose separa TMB, NEAT, ejercicio y TEF sin duplicar gasto.
3. **Revisión y aceptación:** la propuesta explica qué se calcula; al aceptar se guarda con origen `aceptado` en `estado.nutricion.objetivos`.
4. **Calculadoras:** energía, nutrición, fuerza, repeticiones y volumen se usan de forma individual y recuperan el perfil/objetivo ya guardado. No se recalculan sobre un perfil distinto.
5. **Medidas:** peso rápido y composición corporal; `medido`, `estimado` y `desconocido` permanecen diferenciados y los campos no medidos no se convierten en cero.
6. **Evolución:** puntos reales, línea de tendencia y leyenda; la serie omite datos desconocidos y corta los huecos largos.
7. **Adaptación:** con historia suficiente y coherente se genera una propuesta con situación, datos analizados, periodo, tendencia, objetivos actuales/propuestos, motivo y limitaciones. Si hay señales contradictorias, datos insuficientes u objetivos manuales, **no se propone nada**.
8. **Decisiones:** rechazar no toca los objetivos; posponer deja la decisión registrada y permite decidir después; aceptar aplica los valores por la integración de la PARTE 2 con origen `aceptado`, nunca `manual`.
9. **Integración:** el histórico conserva cada evento con fecha y motivos; volver a automático limpia los manuales sin borrar el histórico; el objetivo aceptado sigue siendo recalculable por el motor existente.
10. **Recordatorios:** cuatro tipos configurables con frecuencia semanal/quincenal/mensual. Solo avisan cuando son debidos, respetan el permiso del navegador y no repiten el mismo aviso en el periodo. Si el último peso es de hoy, no se emite un aviso falso.

No se han detectado pasos desconectados, duplicidades ni datos que desaparezcan entre pantallas.

## Integración de datos comprobada

- Coherencia cuestionario → perfil → calculadoras → objetivos: el mismo sexo, edad, altura y peso alimentan TMB, TDEE y macros.
- Coherencia peso → evolución → adaptación: el último registro alimenta `ultimoPeso()`, las medias y la tendencia; la adaptación solo lee ese resumen.
- Coherencia ingesta → objetivos → propuestas: los días con comidas cuentan; los días sin registros son desconocidos, nunca `0 kcal`.
- Orígenes `medido` / `estimado` / `desconocido` intactos después de recargas y de pasar por todas las vistas.
- Objetivos manuales conservados y protegidos; histórico de decisiones conservado tras cerrar y abrir.
- NEAT, ejercicio y gasto energético sin doble conteo: `actividad = neat + ejercicio` y `tdee = tmb + actividad + tef`.
- Persistencia final verificada en `localStorage` del perfil activo tras recargas reales y tras recarga sin red.

## Experiencia de usuario comprobada

Rutas revisadas: centro de calculadoras, energía, nutrición, fuerza/repeticiones, seguimiento de medidas, evolución, objetivos, adaptación y recordatorios. Todas responden desde la navegación y ninguna deja un callejón sin salida.

- Botones, formularios y validaciones: peso negativo y fecha futura rechazados sin guardar; estados vacíos claros; mensajes explicativos cuando faltan datos o hay contradicciones.
- Móvil (390 × 844) y escritorio: sin desbordamiento horizontal en las vistas clave y con los controles accesibles al volver de móvil a escritorio.
- No ha sido necesario rediseñar ninguna vista: no se encontraron fallos funcionales o visuales reales en la integración.

## Offline, caché y persistencia

- Service worker `dantal-v9.4` con precarga atómica de los cinco bloques, incluidos `calculadoras.js`, `evolucion.js` y `adaptacion.js`.
- `index.html` sirve CSS y `app.js` con `?v=9.4`; la caché `dantal-v9.4` contiene 57 entradas.
- Recarga real con red desactivada mediante emulación de red: cargan adaptación, evolución y recordatorios, y el histórico sigue completo.
- La app sigue funcionando sin npm, servidor propio ni conexión externa; los datos permanecen en el dispositivo.

## Archivos modificados en esta parte

| Archivo | Cambio |
| --- | --- |
| `js/app.js` | `APP_VERSION = '2.21'`. Sin cambios funcionales. |
| `sw.js` | Caché `dantal-v9.4`. Sin cambios funcionales. |
| `index.html` | Versionado `?v=9.4` en CSS y `app.js`. |
| `DOCUMENTACION/FASE_9_PARTE_5.md` | **Nuevo.** Este cierre. |

Arnés de validación: `probar_f9_p5.py` (perfil de Chrome propio, UID sintético `…0095`, sin red externa ni datos personales). Los arneses P2, P3 y P4 se actualizaron a las expectativas `9.4`.

Durante la validación aparecieron tres fallos intermedios que se diagnosticaron como **supuestos incorrectos del arnés**, no como defectos de la app: el estado vacío se leía desde un párrafo oculto de un `<details>`; la historia sintética tenía un salto de masa muscular que la app clasificó correctamente como contradictoria; y se esperaba un aviso de peso cuando el último registro era de hoy. Se corrigieron los datos/aserciones del arnés y el flujo pasó íntegro. No hizo falta cambiar lógica de aplicación.

## Pruebas ejecutadas

| Arnés | Resultado |
| --- | --- |
| `probar_f9_p1.py` | **40/40 OK** · `errores: {"js": [], "red": []}` |
| `probar_f9_p2.py` | **34/34 OK** · `errores: {"js": [], "red": []}` |
| `probar_f9_p3.py` | **41/41 OK** · `errores: {"js": [], "red": []}` |
| `probar_f9_p4.py` | **40/40 OK** · `errores: {"js": [], "red": []}` |
| `probar_f9_p5.py` | **40/40 OK** · `errores: {"js": [], "red": []}` |

**Total Fase 9: 195/195 pruebas superadas.** Resultado detallado de cierre en `resultado_f9_p5.json`.

Las regresiones se ejecutaron en secuencial para evitar interferencia del servidor local. La cobertura P5 incluye los diez pasos del flujo, las siete comprobaciones de integración, navegación, validaciones, offline real, móvil/escritorio, persistencia final y ausencia de errores JS/de red.

## Estado final

FASE 9 cerrada en su totalidad: 5 de 5 partes entregadas, 195/195 pruebas en verde y sin errores JS ni de red. La integración es estable, respeta las fuentes únicas de datos, no altera el contrato del Coach IA ni el backend, y funciona offline. No queda ningún problema funcional pendiente dentro de la Fase 9; la única tarea futura identificada, fuera de este alcance, es la sincronización en nube del historial de adaptaciones y recordatorios.
