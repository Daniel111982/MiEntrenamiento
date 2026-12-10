# DANTAL — FASE 9 · PARTE 2/5 — Integración de calculadoras con perfil y objetivos

**Fecha:** 27/11/2026 · **Versión de caché:** `dantal-v9.1` (anterior: `dantal-v9.0`, PARTE 1) · **Versión de app:** `2.18`.

**Alcance:** se integra `js/calculadoras.js` con el cuestionario, el perfil y los objetivos nutricionales existentes. No se reconstruye la PARTE 1, no se crea un modelo de objetivos paralelo y **no se inicia la PARTE 3**.

## Decisiones de alcance

- La PARTE 2 llegó en varios mensajes truncados (`- Inte…`, `Informa bre…`). **No se ha deducido su contenido**: solo se ha actuado sobre el texto completo y operativo. El apartado 6 («Integración y validación final») cubría lo que faltaba del apartado 5 y se ha tomado como regla de integración.
- Se ha cerrado la integración y la validación, y se detiene la FASE 9 a la espera de la PARTE 3.

## Funcionalidades implementadas

### Motor puro (`js/calculadoras.js`)

- `CAMPOS_META` y `ETIQUETAS_META`: única lista de los seis objetivos editables (`kcal`, `protG`, `grasaG`, `carbsG`, `fibraG`, `aguaMl`). La app la reutiliza para formulario, tarjetas, explicación y persistencia: no hay una segunda definición.
- `propuestaNutricionInicial()`: calcula TMB, TDEE, mantenimiento, calorías objetivo y reparto completo (proteína, grasas, hidratos, fibra, agua) con el mismo motor de la PARTE 1. Si falta peso/altura/edades o proteína, devuelve `faltan` y `propuesta: null`: **nunca inventa un cero**. Añade `kcalObjetivo` al desglose sin alterar las exportaciones previas.
- `aplicarObjetivosNutricion()`: superpone los objetivos elegidos sobre los automáticos. Respeta los valores `manual` (incluido `0`), recalcula grasa → hidratos → fibra cuando cambian calorías/proteína/grasa, devuelve `cambios` con motivo por campo, `origen` por campo, `avisos` y comprobación de coherencia `P·4 + G·9 + C·4 = kcal`. Los valores `aceptado` sí se recalculan si cambia el perfil; los `manual`, nunca sin consentimiento.

### Integración (`js/app.js`)

- `metasNutricion()` **conserva su firma y su papel**: ahora es el wrapper que aplica los objetivos guardados sobre `metasAutoNutricion()`. Toda la app sigue leyendo ahí los objetivos activos, incluidas las calculadoras de la PARTE 1.
- `estado.nutricion.objetivos = { valores, origen, grasaPct, aceptadoEn }` es la **única** fuente de objetivos, dentro del perfil nutricional existente. `origen` distingue `calculado` / `manual` / `aceptado`. El `kcalManual` histórico se mantiene compatible y se mapea como calorías manuales.
- `leerNutricion()` fusiona el formulario sobre el perfil guardado en memoria, de modo que editar peso o actividad **no borra** los objetivos aceptados/manuales.
- Tras completar `formPerfil`, el cuestionario ya no impone objetivos: calcula una propuesta y abre un **modal de revisión** con TMB, TDEE, mantenimiento, criterios del objetivo, los seis valores, fórmulas y avisos. «Aceptar» guarda; «Revisar antes de aceptar» deja la propuesta pendiente y muestra una tarjeta en `#nutricion/objetivos`. Si faltan datos, se informa y se puede completar después.
- `#nutricion/objetivos` sigue accesible y reutiliza `formNutricionHTML()` sin duplicarlo. Añade debajo el editor `formObjetivosHTML()` con los seis campos, su chip de origen y **vista previa en vivo**: escribir recalcula pero **no guarda**. Solo «Guardar objetivos» persiste; «Cancelar» descarta; «Volver a automático» limpia objetivos y `kcalManual`.
- Un valor precargado **idéntico al automático** no se convierte en manual al guardar; un valor manual ya guardado se respeta aunque siga igual. La explicación de cambios aparece también en los resultados de `metasNutricion()`.

### Validación y compatibilidad

- Dato desconocido (`''`/`null`) ≠ cero: se informa del campo que falta, se bloquea el cálculo y se permite completar el perfil más tarde.
- Rangos por campo (kcal 800–6000, proteína 0–500 g, grasa 0–1000 g, hidratos 0–1000 g, fibra 0–200 g, agua 0–10000 ml) con avisos concretos; `0` explícito se acepta como valor.
- Perfiles anteriores sin `objetivos` siguen funcionando con el cálculo automático; perfiles con `kcalManual` conservan su caloría fijada.
- La sexo de la fórmula se aclara como **sexo fisiológico** usado solo como constante de Mifflin-St Jeor (+5 / −161), no como etiqueta de identidad.

### Estilos, versionado y precarga

- `css/estilos.css`: `.chip-origen` y variantes `manual` / `aceptado`; ajustes del modal de propuesta y del editor.
- `sw.js`: `dantal-v9.1`, con `js/calculadoras.js` ya incluido en la precarga atómica desde la PARTE 1.
- `index.html`: `?v=9.1` en CSS y `app.js`.

## Archivos modificados

| Archivo | Cambio |
| --- | --- |
| `js/calculadoras.js` | Nuevas exportaciones `CAMPOS_META`, `ETIQUETAS_META`, `propuestaNutricionInicial()`, `aplicarObjetivosNutricion()` y `kcalObjetivo` en el desglose. Sin romper las exportaciones de la PARTE 1. |
| `js/app.js` | `metasAutoNutricion()` + wrapper `metasNutricion()`, persistencia en `estado.nutricion.objetivos`, propuesta revisable, editor de seis objetivos con origen, guardar/cancelar/auto, eventos y `APP_VERSION = '2.18'`. |
| `css/estilos.css` | Chips de origen y estilos del editor/propuesta. |
| `sw.js` | Caché `dantal-v9.1`. |
| `index.html` | Versionado `?v=9.1`. |
| `DOCUMENTACION/FASE_9_PARTE_2.md` | **Nuevo.** Este cierre. |

**Sin tocar:** Supabase, SQL, Edge Functions, RLS, `.env`, sincronización en nube, catálogos, Coach IA, `js/foto-comida.js`, módulos protegidos. Sin dependencias nuevas, sin commits y sin push.

## Pruebas ejecutadas

Arnés aislado `probar_f9_p2.py` + `cdp_f9.py` (perfil de Chrome propio, datos sintéticos UID `…0092`, sin red externa), resultado en `resultado_f9_p2.json`:

**34/34 OK** · `errores: {"js": [], "red": []}`

Cobertura: motor ES6, cálculo inicial TMB/TDEE/mantenimiento, nueve resultados, respeto de manuales, recálculo de dependientes, explicación de cambios, cero explícito, dato desconocido, valor aceptado recalculable, perfil nuevo con cuestionario, propuesta revisable, guardado en `estado.nutricion`, ruta `#nutricion/objetivos`, perfil existente tras recarga, integración con `metasNutricion()`, datos incompletos, edición manual, guardar/cancelar, no sobrescritura, recuperación con badges, volver a automático, offline, regresiones de la PARTE 1, versionado, huellas SHA-256 de módulos protegidos y ausencia de errores.

Arnés de regresión `probar_f9_p1.py`, resultado en `resultado_f9_p1.json`:

**40/40 OK** · `errores: {"js": [], "red": []}`

Las dos baterías se ejecutaron por separado (perfiles y puertos Chrome distintos) para evitar interferencia entre instancias del servidor local.

## Estado final

PARTE 2/5 cerrada. Queda pendiente únicamente la **PARTE 3/5**, que no se ha iniciado.
