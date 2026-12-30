# DanTal (MiEntrenamiento)

App web instalable (PWA) de entrenamiento y nutrición. **Entrena · Nutre · Evoluciona.** Genera un programa a tu medida, te guía en cada sesión y registra tu progreso. Funciona sin conexión y, si tienes cuenta, copia tus datos a la nube para recuperarlos en otro móvil.

**Probarla:** https://dantal-app.pages.dev/ (también disponible en GitHub Pages)

**Derechos:** © 2026 DanTal. Todos los derechos reservados. Que el repositorio sea accesible no concede permiso para copiar, modificar, redistribuir ni explotar DanTal; ver [`AVISO_DERECHOS.md`](AVISO_DERECHOS.md). Los componentes y datos de terceros conservan sus licencias y atribuciones.

**Cuentas:** acceso con correo y contraseña (Supabase, plan gratis). La primera cuenta es la administradora; las demás entran con un código beta que reparte el dueño, con caducidad o sin límite. Sin conexión se sigue usando igual; al volver la red se sincroniza. El dueño gestiona desde el panel de administración los catálogos globales y las cuentas cloud.

## Funciones

- **Programa personalizado:** objetivo (ganar músculo, recomposición corporal, fuerza, tonificar o perder grasa), nivel, días, frecuencia por músculo (1, 2 o 3 veces por semana), duración, material y músculos prioritarios.
- **Ciclos de 12 semanas** en tres fases (acumulación, intensificación y realización) con semanas de descarga.
- **Calendario semanal:** mover sesiones, sesiones perdidas, adelantar o añadir días.
- **Sesión guiada:** carga sugerida, botones −/+, temporizador de descanso, Tabata, drop set, pirámide y pantalla siempre encendida.
- **Seguimiento:** recuperación y equilibrio muscular sobre una silueta, récords, gráfica de 1RM por ejercicio, actividad, historial y calculadora de 1RM. **`Seguimiento → Rendimiento`** reúne el volumen de las últimas 8 semanas, la recuperación estimada de los últimos 14 días y la evolución de fuerza del ejercicio que elijas, con gráficos SVG y solo datos registrados.
- **Peso y medidas:** registra peso, grasa corporal y perímetros (cintura, pecho, cadera, brazo y muslo) con gráfica de evolución, historial editable y notas.
- **Calorías y proteína:** calculadora de gasto diario (Mifflin-St Jeor), calorías objetivo según tu meta, reparto de macros, proteína, fibra, agua e IMC, tomando tu último peso registrado. Las **calorías son adaptativas**: DanTal ajusta hasta ±200 kcal según tu tendencia de peso (o tus comidas registradas), explica el motivo y te deja fijar tu propio número o desactivar el ajuste.
- **Gráficos del diario:** anillo de calorías, donut de proteínas/hidratos/grasas, barras por comida y evolución de los últimos 7 días, todo dibujado con lo que has anotado. Cada alimento muestra sus gramos de macro y fibra, y al añadir una comida aparece una tarjeta visual con su reparto.
- **Fibra y micronutrientes reales:** la fibra se muestra junto al resto de macros. Calcio, hierro, vitaminas D y C y potasio solo aparecen cuando Open Food Facts los declara en la ficha o los escribes a mano; nunca se estiman. Las referencias son orientativas para adultos y no sustituyen el consejo médico.
- **Informe nutricional semanal** (`Nutrición → Informe`): barras de calorías por día con línea de objetivo, donut y barras de macros medios, comparación con la semana anterior y micronutrientes declarados solo en los días que los tienen. Media de calorías, proteína, fibra y agua, con opción de copiar o descargar el informe. Nunca rellena días sin registrar.
- **Biblioteca** de 228 ejercicios con animación anatómica del movimiento (músculos trabajados marcados), miniaturas anatómicas de paso 1 y paso 2, técnica con agarres, claves, errores comunes y respiración. La misma estructura en todas las fichas, para cualquier gimnasio: el ajuste «Tu gimnasio» filtra por equipamiento. Puedes guardar tu vídeo de YouTube y tu foto de cada ejercicio.
- **Ayudas** en todos los botones (ratón, teclado o pulsación larga) e iconos ⓘ en las zonas importantes.
- **Usuarios:** gestor para crear, editar, cambiar y borrar usuarios; cada uno con su propio programa y seguimiento.
- **Nube y beta:** cuentas reales, inicio de sesión persistente, sincronización entre dispositivos, códigos beta con duración elegida por el dueño y borrado de cuenta desde la app.
- **Fotos de progreso:** galería corporal privada que **nunca sale del dispositivo**, con fecha, ángulo y nota.
- **Meta corporal:** peso y grasa objetivo con fecha, y evolución frente al registro real.
- **Nutrición ampliada:** **menú semanal personalizable** (recetas favoritas o descartadas, cambiar la receta de cualquier día, editar gramos y quitar comidas; la lista de la compra se recalcula sola), **26.856 productos de supermercados españoles** (Lidl, Dia, Carrefour, Hacendado, Eroski, Aldi, Consum, Alcampo, Bonpreu, Gadis…) buscables por nombre o marca y **escáner de códigos de barras** con ficha editable, caché e historial. Solo se envía el EAN a Open Food Facts; los datos son colaborativos (ODbL) y la etiqueta manda.
- **Constancia:** insignias y retos mensuales e **informe semanal** con sesiones, minutos, volumen, racha, peso y agua.
- **Planificación adaptativa:** mueve las sesiones perdidas a huecos libres y ajusta cada sesión a tu material y tiempo.
- **Coach mejorado:** explica técnica con pasos reales, alternativas según tu material, detecta estancamiento y compara tus metas con tu ingesta real del día.
- **Privacidad (RGPD):** política y consentimiento dentro de la app, con finalidades claras y ejercicio del derecho a borrado.
- **Contenidos del dueño:** el administrador publica avisos globales que aparecen en «Hoy»; solo él puede escribirlos (el resto solo lee).
- **Panel de administración** (*Ajustes → Administración*): el dueño publica, edita, oculta y borra **ejercicios, alimentos y rutinas globales**, y puede editar o borrar **cuentas cloud**. Los cambios llegan a todas las cuentas; la base de datos solo permite escribir al administrador. Las rutinas globales se copian en «Mis sesiones» sin sustituir el programa de cada usuario.
- **Datos:** resumen en PDF, exportación CSV y copia de seguridad en JSON (de un usuario o de todos).

## Ejecutar en local

No necesita instalación ni compilación:

```
python -m http.server 8765
```

y abre http://localhost:8765.

## Estructura

| Archivo | Contenido |
| --- | --- |
| `index.html` | Estructura de la página |
| `css/estilos.css` | Estilos (modo claro y oscuro) |
| `js/app.js` | Páginas, navegación y acciones |
| `js/generador.js` | Generador de programas, fases y fechas |
| `js/ejercicios.js` | Biblioteca de ejercicios |
| `js/stats.js` | Récords, rachas, volumen semanal, recuperación diaria y exportación CSV |
| `js/tecnica.js` | Dibujos animados y guía de técnica |
| `js/ayudas.js` | Ayudas contextuales |
| `js/nube.js` | Cliente Supabase: cuentas, sync, borrado y contenidos |
| `js/logros.js`, `js/informe.js` | Insignias, retos e informe semanal de entrenamiento |
| `js/informe-nutricion.js` | Datos del informe nutricional semanal y texto para copiar o descargar |
| `js/menu.js`, `js/escaner.js` | Menú personalizable (preferencias, recetas, gramos) y escáner (caché, historial, micronutrientes declarados y productos a mano) |
| `js/graficos.js` | Gráficos SVG del diario y del entrenamiento (calorías, macros, comidas, semana, volumen, recuperación y fuerza) |
| `supabase/catalogo-supermercados.json` | Catálogo completo de marcas españolas, ODbL, cargado bajo demanda y sin conexión |
| `supabase/importar-catalogo-supermercados.sql` | Muestra curada de 563 productos en `public.catalogos` para el panel del dueño |
| `js/planificador.js` | Reorganización y ajuste de sesiones |
| `js/rgpd.js` | Política de privacidad y consentimiento |
| `js/coach.js`, `js/llm.js` | Coach local y chat IA: clave propia, servidor de DanTal y motor local |
| `supabase/esquema.sql`, `supabase/esquema-admin.sql`, `supabase/esquema-ia.sql`, `supabase/GUIA.md` | Tablas, permisos, límite de uso del coach y pasos del backend gratis |
| `supabase/functions/coach-ia/index.ts` | Edge Function que sirve Gemini con una clave única guardada como secreto |
| `supabase/esquema-media-ejercicios.sql` | Bucket público `exercise-media`: lectura pública, escritura solo del dueño |
| `scripts/mapear-ejercicios.mjs` | Empareja los ejercicios del catálogo (228) con el dataset de RepDB y genera `scripts/mapeo-revisar.json` (el JSON guardado es histórico, de cuando eran 82) |
| `scripts/subir-media-supabase.mjs` | Sube las ilustraciones y actualiza `public.catalogos` (variables de entorno, nunca en el repo) |
| `sw.js` | Funcionamiento sin conexión |

## Medios de los ejercicios

Cada uno de los 228 ejercicios tiene animación anatómica y miniaturas de paso 1 y paso 2 del mismo ejercicio: 456 imágenes locales en `img/medios/` incrustadas en `js/medios-locales.js`, más los GIF animados asignados en `js/gifs.js` (192 ejercicios). Desde la 2.45 **ninguna imagen de RepDB se muestra** en la app; de aquel dataset solo pueden quedar datos técnicos (músculos y pasos) llegados por `public.catalogos`, y los paquetes contradictorios se ocultan en `js/verificacion-medios.js`.

Los scripts `scripts/mapear-ejercicios.mjs` y `scripts/subir-media-supabase.mjs` son el flujo histórico de aquel emparejamiento con RepDB: `scripts/mapeo-revisar.json` sigue siendo el de los 82 ejercicios de entonces y no debe usarse como mapa del catálogo actual sin regenerarlo y revisarlo. La clave `service_role` solo vive en la variable de entorno del script: **nunca se guarda en el proyecto ni viaja a la app**.

### Animaciones de los ejercicios

La lista y la ficha de cada ejercicio muestran la animación anatómica local y, cuando hay uno asignado y verificado, el **GIF animado del movimiento** de [Exercise Gym GIFs DB](https://github.com/JahelCuadrado/ExerciseGymGifsDB), servido desde su CDN pública (jsDelivr), sin subir nada a Supabase ni usar claves. Sin GIF se usa la ilustración anatómica local de inicio/fin; nunca un dibujo de palos ni una imagen de RepDB.

- `scripts/mapear-gifs.mjs` genera candidatos para el catálogo actual (228). `scripts/generar-gifs.mjs` comprueba las rutas de su mapa revisado a mano y escribe `js/gifs.js`; ese mapa quedó atrás (75 asignados frente a los 192 de `js/gifs.js`), así que el script se detiene sin escribir nada hasta que el mapa se ponga al día.
- `js/gifs.js` contiene el emparejamiento de 192 de los 228 ejercicios; `urlGif(id)` devuelve la URL o `null`.
- **Aviso de licencia:** el repositorio de los GIFs indica que las imágenes se recopilaron de Internet y que sus autores son otros. Conviene revisar ese punto antes de usar la app con fines comerciales.

### Mapa corporal anatómico

El mapa de «Zonas trabajadas» ya no es una silueta de círculos: muestra un cuerpo con foto gris recortada a la silueta y **cada músculo dibujado por separado**. Los identificadores musculares que llegan en los datos técnicos se agrupan en las 10 zonas de siempre, así que el color principal/secundario funciona igual que antes.

- `js/cuerpo-real.js`: paths musculares y mapeo de zonas, extraídos de [MuscleMap](https://github.com/Jsplice/MuscleMap) (MIT). Se generó con `.tmp/generar-cuerpo-real.mjs` desde los assets del repositorio citado.
- `icons/cuerpo-frente.webp` e `icons/cuerpo-espalda.webp`: fotos base incluidas en el build y en la caché offline.
- La ficha del ejercicio muestra el crédito «Mapa muscular por MuscleMap (MIT)» junto a la atribución de los GIFs.

## Versiones

La versión publicada es la **2.51** (catálogo ampliado a 228 ejercicios); la **2.52 está en preparación** y no se publica sin autorización expresa para esa versión.

- La versión que ve el usuario está en `js/app.js` → `const APP_VERSION` (ahora `2.51`).
- El historial y las novedades de cada versión viven en `version-manifest.json`, que la app consulta para avisar de actualizaciones.
- La caché del service worker es `dantal-v10.29` (`sw.js`); `index.html` carga `js/app.js?v=10.29` y `css/estilos.css?v=10.29`. Al publicar se suben a la vez `APP_VERSION`, el manifiesto, la caché y las referencias `?v=`.

## Privacidad y seguridad

- La clave de Supabase que va en la app es **pública** (anon/publishable). La clave `service_role` **nunca** se incluye.
- Las fotos, los datos de seguridad locales y las fotos de progreso **no se sincronizan**.
- Los reportes de «Ideas e incidencias» son privados del dueño.
- Los avisos globales se guardan en la tabla `avisos` de Supabase: lectura para cuentas autenticadas, escritura solo para el administrador.
- Los catálogos globales viven en la tabla `catalogos`: las cuentas normales solo leen los activos; el dueño ve también los ocultos y puede escribir. Las cuentas normales no pueden borrar usuarios: la función `borrar_usuario_admin(uuid)` comprueba `es_admin()` en la base de datos.
- Las tablas nuevas ya están creadas en el proyecto real; si faltaran, la app sigue funcionando con sus catálogos de serie y el panel indica qué archivo SQL hay que ejecutar.
- El coach IA del servidor usa una sola clave de Gemini como secreto `IA_CLAVE` en Supabase. Nunca viaja a la app ni se guarda en el dispositivo. Cada cuenta tiene un límite de 25 consultas al día (`public.ia_uso` / `registrar_ia_uso()`), **excepto la cuenta del dueño (administradora), que no tiene límite**: la exención se comprueba en la base de datos con `public.es_admin()`, no en la app. Si no hay cuenta o el servidor falla, el chat lo avisa y responde con el motor local. Además, quien quiera puede conectar su propia clave de IA en el navegador (`js/llm.js`): la clave se guarda solo en su dispositivo y las peticiones salen de su navegador al proveedor que elija.
- Política y consentimiento RGPD disponibles en **Ajustes → Privacidad y RGPD**.
- Correo de contacto de la aplicación: **dantal.admin@gmail.com**. En la interfaz y en la política no aparece el nombre ni el correo personal del dueño.
