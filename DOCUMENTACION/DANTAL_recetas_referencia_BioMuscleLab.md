# DANTAL — Recetas de referencia BioMuscleLab
## Paquete de incorporación inicial · revisión de fuentes públicas

**Objetivo:** aportar a DANTAL recetas prácticas, visuales y con cantidades, siguiendo el formato de las capturas compartidas: desayuno, comida, merienda/snack, preentreno, postentreno y cena.

**Origen de la investigación:** capturas facilitadas por el usuario y publicaciones abiertas de BioMuscleLab / BioMuscleLab Recetas. No se ha accedido a contenidos de pago ni a cuentas privadas. Las recetas de este documento están resumidas y redactadas de nuevo; no se copian textos promocionales.

**Importante para OpenCode:** este documento es una fuente de datos para incorporar al catálogo existente. No crear un catálogo paralelo. No inventar macros. Calcularlos únicamente con el motor actual `js/alimentos.js`, después de resolver ingredientes y cantidades. Si una cantidad no está especificada, dejarla pendiente y no publicar esa receta como completa.

---

## 1. Resultado de la búsqueda

Se han localizado:
- **2 publicaciones de Instagram aportadas por el usuario**, con 8 preparaciones visibles en total (4 por día).
- **6 artículos públicos de BioMuscleLab Recetas** con recetas concretas y/o planes diarios.
- **25 propuestas diferenciadas** recopiladas tras agrupar duplicados evidentes entre publicaciones.
- El sitio comercial anuncia un paquete de **200 recetas**, pero el contenido completo del ebook no está expuesto públicamente en la página consultada. No se ha comprado ni descargado ese material. Por tanto, las 25 propuestas no representan las 200 recetas anunciadas.

Las recetas de las capturas se consideran referencias visuales directas. Las restantes proceden de artículos públicos enlazados en cada ficha.

---

## 2. Modelo de datos requerido

Cada receta debe poder clasificarse por:
- `categoriaPrincipal`: `desayuno`, `comida`, `cena`, `merienda`, `snack`, `preentreno`, `postentreno`.
- `categoriasSecundarias`: una o varias categorías adicionales.
- `objetivos`: `ganancia_muscular`, `perdida_grasa`, `mantenimiento`, `rendimiento`.
- `momentoEntrenamiento`: `pre`, `post`, `indiferente`.
- `tiempoPreparacionMin`.
- `raciones`.
- `ingredientes`: alimento catalogado + cantidad + unidad + estado de cantidad.
- `elaboracion`.
- `macros`: calculados por el motor actual; nunca copiar cifras promocionales como si fueran verificadas.
- `fuente`, `urlFuente`, `fechaConsulta`.
- `estadoRevision`: `lista_para_validar`, `pendiente_cantidades` o `pendiente_ingredientes`.

Una receta puede pertenecer a varias categorías. Por ejemplo, una tortilla puede ser desayuno o cena; un batido puede ser merienda o postentreno. No duplicar registros para resolverlo.

---

# 3. Recetas recopiladas

## A. Capturas de Instagram facilitadas por el usuario

### BML-001 — Omelette de claras con espinacas y champiñones
- **Categoría:** desayuno
- **Secundarias:** cena
- **Objetivos orientativos:** ganancia muscular, pérdida de grasa, mantenimiento
- **Tiempo:** no indicado
- **Ingredientes por ración:**
  - Claras de huevo: 200 g
  - Espinacas: 50 g
  - Champiñones: 80 g
  - Aceite de oliva: 5 g
  - Pan integral: 60 g
- **Preparación:** saltear champiñones y espinacas con el aceite; incorporar las claras batidas y cuajar. Acompañar con el pan integral.
- **Estado:** lista para validar
- **Fuente:** captura Instagram @biomusclelap, carrusel «Plan para ganar músculo — Día 5, viernes», imagen 11/12.

### BML-002 — Salmón con puré de boniato y espárragos
- **Categoría:** comida
- **Secundarias:** cena
- **Objetivos orientativos:** ganancia muscular, mantenimiento, rendimiento
- **Ingredientes por ración:**
  - Salmón: 180 g
  - Boniato cocido: 150 g
  - Espárragos: 100 g
  - Aceite de oliva: 5 g
- **Preparación:** cocinar el salmón a la plancha; cocer y triturar el boniato; cocinar los espárragos a la plancha o al vapor y servir junto al pescado.
- **Estado:** lista para validar
- **Fuente:** captura Instagram @biomusclelap, carrusel «Plan para ganar músculo — Día 5, viernes», imagen 11/12.

### BML-003 — Batido de proteína, leche, plátano y crema de cacahuete
- **Categoría:** merienda
- **Secundarias:** preentreno, postentreno
- **Objetivos orientativos:** ganancia muscular, rendimiento
- **Ingredientes por ración:**
  - Proteína en polvo sabor chocolate: 30 g
  - Leche desnatada: 250 ml
  - Plátano: 120 g
  - Crema de cacahuete: 15 g
  - Cacao puro sin azúcar: 5 g
- **Preparación:** triturar todos los ingredientes hasta obtener una mezcla homogénea. Añadir hielo o agua si se desea una textura más ligera.
- **Estado:** lista para validar
- **Fuente:** captura Instagram @biomusclelap, carrusel «Plan para ganar músculo — Día 5, viernes», imagen 11/12.

### BML-004 — Ternera magra con arroz integral y verduras
- **Categoría:** cena
- **Secundarias:** comida
- **Objetivos orientativos:** ganancia muscular, mantenimiento, rendimiento
- **Ingredientes por ración:**
  - Carne magra de vacuno: 180 g
  - Arroz integral cocido: 150 g
  - Mezcla de verduras (pimiento, calabacín, zanahoria y judía verde): 150 g
  - Aceite de oliva: 5 g
- **Preparación:** cocinar el arroz; saltear la carne en dados o tiras; cocinar las verduras con el aceite y servir todo junto.
- **Estado:** lista para validar
- **Fuente:** captura Instagram @biomusclelap, carrusel «Plan para ganar músculo — Día 5, viernes», imagen 11/12.

### BML-005 — Tostadas integrales con aguacate, tomate y chía
- **Categoría:** desayuno
- **Secundarias:** merienda
- **Objetivos orientativos:** mantenimiento, rendimiento
- **Ingredientes por ración:**
  - Pan integral: 60 g
  - Aguacate: 70 g
  - Tomate: 80 g
  - Semillas de chía: 10 g
- **Preparación:** tostar el pan; repartir el aguacate machacado y el tomate en rodajas; terminar con las semillas de chía.
- **Estado:** lista para validar
- **Fuente:** captura Instagram @biomusclelap, carrusel «Plan para ganar músculo — Día 4, jueves», imagen 9/12.

### BML-006 — Pollo con arroz integral y verduras
- **Categoría:** comida
- **Secundarias:** cena, meal_prep
- **Objetivos orientativos:** ganancia muscular, pérdida de grasa, mantenimiento
- **Ingredientes por ración:**
  - Pechuga de pollo: 180 g
  - Arroz integral cocido: 150 g
  - Brócoli: 80 g
  - Zanahoria: 60 g
  - Calabacín: 60 g
  - Aceite de oliva: 5 g
- **Preparación:** cocinar el arroz; hacer el pollo a la plancha; saltear o cocinar al vapor las verduras y montar el plato.
- **Estado:** lista para validar
- **Fuente:** captura Instagram @biomusclelap, carrusel «Plan para ganar músculo — Día 4, jueves», imagen 9/12.

### BML-007 — Batido de proteína con avena, cacao y almendras
- **Categoría:** merienda
- **Secundarias:** preentreno, postentreno
- **Objetivos orientativos:** ganancia muscular, rendimiento
- **Ingredientes por ración:**
  - Proteína en polvo sabor chocolate: 30 g
  - Leche desnatada: 250 ml
  - Avena: 30 g
  - Cacao puro sin azúcar: 10 g
  - Almendras: 15 g
- **Preparación:** triturar la leche, proteína, avena y cacao. Servir y añadir las almendras picadas, o triturarlas con el resto.
- **Estado:** lista para validar
- **Fuente:** captura Instagram @biomusclelap, carrusel «Plan para ganar músculo — Día 4, jueves», imagen 9/12.

### BML-008 — Salmón con quinoa y espárragos
- **Categoría:** cena
- **Secundarias:** comida
- **Objetivos orientativos:** ganancia muscular, mantenimiento, rendimiento
- **Ingredientes por ración:**
  - Salmón: 180 g
  - Quinoa cocida: 150 g
  - Espárragos: 100 g
  - Aceite de oliva: 5 g
- **Preparación:** cocinar la quinoa; hacer el salmón a la plancha o al horno; cocinar los espárragos y servir.
- **Estado:** lista para validar
- **Fuente:** captura Instagram @biomusclelap, carrusel «Plan para ganar músculo — Día 4, jueves», imagen 9/12.

---

## B. Artículo público: 4 desayunos estratégicos

### BML-009 — Avena cremosa con proteína y plátano
- **Categoría:** desayuno
- **Secundarias:** merienda
- **Objetivos orientativos:** ganancia muscular, mantenimiento
- **Ingredientes por ración:** avena 70 g; leche o bebida vegetal 250 ml; proteína en polvo 20 g; medio plátano; crema de cacahuete 10 g.
- **Preparación:** cocer la avena con la leche 5–7 minutos; retirar del fuego y mezclar la proteína; añadir el plátano y la crema de cacahuete.
- **Tiempo publicado:** 10 minutos.
- **Estado:** lista para validar; resolver qué bebida vegetal se usa si se elige esa alternativa.
- **Fuente:** https://recetas-biomusclelap.beehiiv.com/p/4-desayunos-estrategicos-para-energia-estable-musculo-y-control-de-peso

### BML-010 — Omelette de espinacas, queso y tostada integral
- **Categoría:** desayuno
- **Secundarias:** cena
- **Objetivos orientativos:** ganancia muscular, mantenimiento, pérdida de grasa (con ajuste de ración)
- **Ingredientes por ración:** 3 huevos; espinacas 1 taza; queso bajo en grasa 30 g; 1 tostada integral; aceite de oliva 5 ml.
- **Preparación:** saltear las espinacas; añadir los huevos batidos; incorporar el queso y cuajar; acompañar con la tostada.
- **Tiempo publicado:** 10 minutos.
- **Estado:** pendiente de convertir la medida de espinacas y tostada a gramos verificables.
- **Fuente:** https://recetas-biomusclelap.beehiiv.com/p/4-desayunos-estrategicos-para-energia-estable-musculo-y-control-de-peso

### BML-011 — Yogur griego con avena, frutos rojos y nueces
- **Categoría:** desayuno
- **Secundarias:** merienda
- **Objetivos orientativos:** mantenimiento, ganancia muscular
- **Ingredientes por ración:** yogur griego natural 250 g; avena 40 g; frutos rojos 80 g; nueces 15 g.
- **Preparación:** poner el yogur en un bol, mezclar con la avena y añadir frutos rojos y nueces.
- **Tiempo publicado:** 5 minutos.
- **Estado:** lista para validar.
- **Fuente:** https://recetas-biomusclelap.beehiiv.com/p/4-desayunos-estrategicos-para-energia-estable-musculo-y-control-de-peso

### BML-012 — Batido postentreno de plátano y avena
- **Categoría:** postentreno
- **Secundarias:** merienda
- **Objetivos orientativos:** ganancia muscular, rendimiento
- **Ingredientes por ración:** proteína whey 30 g; leche o bebida vegetal 250 ml; plátano 1 unidad; avena 20 g.
- **Preparación:** triturar todos los ingredientes durante unos 30 segundos. Añadir hielo si se desea.
- **Tiempo publicado:** 3 minutos.
- **Estado:** pendiente de fijar peso del plátano y tipo exacto de leche/bebida.
- **Fuente:** https://recetas-biomusclelap.beehiiv.com/p/4-desayunos-estrategicos-para-energia-estable-musculo-y-control-de-peso

---

## C. Artículo público: 5 recetas rápidas altas en proteína

### BML-013 — Tostadas integrales de atún y yogur
- **Categoría:** desayuno
- **Secundarias:** merienda, cena
- **Objetivos orientativos:** pérdida de grasa, mantenimiento, ganancia muscular
- **Ingredientes por ración:** 1 lata grande de atún al natural; 2 tostadas integrales; 1 cucharada de yogur griego natural (o mayonesa ligera); limón, sal y pimienta.
- **Preparación:** escurrir el atún y mezclarlo con el yogur y condimentos; repartir sobre las tostadas.
- **Tiempo publicado:** 5–7 minutos.
- **Estado:** pendiente de gramos netos de atún, pan y yogur.
- **Fuente:** https://biomusclelap.beehiiv.com/p/5-recetas-rapidas-y-altas-en-proteina-listas-en-menos-de-15-minutos

### BML-014 — Wrap integral de carne magra o pavo
- **Categoría:** comida
- **Secundarias:** cena
- **Objetivos orientativos:** ganancia muscular, mantenimiento
- **Ingredientes por ración:** carne picada magra o pavo 120–150 g; 1 tortilla integral; lechuga y tomate; sal, pimienta y pimentón.
- **Preparación:** cocinar la carne con las especias; calentar la tortilla; rellenar con la carne, lechuga y tomate.
- **Tiempo publicado:** 10–12 minutos.
- **Estado:** pendiente de cantidades en gramos de tortilla y verduras; crear variantes separadas de carne y pavo solo si el catálogo las necesita.
- **Fuente:** https://biomusclelap.beehiiv.com/p/5-recetas-rapidas-y-altas-en-proteina-listas-en-menos-de-15-minutos

---

## D. Artículo público: 5 recetas altas en proteína

### BML-015 — Bol de yogur proteico con avena y frutos rojos
- **Categoría:** desayuno
- **Secundarias:** merienda, postentreno
- **Objetivos orientativos:** ganancia muscular, mantenimiento
- **Ingredientes por ración:** yogur griego natural desnatado 200 g; proteína en polvo 30 g; avena 30 g; frutos rojos 50 g; miel o edulcorante opcional.
- **Preparación:** mezclar el yogur con la proteína; incorporar la avena y terminar con los frutos rojos.
- **Aporte publicado, no verificado:** 380 kcal y 42 g proteína.
- **Estado:** lista para validar; recalcular macros con DANTAL y no importar las cifras publicadas como verificadas.
- **Fuente:** https://biomusclelap.beehiiv.com/p/5-recetas-altas-en-proteina-simples-rapidas-y-efectivas-lista-exclusiva

### BML-016 — Revuelto de claras, huevo, queso y espinacas
- **Categoría:** desayuno
- **Secundarias:** cena
- **Objetivos orientativos:** pérdida de grasa, ganancia muscular, mantenimiento
- **Ingredientes por ración:** claras 200 g; 1 huevo entero; queso bajo en grasa 30 g; espinacas u otras verduras (cantidad no indicada); aceite en spray.
- **Preparación:** batir claras y huevo; cocinar en sartén antiadherente; añadir verduras y queso; terminar de cuajar.
- **Aporte publicado, no verificado:** 300 kcal y 40 g proteína.
- **Estado:** pendiente de cantidad de verduras y aceite; recalcular macros.
- **Fuente:** https://biomusclelap.beehiiv.com/p/5-recetas-altas-en-proteina-simples-rapidas-y-efectivas-lista-exclusiva

### BML-017 — Tacos integrales de carne magra
- **Categoría:** cena
- **Secundarias:** comida
- **Objetivos orientativos:** ganancia muscular, mantenimiento
- **Ingredientes por ración:** carne picada magra 90/10 150 g; 2 tortillas integrales pequeñas; cebolla y pimiento (sin cantidades); salsa baja en azúcar.
- **Preparación:** cocinar la carne con cebolla y pimiento; calentar las tortillas; rellenar y añadir la salsa.
- **Aporte publicado, no verificado:** 500 kcal y 38–40 g proteína.
- **Estado:** pendiente de cantidades de verduras, tortillas y salsa; recalcular macros.
- **Fuente:** https://biomusclelap.beehiiv.com/p/5-recetas-altas-en-proteina-simples-rapidas-y-efectivas-lista-exclusiva

---

## E. Artículo público: plan diario para ganar músculo o perder peso

### BML-018 — Avena caliente con leche, plátano y crema de cacahuete
- **Categoría:** desayuno
- **Objetivos orientativos:** ganancia muscular
- **Ingredientes por ración:** avena 80 g; leche semidesnatada o bebida vegetal 300 ml; plátano mediano 1 unidad; crema de cacahuete 15 g.
- **Preparación:** cocer la avena con la leche 5–7 minutos; servir con plátano en rodajas y crema de cacahuete.
- **Estado:** pendiente de fijar tipo de leche y peso comestible del plátano.
- **Fuente:** https://recetas-biomusclelap.beehiiv.com/p/que-comer-manana-plan-diario-sin-improvisar

### BML-019 — Pollo a la plancha con arroz
- **Categoría:** comida
- **Secundarias:** meal_prep
- **Objetivos orientativos:** ganancia muscular
- **Ingredientes por ración:** pechuga de pollo cruda 180 g; arroz blanco crudo 120 g; aceite de oliva 10 ml; sal y especias.
- **Preparación:** cocer el arroz; cocinar el pollo a la plancha con el aceite y especias; servir junto.
- **Estado:** lista para validar; comprobar que el arroz se registra en peso crudo.
- **Fuente:** https://recetas-biomusclelap.beehiiv.com/p/que-comer-manana-plan-diario-sin-improvisar

### BML-020 — Salmón a la plancha con puré de patata
- **Categoría:** cena
- **Secundarias:** comida
- **Objetivos orientativos:** ganancia muscular, mantenimiento
- **Ingredientes por ración:** salmón fresco 180 g; patata 300 g; aceite de oliva 10 ml; sal.
- **Preparación:** cocer la patata y triturar; cocinar el salmón a la plancha; servir con el puré.
- **Estado:** lista para validar.
- **Fuente:** https://recetas-biomusclelap.beehiiv.com/p/que-comer-manana-plan-diario-sin-improvisar

### BML-021 — Yogur griego natural con miel
- **Categoría:** merienda
- **Secundarias:** postre
- **Objetivos orientativos:** mantenimiento, ganancia muscular
- **Ingredientes por ración:** yogur griego natural 250 g; miel 20 g.
- **Preparación:** mezclar y servir frío.
- **Estado:** lista para validar; comprobar el tipo de yogur y no etiquetarlo automáticamente como alto en proteína.
- **Fuente:** https://recetas-biomusclelap.beehiiv.com/p/que-comer-manana-plan-diario-sin-improvisar

### BML-022 — Kéfir con avena y frutos rojos
- **Categoría:** desayuno
- **Secundarias:** merienda
- **Objetivos orientativos:** pérdida de grasa, mantenimiento
- **Ingredientes por ración:** kéfir natural 250 ml; avena 35 g; frambuesas o frutos rojos 80 g.
- **Preparación:** mezclar en un bol y dejar reposar unos minutos si se desea ablandar la avena.
- **Estado:** lista para validar.
- **Fuente:** https://recetas-biomusclelap.beehiiv.com/p/que-comer-manana-plan-diario-sin-improvisar

### BML-023 — Pescado blanco con cuscús y espárragos
- **Categoría:** comida
- **Secundarias:** cena
- **Objetivos orientativos:** pérdida de grasa, mantenimiento
- **Ingredientes por ración:** pescado blanco 160 g; cuscús seco 60 g; espárragos 150 g; sal.
- **Preparación:** hidratar el cuscús con agua caliente; cocinar el pescado a la plancha; saltear los espárragos y servir.
- **Estado:** lista para validar; especificar especie de pescado blanco antes de calcular macros.
- **Fuente:** https://recetas-biomusclelap.beehiiv.com/p/que-comer-manana-plan-diario-sin-improvisar

### BML-024 — Pavo a la plancha con coliflor
- **Categoría:** cena
- **Secundarias:** comida
- **Objetivos orientativos:** pérdida de grasa, mantenimiento
- **Ingredientes por ración:** pechuga de pavo 160 g; coliflor 250 g; especias.
- **Preparación:** cocinar el pavo a la plancha; hervir o saltear la coliflor; condimentar y servir.
- **Estado:** lista para validar; aclarar si el peso del pavo es crudo.
- **Fuente:** https://recetas-biomusclelap.beehiiv.com/p/que-comer-manana-plan-diario-sin-improvisar

### BML-025 — Ricotta ligera con pera
- **Categoría:** merienda
- **Secundarias:** desayuno, postre
- **Objetivos orientativos:** pérdida de grasa, mantenimiento
- **Ingredientes por ración:** ricotta ligera 150 g; pera 1 unidad.
- **Preparación:** cortar la pera en dados y mezclar con la ricotta.
- **Estado:** pendiente de peso comestible de la pera y de resolver el producto equivalente disponible en España.
- **Fuente:** https://recetas-biomusclelap.beehiiv.com/p/que-comer-manana-plan-diario-sin-improvisar

---

## 4. Reglas de adaptación a DANTAL

1. Español de España en nombres, descripciones, ingredientes y elaboración.
2. Usar productos habituales en supermercados españoles. Ejemplos: plátano (no banana), boniato (también conocido como batata), crema de cacahuete 100 %, queso fresco batido/requesón cuando corresponda.
3. No cambiar ingredientes ni cantidades sin dejar constancia de la adaptación.
4. No asumir que todas las recetas son apropiadas para pérdida de grasa o ganancia muscular por su nombre. Los objetivos son etiquetas orientativas y deben validarse por composición y ración.
5. Las etiquetas preentreno/postentreno son sugerencias de uso, no reglas fisiológicas rígidas.
6. No asignar macros publicados por la fuente como datos verificados. Recalcular desde ingredientes con el motor actual.
7. Distinguir peso crudo y cocido en arroz, quinoa, carne, pescado y verduras.
8. No crear variantes duplicadas como registros separados si basta con una receta y varias categorías.
9. No incluir ingredientes opcionales como si fueran obligatorios.
10. No incorporar imágenes ajenas descargadas sin permiso. Se puede usar una imagen propia o recurso con licencia compatible.

## 5. Instrucción para incorporación técnica

Este documento NO autoriza a sustituir el catálogo ni a borrar recetas. Incorporar estas propuestas al catálogo existente solo después de:
- resolver los ingredientes contra el catálogo actual;
- normalizar cantidades y unidades;
- comprobar rendimiento por ración;
- calcular macros con `js/alimentos.js`;
- completar categorías y objetivos;
- comprobar que diario, planificador, favoritos y Coach IA reciben la misma receta y los mismos macros.

Mantener las 25 fichas con su identificador de referencia `BML-001` a `BML-025` como trazabilidad de origen. Los IDs definitivos de DANTAL deben seguir la convención actual y ser únicos.

## 6. Fuentes públicas

1. Capturas del usuario: @biomusclelap, carruseles «Plan para ganar músculo — Día 4, jueves» (9/12) y «Día 5, viernes» (11/12).
2. 4 desayunos estratégicos: https://recetas-biomusclelap.beehiiv.com/p/4-desayunos-estrategicos-para-energia-estable-musculo-y-control-de-peso
3. 5 recetas rápidas altas en proteína: https://biomusclelap.beehiiv.com/p/5-recetas-rapidas-y-altas-en-proteina-listas-en-menos-de-15-minutos
4. 5 recetas altas en proteína: https://biomusclelap.beehiiv.com/p/5-recetas-altas-en-proteina-simples-rapidas-y-efectivas-lista-exclusiva
5. Plan diario ganar músculo/perder peso: https://recetas-biomusclelap.beehiiv.com/p/que-comer-manana-plan-diario-sin-improvisar
6. 6 recetas prácticas: https://biomusclelap.beehiiv.com/p/6-recetas-practicas-con-preparacion-para-ganar-musculo-o-perder-peso
7. Presentación comercial del pack de 200 recetas (contenido completo no accesible en abierto): https://biomusclelap.com/recetasbml
