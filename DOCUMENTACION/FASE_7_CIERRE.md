# FASE 7 · Cierre del Coach IA integral

**Fecha:** 27/11/2026 · **Versión de caché:** `dantal-v8.8` (anterior: `dantal-v8.7`, FASE 6).

## 1. Objetivo cumplido

Ampliar el **único** Coach IA existente para interpretar nutrición, suplementación, entrenamiento y carrera en una misma conversación, reutilizando `#nutricion/ia`, `coach-ia`, el historial, los límites de uso y el estado local. **No** se ha creado un segundo chatbot, un segundo motor nutricional ni una dependencia externa.

## 2. Cambios realizados

| Archivo | Cambio |
|---|---|
| `js/contexto-ia.js` | **Nuevo.** `contextoIntegralCoach()` y `resumenIntegralParaIA()`. Solo lectura: reutiliza `informeNutricional()`, `normalizarComponentes()`, `resumenHechas()`, `resumenPlan()`, `mejorSerie()`, `racha()` y `volumenSemanas()`. Sin red, sin escrituras y sin cálculos nutricionales propios. |
| `js/coach.js` | Importa `resumenIntegralParaIA` y lo inserta en `resumenParaIA()` **antes** del bloque nutricional antiguo, para que no se pierda con el recorte de 6000 caracteres del servidor. Mismo prompt, mismo flujo. |
| `js/app.js` | `ctx.integral` es un getter perezoso en `coachContexto()`; `coachEnviar()` conserva el borrador, avisa si no hay red y etiqueta el fallback local; chips integrales, periodo de datos, faltantes y aviso offline en `coach()` y `nutricionIA()`; restauración del historial del chat en arranque, cambio de cuenta y sincronización; `coachLimpiar` borra también el borrador. |
| `css/estilos.css` | Estilos de `.coach-datos-periodo`, `.coach-faltantes` y `.aviso-coach-offline`. |
| `sw.js` | `VERSION = 'dantal-v8.8'` y `./js/contexto-ia.js` añadido a `ARCHIVOS`. No se borran cachés ajenas. |
| `index.html` | Versionado `?v=8.8` en CSS y `js/app.js`. |

Flujo intacto: `coachEnviar()` → `coachContexto()` → `resumenParaIA()` → `chatear()` → clave propia o `consultarCoachIA()` → Edge `coach-ia`; fallback local `responder()`. El bloque integral mide **2432 caracteres** y se limita a 2500 por líneas; el contexto total enviado en las pruebas nunca superó los 6000 que admite `nube.js`.

## 3. Datos, reglas y privacidad

- Ventana fija de **30 días** (`29 oct – 27 nov` en la prueba), con indicación explícita del periodo en la interfaz y en el contexto.
- Alimentos, suplementos y combinado viajan en **bloques separados**. El combinado solo se ofrece cuando ambos bloques usan datos declarados comparables. Las fichas del catálogo no cuentan como consumo.
- Los días sin registros **no** se convierten en 0 kcal. Los aportes sin dato se marcan como `DESCONOCIDO` y se comunican con la frase «no se cuentan como 0».
- Aminoácidos normalizados: una sola fila de Leucina con su alias (`Amino L leucina`), sin duplicar aportes. Se excluyen snapshots fuera del periodo y carreras anteriores a la ventana.
- Etiquetas enviadas al modelo: `DATO REAL`, `CALCULADO`, `OBSERVACIÓN`, `RECOMENDACIÓN` y `DESCONOCIDO`. Las tendencias se presentan como descripciones, nunca como causalidad; no se diagnostica ni se recetan suplementos o fármacos.
- Privacidad: solo agregados de los últimos 30 días. No se envían nombre, correo, identificadores de persona, EAN/SKU ni rutas de fotos. Los nombres de alimentos, ejercicios o productos son datos de catálogo necesarios para interpretar la consulta. El borrador se guarda **solo** en `sessionStorage` (`mientrenamiento:coach-borrador:<uid>`) y nunca se sube a la nube.

## 4. Offline y errores del servicio

- Con el motor local: respuesta local inmediata y borrador limpio.
- Sin red y con IA configurada: aviso claro («la IA necesita Internet para generar una respuesta nueva»), respuesta del motor local **etiquetada como local**, borrador conservado y aviso en la vista. No se falsifica ninguna respuesta IA.
- Con error del servicio (429 de límite, 502 o clave inválida): se muestra el error recibido, se indica que no se ha generado respuesta IA y se ofrece el motor local. El texto sigue disponible al recuperar la conexión.
- El historial de conversación se conserva en `estado.coachChat` (hasta 60 mensajes) y se reengancha a la interfaz en cada arranque, cambio de cuenta o sincronización. Se corrigió un fallo detectado en las pruebas: después de recargar, los mensajes seguían guardados pero la vista mostraba el saludo inicial.

## 5. Pruebas funcionales

Harness: `C:\Users\talaso\AppData\Local\Temp\opencode\probar_f7.py`, perfil aislado `perfil-f7-final`, datos **sintéticos** (sin tocar registros reales). Resultado: `...\resultado_f7.json`.

**21/21 comprobaciones correctas = 18/18 supuestos + 3 comprobaciones de soporte.**

1. Coach IA existente, un solo chat · 2. Alimentación · 3. Objetivos · 4. Suplementos · 5. Composición · 6. Entrenamiento · 7. Carrera · 8. Relación integral sin causalidad · 9. Periodos sin registros · 10. Datos desconocidos/parciales · 11. Aminoácidos sin duplicidades · 12. Snapshots históricos · 13. Contexto incompleto avisado en UI · 14. Historial persistente · 15. Límite de IA (429) · 16. Servicio no disponible · 17. Offline y recuperación · 18. Sin errores JS.
Soporte: SW `dantal-v8.8` con 55 archivos precacheados incluido el módulo nuevo; alimentos/suplementos/combinado separados y sin duplicar; contexto ≤ 6000 caracteres.

`errores`: `{"js": [], "red": []}`. La FASE 6 había cerrado con `probar_f6.py` 13/13 y 11/11 rutas offline.

### Pruebas locales/simuladas frente a servicio real

- **Simulado:** todas las respuestas IA de esta batería son un stub de `fetch` que intercepta `supabase.co/functions/v1/coach-ia`. Se comprobaron el payload enviado (`mensajes` y `contexto`), los estados 200/429/502 y el comportamiento offline, **sin consultar el servicio real**.
- **Local:** los cálculos agregados, la normalización de componentes y la serialización se ejecutaron con los módulos reales de la app sobre datos sintéticos.
- **No ejecutado:** una consulta real contra `coach-ia` con la cuenta del usuario, para no gastar su límite diario ni mezclar datos reales con esta prueba. Queda como comprobación optativa del despliegue.

## 6. Backend y compatibilidad

No se ha tocado Supabase, SQL, Edge Functions, RLS, permisos, `.env`, migraciones ni la lógica de sincronización en nube. El contrato de `coach-ia` sigue siendo `{mensajes, contexto}` y el límite de 25 consultas/día (administrador exento) se muestra como texto de burbuja; no hay saldo numérico en la UI. No ha sido necesario ampliar el contrato: el contexto integral viaja dentro del `contexto` ya existente. Si en el futuro hiciera falta un campo dedicado, debería hacerse de forma compatible con clientes antiguos y con aprobación separada.

La modificación en `app.js` relacionada con la nube es solo de interfaz: vuelve a enganchar el historial local del chat después de aplicar un estado remoto; **no** cambia qué se sube, la resolución de conflictos ni las tablas.

## 7. Verificaciones finales

- Hashes protegidos intactos: `js/alimentos.js` `72740B0F…10` y `js/hsn-catalogo.js` `ABEE883A…66` (SHA-256 completos verificados antes y después de la batería).
- Archivos modificados en esta fase: `js/contexto-ia.js`, `js/coach.js`, `js/app.js`, `css/estilos.css`, `sw.js`, `index.html` y este documento. No aparecen cambios en `supabase/`, SQL, `.env` ni migraciones.
- No se han realizado commits ni push. Git no está instalado en este entorno.
- Decisión heredada: la frase truncada del mensaje de FASE 7 («cuando cambian los existentes») se interpretó en ese sentido; se mantuvo D-8 (no precachear `supabase/catalogo-supermercados.json` sin aprobación separada).
