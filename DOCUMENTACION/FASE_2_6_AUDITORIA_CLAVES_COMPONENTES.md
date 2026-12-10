# Auditoría — Fase 2.6: claves heredadas en `componentes` HSN

**Proyecto:** MiEntrenamiento / DANTAL  
**Fecha:** 2026-11-26  
**Fase:** 2.6 — auditoría exclusiva. No se ha iniciado la 2.7, el escáner ni nuevas integraciones.  
**Versión de catálogo auditada:** HSN v5 (`fechaImportación: 2026-11-25`, enriquecimiento `2026-11-26`).  
**Última versión offline conocida:** `dantal-v8.2`.  
**Referencias previas:** `DOCUMENTACION/AUDITORIA_MODULO_SUPLEMENTOS.md`, `DOCUMENTACION/FASE_2_1_2_4_CIERRE_SUPLEMENTOS.md`, `DOCUMENTACION/FASE_2_5_CIERRE_SINDATO.md`.  
**Apéndice auditable:** `DOCUMENTACION/FASE_2_6_INVENTARIO_COMPONENTES.csv` (2.816 filas, una por clave).  
**Estado:** auditoría completada para revisión. **No se ha normalizado, renombrado, fusionado ni eliminado ninguna clave.**

---

## 1. Resumen ejecutivo

- El catálogo HSN v5 contiene **966 bases** y **2.546 variantes**.
- `componentes` aparece **solo en variantes**: 2.546 variantes con el campo; **0 bases** con `componentes`.
- Hay **12.530 apariciones** de componentes y **2.816 claves únicas**.
- La clasificación final queda así:

| Categoría primaria | Claves | Apariciones | Variantes afectadas | Productos base afectados |
|---|---:|---:|---:|---:|
| Claves heredadas | 2.017 | 6.890 | 760 | 760 |
| Ingredientes activos | 513 | 1.711 | 389 | 389 |
| Aminoácidos | 84 | 1.904 | 126 | 116 |
| Minerales | 68 | 873 | 241 | 241 |
| Componentes específicos de suplementos | 67 | 273 | 148 | 148 |
| Vitaminas | 61 | 791 | 285 | 285 |
| Nutrientes | 6 | 88 | 76 | 76 |
| Identificadores comerciales | 0 | 0 | 0 | 0 |
| Claves desconocidas | 0 | 0 | 0 | 0 |

- **No se encontró ningún SKU, EAN, GTIN, lote, marca o precio dentro de `componentes`**: esos datos viven en sus campos propios y no deben moverse.
- El ruido dominante son **artefactos de importación**: 2.004 claves marcadas, 6.382 apariciones agregadas; 6.303 empiezan por carácter numérico y 5.766 de ellas tienen una pareja semántica por valor.
- Hay **420 co-ocurrencias exactas de aminoácidos** entre claves `amino_*` y claves `bare`, con el mismo valor, unidad y base; afectan a 31 claves, 75 variantes y 65 productos base.
- Hay **10 trazas individuales** `no_verificable`, todas con valor `0`, en 6 variantes y 8 claves.
- **29 claves** tienen coincidencia literal en código, pero la mayoría son texto, etiquetas de UI o datos de alimentos, no un consumo semántico distinto del consumo genérico.

**Conclusión operativa:** conservar el catálogo v5 tal cual. Solo se recomienda un mapa de presentación para aminoácidos y una revisión futura de equivalencias declaradas, siempre con migración y sin tocar snapshots históricos.

---

## 2. Método

### 2.1 Lectura estrictamente estática

1. Se leyó `js/hsn-catalogo.js` como texto y se extrajo el objeto con:

   ```python
   ini = txt.index("export const HSN_CATALOGO = ") + len("export const HSN_CATALOGO = ")
   cat, _ = json.JSONDecoder().raw_decode(txt[ini:])
   ```

   `raw_decode()` es necesario porque el archivo termina con `export default HSN_CATALOGO;` y no es un JSON puro.

2. Se recorrieron `bases` y `variantes` sin escritura. No se ejecutó código de la app, no se abrió IndexedDB, no se llamó a Supabase y no se modificó ningún archivo de producción.

3. Se cruzaron todas las claves con:
   - `js/suplementos.js`
   - `js/suplementos-idb.js`
   - `js/suplementos-ui.js`
   - `js/informe-nutricion.js`
   - `js/app.js`
   - `js/alimentos.js`
   - `js/escaner.js`
   - resto de `js/*.js` e `index.html` para detectar coincidencias literales.

### 2.2 Scripts de evidencia

Ubicados en `C:\Users\talaso\AppData\Local\Temp\opencode\`:

| Archivo | Función |
|---|---|
| `analizar_fase26_inventario.py` | Parsea el catálogo y produce `resultado_fase26_inventario.json`. |
| `analizar_fase26_duplicados.py` | Detecta duplicados aminoácidos, artefactos numéricos y solapamientos con `micros100`. |
| `analizar_fase26_detalles.py` | Resume `trazabilidadComponentes` y `trazabilidadCampos`. |
| `clasificar_fase26.py` | Aplica reglas, escribe el CSV y produce `resultado_fase26_clasificacion.json`. |

El CSV se generó con `encoding="utf-8-sig"` para conservar tildes y facilitar su apertura en hojas de cálculo.

### 2.3 Criterio de clasificación

Se asignó **una categoría primaria** por clave y se añadieron **banderas independientes**. En particular:

- `trazabilidad_individual`: la clave aparece al menos una vez en `trazabilidadComponentes`.
- `duplicado_amino_confirmado`: existe pareja `amino_*` ↔ clave bare con igual valor, unidad y base.
- `posible_duplicado_por_valor`: el prefijo numérico de una clave coincide con el valor de otra clave de la misma variante.
- `artifacto_importacion`: clave numérica, truncada con `_` o cabecera de tabla.
- `extracto_vs_equivalencia`: coexistencia de `extracto_de_*` y `equivalencia_de_*`.
- `referencia_literal_en_codigo`: coincidencia textual en código; **no implica consumo semántico**.
- `subtotal_nutriente`: subtipo de `de las cuales…` / `de los cuales…`.

**Regla importante:** no se declaró equivalencia por similitud de nombres. Sales minerales, formas de vitaminas, extractos, equivalencias y formas patentadas se conservan como entidades separadas.

---

## 3. Inventario del catálogo

### 3.1 Estructura

| Concepto | Resultado |
|---|---:|
| `version` | 5 |
| Bases declaradas / reales | 966 / 966 |
| Variantes declaradas / reales | 2.546 / 2.546 |
| Bases con `componentes` | 0 |
| Variantes con `componentes` | 2.546 |
| Apariciones totales | 12.530 |
| Claves únicas | 2.816 |
| Variantes con `trazabilidadCampos` | 2.546 |
| Variantes con `trazabilidadCampos.componentes` | 40 |
| Variantes con `trazabilidadComponentes` | 6 |
| Apariciones en `trazabilidadComponentes` | 10 |
| Claves únicas con traza individual | 8 |

Los 14 campos con trazabilidad genérica son: `nombre`, `marca`, `linea`, `sku`, `ean`, `sabor`, `formato`, `tamanoRacion`, `macros100`, `ingredientes`, `alergenos14`, `precio`, `macrosRacionDeclarada` y `componentes`.

### 3.2 Trazabilidad individual

Las 8 claves con traza individual son:

`0_5g`, `0_g`, `1_1g`, `1_5g`, `2g`, `3g`, `5g`, `96g`.

Todas están declaradas con `estado: "no_verificable"` y `valor: 0`. Las 6 variantes afectadas son:

| Variante | Claves con traza |
|---|---|
| `hsn-var:essential-series:proteina-de-garbanzo:22270` | `3g`, `0_g` |
| `hsn-var:essential-series:proteina-de-guisante-aislada-2-0:18450` | `5g` |
| `hsn-var:essential-series:proteina-de-lenteja:23151` | `2g`, `0_g` |
| `hsn-var:raw-series:aislado-de-proteina-hidrolizada-clear-whey:23511` | `0_5g` |
| `hsn-var:raw-series:caseinato-de-calcio:18478` | `1_1g`, `96g` |
| `hsn-var:raw-series:peptopro-hidrolizado-de-caseina-en-polvo:17116` | `1_5g`, `0_g` |

**Lectura:** son clave de artefacto con traza, no datos nutricionales verificables. No deben convertirse en cero nutricional ni en macro.

---

## 4. Clasificación detallada

### 4.1 Banderas transversales

| Bandera | Claves | Apariciones agregadas | Variantes | Productos |
|---|---:|---:|---:|---:|
| `posible_duplicado_por_valor` | 2.615 | 10.411 | 770 | 760 |
| `artifacto_importacion` | 2.004 | 6.382 | 760 | 760 |
| `extracto_vs_equivalencia` | 233 | 781 | 234 | 234 |
| `duplicado_amino_confirmado` | 31 | 1.371 | 75 | 65 |
| `referencia_literal_en_codigo` | 29 | 972 | 238 | 228 |
| `trazabilidad_individual` | 8 | 176 | 138 | 138 |
| `subtotal_nutriente` | 4 | 16 | 10 | 10 |

Notas:

- Las apariciones por bandera suman cada clave completa; una clave puede pertenecer a varias banderas.
- En `duplicado_amino_confirmado`, las 1.371 apariciones agregadas corresponden a 420 co-ocurrencias exactas, porque cada pareja incrementa dos claves.
- En `trazabilidad_individual`, las 176 apariciones son todas las apariciones de esas 8 claves como componentes; solo 10 están realmente trazadas en las 6 variantes citadas.

### 4.2 Claves heredadas y artefactos

Incluyen:

- Claves numéricas: `400_mg`, `120_6_mg`, `5000_mg`, `0_01_g`, `96g`, etc.
- Cabeceras y subtotales de tabla: `cantidad_de_nutrientes` (211), `por_servicio` (205), `por_dosis_diaria` (6), `amino_aminoacido_por` (59), clave vacía `""` (16).
- Etiquetas truncadas por el extractor: `extracto_de_fruto_de_cayena_4_1_360_000_`, `complejo_de_lípidos_polares_de_extracto_`, `ubiquinol_kaneka_ubiquinol_coenzima_q10_`, etc.
- Sales con valor incrustado en la clave: `de_1383_8mg_de_citrato_de_magnesio`, `de_5000mg_l_citrulina_dl_malato_2_1`, `de_10mg_de_hexanicotinado_de_inositol`.

Ratios más frecuentes entre el número de la clave artefacto y el valor de su pareja semántica: **1** (1.932), **2** (1.129), **3** (343), **10** (99), **5** (53). El ratio 2 suele indicar que el extractor duplicó la dosis por ración; el ratio 1, que copió la cifra como clave y como valor.

Ejemplo verificado en `Skin Care * 60 veg caps`:

| Clave artefacto | Número en clave | Valor declarado | Pareja semántica | Valor pareja | Unidad |
|---|---:|---:|---|---:|---|
| `400_mg` | 400 | 800 | `vitamina_b3_como_nicotinamida` | 400 | mg |
| `240_mg` | 240 | 480 | `extracto_de_hoja_de_polypodium_leucotomo` | 240 | mg |
| `3600_mg` | 3.600 | 7.200 | `equivalencia_de_hoja` | 3.600 | mg |

**No se ha corregido ninguno.** La duplicación se documenta para decidir si el extractor debe cambiar en una fase futura.

### 4.3 Aminoácidos

- 84 claves, 1.904 apariciones.
- 31 claves participan en 420 duplicados exactos con el mismo valor, unidad y base.
- Ejemplos: `amino_l_alanina` ↔ `alanina`, `amino_glicina` ↔ `glicina`, `amino_l_leucina` ↔ `leucina`.
- También existen variantes truncadas: `amino_treonina`, `amino_tirosina`, `amino_valina`, con una co-ocurrencia cada una.

**Dependencia de presentación:** `js/suplementos-ui.js:190-201` define `ETIQUETAS_AMINOACIDOS` con claves **bare** (`alanina`, `glicina`, …). Por tanto:

- La clave `alanina` se muestra como «Alanina».
- La clave `amino_l_alanina` cae en el respaldo legible y se muestra como `amino l alanina`.

No es un error de datos, sino una oportunidad de **mapa de presentación**, sin renombrar claves.

### 4.4 Minerales y vitaminas

- Minerales: 68 claves, 873 apariciones. Incluye elementos (`calcio`, `hierro`, `magnesio`, `potasio`, `zinc`, `fósforo`, `cloruro`) y sales (`de_citrato_de_magnesio`, `de_bisglicinato_ferroso`, `de_gluconato_cúprico`, `de_pirofosfato_férrico`, `de_tetraborato_disódico_decahidratado`).
- Vitaminas: 61 claves, 791 apariciones. Incluye formas declaradas (`vitamina_b3_como_nicotinamida`, `de_clorhidrato_de_piridoxina`, `biotina_como_d_biotina`) y compuestos afines (`beta_caroteno`, `de_nicotinamida`, `nadh_microencapsulado_panmol`).

**No se debe mapear** `citrato_de_magnesio` a `magnesio` sin el factor de conversión declarado. Lo mismo aplica a `vitamina_c` frente a `ácido_ascorbico` o a formas patentadas de B12.

Además, `calcio`, `hierro`, `potasio`, `magnesio`, `fosforo`, `zinc`, `vitA`, `vitC`, `vitD`, `vitE`, `vitB1`, `vitB2`, `vitB6`, `vitB12` y `folato` pertenecen al namespace `micros100` definido en `js/escaner.js:19-36`. Su aparición como texto en `js/alimentos-naturales.js` es dato de alimentos, **no consumo de `componentes`**.

### 4.5 Ingredientes activos y componentes específicos

- Ingredientes activos: 513 claves, 1.711 apariciones. Incluye extractos, polifenoles, carotenoides, enzimas, probióticos, péptidos y compuestos vegetales (`curcumina`, `piperina`, `lactasa_beta_galactosidasa`, `equivalencia_de_hoja`, etc.).
- Componentes específicos: 67 claves, 273 apariciones. Incluye `cafeína`, `creatina`, `beta_alanina`, `citrulina`, `carnitina`, `colageno`, `coenzima_q10`/`ubiquinol`, `melatonina`, etc.

Las 36 claves `equivalencia_de_*` se han clasificado como ingredientes activos con bandera `extracto_vs_equivalencia`. Representan la cantidad equivalente de materia vegetal, no el extracto concentrado; por eso se conservan separadas.

Los 4 subtotales detectados son:

`de_las_cuales_monoinsaturadas`, `de_las_cuales_poliinsaturadas`, `de_los_cuales_almidón`, `de_los_cuales_polialcoholes`.

Se clasifican como `Nutrientes` con bandera `subtotal_nutriente`. No se suman dos veces con los macros.

---

## 5. Dependencias en el proyecto

### 5.1 Consumo genérico

Todas las claves, sin excepción, son consumidas de forma genérica por la capa de suplementos:

| Archivo | Referencia | Comportamiento |
|---|---|---|
| `js/suplementos.js:85-97` | `normalizarComponentes()` | Acepta cualquier clave; valida `valor`, `unidad`, `base` y `estado`. No hay lista blanca. |
| `js/suplementos.js:100-116` | `normalizarTrazasComponentes()` | Normaliza la traza individual por clave. |
| `js/suplementos.js:182-183` | Importación | Convierte `componentes` y `trazabilidadComponentes` desde el catálogo. |
| `js/suplementos.js:191` | `noDisponible` | Marca `componentes` como no disponible solo si no hay claves. |
| `js/suplementos.js:371-381` | `escalarComponentes()` | Escala por `gramos/100` o `gramos/racion`; no interpreta el nombre. |
| `js/suplementos.js:408,437-441` | `calcularToma()` y snapshot | Guarda el valor escalado y la declaración original `componentesDeclarados`. |
| `js/suplementos.js:468-520` | `declaracionComponentes()` / `recalcularToma()` | Reconstruye la declaración desde el snapshot para no escalar dos veces. |
| `js/suplementos-ui.js:252-295` | `htmlFicha()` | Muestra todas las claves; aplica `etiquetaComponente()` solo si hay etiqueta. |
| `js/suplementos-idb.js:60-69,142-163` | `huella()` e importación | Cualquier cambio en `componentes` cambia la huella y cuenta como `actualizados`. |

**Implicación:** renombrar, fusionar o borrar una clave altera la huella de todas las fichas afectadas y provoca una reimportación. Las tomas antiguas conservan su snapshot porque `entradaSuplemento()` guarda `componentes` y `componentesDeclarados` dentro de la entrada del Diario.

### 5.2 Módulos que NO suman componentes

| Archivo | Referencia | Comportamiento |
|---|---|---|
| `js/informe-nutricion.js:19-20` | `CLAVES` / `CLAVES_COMBINABLES` | Solo `kcal`, `prot`, `carbs`, `grasa`, `fibra`, `vasos`, `aguaMl`; los componentes quedan fuera. |
| `js/informe-nutricion.js:186` | Nota del informe | «Cafeína, creatina y otros componentes se muestran aparte, nunca dentro de macros o micronutrientes». |
| `js/app.js:2894` | Texto de vista | Misma exclusión en la vista combinada. |
| `js/escaner.js:19-36` | `CLAVES_MICROS` | Namespace separado para Open Food Facts. |
| `js/alimentos.js` | Sin coincidencias | No referencia `componentes`, `trazabilidadComponentes`, `amino_*`, `creatina` ni `cafeína`. |

### 5.3 Referencias literales

29 claves tienen coincidencia textual en código. Se agrupan así:

- **Etiquetas legibles de aminoácidos** (`alanina`, `arginina`, `cisteina`, `acido_aspartico`, `acido_glutamico`, `glicina`, `histidina`, `isoleucina`, `leucina`, `lisina`, `metionina`, `fenilalanina`, `prolina`, `serina`, `tirosina`, `treonina`, `triptofano`, `valina`): `js/suplementos-ui.js:190-197`. Afectan solo a la presentación.
- **Texto de exclusión de sumas** (`cafeína`, `creatina`): `js/informe-nutricion.js:186`, `js/app.js:2894`, `js/suplementos-ui.js:295,362,404`. En `js/suplementos.js:19,682,692` son valores de `tipo` en la semilla, no claves de `componentes`.
- **Micronutrientes en datos de alimentos** (`calcio`, `hierro`, `potasio`, `magnesio`, `fosforo` implícito, `zinc`, `folato`): `js/alimentos-naturales.js`. No son consumo de las claves de componentes.
- **Coincidencias incidentales** (`canela`, `ghee`, `rutina`): aparecen en recetas u otros textos. No cambian el significado de la clave del catálogo.

El listado completo, con archivo y línea, está en la columna `referencias_literales` del CSV.

---

## 6. Propuesta de normalización (NO EJECUTADA)

### 6.1 Acciones propuestas

| Acción | Claves / grupos | Motivo | Productos afectados | Dependencias | Riesgo | Migración |
|---|---|---|---|---|---|---|
| **Conservar tal cual** | Todas las claves válidas de ingredientes, activos, vitaminas, minerales, aminoácidos y específicos | El catálogo v5 es la fuente verificada; cambiar nombres no mejora el dato declarado | Todos | `normalizarComponentes`, `escalarComponentes`, ficha UI | Medio si hay formas/sales; bajo en el resto | No, mientras no se cambie la clave |
| **Mapear solo para presentación** | `amino_*` ↔ claves bare | Evitar que el mismo aminoácido aparezca dos veces con distinta legibilidad | 65 productos base, 75 variantes | `ETIQUETAS_AMINOACIDOS` en `suplementos-ui.js:190-201` | Medio | No: solo UI; **no renombrar la clave** |
| **Separar, no fusionar** | `extracto_de_*` ↔ `equivalencia_de_*`; sales minerales ↔ mineral elemental; formas de vitamina ↔ vitamina genérica | Representan magnitudes o formas distintas | 234 productos para extracto/equivalencia; 241 para minerales; 285 para vitaminas | UI y snapshot; `micros100` es namespace aparte | Alto | Solo si se decide mapear; requeriría tabla de factores declarados |
| **Conservar con investigación** | 8 claves con traza individual `no_verificable` y valor 0 | Procedencia no verificable; no son datos nutricionales | 6 variantes | `trazabilidadComponentes`, ficha UI | Alto | No sin verificar ficha original |
| **No normalizar en esta fase** | 2.004 claves heredadas/artifactos | El ruido nace del extractor; fusionarlo aquí ocultaría el origen | 760 productos base | Importación HSN y `huella()` | Alto | Sí, cualquier cambio dispara reimportación |
| **Investigar antes de tocar** | 6.303 artefactos numéricos y 5.766 parejas por valor | Se necesita decidir si el extractor debe emitir una sola clave | 760 productos base | `analizar_fase26_duplicados.py` | Alto | Sí, y con revisión de snapshots |
| **Sin acción** | SKU/EAN/GTIN y campos comerciales | No están dentro de `componentes` | Ninguna | Campos propios | — | — |

### 6.2 Compatibilidad con registros antiguos

1. **Snapshots del Diario:** `entradaSuplemento()` guarda `componentes` y `componentesDeclarados` dentro de cada toma. Un cambio futuro de clave no debe reescribir esas entradas.
2. **Recálculo:** `recalcularToma()` usa la declaración guardada en la entrada, no la ficha actual. Por eso un renombrado no debe cambiar el valor histórico.
3. **IndexedDB:** `huella()` (`suplementos-idb.js:60-69`) incluye `componentes`. Cualquier cambio de clave haría que `importarCatalogoHSN()` contara la ficha como `actualizados` y la reescribiera.
4. **Historial:** el importador conserva hasta 20 versiones previas (`suplementos-idb.js:147-156`), pero eso no sustituye a los snapshots del Diario.
5. **UI:** cualquier etiqueta nueva debe añadirse al mapa de presentación, nunca sobrescribir la clave interna.

### 6.3 Migration checklist (solo si se autoriza una fase posterior)

- [ ] Congelar el catálogo v5 y el hash `ABEE…766`.
- [ ] Definir tabla de equivalencias con factor declarado por la ficha, no por similitud.
- [ ] Añadir mapa de presentación para `amino_*` sin renombrar claves.
- [ ] Verificar que `recalcularToma()` sigue usando `componentesDeclarados` del snapshot.
- [ ] Comprobar que las 10 trazas `no_verificable` no se convierten en ceros.
- [ ] Repetir hashes de todos los archivos protegidos antes y después.
- [ ] No tocar Supabase, SQL, Edge Functions, RLS, `.env`, `js/alimentos.js` ni migraciones.

---

## 7. Riesgos identificados

| Riesgo | Descripción | Mitigación |
|---|---|---|
| Falsa equivalencia | Sales, formas de vitamina y extractos podrían reducirse a un nombre común y perder el factor de conversión | Conservar separados; exigir factor declarado |
| Doble conteo | `amino_*` y claves bare ya duplican el mismo aminoácido en la ficha | Mapa de presentación, no fusión de datos |
| Cero inventado | Las 8 claves trazadas tienen valor 0 y estado `no_verificable` | No sumarlas; no convertirlas en macro ni micro |
| Reimportación masiva | Cambiar claves cambia `huella()` y reescribe fichas | No ejecutar en 2.6; plan de migración explícito |
| Pérdida histórica | Reescribir snapshots del Diario alteraría tomas antiguas | Conservar `componentes` y `componentesDeclarados` tal cual |
| Coincidencias literales engañosas | `calcio` en `alimentos-naturales.js` no es la clave de componentes | Distinción entre namespace `micros100` y `componentes` |
| Etiquetas truncadas | Claves como `extracto_de_fruto_de_cayena_4_1_360_000_` no son identificadores estables | No normalizar sin validar el extractor de origen |

---

## 8. Verificación de integridad

Hashes SHA256 calculados al cierre de la auditoría:

| Archivo | Hash SHA256 | Resultado |
|---|---|---|
| `js/hsn-catalogo.js` | `ABEE883AA0481FD44F5E06D4E91D0B4373A6FF0BCDDF8D9EA5D7157B32197766` | Igual al baseline HSN v5 |
| `js/suplementos.js` | `E954E13037C6BF2EC4FC681D4373B44B263AC303AC3E4E8F8EC91152CFC90B70` | Igual al baseline 2.5 |
| `js/suplementos-idb.js` | `0A00087DF8CAB47F294EFF97B7904475C1982E086430FACD257A4C45E26B7D2E` | Igual al baseline 2.5 |
| `js/suplementos-ui.js` | `94FB2B4FE30FB86998FBFD55246ED28D4EDE0A62CD31972D13F44F8AE492D3E2` | Igual al baseline 2.5 |
| `js/informe-nutricion.js` | `DEDE8C2A006DA03393A3EF609AEC4A403DA1A0F38103C84A754A8F22EBA80769` | Igual al baseline 2.5 |
| `js/app.js` | `A9E6C64D57F6874C0F387B24A33775A98DE3BB19BD8A5206580CE16BE368B5C5` | Igual al baseline 2.5 |
| `js/alimentos.js` | `72740B0F802D93542040F813645A908F15CF943E4F481C45262FF70993A62810` | Igual al baseline 2.5 |
| `js/graficos.js` | `2831CE54BCAD6FB4085088AD26AA870717B0D0B16FF649B3F713D380BFCF0D73` | Igual al baseline 2.5 |
| `sw.js` | `AEA15F863CF24B6A81AB0AC838A7DB66F7FAE4C8E7F063A419F297ADFB215F5F` | Igual a `dantal-v8.2` |
| `js/escaner.js` | `166E81FA140AC868274DB992DC0B09DFE59FA70E6E0D60DB31F4ABA322D19455` | Sin cambio en esta auditoría |
| `DOCUMENTACION/FASE_2_6_INVENTARIO_COMPONENTES.csv` | `F75C2F0EDF2AB559422F8B0C29C10E2BE2090C329D3840AC21208A5CC542ACA0` | Apéndice generado en esta fase |

No se han realizado commits ni push. Git no está instalado en el entorno, por lo que la integridad se verificó por hash SHA256 y fecha de modificación.

---

## 9. Conclusión

La Fase 2.6 queda **auditada y documentada** sin modificaciones de datos ni de código de producción:

- `js/hsn-catalogo.js`, `componentes`, `trazabilidadComponentes`, aminoácidos, macros, micronutrientes, SKU/EAN, `js/alimentos.js`, snapshots del Diario, IndexedDB real, Supabase, SQL, Edge Functions, RLS, `.env` y migraciones permanecen intactos.
- No se inició la normalización, la Fase 2.7, el escáner ni nuevas integraciones.
- El inventario completo de las 2.816 claves está en `DOCUMENTACION/FASE_2_6_INVENTARIO_COMPONENTES.csv`.
- La recomendación es **conservar el catálogo v5** y limitar cualquier trabajo futuro a un mapa de presentación de aminoácidos y a una decisión documentada sobre los artefactos del extractor, con migración explícita y autorización previa.

**Queda a la espera de revisión y autorización.**
