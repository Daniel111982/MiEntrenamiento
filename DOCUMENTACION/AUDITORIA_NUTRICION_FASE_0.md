# Auditoría del módulo de nutrición — FASE 0

**Proyecto:** DanTal / MiEntrenamiento  
**Fecha de la auditoría:** 2026-11-23  
**Commit de partida:** `53bacb1` (`53bacb1bf31e430c0c11f64c77787194b7a964d9`) — árbol limpio antes de empezar  
**Copia de seguridad:** `.tmp/auditoria-fase0-backup-20261123-121931` (60 archivos, 7,61 MB; carpeta ignorada por Git)  
**Alcance:** solo Fase 0. **No se ha modificado ninguna funcionalidad ni ningún dato de producción.** No se ha iniciado la Fase 1.

---

## 1. Arquitectura real

- Aplicación estática PWA: HTML5 + CSS3 + JavaScript nativo ES6 con módulos. No hay `package.json`, npm, frameworks ni compilación.
- `index.html` carga `js/app.js?v=6.0` y `css/estilos.css?v=6.0`. El Service Worker registra `./sw.js` con `VERSION = 'dantal-v6.0'`. Versiones coherentes entre HTML y caché.
- `js/app.js` es el orquestador: estado, rutas (`#nutricion`, `#nutricion/informe`, `#nutricion/recetas`, `#nutricion/menu`, `#nutricion/escaner`, `#nutricion/hidratacion`, `#nutricion/ia`, `#nutricion/objetivos`), handlers y cálculos del diario.
- Estado por usuario en `localStorage`: `mientrenamiento:u:<id>`; índice de cuentas en `mientrenamiento:usuarios`; sesión de Supabase en `mientrenamiento:nube:sesion`.
- `cargar()`fusiona los datos guardados con `vacio()` y `NUTRICION_DEF`; `guardar()` escribe en local y programa (1,5 s) la subida a nube.
- Sincronización: `sincronizarDatosNube()` compara `actualizado`; gana el cambio más reciente; el dispositivo es la fuente principal para funcionar offline. `datosLocales()` excluye `seguridad`, `fotos` y `progresoFotos` de la subida.
- Supabase sigue siendo el backend: REST + JWT del usuario, clave pública `sb_publishable_*` en el cliente. **No hay `service_role` en ningún archivo del frontend.**
- Catálogos: base propia de 67 alimentos + 563 alimentos globales de `public.catalogos` inyectados en `ALIMENTOS` al cargar (630 en memoria) + 26.856 productos de `supabase/catalogo-supermercados.json` cargados bajo demanda al buscar.
- IA: `nutricion/ia` muestra avisos locales (`generarInsightsDantal`); el chat real vive en la sección Coach y usa `coach.js` → `llm.js` → Edge Function `coach-ia` (Gemini, secreto `IA_CLAVE` en servidor).

## 2. Archivos afectados (revisados)

| Archivo | Papel en nutrición |
|---|---|
| `js/app.js` | Estado, rutas, `macrosEntrada()`, `macrosDia()`, `anadirEntrada()`, `quitarEntrada()`, `metasNutricion()`, diario, hidratación, IA local, sincronización |
| `js/alimentos.js` | `ALIMENTOS` (67), `ALIMENTOS_BASE`, `RECETAS` (8), `COMIDAS`, `buscarAlimentos()`, `macrosDe()`, `sumarMacros()`, `resumenReceta()`, `sincronizarAlimentosGlobales()`, `cargarCatalogoSupermercados()` |
| `js/escaner.js` | Open Food Facts v3, `BarcodeDetector`, caché/historial, `CLAVES_MICROS`, productos manuales |
| `js/menu.js` | `planAlimentacion()`, `generarMenu()`, `recalcularDia()`, `listaCompra()` |
| `js/informe-nutricion.js` | `informeNutricional()`, `textoInformeNutricional()` |
| `js/graficos.js` | anillo, donut, barras, sparkline, tarjetas de entrada y micros |
| `js/ia.js` | `construirContextoIA()`, `generarInsightsDantal()` |
| `js/coach.js` | `construirContextoCoach()`, `macrosEntradaCoach()`, `consumoDelDia()`, `resumenParaIA()`, `responder()` |
| `js/llm.js` | Proveedores opcionales, clave del usuario solo en el dispositivo, `instrucciones()`, `chatear()` |
| `js/nube.js` | Cliente REST, sesión, `consultarCoachIA()`, `guardarDatosNube()` |
| `css/estilos.css` | Clases reutilizables: `.tarjeta`, `.subnav`, `.macro-barra`, `.ultima-entrada`, `.comida-bloque`, `.receta-card`, `.insight`, `.agua-vasos` |
| `sw.js` | Precaché `dantal-v6.0`; estrategia network-first + caché en tiempo de ejecución |
| `supabase/esquema.sql` | `perfiles`, `datos`, `avisos`, `catalogos`, RLS, RPCs |
| `supabase/esquema-admin.sql` | Catálogos globales y borrado administrativo |
| `supabase/esquema-ia.sql` | `ia_uso` y `registrar_ia_uso()` |
| `supabase/functions/coach-ia/index.ts` | Edge Function con verificación de JWT y límite diario |
| `supabase/catalogo-supermercados.json` | 5,9 MB, 26.856 productos, metadatos de procedencia ODbL/DbCL |
| `index.html` | Versiones `?v=6.0` y arranque del módulo |

## 3. Modelo de datos actual

**Alimento base (67 registros):** `{ id, nombre, cat, kcal, prot, carbs, grasa, fibra, porcion }`. Valores por 100 g. Sin marca, EAN, foto, ingredientes, alérgenos, preparación, unidad, fecha, fuente, licencia ni nivel de confianza. No existe distinción entre «dato ausente» y `0`: todos los campos numéricos existen y los desconocidos se han escrito como `0`.

**Recetas (8):** `{ id, nombre, comidas, icono, ingredientes[{id,gramos}], pasos }`. `resumenReceta()` calcula totales por receta; no hay campo de raciones ni de foto.

**Diario del usuario:** `estado.comidas[YYYY-MM-DD][comida] = [{ id, gramos } | { tipo:'receta', id, racion, ingredientes? } | { macros100, gramos, nombre, ... }]`. Comidas fijas: desayuno, comida, cena, snack. `estado.agua[YYYY-MM-DD]` guarda vasos de 250 ml.

**Objetivos:** `estado.nutricion = { sexo, edad, altura, peso, actividad, objetivo, adaptativo, kcalManual }`; `metasNutricion()` deriva kcal, proteínas, hidratos, grasa, fibra y agua.

**Menú:** `estado.menu` + `estado.menuPreferencias { favoritas, excluidas }`.

**Catálogo global Supabase (`catalogos`, 563 filas `tipo='alimento'`):** campos observados `{ id, cat, ean, kcal, prot, carbs, fibra, grasa, marca, nombre, origen, porcion }`. Sin `activo=false` ni kcal a cero entre las filas muestreadas.

**Catálogo supermercados (26.856):** `{ id, ean, nombre, marca, cat, kcal, prot, carbs, grasa, fibra, porcion, origen }`. **Ningún producto incluye `ingredientes` ni `alergenos`.** Procedencia declarada en la cabecera: `Open Food Facts / Search-a-licious`, licencia `ODbL 1.0 (base de datos) / DbCL 1.0 (contenidos)`.

**Escáner:** entradas en caché local con `manual` (productos creados a mano) y `macros100`; historial separado. No se sincronizan con Supabase.

**Suplementos:** no existen como entidad. `whey` está dentro de `ALIMENTOS` como alimento genérico (400 kcal, 80 g proteína por 100 g, ración orientativa de 30 g), con riesgo de doble conteo al implementar la Fase 4.

## 4. Estado real de Supabase y RLS

Sondeo exclusivamente de lectura. Resultados verificados:

- `OPENAPI_PATHS` = `/avisos, /catalogos, /datos, /ia_uso, /perfiles, /rpc/borrar_mi_cuenta, /rpc/borrar_usuario_admin, /rpc/canjear_beta, /rpc/es_admin, /rpc/ping, /rpc/registrar_ia_uso`.
- Con clave pública sin sesión: `401` en `datos`, `catalogos`, `perfiles`, `avisos` e `ia_uso`. `rpc/ping` → `{ "ok": true, ... }`; `rpc/es_admin` → `false`. Correcto.
- Con un JWT de cuenta no administradora válido (sesión ya guardada en el navegador de pruebas, sin login nuevo):
  - `datos` → `200`, **una sola fila**, la del usuario autenticado.
  - `perfiles` → `200`, **una sola fila**, la del usuario autenticado.
  - `datos?usuario=eq.<UUID ajeno>` → `200` con `[]`: el usuario no ve registros de otros.
  - `catalogos` → `200` (lectura de activos permitida).
  - `ia_uso` → `403 permission denied`: tabla sin políticas de lectura, acceso solo a través de `registrar_ia_uso()`. Correcto.
  - `rpc/es_admin` → `false`. Correcto.
- Con la clave `sb_secret_*` guardada localmente en `.env`: funciona como `apikey` pero **no** como `Bearer` (401). Devuelve `206` para `catalogos` (630 filas) pero `403 permission denied for table datos/perfiles/avisos/ia_uso`. Es un problema de permisos `GRANT` del rol de servicio, no de RLS ni de la app. **La clave no se ha mostrado ni incorporado al código; solo se usó localmente para lectura del esquema.**
- Políticas declaradas en SQL: `perfiles` (propio + administrador), `datos` (`auth.uid() = usuario` para ALL), `avisos` y `catalogos` (lectura de activos para `authenticated`; escritura solo `es_admin()`), `ia_uso` sin políticas y acceso únicamente por función `security definer`. `anon` tiene revocados todos los permisos de tabla.
- Edge Function `coach-ia`: llamada sin JWT con clave pública devuelve `401 {"error":"Falta la sesión."}`. El código verifica el token contra `/auth/v1/user` antes de registrar uso o llamar a Gemini. El archivo de configuración `verify_jwt` **no está en el repositorio**: debe comprobarse en el dashboard.

## 5. Problemas detectados

1. **Permisos del rol de servicio incompletos:** 403 en `datos`, `perfiles`, `avisos` e `ia_uso` aun con la clave `sb_secret_*` como `apikey`. Afecta a tareas de administración/mantenimiento, no al funcionamiento de la app.
2. **Lógica nutricional duplicada con desvío:** `macrosEntrada()` (`app.js:777`) e `ingredientes`/`macros100` frente a `macrosEntradaCoach()` (`coach.js:88`). La versión Coach **no devuelve fibra** y `consumoDelDia()` redondea kcal/prot/carbs/grasa, mientras que el diario conserva decimales y fibra. El asistente puede mostrar cifras distintas al diario.
3. **Contextos de IA divergentes:** `construirContextoIA()` (`ia.js:11`) no incluye la ingesta real del día; `nutricion/ia` solo genera avisos locales. `construirContextoCoach()` (`coach.js:39`) sí incluye `consumoHoy`. El chat real no está en `nutricion/ia`.
4. **Tercera duplicidad:** `resumenDia()` (`app.js:2455`) frente a `consumoDelDia()` (`coach.js:114`), con distinto tratamiento de fibra y redondeo.
5. **Modelo rígido:** los 67 alimentos base no pueden representar preparación, ml/unidades/ración, marca, EAN, foto, ingredientes, alérgenos, procedencia ni confianza; `0` y ausente son indistinguibles.
6. **Suplementos mezclados con alimentos:** `whey` en `ALIMENTOS` puede duplicar calorías/proteínas si se registra como comida y como suplemento.
7. **Datos incompletos en el catálogo comercial:** 26.856 productos sin ingredientes ni alérgenos; solo metadatos básicos. No deben inventarse esos valores.
8. **Duplicados por nombre en Supabase:** 54 nombres normalizados repetidos entre 563 filas `tipo='alimento'` (0 EAN duplicados). Requieren revisión antes de fusionar catálogos.
9. **Catálogo grande sin IndexedDB:** el JSON de 5,9 MB se carga en memoria y se recorre en cada búsqueda con texto; no hay índices por marca/EAN/categoría ni control de versiones local.
10. **Offline parcial del buscador:** `catalogo-supermercados.json` no está en `ARCHIVOS` de `sw.js`; se guarda en caché solo después de la primera búsqueda online. Sin esa primera carga, la búsqueda comercial no funciona sin conexión.
11. **Datos del escáner locales:** caché (400 entradas, TTL 30 días) e historial (50) no se sincronizan; se pierden al cambiar de dispositivo. Los productos manuales conviven en la misma caché con marca `manual`.
12. **Clave de IA del usuario en `localStorage` (`mientrenamiento:coachIA`):** decisiones explícitas del usuario, no sincronizada; sigue siendo un riesgo en dispositivos compartidos.
13. **Todo el diario vive dentro de `datos.contenido` (JSONB):** no hay tablas por comida/alimento, lo que limita consultas y agregaciones futuras; conviene no aumentar ese JSONB con catálogos.
14. **Error de consola observado:** una petición a `/rest/v1/perfiles` devolvió `401` durante la carga inicial con una sesión guardada; con un JWT válido las lecturas posteriores devolvieron `200`. No bloqueante, pero vigilar el refresco de sesión.
15. **Configuración `verify_jwt` no versionada:** la protección observada en runtime es correcta (401), pero no puede auditarse desde el repositorio.

## 6. Riesgos

- Divergencia de cifras entre diario, informe y asistente si no se unifica el cálculo antes de ampliar la IA.
- Doble conteo de suplementos y de productos ya presentes en tres catálogos distintos (base, Supabase, JSON).
- Inventar valores nutricionales o tratar ausencia como cero al importar fuentes nuevas.
- Problemas de licencia si se incorporan catálogos sin conservar fuente, URL y licencia.
- Degradación de rendimiento o memoria al seguir cargando catálogos completos en `localStorage` o en arrays globales.
- Pérdida de datos del escáner al cambiar de dispositivo.
- Rotura de la PWA si se añaden módulos sin actualizar `sw.js` (`VERSION` y `ARCHIVOS`).
- Regresiones en entrenamiento si se tocan módulos comunes (`app.js`, `nube.js`) sin pruebas de contenedor.
- Exponer accidentalmente la clave de servicio si se «arregla» el 403 desde el frontend. **No hacerlo.**

## 7. Propuesta de migración (diseñada, NO ejecutada en Fase 0)

- **Aditiva y compatible:** conservar `id`, `nombre`, `cat`, `kcal`, `prot`, `carbs`, `grasa`, `fibra`, `porcion` y el contrato de `macrosDe()`. Añadir campos nuevos con `null` por defecto: `marca`, `subcategoria`, `descripcion`, `ean`, `imagen`, `kcalKj`, `azucares`, `grasaSaturada`, `sal`, `sodio`, `vitaminas`, `minerales`, `ingredientes`, `alergenos`, `cantidadEnvase`, `preparacion`, `parteComestible`, `unidadHabitual`, `fuente`, `urlFuente`, `licencia`, `fechaActualizacion`, `confianza`, `esSuplemento`, `dosisDeclarada`.
- Regla explícita: `null` = dato ausente; `0` = dato declarado como cero. Nunca rellenar `null` con estimaciones.
- Nuevas tablas Supabase, sin tocar `datos`: `alimentos_globales` (catálogo con procedencia/licencia), `alimentos_usuario` (RLS `auth.uid() = usuario`), `suplementos`, `consumos_suplemento`, `catalogos_version`. Mantener `public.catalogos` y `datos.contenido` intactos durante la transición; migrar en lectura primero.
- RLS nuevo: cada tabla de usuario con `using/with check (auth.uid() = usuario)`; tablas globales solo `select` de activos para `authenticated` y escritura exclusiva de `es_admin()`; `revoke all ... from anon`.
- Corregir los `GRANT` del rol de servicio **en SQL del servidor**, nunca en el cliente.
- IndexedDB para catálogos extensos con índices por `id`, `ean`, `marca`, `cat` y número de versión; `localStorage` solo para preferencias pequeñas.
- Unificar cálculo: exportar una sola función de macros desde `alimentos.js` y hacer que `app.js`, `coach.js` e `informe-nutricion.js` la consuman, conservando wrappers antiguos como alias.
- Ampliar `sw.js`: nuevos módulos en `ARCHIVOS` y subir `VERSION` (y `?v=` en `index.html`) en la misma entrega.
- Backfill de los 67 alimentos base y de las 563 filas globales con su procedencia real; revisar los 54 nombres duplicados antes de cualquier fusión.

## 8. Pruebas realizadas (Fase 0)

Entorno: servidor local temporal `python -m http.server 8765 --bind 127.0.0.1` sobre la copia de trabajo, pestaña de navegador temporal. **Sin escrituras en Supabase ni en datos de producción.** Servidor y pestaña cerrados al terminar.

| Prueba | Resultado |
|---|---|
| Git antes de empezar | Limpio en `53bacb1` |
| Copia de seguridad | 60 archivos, 7,61 MB en `.tmp/auditoria-fase0-backup-20261123-121931` |
| `buscarAlimentos('pollo')` | 5 resultados: `pollo-pechuga` + productos globales `off-*` |
| `buscarAlimentos('')` | 630 resultados (67 base + 563 globales) |
| `buscarAlimentos('', 'frutas')` | 23 resultados, solo categoría `frutas` |
| `buscarAlimentos('zzz-no-existe')` | 0 resultados |
| `macrosDe(ALIMENTOS[0], 100)` | `{kcal:165, prot:31, carbs:0, grasa:3.6, fibra:0}` — correcto |
| `macrosDe(ALIMENTOS[0], 150)` | `{kcal:247.5, prot:46.5, grasa:5.4}` — escalado correcto |
| `macrosDe(null, 100)` | Ceros — correcto |
| `resumenReceta(RECETAS[0])` | 5 ingredientes; total `{kcal:567.1, prot:43.81, carbs:65.3, grasa:16.19, fibra:9.525}` — correcto |
| Las 8 recetas | Todas devuelven totales finitos y coherentes con sus ingredientes |
| `anadirEntrada()` + `macrosDia()` | Con el código real extraído de `app.js` y dependencias simuladas: diario vacío → ceros; tras añadir 100 g de `pollo-pechuga` → exactamente sus macros; tras añadir la receta 1 en `comida` → suma exacta `{kcal:732.1, prot:74.81, carbs:65.3, grasa:19.79, fibra:9.525}`; `ui.ultimaEntrada` se actualiza; `guardarComidas()` se llama 2 veces. Sin acceso a red ni a `localStorage`. |
| Consola del navegador | Solo el 401 puntual ya descrito en problemas |
| Anon REST / RPC | 401 en tablas; `ping` OK; `es_admin=false` |
| JWT de usuario no admin | Aislamiento RLS verificado (`datos` propio sí, UUID ajeno `[]`); `ia_uso` 403; `catalogos` 200 |
| Edge Function sin JWT | 401 |
| Calidad de datos | Base 67 sin duplicados de id/nombre; 563 filas Supabase con 0 EAN duplicados y 54 nombres duplicados; 26.856 productos con 0 duplicados de id/EAN pero 0 con ingredientes/alérgenos |
| Claves privadas en frontend | Ninguna; solo referencias a documentación y a la clave configurada por el usuario |

## 9. Entrega obligatoria — 10 apartados

1. **Archivos creados.** `DOCUMENTACION/AUDITORIA_NUTRICION_FASE_0.md` (este informe) y la copia de seguridad `.tmp/auditoria-fase0-backup-20261123-121931` (fuera del control de versiones).
2. **Archivos modificados.** Ninguno. No se han tocado funcionalidades, datos ni archivos de producción.
3. **Funciones nuevas.** Ninguna en esta fase.
4. **Funciones existentes modificadas.** Ninguna. Solo se han ejecutado pruebas de lectura sobre `buscarAlimentos()`, `macrosDe()`, `resumenReceta()`, `macrosEntrada()`, `macrosDia()` y `anadirEntrada()`.
5. **Cambios de base de datos.** Ninguno. Solo sondeos REST de lectura con clave pública, JWT de prueba ya existente y clave de servicio local (sin escritura).
6. **Migraciones necesarias.** Ninguna ejecutada. Propuesta de migración aditiva descrita en el apartado 7, para fases posteriores previa validación.
7. **Pruebas realizadas.** Detalladas en el apartado 8: cinco funciones objetivo, integridad de catálogos, RLS, permisos, Edge Function y PWA.
8. **Errores detectados.** 15 incidencias documentadas en el apartado 5; la más relevante es el desvío entre el cálculo del diario y el del asistente, y el 403 del rol de servicio por `GRANT` ausentes. No se detectaron errores funcionales en las cinco funciones objetivo.
9. **Riesgos pendientes.** Listados en el apartado 6; ninguno mitigado en esta fase porque estaba fuera del alcance.
10. **Instrucciones para validar manualmente.**
    - Comprobar que `git status` muestra únicamente este nuevo archivo como cambio.
    - Verificar que la copia de seguridad contiene 60 archivos y puede abrirse.
    - Abrir la app y recorrer `#nutricion` (diario, informe, recetas, menú, escáner, agua, asistente, objetivos) confirmando que nada ha cambiado respecto a la versión 2.17.
    - Repetir `buscarAlimentos('pollo')`, `macrosDe()` y `resumenReceta()` en consola con `import('./js/alimentos.js')` y comparar con los valores del apartado 8.
    - Registrar una comida de prueba en un dispositivo de pruebas, comprobar el diario y borrarla; **no hacerlo en la cuenta de producción**.
    - En Supabase → SQL Editor, revisar `policies` de `datos`, `perfiles`, `catalogos`, `avisos` e `ia_uso`, y confirmar que `anon` no tiene permisos de tabla.
    - En Supabase → Edge Functions → `coach-ia`, confirmar que `verify_jwt` está activo.
    - Revisar el dashboard de Supabase para conceder los `GRANT` que faltan al rol de servicio, **siempre desde SQL del servidor y nunca desde el frontend**.

**Estado final de la Fase 0:** completada. Se detiene aquí a la espera de revisión y validación antes de iniciar la Fase 1.
