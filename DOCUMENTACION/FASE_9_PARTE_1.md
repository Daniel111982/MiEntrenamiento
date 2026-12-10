# DANTAL — FASE 9 · PARTE 1/5 — Calculadoras y motor de cálculos

**Fecha:** 27/11/2026 · **Versión de caché:** `dantal-v9.0` (anterior: `dantal-v8.9`, FASE 8).

## Funcionalidades implementadas

### Pestaña «Energía» (`#seguimiento/calculadora`)
- Reutiliza `formNutricionHTML()` y `metasNutricion()`: la TMB sale de Mifflin-St Jeor y el TDEE del factor de actividad ya existente.
- Desglose **del mismo TDEE**, sin sumar dos veces: `TMB + actividad (NEAT + ejercicio) + TEF = TDEE`.
- Mantenimiento = TDEE; déficit/superávit calculado sobre el gasto con signo y porcentaje.
- NEAT y ejercicio separados solo si se indican minutos/semana y MET (fórmula ACSM `MET·3,5·kg/200 kcal/min`); si faltan, se muestran juntos con aviso explícito.
- Muestra las fórmulas aplicadas y unidades en cada línea.

### Pestaña «Nutrición» (`#seguimiento/calculadora/nutricion`)
- Calorías objetivo, proteína (g), % de grasa editables; hidratos por diferencia → `P·4 + G·9 + C·4 = kcal`.
- Porcentajes recalculados, fibra (14 g/1000 kcal) e hidratación (35 ml/kg + 500 ml).
- Botón para volcar el objetivo guardado. Si no hay peso, agua y g/kg quedan como desconocidos, no como cero.

### Pestaña «Fuerza» (`#seguimiento/calculadora/fuerza`)
- 1RM por **Epley** (reutiliza `unoRM()` de `generador.js`) y **Brzycki**, con la fórmula visible.
- 1RM medido opcional: si se indica, manda la medición real y las fórmulas pasan a ser comparación.
- Cargas por porcentaje redondeadas a 0,5 kg; repeticiones estimadas por carga (inversa de la fórmula elegida).
- Rechazo de estimaciones con más de 15 repeticiones y aviso de baja fiabilidad por encima de 10.
- Volumen `Σ series × repeticiones × carga` reutilizando `volumenSesion()` de `stats.js`.

### Acceso y validación
- Entradas desde Seguimiento (celda «Calculadoras»), desde el subnav de Nutrición y desde «Objetivos» (enlace directo). Disponibles en cualquier momento, no solo en el registro.
- Dato vacío ≠ cero; rangos y negativos rechazados; datos faltantes avisados; precisión limitada a 1 decimal en 1RM y a gramos/kcal enteros en el resto.
- Persistencia: se usa el mecanismo local existente. El perfil compartido (`estado.nutricion`) se guarda con `guardar()`; los parámetros de cálculo son de sesión y no crean un estado paralelo.

## Archivos modificados

| Archivo | Cambio |
| --- | --- |
| `js/calculadoras.js` | **Nuevo.** Motor puro (sin DOM) con validación y las 8 funciones exportadas. |
| `js/app.js` | Import del motor; sustitución de la calculadora 1RM por el centro de 3 pestañas; 3 rutas; subnav; cableado `input`/`change`/`click`; render; enlaces de acceso. |
| `sw.js` | `dantal-v9.0` y `./js/calculadoras.js` en la precarga atómica (54 archivos). |
| `index.html` | Versionado `?v=9.0` en CSS y `app.js`. |
| `DOCUMENTACION/FASE_9_PARTE_1.md` | **Nuevo.** Este cierre. |

**Sin tocar:** Supabase/SQL/Edge Functions/RLS/`.env`, sincronización en nube, catálogos protegidos, Coach IA, `js/foto-comida.js`, cuestionario inicial. Sin commits ni push.

## Pruebas ejecutadas

Arnés aislado `probar_f9_p1.py` + `cdp_f9.py` (perfil de Chrome propio, datos sintéticos UID `…0091`), resultado en `resultado_f9_p1.json`:

**40/40 OK** · `errores: {"js": [], "red": []}`

Cobertura: TMB hombre/mujer, desconocido vs. 0, negativos/imposibles, desglose sin doble conteo, mantenimiento, TEF, NEAT con y sin datos, MET, límite de ejercicio, déficit/superávit, datos incompletos, coherencia calorías-macros, porcentajes, fibra/agua, recálculo, macros imposibles, Epley/Brzycki, medición real, 1 repetición, series largas, cargas por %, inversa, volumen, interfaz de las 3 pestañas, recálculo y persistencia del perfil, acceso desde Nutrición, offline, huellas SHA-256 de módulos protegidos y ausencia de errores.

## Pendientes / dependencias para la PARTE 2

- No se ha tocado el cuestionario inicial; la PARTE 2 deberá indicar si debe pasar a usar estas calculadoras.
- No se ha implementado persistencia específica de los parámetros de las calculadoras; solo la del perfil compartido ya existente.
- La separación NEAT/ejercicio depende de que el usuario aporte minutos y MET; sin ellos se muestra el conjunto, nunca un dato inventado.
- Se detiene aquí: **se espera expresamente la PARTE 2/5** antes de seguir con la FASE 9.
