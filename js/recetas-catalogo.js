// Recetas importadas de UniTools (CC BY-SA 4.0).
// Los macros NO se copian de la fuente: se calculan en la app a partir de
// los ingredientes y de alimentos.js / alimentos-importados.js.
// `estado` indica si todas las cantidades se pudieron convertir a gramos con
// un equivalente directo, estándar o verificado. Las conversiones estimadas
// se marcan en cada ingrediente con conversion: 'estimada'.
export const RECETAS_IMPORTADAS = [
  {
    "id": "uni-gazpacho",
    "nombre": "Gazpacho andaluz de tomate",
    "descripcion": "Sopa fría de tomate, pepino, pimiento, ajo y pan duro emulsionada con 40 g de aceite de oliva y vinagre de Jerez.",
    "imagen": "https://theunitools.com/recipes/gazpacho.jpg",
    "creditosImagen": {
      "autor": "Haydn Blackey",
      "licencia": "CC BY-SA 2.0"
    },
    "raciones": 4,
    "tiempoPrep": 20,
    "tiempoCoccion": 0,
    "pasos": [
      "Remoja la miga de pan en agua fría 10 minutos y exprímela bien.",
      "Tritura tomates, pepino, pimiento, ajo y pan hasta que quede totalmente liso, unos 2 minutos a máxima velocidad.",
      "Con la batidora en marcha, vierte el aceite en hilo fino hasta que la sopa espese y se vuelva más clara.",
      "Añade el vinagre y la sal, prueba y rectifica.",
      "Pasa por un colador si quieres una textura más fina y refrigera al menos 2 horas."
    ],
    "tipoComida": [
      "comida",
      "cena"
    ],
    "categorias": [
      "soup",
      "vegetarian",
      "vegan",
      "ES"
    ],
    "alergenos": [
      "gluten",
      "sulfitos"
    ],
    "alergenosEstado": "declarado",
    "ingredientes": [
      {
        "id": "tomate",
        "nombre": "Tomate",
        "gramos": 900,
        "unidadOriginal": "g",
        "cantidadOriginal": 900,
        "conversion": "directa",
        "fuente": "Adaptación DANTAL — lote 3"
      },
      {
        "id": "usda-pepino",
        "nombre": "Pepino",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "Adaptación DANTAL — lote 3"
      },
      {
        "id": "pimiento",
        "nombre": "Pimiento verde",
        "gramos": 75,
        "unidadOriginal": "g",
        "cantidadOriginal": 75,
        "conversion": "directa",
        "fuente": "Adaptación DANTAL — lote 3"
      },
      {
        "id": "usda-ajo",
        "nombre": "Ajo",
        "gramos": 3,
        "unidadOriginal": "g",
        "cantidadOriginal": 3,
        "conversion": "directa",
        "fuente": "Adaptación DANTAL — lote 3"
      },
      {
        "id": "pan-blanco",
        "nombre": "Pan blanco duro",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "Adaptación DANTAL — lote 3"
      },
      {
        "id": "usda-aceite-vegetal",
        "nombre": "Aceite de oliva virgen extra",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "Adaptación DANTAL — lote 3"
      },
      {
        "id": "off-vinagre",
        "nombre": "Vinagre de Jerez",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "Adaptación DANTAL — lote 3"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "UniTools — theunitools.com",
      "licencia": "CC BY-SA 4.0",
      "url": "https://theunitools.com/data/unitools-recipes-v1.json",
      "licenciaUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "atribucionRequerida": true,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de UniTools (theunitools.com), CC BY-SA 4.0 — https://creativecommons.org/licenses/by-sa/4.0/. Cambios: traducción al español, ajuste de ingredientes y cantidades, y recálculo de macros con js/alimentos.js. Foto: Haydn Blackey (CC BY-SA 2.0).",
      "avisoModificaciones": "Obra derivada modificada: texto, ingredientes, cantidades, técnicas y objetivos fitness revisados; conserva ID, fuente original, licencia y créditos de imagen."
    },
    "alergenosPorVerificar": [
      "gluten",
      "soja",
      "apio",
      "sulfitos"
    ],
    "alergenosNota": "Alérgenos conocidos conservados de la fuente y de los ingredientes declarados. No se interpreta como lista completa: pendiente de verificar gluten, soja, apio, sulfitos. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "FASE 10 · LOTE 3",
      "idOriginal": "uni-gazpacho",
      "nombreOriginal": "Gazpacho",
      "idiomaOriginal": "en",
      "estadoOriginal": "calculado",
      "urlOriginal": "https://theunitools.com/data/unitools-recipes-v1.json",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Sopa vegetal de tomate; se reduce el aceite a 40 g sin perder la emulsión que da cuerpo al gazpacho.",
      "cambios": [
        {
          "tipo": "traduce",
          "id": "texto",
          "antes": "Nombre, descripción y pasos en inglés",
          "despues": "Nombre, descripción y pasos en español",
          "motivo": "Cumple el criterio de idioma del catálogo sin alterar la receta."
        },
        {
          "tipo": "reduce",
          "id": "tomate",
          "antes": "1000 g de Ripe tomatoes",
          "despues": "900 g de Tomate",
          "motivo": "Ajuste conservador de la cantidad para equilibrar la ración."
        },
        {
          "tipo": "reduce",
          "id": "usda-pepino",
          "antes": "200 g de Cucumber",
          "despues": "150 g de Pepino",
          "motivo": "Ajuste conservador de la cantidad para equilibrar la ración."
        },
        {
          "tipo": "traduce",
          "id": "pimiento",
          "antes": "Green pepper",
          "despues": "Pimiento verde",
          "motivo": "Nombre adaptado al español manteniendo el mismo ID y alimento."
        },
        {
          "tipo": "reduce",
          "id": "usda-ajo",
          "antes": "5 g de Garlic",
          "despues": "3 g de Ajo",
          "motivo": "Ajuste conservador de la cantidad para equilibrar la ración."
        },
        {
          "tipo": "reduce",
          "id": "pan-blanco",
          "antes": "80 g de Stale white bread",
          "despues": "50 g de Pan blanco duro",
          "motivo": "Ajusta la ración de hidratos a una porción realista."
        },
        {
          "tipo": "reduce",
          "id": "usda-aceite-vegetal",
          "antes": "73.6 g de Extra virgin olive oil",
          "despues": "40 g de Aceite de oliva virgen extra",
          "motivo": "Reduce la grasa o el sodio y ajusta la densidad calórica sin eliminar el ingrediente definitorio."
        },
        {
          "tipo": "reduce",
          "id": "off-vinagre",
          "antes": "30.3 g de Sherry vinegar",
          "despues": "20 g de Vinagre de Jerez",
          "motivo": "Ajuste conservador de la cantidad para equilibrar la ración."
        },
        {
          "tipo": "elimina",
          "id": "usda-sal",
          "antes": "Salt (al gusto (0 g; sin macros declarados))",
          "despues": "No aparece como ingrediente cuantificado",
          "motivo": "La fuente no declaró cantidad; no se convierte un dato desconocido en 0 g."
        }
      ],
      "elaboracion": "Se conservan los ingredientes esenciales y la técnica doméstica; se traducen los pasos al español, se cuantifican las grasas y se ajustan cantidades y raciones para los objetivos fitness sin alterar la identidad del plato.",
      "objetivos": [
        "pérdida de grasa",
        "mantenimiento"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos verificables",
        "Adaptación concreta que mantiene la identidad del plato",
        "Texto redactado y traducido al español",
        "Estado conservador: estimado hasta verificación completa de nutrientes"
      ],
      "objetivosRevision": {
        "preentrenamiento": "No asignado ni justificado.",
        "postentrenamiento": "No asignado: aporte proteico insuficiente para una recuperación completa."
      },
      "identidad": {
        "esenciales": [
          "Tomate",
          "Pepino",
          "Pimiento",
          "Pan",
          "Aceite de oliva"
        ],
        "conservados": [
          "Tomate",
          "Pepino",
          "Pimiento",
          "Pan",
          "Aceite de oliva"
        ],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "tomate",
          "nombre": "Tomate",
          "gramos": 225
        },
        {
          "id": "usda-pepino",
          "nombre": "Pepino",
          "gramos": 37.5
        },
        {
          "id": "pimiento",
          "nombre": "Pimiento verde",
          "gramos": 18.8
        },
        {
          "id": "usda-ajo",
          "nombre": "Ajo",
          "gramos": 0.8
        },
        {
          "id": "pan-blanco",
          "nombre": "Pan blanco duro",
          "gramos": 12.5
        },
        {
          "id": "usda-aceite-vegetal",
          "nombre": "Aceite de oliva virgen extra",
          "gramos": 10
        },
        {
          "id": "off-vinagre",
          "nombre": "Vinagre de Jerez",
          "gramos": 5
        }
      ],
      "revisionCorrectiva": {
        "lote": "FASE 10 · LOTE 3",
        "fecha": "2026-11-30",
        "alcance": "Traducción, ingredientes, cantidades, grasas, raciones, objetivos fitness, alérgenos y atribución CC BY-SA 4.0",
        "sinCambioEn": [
          "js/alimentos.js",
          "Supabase",
          "interfaz"
        ]
      }
    }
  },
,
  {
    "id": "uni-tortilla-espanola",
    "nombre": "Tortilla española de patata y cebolla con aceite medido",
    "descripcion": "Tortilla de patata y cebolla con 35 g de aceite de oliva en total, en lugar de los 368 g originales; patata cocida o asada y huevos en sartén antiadherente.",
    "imagen": "https://theunitools.com/recipes/tortilla-espanola.jpg",
    "creditosImagen": {
      "autor": "Charlie Marchant from UK",
      "licencia": "CC BY 2.0"
    },
    "raciones": 4,
    "tiempoPrep": 15,
    "tiempoCoccion": 35,
    "pasos": [
      "Cuece o asa las patatas con piel hasta que estén tiernas y córtalas en rodajas finas.",
      "Sofríe la cebolla en 15 g de aceite hasta que quede tierna y mézclala con las patatas.",
      "Bate los huevos, incorpora patata y cebolla templadas y deja reposar 10 minutos.",
      "Calienta 20 g de aceite en una sartén de 24 cm, vierte la mezcla y cuece 4 minutos a fuego medio.",
      "Tapa con un plato, dale la vuelta y cuece 3 minutos más; el centro debe quedar ligeramente jugoso."
    ],
    "tipoComida": [
      "comida",
      "cena"
    ],
    "categorias": [
      "main",
      "vegetarian",
      "gluten-free",
      "ES"
    ],
    "alergenos": [
      "huevo"
    ],
    "alergenosEstado": "declarado",
    "ingredientes": [
      {
        "id": "patata",
        "nombre": "Patata",
        "gramos": 600,
        "unidadOriginal": "g",
        "cantidadOriginal": 600,
        "conversion": "directa",
        "fuente": "Adaptación DANTAL — lote 2"
      },
      {
        "id": "cebolla",
        "nombre": "Cebolla",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "Adaptación DANTAL — lote 2"
      },
      {
        "id": "huevo",
        "nombre": "Huevo",
        "gramos": 300,
        "unidadOriginal": "g",
        "cantidadOriginal": 300,
        "conversion": "directa",
        "fuente": "Adaptación DANTAL — lote 2"
      },
      {
        "id": "usda-aceite-vegetal",
        "nombre": "Aceite de oliva",
        "gramos": 35,
        "unidadOriginal": "g",
        "cantidadOriginal": 35,
        "conversion": "directa",
        "fuente": "Adaptación DANTAL — lote 2"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "UniTools — theunitools.com",
      "licencia": "CC BY-SA 4.0",
      "url": "https://theunitools.com/data/unitools-recipes-v1.json",
      "licenciaUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "atribucionRequerida": true,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de UniTools (theunitools.com), CC BY-SA 4.0 — https://creativecommons.org/licenses/by-sa/4.0/. Cambios: traducción al español, ajuste de ingredientes y cantidades, y recálculo de macros con js/alimentos.js. Foto: Charlie Marchant from UK (CC BY 2.0).",
      "avisoModificaciones": "Obra derivada modificada: texto, ingredientes, cantidades, técnicas y objetivos fitness revisados; conserva ID, fuente original, licencia y créditos de imagen."
    },
    "alergenosPorVerificar": [
      "gluten",
      "soja",
      "apio",
      "sulfitos"
    ],
    "alergenosNota": "Alérgenos conocidos conservados de la fuente y de los ingredientes declarados. No se interpreta como lista completa: pendiente de verificar gluten, soja, apio, sulfitos. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "FASE 10 · LOTE 2 AMPLIADO",
      "idOriginal": "uni-tortilla-espanola",
      "nombreOriginal": "Tortilla española",
      "idiomaOriginal": "en",
      "estadoOriginal": "calculado",
      "urlOriginal": "https://theunitools.com/data/unitools-recipes-v1.json",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Proteína de huevo e hidratos de patata en formato domesticado; reducir drásticamente el aceite mantiene la identidad de tortilla.",
      "cambios": [
        {
          "tipo": "traduce",
          "id": "texto",
          "antes": "Nombre, descripción y pasos en inglés",
          "despues": "Nombre, descripción y pasos en español",
          "motivo": "Cumple el criterio de idioma del catálogo sin alterar la receta."
        },
        {
          "tipo": "traduce",
          "id": "patata",
          "antes": "Potatoes",
          "despues": "Patata",
          "motivo": "Nombre adaptado al español manteniendo el mismo ID y alimento."
        },
        {
          "tipo": "traduce",
          "id": "cebolla",
          "antes": "Onion",
          "despues": "Cebolla",
          "motivo": "Nombre adaptado al español manteniendo el mismo ID y alimento."
        },
        {
          "tipo": "traduce",
          "id": "huevo",
          "antes": "Eggs",
          "despues": "Huevo",
          "motivo": "Nombre adaptado al español manteniendo el mismo ID y alimento."
        },
        {
          "tipo": "reduce",
          "id": "usda-aceite-vegetal",
          "antes": "368 g de Olive oil",
          "despues": "35 g de Aceite de oliva",
          "motivo": "Reduce la grasa o el sodio y ajusta la densidad calórica sin eliminar el ingrediente definitorio."
        },
        {
          "tipo": "elimina",
          "id": "usda-sal",
          "antes": "Salt (al gusto (0 g; sin macros declarados))",
          "despues": "No aparece como ingrediente cuantificado",
          "motivo": "La fuente no declaró cantidad; no se convierte un dato desconocido en 0 g."
        }
      ],
      "elaboracion": "Se conservan los ingredientes esenciales y la técnica doméstica; se traducen los pasos al español, se cuantifican las grasas y se ajustan cantidades y raciones para los objetivos fitness sin alterar la identidad del plato.",
      "objetivos": [
        "mantenimiento"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos verificables",
        "Adaptación concreta que mantiene la identidad del plato",
        "Texto redactado y traducido al español",
        "Estado conservador: estimado hasta verificación completa de nutrientes"
      ],
      "objetivosRevision": {
        "preentrenamiento": "No asignado ni justificado.",
        "postentrenamiento": "No asignado: aporte proteico insuficiente para una recuperación completa."
      },
      "identidad": {
        "esenciales": [
          "Patata",
          "Cebolla",
          "Huevo"
        ],
        "conservados": [
          "Patata",
          "Cebolla",
          "Huevo"
        ],
        "sustituciones": [
          {
            "original": "Patata confitada en 368 g de aceite",
            "actual": "Patata cocida o asada y 35 g de aceite medidos",
            "motivo": "Mantiene la textura de tortilla con una grasa razonable por ración."
          }
        ]
      },
      "ingredientesPorRacion": [
        {
          "id": "patata",
          "nombre": "Patata",
          "gramos": 150
        },
        {
          "id": "cebolla",
          "nombre": "Cebolla",
          "gramos": 37.5
        },
        {
          "id": "huevo",
          "nombre": "Huevo",
          "gramos": 75
        },
        {
          "id": "usda-aceite-vegetal",
          "nombre": "Aceite de oliva",
          "gramos": 8.8
        }
      ],
      "revisionCorrectiva": {
        "lote": "FASE 10 · LOTE 2 AMPLIADO",
        "fecha": "2026-11-30",
        "alcance": "Traducción, ingredientes, cantidades, grasas, raciones, objetivos fitness, alérgenos y atribución CC BY-SA 4.0",
        "sinCambioEn": [
          "js/alimentos.js",
          "Supabase",
          "interfaz"
        ]
      }
    }
  },
,
  {
    "id": "uni-paella-valenciana",
    "nombre": "Paella valenciana adaptada (mapeos corregidos)",
    "descripcion": "Paella de arroz bomba con pollo, lomo de cerdo en lugar del conejo mal mapeado, judías verdes correctamente identificadas, azafrán y romero con sus IDs reales, 20 g de aceite y sin salado excesivo.",
    "imagen": "https://theunitools.com/recipes/paella-valenciana.jpg",
    "creditosImagen": {
      "autor": "Jan Harenburg",
      "licencia": "CC BY-SA 4.0"
    },
    "raciones": 4,
    "tiempoPrep": 25,
    "tiempoCoccion": 45,
    "pasos": [
      "Calienta el aceite en la paella ancha y dora el pollo y el lomo de cerdo en dados unos quince minutos, sin prisa.",
      "Empuja la carne a los bordes, coloca las judías verdes en el centro y fríelas dos minutos; añade el tomate rallado y el pimentón y cocina hasta que el tomate oscurezca.",
      "Vierte el caldo sin sal, añade el romero, el azafrán y las judías blancas y deja hervir diez minutos; no añadas sal en este punto.",
      "Reparte el arroz en una capa uniforme y nivélalo una sola vez; a partir de ahí no vuelvas a remover ni a alisar.",
      "Cocina diez minutos a fuego fuerte y ocho a fuego medio hasta que se consuma el caldo y el arroz asome.",
      "Sube el fuego medio minuto hasta oír un crujido seco en lugar de burbujeo, retira y tapa con un paño cinco minutos para asentar el socarrat."
    ],
    "tipoComida": [
      "comida",
      "cena"
    ],
    "categorias": [
      "main",
      "ES"
    ],
    "alergenos": [],
    "alergenosEstado": "desconocido",
    "ingredientes": [
      {
        "id": "usda-arroz-crudo",
        "nombre": "Arroz bomba crudo",
        "gramos": 320,
        "unidadOriginal": "g",
        "cantidadOriginal": 320,
        "conversion": "directa",
        "fuente": "Adaptación DANTAL — lote 1"
      },
      {
        "id": "pollo-pechuga",
        "nombre": "Pollo en trozos (pechuga magra)",
        "gramos": 400,
        "unidadOriginal": "g",
        "cantidadOriginal": 400,
        "conversion": "directa",
        "fuente": "Adaptación DANTAL — lote 1"
      },
      {
        "id": "cerdo-lomo",
        "nombre": "Lomo de cerdo en dados (sustituye al conejo; nombre honesto)",
        "gramos": 260,
        "unidadOriginal": "g",
        "cantidadOriginal": 260,
        "conversion": "directa",
        "fuente": "Adaptación DANTAL — lote 1"
      },
      {
        "id": "usda-n-judias-francesas-crudas",
        "nombre": "Judías verdes planas (sustituyen a los guisantes incorrectos)",
        "gramos": 180,
        "unidadOriginal": "g",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "Adaptación DANTAL — lote 1"
      },
      {
        "id": "alubias",
        "nombre": "Judías blancas grandes cocidas",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "Adaptación DANTAL — lote 1"
      },
      {
        "id": "tomate",
        "nombre": "Tomate rallado",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "Adaptación DANTAL — lote 1"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aceite de oliva virgen extra",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "Adaptación DANTAL — lote 1"
      },
      {
        "id": "off-pimenton",
        "nombre": "Pimentón dulce",
        "gramos": 2.3,
        "unidadOriginal": "g",
        "cantidadOriginal": 2.3,
        "conversion": "directa",
        "fuente": "Adaptación DANTAL — lote 1"
      },
      {
        "id": "usda-n-azafran",
        "nombre": "Azafrán (sustituye al comino incorrecto)",
        "gramos": 0.1,
        "unidadOriginal": "g",
        "cantidadOriginal": 0.1,
        "conversion": "directa",
        "fuente": "Adaptación DANTAL — lote 1"
      },
      {
        "id": "usda-n-romero-fresco",
        "nombre": "Romero fresco (sustituye al tomillo incorrecto)",
        "gramos": 2,
        "unidadOriginal": "g",
        "cantidadOriginal": 2,
        "conversion": "directa",
        "fuente": "Adaptación DANTAL — lote 1"
      },
      {
        "id": "off-agua",
        "nombre": "Caldo de pollo sin sal (o agua)",
        "gramos": 900,
        "unidadOriginal": "g",
        "cantidadOriginal": 900,
        "conversion": "directa",
        "fuente": "Adaptación DANTAL — lote 1"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "UniTools — theunitools.com",
      "licencia": "CC BY-SA 4.0",
      "url": "https://theunitools.com/data/unitools-recipes-v1.json",
      "licenciaUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "atribucionRequerida": true,
      "modificada": true,
      "fechaConsulta": "2026-11-27",
      "adaptaciones": "Nombres, descripción, ingredientes y pasos redactados en español propio a partir de la fuente; cantidades convertidas a gramos con equivalencias ya documentadas en el catálogo DANTAL o equivalentes directos declarados en el generador; macros calculados por js/alimentos.js.",
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de UniTools (theunitools.com), CC BY-SA 4.0 — https://creativecommons.org/licenses/by-sa/4.0/. Cambios: traducción al español, ajuste de ingredientes y cantidades, y recálculo de macros con js/alimentos.js. Foto: Jan Harenburg (CC BY-SA 4.0).",
      "avisoModificaciones": "Obra derivada modificada: texto, ingredientes, cantidades, técnicas y objetivos fitness revisados; conserva ID, fuente original, licencia y créditos de imagen."
    },
    "adaptacion": {
      "lote": "PARTE 2B/3 — lote 1",
      "idOriginal": "uni-paella-valenciana",
      "nombreOriginal": "Paella valenciana",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "https://theunitools.com/data/unitools-recipes-v1.json",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Arroz con dos carnes magras y legumbres: aporta hidratos de calidad junto a proteína completa; tras corregir mapeos, grasa y sodio es apta como comida de rendimiento y postentrenamiento.",
      "cambios": [
        {
          "tipo": "sustituye",
          "id": "cerdo-lomo",
          "antes": "Conejo en trozos, 300 g, mapeado como pollo-pechuga",
          "despues": "Lomo de cerdo en dados, 260 g",
          "motivo": "No existe ID de conejo; se evita el mapeo falso y se nombra honestamente la carne sustituta."
        },
        {
          "tipo": "sustituye",
          "id": "usda-n-judias-francesas-crudas",
          "antes": "Judías verdes planas, 200 g, mapeadas como guisantes",
          "despues": "Judías verdes, 180 g",
          "motivo": "Se corrige la legumbre y se ajusta ligeramente la cantidad."
        },
        {
          "tipo": "sustituye",
          "id": "usda-n-azafran",
          "antes": "Azafrán, 0,3 g, mapeado como comino",
          "despues": "Azafrán, 0,1 g",
          "motivo": "El azafrán tiene ID propio; 0,1 g bastan para el color y aroma de cuatro raciones."
        },
        {
          "tipo": "sustituye",
          "id": "usda-n-romero-fresco",
          "antes": "Romero, 1 g, mapeado como tomillo",
          "despues": "Romero fresco, 2 g",
          "motivo": "Se corrige el mapeo con la hierba realmente indicada en los pasos."
        },
        {
          "tipo": "reduce",
          "id": "aceite-oliva",
          "antes": "Aceite de oliva, 55,2 g, mapeado como aceite vegetal",
          "despues": "Aceite de oliva virgen extra, 20 g",
          "motivo": "Se corrige el ID y se elimina el exceso de grasa del sofríe."
        },
        {
          "tipo": "elimina",
          "id": "usda-sal",
          "antes": "Paso: salar de forma notoriamente más fuerte de lo acertado",
          "despues": "Sin sal añadida: caldo sin sal y rectificación final opcional fuera de la paella",
          "motivo": "Se suprime una instrucción de sodio alto no verificable y se hace controlable la sal."
        },
        {
          "tipo": "mantiene",
          "id": "usda-arroz-crudo",
          "antes": "Arroz bomba o grano corto, 320 g",
          "despues": "Arroz bomba crudo, 320 g",
          "motivo": "La capa de arroz, el no remover y el socarrat se conservan intactos."
        },
        {
          "tipo": "mantiene",
          "id": "tomate",
          "antes": "Tomate rallado, 150 g",
          "despues": "Tomate rallado, 150 g",
          "motivo": "El sofríe de tomate sigue siendo la base sápida de la paella."
        }
      ],
      "elaboracion": "Se conservan el dorado de la carne, el sofríe de judías y tomate, la capa única de arroz, el socarrat y el reposo. Se corrigen cuatro mapeos (conejo, judías verdes, azafrán y romero), se baja el aceite de 55,2 a 20 g y se elimina la instrucción de salar más fuerte de lo acertado.",
      "objetivos": [
        "ganancia muscular",
        "mantenimiento",
        "recomposición corporal",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos verificables",
        "Adaptación concreta que mantiene la identidad del plato",
        "Texto redactado y traducido al español",
        "Estado conservador: estimado hasta verificación completa de nutrientes"
      ],
      "objetivosRevision": {
        "preentrenamiento": "Retirado: 787 kcal, 14 g de fibra y 101 g de hidratos en plato único; digestión lenta.",
        "postentrenamiento": "Retirado: ración muy superior a 600 kcal y alto contenido en fibra; no es recuperación inmediata."
      },
      "identidad": {
        "esenciales": [
          "arroz bomba",
          "pollo",
          "conejo",
          "judías verdes",
          "azafrán",
          "romero"
        ],
        "conservados": [
          "arroz bomba",
          "pollo",
          "judías verdes con ID real",
          "alubias",
          "azafrán y romero con IDs reales"
        ],
        "sustituciones": [
          {
            "original": "Conejo",
            "actual": "lomo de cerdo, nombrado honestamente",
            "motivo": "El conejo se vende en supermercados españoles, pero no tiene ID en el motor; no se puede añadir sin modificar js/alimentos.js y se evita volver al mapeo falso como pollo."
          }
        ]
      },
      "ingredientesPorRacion": [
        {
          "id": "usda-arroz-crudo",
          "nombre": "Arroz bomba crudo",
          "gramos": 80
        },
        {
          "id": "pollo-pechuga",
          "nombre": "Pollo en trozos (pechuga magra)",
          "gramos": 100
        },
        {
          "id": "cerdo-lomo",
          "nombre": "Lomo de cerdo en dados (sustituye al conejo; nombre honesto)",
          "gramos": 65
        },
        {
          "id": "usda-n-judias-francesas-crudas",
          "nombre": "Judías verdes planas (sustituyen a los guisantes incorrectos)",
          "gramos": 45
        },
        {
          "id": "alubias",
          "nombre": "Judías blancas grandes cocidas",
          "gramos": 25
        },
        {
          "id": "tomate",
          "nombre": "Tomate rallado",
          "gramos": 37.5
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aceite de oliva virgen extra",
          "gramos": 5
        },
        {
          "id": "off-pimenton",
          "nombre": "Pimentón dulce",
          "gramos": 0.6
        },
        {
          "id": "usda-n-azafran",
          "nombre": "Azafrán (sustituye al comino incorrecto)",
          "gramos": 0
        },
        {
          "id": "usda-n-romero-fresco",
          "nombre": "Romero fresco (sustituye al tomillo incorrecto)",
          "gramos": 0.5
        },
        {
          "id": "off-agua",
          "nombre": "Caldo de pollo sin sal (o agua)",
          "gramos": 225
        }
      ],
      "revisionCorrectiva": {
        "lote": "REVISIÓN CORRECTIVA DEL LOTE 1",
        "fecha": "2026-11-30",
        "alcance": "Identidad gastronómica, alérgenos, raciones, seguridad en crudo, objetivos pre/post, atribución CC BY-SA 4.0",
        "sinCambioEn": [
          "js/alimentos.js",
          "Supabase",
          "interfaz"
        ]
      }
    },
    "alergenosPorVerificar": [
      "gluten",
      "apio",
      "sulfitos",
      "pescado"
    ],
    "alergenosNota": "La fuente no declaró alérgenos: se conserva el estado desconocido. Pendiente de verificar gluten, apio, sulfitos, pescado. La lista vacía NO significa ausencia de alérgenos."
  },
,

  {
    "id": "des_001",
    "nombre": "Avena nocturna (Overnight Oats) con frutos rojos y chía",
    "descripcion": "Avena nocturna (Overnight Oats) con frutos rojos y chía. Preparación: Mezclar los ingredientes secos con la leche en un frasco y dejar reposar en el refrigerador toda la noche.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar los ingredientes secos con la leche en un frasco y dejar reposar en el refrigerador toda la noche."
    ],
    "tipoComida": [
      "desayuno"
    ],
    "categorias": [
      "desayuno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "avena",
        "nombre": "Avena integral",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "leche-desnatada",
        "nombre": "Leche/bebida vegetal",
        "gramos": 200,
        "unidadOriginal": "ml",
        "cantidadOriginal": 200,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "whey",
        "nombre": "Proteína whey/vegana",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "semillas-chia",
        "nombre": "Chía",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "arandanos",
        "nombre": "Arándanos",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "des_001",
      "nombreOriginal": "Avena nocturna (Overnight Oats) con frutos rojos y chía",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "avena",
          "nombre": "Avena integral",
          "gramos": 50
        },
        {
          "id": "leche-desnatada",
          "nombre": "Leche/bebida vegetal",
          "gramos": 200
        },
        {
          "id": "whey",
          "nombre": "Proteína whey/vegana",
          "gramos": 20
        },
        {
          "id": "semillas-chia",
          "nombre": "Chía",
          "gramos": 10
        },
        {
          "id": "arandanos",
          "nombre": "Arándanos",
          "gramos": 60
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "des_002",
    "nombre": "Porridge de avena con manzana, canela y mantequilla de almendra",
    "descripcion": "Porridge de avena con manzana, canela y mantequilla de almendra. Preparación: Cocer la avena con la leche y canela a fuego lento. Servir con manzana y mantequilla de almendra.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cocer la avena con la leche y canela a fuego lento.",
      "Servir con manzana y mantequilla de almendra."
    ],
    "tipoComida": [
      "desayuno"
    ],
    "categorias": [
      "desayuno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "avena",
        "nombre": "Avena",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "leche-desnatada",
        "nombre": "Leche desnatada/almendra",
        "gramos": 220,
        "unidadOriginal": "ml",
        "cantidadOriginal": 220,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "manzana",
        "nombre": "Manzana en cubos",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-pimenton",
        "nombre": "Canela",
        "gramos": 3,
        "unidadOriginal": "g",
        "cantidadOriginal": 3,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "crema-cacahuete",
        "nombre": "Mantequilla de almendra",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "des_002",
      "nombreOriginal": "Porridge de avena con manzana, canela y mantequilla de almendra",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "avena",
          "nombre": "Avena",
          "gramos": 60
        },
        {
          "id": "leche-desnatada",
          "nombre": "Leche desnatada/almendra",
          "gramos": 220
        },
        {
          "id": "manzana",
          "nombre": "Manzana en cubos",
          "gramos": 120
        },
        {
          "id": "off-pimenton",
          "nombre": "Canela",
          "gramos": 3
        },
        {
          "id": "crema-cacahuete",
          "nombre": "Mantequilla de almendra",
          "gramos": 15
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "des_003",
    "nombre": "Tostadas integrales con aguacate, huevo escalfado y sésamo",
    "descripcion": "Tostadas integrales con aguacate, huevo escalfado y sésamo. Preparación: Tostar el pan, untar el aguacate machacado y colocar los huevos escalfados encima.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Tostar el pan, untar el aguacate machacado y colocar los huevos escalfados encima."
    ],
    "tipoComida": [
      "desayuno"
    ],
    "categorias": [
      "desayuno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pan-integral",
        "nombre": "Pan 100% integral",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aguacate",
        "nombre": "Aguacate",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "huevo",
        "nombre": "Huevos camperos",
        "gramos": 110,
        "unidadOriginal": "g",
        "cantidadOriginal": 110,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "semillas-chia",
        "nombre": "Semillas de sésamo",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "des_003",
      "nombreOriginal": "Tostadas integrales con aguacate, huevo escalfado y sésamo",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pan-integral",
          "nombre": "Pan 100% integral",
          "gramos": 60
        },
        {
          "id": "aguacate",
          "nombre": "Aguacate",
          "gramos": 60
        },
        {
          "id": "huevo",
          "nombre": "Huevos camperos",
          "gramos": 110
        },
        {
          "id": "semillas-chia",
          "nombre": "Semillas de sésamo",
          "gramos": 5
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "des_004",
    "nombre": "Tortitas proteicas de avena, plátano y claras",
    "descripcion": "Tortitas proteicas de avena, plátano y claras. Preparación: Triturar todos los ingredientes y cocinar a la sartén antiadherente vuelta y vuelta.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Triturar todos los ingredientes y cocinar a la sartén antiadherente vuelta y vuelta."
    ],
    "tipoComida": [
      "desayuno"
    ],
    "categorias": [
      "desayuno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "avena",
        "nombre": "Avena molida",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "clara-huevo",
        "nombre": "Claras de huevo",
        "gramos": 180,
        "unidadOriginal": "g",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "platano",
        "nombre": "Plátano maduro",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Impulsor/polvo para hornear",
        "gramos": 3,
        "unidadOriginal": "g",
        "cantidadOriginal": 3,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "des_004",
      "nombreOriginal": "Tortitas proteicas de avena, plátano y claras",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "avena",
          "nombre": "Avena molida",
          "gramos": 50
        },
        {
          "id": "clara-huevo",
          "nombre": "Claras de huevo",
          "gramos": 180
        },
        {
          "id": "platano",
          "nombre": "Plátano maduro",
          "gramos": 100
        },
        {
          "id": "usda-azucar",
          "nombre": "Impulsor/polvo para hornear",
          "gramos": 3
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "des_005",
    "nombre": "Omelette de espinacas, champiñones y queso feta bajo en grasa",
    "descripcion": "Omelette de espinacas, champiñones y queso feta bajo en grasa. Preparación: Saltear vegetales, batir huevos y claras, verter en sartén y añadir queso feta.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Saltear vegetales, batir huevos y claras, verter en sartén y añadir queso feta."
    ],
    "tipoComida": [
      "desayuno"
    ],
    "categorias": [
      "desayuno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "huevo",
        "nombre": "Huevos enteros",
        "gramos": 110,
        "unidadOriginal": "g",
        "cantidadOriginal": 110,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "clara-huevo",
        "nombre": "Claras",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "espinacas",
        "nombre": "Espinacas",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "champinones",
        "nombre": "Champiñones",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "queso-curado",
        "nombre": "Queso feta light",
        "gramos": 30,
        "unidadOriginal": "g",
        "cantidadOriginal": 30,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "des_005",
      "nombreOriginal": "Omelette de espinacas, champiñones y queso feta bajo en grasa",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "huevo",
          "nombre": "Huevos enteros",
          "gramos": 110
        },
        {
          "id": "clara-huevo",
          "nombre": "Claras",
          "gramos": 100
        },
        {
          "id": "espinacas",
          "nombre": "Espinacas",
          "gramos": 60
        },
        {
          "id": "champinones",
          "nombre": "Champiñones",
          "gramos": 80
        },
        {
          "id": "queso-curado",
          "nombre": "Queso feta light",
          "gramos": 30
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "des_006",
    "nombre": "Huevos revueltos con pavo, tomate y tostada de centeno",
    "descripcion": "Huevos revueltos con pavo, tomate y tostada de centeno. Preparación: Saltear el pavo y tomate, incorporar los huevos batidos y servir con pan de centeno.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Saltear el pavo y tomate, incorporar los huevos batidos y servir con pan de centeno."
    ],
    "tipoComida": [
      "desayuno"
    ],
    "categorias": [
      "desayuno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "huevo",
        "nombre": "Huevos",
        "gramos": 110,
        "unidadOriginal": "g",
        "cantidadOriginal": 110,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pavo-pechuga",
        "nombre": "Pechuga de pavo 95%+",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "tomate",
        "nombre": "Tomate picado",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pan-integral",
        "nombre": "Pan de centeno",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "des_006",
      "nombreOriginal": "Huevos revueltos con pavo, tomate y tostada de centeno",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "huevo",
          "nombre": "Huevos",
          "gramos": 110
        },
        {
          "id": "pavo-pechuga",
          "nombre": "Pechuga de pavo 95%+",
          "gramos": 60
        },
        {
          "id": "tomate",
          "nombre": "Tomate picado",
          "gramos": 80
        },
        {
          "id": "pan-integral",
          "nombre": "Pan de centeno",
          "gramos": 50
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "des_007",
    "nombre": "Yogur griego 0% con granola casera y frambuesas",
    "descripcion": "Yogur griego 0% con granola casera y frambuesas. Preparación: Servir el yogur en un bol y añadir la granola, frambuesas y nueces picadas.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Servir el yogur en un bol y añadir la granola, frambuesas y nueces picadas."
    ],
    "tipoComida": [
      "desayuno"
    ],
    "categorias": [
      "desayuno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "yogur-griego",
        "nombre": "Yogur griego 0%",
        "gramos": 200,
        "unidadOriginal": "g",
        "cantidadOriginal": 200,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "avena",
        "nombre": "Granola sin azúcar",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "arandanos",
        "nombre": "Frambuesas",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "nueces",
        "nombre": "Nueces",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "des_007",
      "nombreOriginal": "Yogur griego 0% con granola casera y frambuesas",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "yogur-griego",
          "nombre": "Yogur griego 0%",
          "gramos": 200
        },
        {
          "id": "avena",
          "nombre": "Granola sin azúcar",
          "gramos": 40
        },
        {
          "id": "arandanos",
          "nombre": "Frambuesas",
          "gramos": 80
        },
        {
          "id": "nueces",
          "nombre": "Nueces",
          "gramos": 10
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "des_008",
    "nombre": "Bowl de acai proteico con semillas de calabaza y plátano",
    "descripcion": "Bowl de acai proteico con semillas de calabaza y plátano. Preparación: Batir el acai con el plátano y proteína. Servir muy frío con semillas de calabaza.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Batir el acai con el plátano y proteína.",
      "Servir muy frío con semillas de calabaza."
    ],
    "tipoComida": [
      "desayuno"
    ],
    "categorias": [
      "desayuno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "usda-azucar",
        "nombre": "Pulpa de acai sin azúcar",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "whey",
        "nombre": "Proteína isolada",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "platano",
        "nombre": "Plátano congelado",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "semillas-chia",
        "nombre": "Semillas de calabaza",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "des_008",
      "nombreOriginal": "Bowl de acai proteico con semillas de calabaza y plátano",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "usda-azucar",
          "nombre": "Pulpa de acai sin azúcar",
          "gramos": 100
        },
        {
          "id": "whey",
          "nombre": "Proteína isolada",
          "gramos": 20
        },
        {
          "id": "platano",
          "nombre": "Plátano congelado",
          "gramos": 100
        },
        {
          "id": "semillas-chia",
          "nombre": "Semillas de calabaza",
          "gramos": 15
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "des_009",
    "nombre": "Sandwich integral de salmón ahumado, queso cottage y eneldo",
    "descripcion": "Sandwich integral de salmón ahumado, queso cottage y eneldo. Preparación: Untar queso cottage en el pan, colocar pepino en rodajas y salmón ahumado.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Untar queso cottage en el pan, colocar pepino en rodajas y salmón ahumado."
    ],
    "tipoComida": [
      "desayuno"
    ],
    "categorias": [
      "desayuno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pan-integral",
        "nombre": "Pan de masa madre integral",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "requeson",
        "nombre": "Queso cottage light",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "salmon",
        "nombre": "Salmón ahumado",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-tomillo",
        "nombre": "Eneldo fresco",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-pepino",
        "nombre": "Pepino",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "des_009",
      "nombreOriginal": "Sandwich integral de salmón ahumado, queso cottage y eneldo",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pan-integral",
          "nombre": "Pan de masa madre integral",
          "gramos": 60
        },
        {
          "id": "requeson",
          "nombre": "Queso cottage light",
          "gramos": 80
        },
        {
          "id": "salmon",
          "nombre": "Salmón ahumado",
          "gramos": 60
        },
        {
          "id": "off-tomillo",
          "nombre": "Eneldo fresco",
          "gramos": 5
        },
        {
          "id": "usda-pepino",
          "nombre": "Pepino",
          "gramos": 50
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "des_010",
    "nombre": "Shakshuka fit (Huevos escalfados en salsa de tomate y pimientos)",
    "descripcion": "Shakshuka fit (Huevos escalfados en salsa de tomate y pimientos). Preparación: Cocinar el sofrito de tomate y pimientos, hacer dos huecos, añadir los huevos y tapar hasta cuajar.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cocinar el sofrito de tomate y pimientos, hacer dos huecos, añadir los huevos y tapar hasta cuajar."
    ],
    "tipoComida": [
      "desayuno"
    ],
    "categorias": [
      "desayuno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "huevo",
        "nombre": "Huevos",
        "gramos": 110,
        "unidadOriginal": "g",
        "cantidadOriginal": 110,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "tomate",
        "nombre": "Tomate triturado natural",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pimiento",
        "nombre": "Pimiento rojo",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "guisantes",
        "nombre": "Verde",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "cebolla",
        "nombre": "Cebolla",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pan-integral",
        "nombre": "Pan pita integral",
        "gramos": 30,
        "unidadOriginal": "g",
        "cantidadOriginal": 30,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "des_010",
      "nombreOriginal": "Shakshuka fit (Huevos escalfados en salsa de tomate y pimientos)",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "huevo",
          "nombre": "Huevos",
          "gramos": 110
        },
        {
          "id": "tomate",
          "nombre": "Tomate triturado natural",
          "gramos": 150
        },
        {
          "id": "pimiento",
          "nombre": "Pimiento rojo",
          "gramos": 50
        },
        {
          "id": "guisantes",
          "nombre": "Verde",
          "gramos": 100
        },
        {
          "id": "cebolla",
          "nombre": "Cebolla",
          "gramos": 40
        },
        {
          "id": "pan-integral",
          "nombre": "Pan pita integral",
          "gramos": 30
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "des_011",
    "nombre": "Waffles proteicos de trigo sarraceno y arándanos",
    "descripcion": "Waffles proteicos de trigo sarraceno y arándanos. Preparación: Mezclar la masa, cocinar en gofrera precalentada y servir con arándanos frescos.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar la masa, cocinar en gofrera precalentada y servir con arándanos frescos."
    ],
    "tipoComida": [
      "desayuno"
    ],
    "categorias": [
      "desayuno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "avena",
        "nombre": "Harina de trigo sarraceno",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "whey",
        "nombre": "Proteína whey",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "huevo",
        "nombre": "Huevo",
        "gramos": 55,
        "unidadOriginal": "g",
        "cantidadOriginal": 55,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "arandanos",
        "nombre": "Arándanos",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "leche-desnatada",
        "nombre": "Leche vegetal",
        "gramos": 100,
        "unidadOriginal": "ml",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "des_011",
      "nombreOriginal": "Waffles proteicos de trigo sarraceno y arándanos",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "avena",
          "nombre": "Harina de trigo sarraceno",
          "gramos": 50
        },
        {
          "id": "whey",
          "nombre": "Proteína whey",
          "gramos": 20
        },
        {
          "id": "huevo",
          "nombre": "Huevo",
          "gramos": 55
        },
        {
          "id": "arandanos",
          "nombre": "Arándanos",
          "gramos": 50
        },
        {
          "id": "leche-desnatada",
          "nombre": "Leche vegetal",
          "gramos": 100
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "des_012",
    "nombre": "Tostadas con crema de cacahuete, plátano y semillas de cáñamo",
    "descripcion": "Tostadas con crema de cacahuete, plátano y semillas de cáñamo. Preparación: Untar la crema de cacahuete, colocar plátano en rodajas y espolvorear semillas.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Untar la crema de cacahuete, colocar plátano en rodajas y espolvorear semillas."
    ],
    "tipoComida": [
      "desayuno"
    ],
    "categorias": [
      "desayuno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pan-integral",
        "nombre": "Pan integral",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "crema-cacahuete",
        "nombre": "Crema de cacahuete 100%",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "platano",
        "nombre": "Plátano",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "semillas-chia",
        "nombre": "Semillas de cáñamo",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "des_012",
      "nombreOriginal": "Tostadas con crema de cacahuete, plátano y semillas de cáñamo",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pan-integral",
          "nombre": "Pan integral",
          "gramos": 60
        },
        {
          "id": "crema-cacahuete",
          "nombre": "Crema de cacahuete 100%",
          "gramos": 20
        },
        {
          "id": "platano",
          "nombre": "Plátano",
          "gramos": 100
        },
        {
          "id": "semillas-chia",
          "nombre": "Semillas de cáñamo",
          "gramos": 10
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "des_013",
    "nombre": "Smoothie bowl verde de espinaca, piña y proteína vegetal",
    "descripcion": "Smoothie bowl verde de espinaca, piña y proteína vegetal. Preparación: Batir a alta velocidad hasta obtener textura cremosa y consumir de inmediato.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Batir a alta velocidad hasta obtener textura cremosa y consumir de inmediato."
    ],
    "tipoComida": [
      "desayuno"
    ],
    "categorias": [
      "desayuno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "espinacas",
        "nombre": "Espinaca fresca",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pina",
        "nombre": "Piña congelada",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "arroz-blanco",
        "nombre": "Proteína de guisante/arroz",
        "gramos": 25,
        "unidadOriginal": "g",
        "cantidadOriginal": 25,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-agua",
        "nombre": "Agua de coco",
        "gramos": 150,
        "unidadOriginal": "ml",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "des_013",
      "nombreOriginal": "Smoothie bowl verde de espinaca, piña y proteína vegetal",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "espinacas",
          "nombre": "Espinaca fresca",
          "gramos": 60
        },
        {
          "id": "pina",
          "nombre": "Piña congelada",
          "gramos": 120
        },
        {
          "id": "arroz-blanco",
          "nombre": "Proteína de guisante/arroz",
          "gramos": 25
        },
        {
          "id": "off-agua",
          "nombre": "Agua de coco",
          "gramos": 150
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "des_014",
    "nombre": "Crepes integrales rellenas de queso batido 0% y melocotón",
    "descripcion": "Crepes integrales rellenas de queso batido 0% y melocotón. Preparación: Hacer crepes finas en sartén, rellenar con queso batido y melocotón troceado.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Hacer crepes finas en sartén, rellenar con queso batido y melocotón troceado."
    ],
    "tipoComida": [
      "desayuno"
    ],
    "categorias": [
      "desayuno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "avena",
        "nombre": "Harina integral de espelta",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "clara-huevo",
        "nombre": "Claras",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "queso-batido",
        "nombre": "Queso fresco batido 0%",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pina",
        "nombre": "Melocotón",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "des_014",
      "nombreOriginal": "Crepes integrales rellenas de queso batido 0% y melocotón",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "avena",
          "nombre": "Harina integral de espelta",
          "gramos": 40
        },
        {
          "id": "clara-huevo",
          "nombre": "Claras",
          "gramos": 120
        },
        {
          "id": "queso-batido",
          "nombre": "Queso fresco batido 0%",
          "gramos": 120
        },
        {
          "id": "pina",
          "nombre": "Melocotón",
          "gramos": 100
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "des_015",
    "nombre": "Tofu scramble (revuelto de tofu) con cúrcuma y tostada",
    "descripcion": "Tofu scramble (revuelto de tofu) con cúrcuma y tostada. Preparación: Desmenuzar el tofu, saltear con especias y espinaca. Servir sobre el pan tostado.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Desmenuzar el tofu, saltear con especias y espinaca.",
      "Servir sobre el pan tostado."
    ],
    "tipoComida": [
      "desayuno"
    ],
    "categorias": [
      "desayuno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "tofu",
        "nombre": "Tofu firme",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-curcuma",
        "nombre": "Cúrcuma",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-pimenton",
        "nombre": "Pimienta negra",
        "gramos": 3,
        "unidadOriginal": "g",
        "cantidadOriginal": 3,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "espinacas",
        "nombre": "Espinacas",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pan-integral",
        "nombre": "Pan de centeno",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "des_015",
      "nombreOriginal": "Tofu scramble (revuelto de tofu) con cúrcuma y tostada",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "tofu",
          "nombre": "Tofu firme",
          "gramos": 150
        },
        {
          "id": "off-curcuma",
          "nombre": "Cúrcuma",
          "gramos": 1
        },
        {
          "id": "off-pimenton",
          "nombre": "Pimienta negra",
          "gramos": 3
        },
        {
          "id": "espinacas",
          "nombre": "Espinacas",
          "gramos": 50
        },
        {
          "id": "pan-integral",
          "nombre": "Pan de centeno",
          "gramos": 50
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "des_016",
    "nombre": "Quesadilla integral con claras, pavo y queso bajo en grasa",
    "descripcion": "Quesadilla integral con claras, pavo y queso bajo en grasa. Preparación: Cocinar las claras con pavo, rellenar la tortilla, añadir queso y dorar a la plancha.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cocinar las claras con pavo, rellenar la tortilla, añadir queso y dorar a la plancha."
    ],
    "tipoComida": [
      "desayuno"
    ],
    "categorias": [
      "desayuno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pan-integral",
        "nombre": "Tortilla de trigo integral",
        "gramos": 55,
        "unidadOriginal": "g",
        "cantidadOriginal": 55,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "clara-huevo",
        "nombre": "Claras",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pavo-pechuga",
        "nombre": "Pavo picado",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "queso-curado",
        "nombre": "Queso mozzarella light",
        "gramos": 30,
        "unidadOriginal": "g",
        "cantidadOriginal": 30,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "des_016",
      "nombreOriginal": "Quesadilla integral con claras, pavo y queso bajo en grasa",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pan-integral",
          "nombre": "Tortilla de trigo integral",
          "gramos": 55
        },
        {
          "id": "clara-huevo",
          "nombre": "Claras",
          "gramos": 150
        },
        {
          "id": "pavo-pechuga",
          "nombre": "Pavo picado",
          "gramos": 50
        },
        {
          "id": "queso-curado",
          "nombre": "Queso mozzarella light",
          "gramos": 30
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "des_017",
    "nombre": "Pudding de Chía con leche de almendras y mango",
    "descripcion": "Pudding de Chía con leche de almendras y mango. Preparación: Mezclar chía y leche, hidratar 4 horas o toda la noche, colocar mango por encima.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar chía y leche, hidratar 4 horas o toda la noche, colocar mango por encima."
    ],
    "tipoComida": [
      "desayuno"
    ],
    "categorias": [
      "desayuno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "semillas-chia",
        "nombre": "Semillas de chía",
        "gramos": 30,
        "unidadOriginal": "g",
        "cantidadOriginal": 30,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "leche-desnatada",
        "nombre": "Leche de almendra sin azúcar",
        "gramos": 200,
        "unidadOriginal": "ml",
        "cantidadOriginal": 200,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pina",
        "nombre": "Mango en cubos",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "whey",
        "nombre": "Proteína opcional",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "des_017",
      "nombreOriginal": "Pudding de Chía con leche de almendras y mango",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "semillas-chia",
          "nombre": "Semillas de chía",
          "gramos": 30
        },
        {
          "id": "leche-desnatada",
          "nombre": "Leche de almendra sin azúcar",
          "gramos": 200
        },
        {
          "id": "pina",
          "nombre": "Mango en cubos",
          "gramos": 100
        },
        {
          "id": "whey",
          "nombre": "Proteína opcional",
          "gramos": 15
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "des_018",
    "nombre": "Bol de kéfir con higos, nueces de Brasil y miel",
    "descripcion": "Bol de kéfir con higos, nueces de Brasil y miel. Preparación: Mezclar el kéfir con frutos frescos y nueces picadas.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar el kéfir con frutos frescos y nueces picadas."
    ],
    "tipoComida": [
      "desayuno"
    ],
    "categorias": [
      "desayuno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "leche-desnatada",
        "nombre": "Kéfir de leche",
        "gramos": 200,
        "unidadOriginal": "ml",
        "cantidadOriginal": 200,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pina",
        "nombre": "Higos frescos",
        "gramos": 110,
        "unidadOriginal": "g",
        "cantidadOriginal": 110,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "nueces",
        "nombre": "Nueces de brasil",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "miel",
        "nombre": "Miel cruda",
        "gramos": 8,
        "unidadOriginal": "g",
        "cantidadOriginal": 8,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "des_018",
      "nombreOriginal": "Bol de kéfir con higos, nueces de Brasil y miel",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "leche-desnatada",
          "nombre": "Kéfir de leche",
          "gramos": 200
        },
        {
          "id": "pina",
          "nombre": "Higos frescos",
          "gramos": 110
        },
        {
          "id": "nueces",
          "nombre": "Nueces de brasil",
          "gramos": 15
        },
        {
          "id": "miel",
          "nombre": "Miel cruda",
          "gramos": 8
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "des_019",
    "nombre": "Muesli suizo fit (Bircher muesli) con manzana rallada",
    "descripcion": "Muesli suizo fit (Bircher muesli) con manzana rallada. Preparación: Dejar la avena en remojo con yogur y manzana rallada desde la noche anterior.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Dejar la avena en remojo con yogur y manzana rallada desde la noche anterior."
    ],
    "tipoComida": [
      "desayuno"
    ],
    "categorias": [
      "desayuno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "avena",
        "nombre": "Avena",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "yogur-natural",
        "nombre": "Yogur natural",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "manzana",
        "nombre": "Manzana verde rallada",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "almendras",
        "nombre": "Almendras laminadas",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "des_019",
      "nombreOriginal": "Muesli suizo fit (Bircher muesli) con manzana rallada",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "avena",
          "nombre": "Avena",
          "gramos": 40
        },
        {
          "id": "yogur-natural",
          "nombre": "Yogur natural",
          "gramos": 120
        },
        {
          "id": "manzana",
          "nombre": "Manzana verde rallada",
          "gramos": 100
        },
        {
          "id": "almendras",
          "nombre": "Almendras laminadas",
          "gramos": 10
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "des_020",
    "nombre": "Tostada de pan de espelta con requesón, fresas y chía",
    "descripcion": "Tostada de pan de espelta con requesón, fresas y chía. Preparación: Untar requesón abundante en la tostada y decorar con fresas y chía.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Untar requesón abundante en la tostada y decorar con fresas y chía."
    ],
    "tipoComida": [
      "desayuno"
    ],
    "categorias": [
      "desayuno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pan-integral",
        "nombre": "Pan de espelta",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "requeson",
        "nombre": "Requesón bajo en grasa",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "fresas",
        "nombre": "Fresas laminadas",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "semillas-chia",
        "nombre": "Semillas de chía",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "des_020",
      "nombreOriginal": "Tostada de pan de espelta con requesón, fresas y chía",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pan-integral",
          "nombre": "Pan de espelta",
          "gramos": 50
        },
        {
          "id": "requeson",
          "nombre": "Requesón bajo en grasa",
          "gramos": 100
        },
        {
          "id": "fresas",
          "nombre": "Fresas laminadas",
          "gramos": 80
        },
        {
          "id": "semillas-chia",
          "nombre": "Semillas de chía",
          "gramos": 5
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "des_021",
    "nombre": "Omelette dulce de avena y claras con mermelada 0%",
    "descripcion": "Omelette dulce de avena y claras con mermelada 0%. Preparación: Batir avena con claras, cuajar como omelette y untar mermelada 0%.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Batir avena con claras, cuajar como omelette y untar mermelada 0%."
    ],
    "tipoComida": [
      "desayuno"
    ],
    "categorias": [
      "desayuno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "avena",
        "nombre": "Avena en polvo",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "clara-huevo",
        "nombre": "Claras de huevo",
        "gramos": 180,
        "unidadOriginal": "g",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Mermelada de fresa sin azúcar",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "des_021",
      "nombreOriginal": "Omelette dulce de avena y claras con mermelada 0%",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "avena",
          "nombre": "Avena en polvo",
          "gramos": 40
        },
        {
          "id": "clara-huevo",
          "nombre": "Claras de huevo",
          "gramos": 180
        },
        {
          "id": "usda-azucar",
          "nombre": "Mermelada de fresa sin azúcar",
          "gramos": 20
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "des_022",
    "nombre": "Tostadas francesas fit con pan integral y claras",
    "descripcion": "Tostadas francesas fit con pan integral y claras. Preparación: Empapar el pan en la mezcla de claras y leche con canela, dorar en sartén.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Empapar el pan en la mezcla de claras y leche con canela, dorar en sartén."
    ],
    "tipoComida": [
      "desayuno"
    ],
    "categorias": [
      "desayuno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pan-integral",
        "nombre": "Pan molde integral",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "clara-huevo",
        "nombre": "Claras",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "leche-desnatada",
        "nombre": "Leche desnatada",
        "gramos": 50,
        "unidadOriginal": "ml",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-pimenton",
        "nombre": "Canela",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Eritritol",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "des_022",
      "nombreOriginal": "Tostadas francesas fit con pan integral y claras",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pan-integral",
          "nombre": "Pan molde integral",
          "gramos": 60
        },
        {
          "id": "clara-huevo",
          "nombre": "Claras",
          "gramos": 120
        },
        {
          "id": "leche-desnatada",
          "nombre": "Leche desnatada",
          "gramos": 50
        },
        {
          "id": "off-pimenton",
          "nombre": "Canela",
          "gramos": 1
        },
        {
          "id": "usda-azucar",
          "nombre": "Eritritol",
          "gramos": 1
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "des_023",
    "nombre": "Smoothie denso de plátano, avena, cacao y yogur",
    "descripcion": "Smoothie denso de plátano, avena, cacao y yogur. Preparación: Triturar todos los ingredientes hasta lograr un batido espeso.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Triturar todos los ingredientes hasta lograr un batido espeso."
    ],
    "tipoComida": [
      "desayuno"
    ],
    "categorias": [
      "desayuno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "yogur-griego",
        "nombre": "Yogur griego 0%",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "platano",
        "nombre": "Plátano",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "avena",
        "nombre": "Avena",
        "gramos": 30,
        "unidadOriginal": "g",
        "cantidadOriginal": 30,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "chocolate-85",
        "nombre": "Cacao 100%",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "leche-desnatada",
        "nombre": "Agua/leche",
        "gramos": 100,
        "unidadOriginal": "ml",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "des_023",
      "nombreOriginal": "Smoothie denso de plátano, avena, cacao y yogur",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "yogur-griego",
          "nombre": "Yogur griego 0%",
          "gramos": 150
        },
        {
          "id": "platano",
          "nombre": "Plátano",
          "gramos": 120
        },
        {
          "id": "avena",
          "nombre": "Avena",
          "gramos": 30
        },
        {
          "id": "chocolate-85",
          "nombre": "Cacao 100%",
          "gramos": 10
        },
        {
          "id": "leche-desnatada",
          "nombre": "Agua/leche",
          "gramos": 100
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "des_024",
    "nombre": "Burrito matutino con revuelto de claras, frijoles negros y pico de gallo",
    "descripcion": "Burrito matutino con revuelto de claras, frijoles negros y pico de gallo. Preparación: Cocinar las claras, calentar frijoles, enrollar en la tortilla con pico de gallo fresco.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cocinar las claras, calentar frijoles, enrollar en la tortilla con pico de gallo fresco."
    ],
    "tipoComida": [
      "desayuno"
    ],
    "categorias": [
      "desayuno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pan-integral",
        "nombre": "Tortilla integral",
        "gramos": 55,
        "unidadOriginal": "g",
        "cantidadOriginal": 55,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "clara-huevo",
        "nombre": "Claras",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "alubias",
        "nombre": "Frijoles negros cocidos",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "tomate",
        "nombre": "Pico de gallo",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "des_024",
      "nombreOriginal": "Burrito matutino con revuelto de claras, frijoles negros y pico de gallo",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pan-integral",
          "nombre": "Tortilla integral",
          "gramos": 55
        },
        {
          "id": "clara-huevo",
          "nombre": "Claras",
          "gramos": 150
        },
        {
          "id": "alubias",
          "nombre": "Frijoles negros cocidos",
          "gramos": 60
        },
        {
          "id": "tomate",
          "nombre": "Pico de gallo",
          "gramos": 50
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "des_025",
    "nombre": "Huevos al horno con tomate, espárragos y parmesano",
    "descripcion": "Huevos al horno con tomate, espárragos y parmesano. Preparación: Colocar tomate y espárragos en cazuela de barro, romper los huevos encima y hornear 10 min.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Colocar tomate y espárragos en cazuela de barro, romper los huevos encima y hornear 10 min."
    ],
    "tipoComida": [
      "desayuno"
    ],
    "categorias": [
      "desayuno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "huevo",
        "nombre": "Huevos",
        "gramos": 110,
        "unidadOriginal": "g",
        "cantidadOriginal": 110,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "tomate",
        "nombre": "Tomate triturado",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-n-esparrago-crudo",
        "nombre": "Espárragos trigueros",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "queso-curado",
        "nombre": "Queso parmesano",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "des_025",
      "nombreOriginal": "Huevos al horno con tomate, espárragos y parmesano",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "huevo",
          "nombre": "Huevos",
          "gramos": 110
        },
        {
          "id": "tomate",
          "nombre": "Tomate triturado",
          "gramos": 100
        },
        {
          "id": "usda-n-esparrago-crudo",
          "nombre": "Espárragos trigueros",
          "gramos": 80
        },
        {
          "id": "queso-curado",
          "nombre": "Queso parmesano",
          "gramos": 10
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "des_026",
    "nombre": "Porridge de quinoa con leche de coco y frambuesas",
    "descripcion": "Porridge de quinoa con leche de coco y frambuesas. Preparación: Cocer quinoa previa en la leche de coco ligera con edulcorante y servir con frambuesas.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cocer quinoa previa en la leche de coco ligera con edulcorante y servir con frambuesas."
    ],
    "tipoComida": [
      "desayuno"
    ],
    "categorias": [
      "desayuno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "quinoa",
        "nombre": "Quinoa lavada",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "quinoa",
        "nombre": "Cocida",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "leche-desnatada",
        "nombre": "Leche de coco ligera",
        "gramos": 150,
        "unidadOriginal": "ml",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "arandanos",
        "nombre": "Frambuesas",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Stevia/eritritol",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "des_026",
      "nombreOriginal": "Porridge de quinoa con leche de coco y frambuesas",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "quinoa",
          "nombre": "Quinoa lavada",
          "gramos": 100
        },
        {
          "id": "quinoa",
          "nombre": "Cocida",
          "gramos": 120
        },
        {
          "id": "leche-desnatada",
          "nombre": "Leche de coco ligera",
          "gramos": 150
        },
        {
          "id": "arandanos",
          "nombre": "Frambuesas",
          "gramos": 80
        },
        {
          "id": "usda-azucar",
          "nombre": "Stevia/eritritol",
          "gramos": 1
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "des_027",
    "nombre": "Tostada integral con hummus, tomate cherry y pepino",
    "descripcion": "Tostada integral con hummus, tomate cherry y pepino. Preparación: Tostar el pan, aplicar capa de hummus y cubrir con vegetales frescos.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Tostar el pan, aplicar capa de hummus y cubrir con vegetales frescos."
    ],
    "tipoComida": [
      "desayuno"
    ],
    "categorias": [
      "desayuno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pan-integral",
        "nombre": "Pan integral de grano entero",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-hummus",
        "nombre": "Hummus tradicional",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "tomate",
        "nombre": "Tomates cherry",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-pepino",
        "nombre": "Pepino rodajas",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "des_027",
      "nombreOriginal": "Tostada integral con hummus, tomate cherry y pepino",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pan-integral",
          "nombre": "Pan integral de grano entero",
          "gramos": 60
        },
        {
          "id": "usda-hummus",
          "nombre": "Hummus tradicional",
          "gramos": 40
        },
        {
          "id": "tomate",
          "nombre": "Tomates cherry",
          "gramos": 60
        },
        {
          "id": "usda-pepino",
          "nombre": "Pepino rodajas",
          "gramos": 50
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "des_028",
    "nombre": "Bol de requesón con piña natural, nueces de Macadamia y canela",
    "descripcion": "Bol de requesón con piña natural, nueces de Macadamia y canela. Preparación: Mezclar el requesón con piña fresca troceada, nueces picadas y canela.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar el requesón con piña fresca troceada, nueces picadas y canela."
    ],
    "tipoComida": [
      "desayuno"
    ],
    "categorias": [
      "desayuno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "requeson",
        "nombre": "Requesón 0% o light",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pina",
        "nombre": "Piña natural",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "nueces",
        "nombre": "Nueces de macadamia",
        "gramos": 12,
        "unidadOriginal": "g",
        "cantidadOriginal": 12,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-pimenton",
        "nombre": "Canela",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "des_028",
      "nombreOriginal": "Bol de requesón con piña natural, nueces de Macadamia y canela",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "requeson",
          "nombre": "Requesón 0% o light",
          "gramos": 150
        },
        {
          "id": "pina",
          "nombre": "Piña natural",
          "gramos": 120
        },
        {
          "id": "nueces",
          "nombre": "Nueces de macadamia",
          "gramos": 12
        },
        {
          "id": "off-pimenton",
          "nombre": "Canela",
          "gramos": 1
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "des_029",
    "nombre": "Sandwich integral con pasta de aguacate, huevo duro y rúcula",
    "descripcion": "Sandwich integral con pasta de aguacate, huevo duro y rúcula. Preparación: Machacar aguacate, montar en el pan con huevos duros laminados y rúcula.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Machacar aguacate, montar en el pan con huevos duros laminados y rúcula."
    ],
    "tipoComida": [
      "desayuno"
    ],
    "categorias": [
      "desayuno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pan-integral",
        "nombre": "Pan integral",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aguacate",
        "nombre": "Aguacate",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "huevo",
        "nombre": "Huevos cocidos",
        "gramos": 110,
        "unidadOriginal": "g",
        "cantidadOriginal": 110,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "espinacas",
        "nombre": "Rúcula fresca",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "des_029",
      "nombreOriginal": "Sandwich integral con pasta de aguacate, huevo duro y rúcula",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pan-integral",
          "nombre": "Pan integral",
          "gramos": 60
        },
        {
          "id": "aguacate",
          "nombre": "Aguacate",
          "gramos": 50
        },
        {
          "id": "huevo",
          "nombre": "Huevos cocidos",
          "gramos": 110
        },
        {
          "id": "espinacas",
          "nombre": "Rúcula fresca",
          "gramos": 20
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "des_030",
    "nombre": "Bowl proteico de mijo, manzana asada y proteína de avellana",
    "descripcion": "Bowl proteico de mijo, manzana asada y proteína de avellana. Preparación: Mezclar mijo caliente con leche y proteína, servir con manzana asada tibia.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar mijo caliente con leche y proteína, servir con manzana asada tibia."
    ],
    "tipoComida": [
      "desayuno"
    ],
    "categorias": [
      "desayuno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "quinoa",
        "nombre": "Mijo cocido",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "whey",
        "nombre": "Proteína en polvo",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "manzana",
        "nombre": "Manzana asada",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "leche-desnatada",
        "nombre": "Leche desnatada",
        "gramos": 100,
        "unidadOriginal": "ml",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "des_030",
      "nombreOriginal": "Bowl proteico de mijo, manzana asada y proteína de avellana",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "quinoa",
          "nombre": "Mijo cocido",
          "gramos": 100
        },
        {
          "id": "whey",
          "nombre": "Proteína en polvo",
          "gramos": 20
        },
        {
          "id": "manzana",
          "nombre": "Manzana asada",
          "gramos": 100
        },
        {
          "id": "leche-desnatada",
          "nombre": "Leche desnatada",
          "gramos": 100
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "com_001",
    "nombre": "Pechuga de pollo a la plancha con arroz integral y brócoli al vapor",
    "descripcion": "Pechuga de pollo a la plancha con arroz integral y brócoli al vapor. Preparación: Cocinar el pollo a la plancha, cocer arroz integral y brócoli. Aderezar con AOVE.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cocinar el pollo a la plancha, cocer arroz integral y brócoli.",
      "Aderezar con AOVE."
    ],
    "tipoComida": [
      "comida"
    ],
    "categorias": [
      "comida"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pollo-pechuga",
        "nombre": "Pechuga de pollo",
        "gramos": 180,
        "unidadOriginal": "g",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "arroz-blanco",
        "nombre": "Arroz integral cocido",
        "gramos": 160,
        "unidadOriginal": "g",
        "cantidadOriginal": 160,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "brocoli",
        "nombre": "Brócoli",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aceite de oliva",
        "gramos": 8,
        "unidadOriginal": "g",
        "cantidadOriginal": 8,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "com_001",
      "nombreOriginal": "Pechuga de pollo a la plancha con arroz integral y brócoli al vapor",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pollo-pechuga",
          "nombre": "Pechuga de pollo",
          "gramos": 180
        },
        {
          "id": "arroz-blanco",
          "nombre": "Arroz integral cocido",
          "gramos": 160
        },
        {
          "id": "brocoli",
          "nombre": "Brócoli",
          "gramos": 120
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aceite de oliva",
          "gramos": 8
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "com_002",
    "nombre": "Filete de ternera magra con boniato asado y espárragos trigueros",
    "descripcion": "Filete de ternera magra con boniato asado y espárragos trigueros. Preparación: Marcar la ternera a la plancha, hornear el boniato y saltear los espárragos.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Marcar la ternera a la plancha, hornear el boniato y saltear los espárragos."
    ],
    "tipoComida": [
      "comida"
    ],
    "categorias": [
      "comida"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "ternera-solomillo",
        "nombre": "Solomillo/tapa de ternera",
        "gramos": 180,
        "unidadOriginal": "g",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "batata",
        "nombre": "Boniato asado",
        "gramos": 180,
        "unidadOriginal": "g",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-n-esparrago-crudo",
        "nombre": "Espárragos trigueros",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 8,
        "unidadOriginal": "g",
        "cantidadOriginal": 8,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "com_002",
      "nombreOriginal": "Filete de ternera magra con boniato asado y espárragos trigueros",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "ternera-solomillo",
          "nombre": "Solomillo/tapa de ternera",
          "gramos": 180
        },
        {
          "id": "batata",
          "nombre": "Boniato asado",
          "gramos": 180
        },
        {
          "id": "usda-n-esparrago-crudo",
          "nombre": "Espárragos trigueros",
          "gramos": 120
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 8
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "com_003",
    "nombre": "Salmón a la plancha con quinoa y ensalada de canónigos y tomate",
    "descripcion": "Salmón a la plancha con quinoa y ensalada de canónigos y tomate. Preparación: Cocinar salmón a la plancha por el lado de la piel. Servir sobre quinoa y ensalada.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cocinar salmón a la plancha por el lado de la piel.",
      "Servir sobre quinoa y ensalada."
    ],
    "tipoComida": [
      "comida"
    ],
    "categorias": [
      "comida"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "salmon",
        "nombre": "Lomo de salmón",
        "gramos": 170,
        "unidadOriginal": "g",
        "cantidadOriginal": 170,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "quinoa",
        "nombre": "Quinoa cocida",
        "gramos": 140,
        "unidadOriginal": "g",
        "cantidadOriginal": 140,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "lechuga",
        "nombre": "Canónigos",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "tomate",
        "nombre": "Tomate",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 8,
        "unidadOriginal": "g",
        "cantidadOriginal": 8,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "com_003",
      "nombreOriginal": "Salmón a la plancha con quinoa y ensalada de canónigos y tomate",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "salmon",
          "nombre": "Lomo de salmón",
          "gramos": 170
        },
        {
          "id": "quinoa",
          "nombre": "Quinoa cocida",
          "gramos": 140
        },
        {
          "id": "lechuga",
          "nombre": "Canónigos",
          "gramos": 50
        },
        {
          "id": "tomate",
          "nombre": "Tomate",
          "gramos": 80
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 8
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "com_004",
    "nombre": "Pavo salteado al wok con verduras mixtas y fideos de trigo sarraceno (Soba)",
    "descripcion": "Pavo salteado al wok con verduras mixtas y fideos de trigo sarraceno (Soba). Preparación: Saltear pavo y verduras al wok. Mezclar con los fideos soba hervidos y soja.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Saltear pavo y verduras al wok.",
      "Mezclar con los fideos soba hervidos y soja."
    ],
    "tipoComida": [
      "comida"
    ],
    "categorias": [
      "comida"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pavo-pechuga",
        "nombre": "Pechuga de pavo",
        "gramos": 180,
        "unidadOriginal": "g",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pasta-integral",
        "nombre": "Fideos soba",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pimiento",
        "nombre": "Pimiento, calabacín, zanahoria",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-salsa-soja",
        "nombre": "Salsa de soja baja en sodio",
        "gramos": 15,
        "unidadOriginal": "ml",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "com_004",
      "nombreOriginal": "Pavo salteado al wok con verduras mixtas y fideos de trigo sarraceno (Soba)",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pavo-pechuga",
          "nombre": "Pechuga de pavo",
          "gramos": 180
        },
        {
          "id": "pasta-integral",
          "nombre": "Fideos soba",
          "gramos": 60
        },
        {
          "id": "pimiento",
          "nombre": "Pimiento, calabacín, zanahoria",
          "gramos": 150
        },
        {
          "id": "off-salsa-soja",
          "nombre": "Salsa de soja baja en sodio",
          "gramos": 15
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "com_005",
    "nombre": "Lentejas estofadas con verduras y pechuga de pavo desmenuzada",
    "descripcion": "Lentejas estofadas con verduras y pechuga de pavo desmenuzada. Preparación: Cocinar las lentejas con las verduras picadas y añadir el pavo cocido al final.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cocinar las lentejas con las verduras picadas y añadir el pavo cocido al final."
    ],
    "tipoComida": [
      "comida"
    ],
    "categorias": [
      "comida"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "lentejas",
        "nombre": "Lentejas cocidas",
        "gramos": 220,
        "unidadOriginal": "g",
        "cantidadOriginal": 220,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pavo-pechuga",
        "nombre": "Pavo picado/desmenuzado",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pimiento",
        "nombre": "Zanahoria, cebolla, pimiento",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-agua",
        "nombre": "Caldo vegetal desgrasado",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "com_005",
      "nombreOriginal": "Lentejas estofadas con verduras y pechuga de pavo desmenuzada",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "lentejas",
          "nombre": "Lentejas cocidas",
          "gramos": 220
        },
        {
          "id": "pavo-pechuga",
          "nombre": "Pavo picado/desmenuzado",
          "gramos": 120
        },
        {
          "id": "pimiento",
          "nombre": "Zanahoria, cebolla, pimiento",
          "gramos": 120
        },
        {
          "id": "off-agua",
          "nombre": "Caldo vegetal desgrasado",
          "gramos": 100
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "com_006",
    "nombre": "Pescado blanco (Merluza) al horno con patatas panaderas y pimientos",
    "descripcion": "Pescado blanco (Merluza) al horno con patatas panaderas y pimientos. Preparación: Hornear patatas y pimientos en rodajas finas. Añadir merluza los últimos 12 minutos.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Hornear patatas y pimientos en rodajas finas.",
      "Añadir merluza los últimos 12 minutos."
    ],
    "tipoComida": [
      "comida"
    ],
    "categorias": [
      "comida"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "merluza",
        "nombre": "Lomo de merluza",
        "gramos": 200,
        "unidadOriginal": "g",
        "cantidadOriginal": 200,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "patata",
        "nombre": "Patata",
        "gramos": 180,
        "unidadOriginal": "g",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pimiento",
        "nombre": "Pimiento rojo",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "guisantes",
        "nombre": "Verde",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 8,
        "unidadOriginal": "g",
        "cantidadOriginal": 8,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-ajo",
        "nombre": "Ajo",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-tomillo",
        "nombre": "Perejil",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "com_006",
      "nombreOriginal": "Pescado blanco (Merluza) al horno con patatas panaderas y pimientos",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "merluza",
          "nombre": "Lomo de merluza",
          "gramos": 200
        },
        {
          "id": "patata",
          "nombre": "Patata",
          "gramos": 180
        },
        {
          "id": "pimiento",
          "nombre": "Pimiento rojo",
          "gramos": 50
        },
        {
          "id": "guisantes",
          "nombre": "Verde",
          "gramos": 100
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 8
        },
        {
          "id": "usda-ajo",
          "nombre": "Ajo",
          "gramos": 5
        },
        {
          "id": "off-tomillo",
          "nombre": "Perejil",
          "gramos": 5
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "com_007",
    "nombre": "Pasta integral con boloñesa de pavo casera y parmesano",
    "descripcion": "Pasta integral con boloñesa de pavo casera y parmesano. Preparación: Hervir pasta. Preparar boloñesa sofritándola con tomate. Juntar y espolvorear queso.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Hervir pasta.",
      "Preparar boloñesa sofritándola con tomate.",
      "Juntar y espolvorear queso."
    ],
    "tipoComida": [
      "comida"
    ],
    "categorias": [
      "comida"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pasta-integral",
        "nombre": "Pasta integral",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pavo-pechuga",
        "nombre": "Carne picada de pavo magra",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "tomate",
        "nombre": "Tomate triturado",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "queso-curado",
        "nombre": "Parmesano",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "com_007",
      "nombreOriginal": "Pasta integral con boloñesa de pavo casera y parmesano",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pasta-integral",
          "nombre": "Pasta integral",
          "gramos": 80
        },
        {
          "id": "pavo-pechuga",
          "nombre": "Carne picada de pavo magra",
          "gramos": 150
        },
        {
          "id": "tomate",
          "nombre": "Tomate triturado",
          "gramos": 120
        },
        {
          "id": "queso-curado",
          "nombre": "Parmesano",
          "gramos": 10
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 5
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "com_008",
    "nombre": "Bowl de arroz integral con atún a la plancha, guisantes y aguacate",
    "descripcion": "Bowl de arroz integral con atún a la plancha, guisantes y aguacate. Preparación: Calentar el arroz y los guisantes. Cocinar el atún a la plancha por ambos lados hasta alcanzar una cocción segura; no servir crudo ni poco hecho. Colocar sobre el arroz con los guisantes y el aguacate. Añadir sésamo y limón.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Calentar el arroz y los guisantes.",
      "Cocinar el atún a la plancha por ambos lados hasta alcanzar una cocción segura; no servir crudo ni poco hecho.",
      "Colocar sobre el arroz con los guisantes y el aguacate.",
      "Añadir sésamo y limón."
    ],
    "tipoComida": [
      "comida"
    ],
    "categorias": [
      "comida"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "atun-natural",
        "nombre": "Lomo de atún fresco",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "arroz-blanco",
        "nombre": "Arroz integral cocido",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "guisantes",
        "nombre": "Guisantes cocidos",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aguacate",
        "nombre": "Aguacate",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "semillas-chia",
        "nombre": "Semillas de sésamo",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "naranja",
        "nombre": "Limón (al gusto)",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "com_008",
      "nombreOriginal": "Bowl de arroz integral con atún a la plancha, guisantes y aguacate",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "atun-natural",
          "nombre": "Lomo de atún fresco",
          "gramos": 150
        },
        {
          "id": "arroz-blanco",
          "nombre": "Arroz integral cocido",
          "gramos": 150
        },
        {
          "id": "guisantes",
          "nombre": "Guisantes cocidos",
          "gramos": 60
        },
        {
          "id": "aguacate",
          "nombre": "Aguacate",
          "gramos": 40
        },
        {
          "id": "semillas-chia",
          "nombre": "Semillas de sésamo",
          "gramos": 5
        },
        {
          "id": "naranja",
          "nombre": "Limón (al gusto)",
          "gramos": 1
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "com_009",
    "nombre": "Garbanzos salteados con espinacas, bacalao desalado y pimentón",
    "descripcion": "Garbanzos salteados con espinacas, bacalao desalado y pimentón. Preparación: Dorar ajo y pimentón, añadir espinacas, bacalao troceado y garbanzos hasta calentar.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Dorar ajo y pimentón, añadir espinacas, bacalao troceado y garbanzos hasta calentar."
    ],
    "tipoComida": [
      "comida"
    ],
    "categorias": [
      "comida"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "garbanzos",
        "nombre": "Garbanzos cocidos",
        "gramos": 200,
        "unidadOriginal": "g",
        "cantidadOriginal": 200,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "merluza",
        "nombre": "Bacalao desalado",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "espinacas",
        "nombre": "Espinacas frescas",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-ajo",
        "nombre": "Ajo",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-pimenton",
        "nombre": "Pimentón de la vera",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 8,
        "unidadOriginal": "g",
        "cantidadOriginal": 8,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "com_009",
      "nombreOriginal": "Garbanzos salteados con espinacas, bacalao desalado y pimentón",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "garbanzos",
          "nombre": "Garbanzos cocidos",
          "gramos": 200
        },
        {
          "id": "merluza",
          "nombre": "Bacalao desalado",
          "gramos": 150
        },
        {
          "id": "espinacas",
          "nombre": "Espinacas frescas",
          "gramos": 100
        },
        {
          "id": "usda-ajo",
          "nombre": "Ajo",
          "gramos": 5
        },
        {
          "id": "off-pimenton",
          "nombre": "Pimentón de la vera",
          "gramos": 5
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 8
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "com_010",
    "nombre": "Pechuga de pollo al curry con leche de coco ligera y arroz basmati integral",
    "descripcion": "Pechuga de pollo al curry con leche de coco ligera y arroz basmati integral. Preparación: Cocinar pollo con verduras, añadir curry y leche de coco. Servir sobre arroz basmati.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cocinar pollo con verduras, añadir curry y leche de coco.",
      "Servir sobre arroz basmati."
    ],
    "tipoComida": [
      "comida"
    ],
    "categorias": [
      "comida"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pollo-pechuga",
        "nombre": "Pollo",
        "gramos": 180,
        "unidadOriginal": "g",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "arroz-blanco",
        "nombre": "Arroz basmati integral cocido",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "leche-desnatada",
        "nombre": "Leche de coco ligera",
        "gramos": 80,
        "unidadOriginal": "ml",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-pimenton",
        "nombre": "Curry en polvo",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "calabacin",
        "nombre": "Verduras",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "com_010",
      "nombreOriginal": "Pechuga de pollo al curry con leche de coco ligera y arroz basmati integral",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pollo-pechuga",
          "nombre": "Pollo",
          "gramos": 180
        },
        {
          "id": "arroz-blanco",
          "nombre": "Arroz basmati integral cocido",
          "gramos": 150
        },
        {
          "id": "leche-desnatada",
          "nombre": "Leche de coco ligera",
          "gramos": 80
        },
        {
          "id": "off-pimenton",
          "nombre": "Curry en polvo",
          "gramos": 5
        },
        {
          "id": "calabacin",
          "nombre": "Verduras",
          "gramos": 80
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "com_011",
    "nombre": "Solomillo de cerdo ibérico magro con puré de patata real y judías verdes",
    "descripcion": "Solomillo de cerdo ibérico magro con puré de patata real y judías verdes. Preparación: Hacer el solomillo a la plancha, elaborar puré casero de patata y cocer judías.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Hacer el solomillo a la plancha, elaborar puré casero de patata y cocer judías."
    ],
    "tipoComida": [
      "comida"
    ],
    "categorias": [
      "comida"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "cerdo-lomo",
        "nombre": "Solomillo de cerdo",
        "gramos": 170,
        "unidadOriginal": "g",
        "cantidadOriginal": 170,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "patata",
        "nombre": "Patata cocida para puré",
        "gramos": 180,
        "unidadOriginal": "g",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "guisantes",
        "nombre": "Judías verdes",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 8,
        "unidadOriginal": "g",
        "cantidadOriginal": 8,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "com_011",
      "nombreOriginal": "Solomillo de cerdo ibérico magro con puré de patata real y judías verdes",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "cerdo-lomo",
          "nombre": "Solomillo de cerdo",
          "gramos": 170
        },
        {
          "id": "patata",
          "nombre": "Patata cocida para puré",
          "gramos": 180
        },
        {
          "id": "guisantes",
          "nombre": "Judías verdes",
          "gramos": 120
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 8
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "com_012",
    "nombre": "Risotto de cebada perlada con setas variadas y pechuga de pollo",
    "descripcion": "Risotto de cebada perlada con setas variadas y pechuga de pollo. Preparación: Cocinar la cebada estilo risotto agregando caldo poco a poco junto con setas y pollo.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cocinar la cebada estilo risotto agregando caldo poco a poco junto con setas y pollo."
    ],
    "tipoComida": [
      "comida"
    ],
    "categorias": [
      "comida"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "arroz-integral",
        "nombre": "Cebada perlada",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "champinones",
        "nombre": "Setas/champiñones",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pollo-pechuga",
        "nombre": "Pechuga de pollo",
        "gramos": 140,
        "unidadOriginal": "g",
        "cantidadOriginal": 140,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-agua",
        "nombre": "Caldo de pollo desgrasado",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "com_012",
      "nombreOriginal": "Risotto de cebada perlada con setas variadas y pechuga de pollo",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "arroz-integral",
          "nombre": "Cebada perlada",
          "gramos": 60
        },
        {
          "id": "champinones",
          "nombre": "Setas/champiñones",
          "gramos": 150
        },
        {
          "id": "pollo-pechuga",
          "nombre": "Pechuga de pollo",
          "gramos": 140
        },
        {
          "id": "off-agua",
          "nombre": "Caldo de pollo desgrasado",
          "gramos": 100
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 5
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "com_013",
    "nombre": "Hamburguesas caseras de pollo y espinaca con ensalada de cuscús integral",
    "descripcion": "Hamburguesas caseras de pollo y espinaca con ensalada de cuscús integral. Preparación: Formar y hacer las hamburguesas. Hidratar el cuscús con agua hirviendo y cortar vegetales.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Formar y hacer las hamburguesas.",
      "Hidratar el cuscús con agua hirviendo y cortar vegetales."
    ],
    "tipoComida": [
      "comida"
    ],
    "categorias": [
      "comida"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pollo-pechuga",
        "nombre": "Pollo picado con espinaca",
        "gramos": 180,
        "unidadOriginal": "g",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "quinoa",
        "nombre": "Cuscús integral",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "tomate",
        "nombre": "Tomate",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-pepino",
        "nombre": "Pepino",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 8,
        "unidadOriginal": "g",
        "cantidadOriginal": 8,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "com_013",
      "nombreOriginal": "Hamburguesas caseras de pollo y espinaca con ensalada de cuscús integral",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pollo-pechuga",
          "nombre": "Pollo picado con espinaca",
          "gramos": 180
        },
        {
          "id": "quinoa",
          "nombre": "Cuscús integral",
          "gramos": 50
        },
        {
          "id": "tomate",
          "nombre": "Tomate",
          "gramos": 50
        },
        {
          "id": "usda-pepino",
          "nombre": "Pepino",
          "gramos": 100
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 8
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "com_014",
    "nombre": "Tacos fit de pavo con tortillas de maíz, guacamole y frijoles refritos saludables",
    "descripcion": "Tacos fit de pavo con tortillas de maíz, guacamole y frijoles refritos saludables. Preparación: Rellenar las tortillas calientes con frijoles, pavo salteado con especias y guacamole.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Rellenar las tortillas calientes con frijoles, pavo salteado con especias y guacamole."
    ],
    "tipoComida": [
      "comida"
    ],
    "categorias": [
      "comida"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pavo-pechuga",
        "nombre": "Pavo picado salteado",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "maiz",
        "nombre": "Tortillas de maíz",
        "gramos": 165,
        "unidadOriginal": "g",
        "cantidadOriginal": 165,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "alubias",
        "nombre": "Frijoles negros machacados",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aguacate",
        "nombre": "Guacamole casero",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "com_014",
      "nombreOriginal": "Tacos fit de pavo con tortillas de maíz, guacamole y frijoles refritos saludables",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pavo-pechuga",
          "nombre": "Pavo picado salteado",
          "gramos": 150
        },
        {
          "id": "maiz",
          "nombre": "Tortillas de maíz",
          "gramos": 165
        },
        {
          "id": "alubias",
          "nombre": "Frijoles negros machacados",
          "gramos": 80
        },
        {
          "id": "aguacate",
          "nombre": "Guacamole casero",
          "gramos": 40
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "com_015",
    "nombre": "Lomo de atún a la plancha con sésamo, boniato y brócoli",
    "descripcion": "Lomo de atún a la plancha con sésamo, boniato y brócoli. Preparación: Empanar atún en sésamo y marcar rápido. Servir con boniato asado y brócoli.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Empanar atún en sésamo y marcar rápido.",
      "Servir con boniato asado y brócoli."
    ],
    "tipoComida": [
      "comida"
    ],
    "categorias": [
      "comida"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "atun-natural",
        "nombre": "Lomo de atún",
        "gramos": 170,
        "unidadOriginal": "g",
        "cantidadOriginal": 170,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "batata",
        "nombre": "Boniato",
        "gramos": 160,
        "unidadOriginal": "g",
        "cantidadOriginal": 160,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "brocoli",
        "nombre": "Brócoli",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "semillas-chia",
        "nombre": "Semillas de sésamo",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "com_015",
      "nombreOriginal": "Lomo de atún a la plancha con sésamo, boniato y brócoli",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "atun-natural",
          "nombre": "Lomo de atún",
          "gramos": 170
        },
        {
          "id": "batata",
          "nombre": "Boniato",
          "gramos": 160
        },
        {
          "id": "brocoli",
          "nombre": "Brócoli",
          "gramos": 120
        },
        {
          "id": "semillas-chia",
          "nombre": "Semillas de sésamo",
          "gramos": 10
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 5
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "com_016",
    "nombre": "Guiso fit de pavo con guisantes, zanahoria y patata",
    "descripcion": "Guiso fit de pavo con guisantes, zanahoria y patata. Preparación: Estofar los ingredientes a fuego lento con caldo vegetal hasta tiernos.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Estofar los ingredientes a fuego lento con caldo vegetal hasta tiernos."
    ],
    "tipoComida": [
      "comida"
    ],
    "categorias": [
      "comida"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pavo-pechuga",
        "nombre": "Pechuga de pavo en dados",
        "gramos": 180,
        "unidadOriginal": "g",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "guisantes",
        "nombre": "Guisantes",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "patata",
        "nombre": "Patata",
        "gramos": 140,
        "unidadOriginal": "g",
        "cantidadOriginal": 140,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "zanahoria",
        "nombre": "Zanahoria",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "cebolla",
        "nombre": "Cebolla",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "com_016",
      "nombreOriginal": "Guiso fit de pavo con guisantes, zanahoria y patata",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pavo-pechuga",
          "nombre": "Pechuga de pavo en dados",
          "gramos": 180
        },
        {
          "id": "guisantes",
          "nombre": "Guisantes",
          "gramos": 100
        },
        {
          "id": "patata",
          "nombre": "Patata",
          "gramos": 140
        },
        {
          "id": "zanahoria",
          "nombre": "Zanahoria",
          "gramos": 5
        },
        {
          "id": "cebolla",
          "nombre": "Cebolla",
          "gramos": 100
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 5
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "com_017",
    "nombre": "Lasaña fit de calabacín con carne picada de ternera magra",
    "descripcion": "Lasaña fit de calabacín con carne picada de ternera magra. Preparación: Montar capas de calabacín y boloñesa de ternera. Cubrir con queso y gratinar.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Montar capas de calabacín y boloñesa de ternera.",
      "Cubrir con queso y gratinar."
    ],
    "tipoComida": [
      "comida"
    ],
    "categorias": [
      "comida"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "calabacin",
        "nombre": "Láminas de calabacín",
        "gramos": 200,
        "unidadOriginal": "g",
        "cantidadOriginal": 200,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "ternera-solomillo",
        "nombre": "Ternera picada magra",
        "gramos": 160,
        "unidadOriginal": "g",
        "cantidadOriginal": 160,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "tomate",
        "nombre": "Tomate triturado",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "queso-curado",
        "nombre": "Queso mozzarella light",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "com_017",
      "nombreOriginal": "Lasaña fit de calabacín con carne picada de ternera magra",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "calabacin",
          "nombre": "Láminas de calabacín",
          "gramos": 200
        },
        {
          "id": "ternera-solomillo",
          "nombre": "Ternera picada magra",
          "gramos": 160
        },
        {
          "id": "tomate",
          "nombre": "Tomate triturado",
          "gramos": 120
        },
        {
          "id": "queso-curado",
          "nombre": "Queso mozzarella light",
          "gramos": 40
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "com_018",
    "nombre": "Quinoa real salteada con verduras, tofu ahumado y anacardos",
    "descripcion": "Quinoa real salteada con verduras, tofu ahumado y anacardos. Preparación: Cocinar quinoa, saltear verduras con tofu en sartén y mezclar con anacardos.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cocinar quinoa, saltear verduras con tofu en sartén y mezclar con anacardos."
    ],
    "tipoComida": [
      "comida"
    ],
    "categorias": [
      "comida"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "quinoa",
        "nombre": "Quinoa",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "tofu",
        "nombre": "Tofu ahumado en cubos",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pimiento",
        "nombre": "Pimientos, calabacín, cebolla",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "almendras",
        "nombre": "Anacardos naturales",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "com_018",
      "nombreOriginal": "Quinoa real salteada con verduras, tofu ahumado y anacardos",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "quinoa",
          "nombre": "Quinoa",
          "gramos": 60
        },
        {
          "id": "tofu",
          "nombre": "Tofu ahumado en cubos",
          "gramos": 120
        },
        {
          "id": "pimiento",
          "nombre": "Pimientos, calabacín, cebolla",
          "gramos": 150
        },
        {
          "id": "almendras",
          "nombre": "Anacardos naturales",
          "gramos": 15
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "com_019",
    "nombre": "Marmitako fit de bonito del norte con patatas y pimientos",
    "descripcion": "Marmitako fit de bonito del norte con patatas y pimientos. Preparación: Cocer patatas con la base de pimiento y añadir el bonito al apagar el fuego.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cocer patatas con la base de pimiento y añadir el bonito al apagar el fuego."
    ],
    "tipoComida": [
      "comida"
    ],
    "categorias": [
      "comida"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "atun-natural",
        "nombre": "Bonito del norte / atún",
        "gramos": 160,
        "unidadOriginal": "g",
        "cantidadOriginal": 160,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "patata",
        "nombre": "Patata",
        "gramos": 180,
        "unidadOriginal": "g",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pimiento",
        "nombre": "Pimiento choricero",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "cebolla",
        "nombre": "Cebolla",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-agua",
        "nombre": "Caldo de pescado",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "com_019",
      "nombreOriginal": "Marmitako fit de bonito del norte con patatas y pimientos",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "atun-natural",
          "nombre": "Bonito del norte / atún",
          "gramos": 160
        },
        {
          "id": "patata",
          "nombre": "Patata",
          "gramos": 180
        },
        {
          "id": "pimiento",
          "nombre": "Pimiento choricero",
          "gramos": 50
        },
        {
          "id": "cebolla",
          "nombre": "Cebolla",
          "gramos": 100
        },
        {
          "id": "off-agua",
          "nombre": "Caldo de pescado",
          "gramos": 100
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 5
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "com_020",
    "nombre": "Pollo asado al limón con hierbas provenzales y arroz salvaje",
    "descripcion": "Pollo asado al limón con hierbas provenzales y arroz salvaje. Preparación: Hornear el pollo con zumo de limón y hierbas. Acompañar de arroz salvaje.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Hornear el pollo con zumo de limón y hierbas.",
      "Acompañar de arroz salvaje."
    ],
    "tipoComida": [
      "comida"
    ],
    "categorias": [
      "comida"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pollo-pechuga",
        "nombre": "Contramuslo de pollo sin piel",
        "gramos": 180,
        "unidadOriginal": "g",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "arroz-integral",
        "nombre": "Arroz salvaje/mezcla",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-agua",
        "nombre": "Ensalada verde",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "naranja",
        "nombre": "Limón",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-tomillo",
        "nombre": "Hierbas",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "com_020",
      "nombreOriginal": "Pollo asado al limón con hierbas provenzales y arroz salvaje",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pollo-pechuga",
          "nombre": "Contramuslo de pollo sin piel",
          "gramos": 180
        },
        {
          "id": "arroz-integral",
          "nombre": "Arroz salvaje/mezcla",
          "gramos": 150
        },
        {
          "id": "off-agua",
          "nombre": "Ensalada verde",
          "gramos": 80
        },
        {
          "id": "naranja",
          "nombre": "Limón",
          "gramos": 10
        },
        {
          "id": "off-tomillo",
          "nombre": "Hierbas",
          "gramos": 1
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "com_021",
    "nombre": "Ensalada campera de patata cocida, atún en agua, huevo duro y pimientos",
    "descripcion": "Ensalada campera de patata cocida, atún en agua, huevo duro y pimientos. Preparación: Mezclar los ingredientes fríos troceados y aderezar con vinagre y AOVE.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar los ingredientes fríos troceados y aderezar con vinagre y AOVE."
    ],
    "tipoComida": [
      "comida"
    ],
    "categorias": [
      "comida"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "patata",
        "nombre": "Patata cocida",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "patata",
        "nombre": "Enfriada",
        "gramos": 200,
        "unidadOriginal": "g",
        "cantidadOriginal": 200,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "atun-natural",
        "nombre": "Atún en agua",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "huevo",
        "nombre": "Huevo duro",
        "gramos": 55,
        "unidadOriginal": "g",
        "cantidadOriginal": 55,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pimiento",
        "nombre": "Pimiento",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "cebolla",
        "nombre": "Cebolla",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 8,
        "unidadOriginal": "g",
        "cantidadOriginal": 8,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "com_021",
      "nombreOriginal": "Ensalada campera de patata cocida, atún en agua, huevo duro y pimientos",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "patata",
          "nombre": "Patata cocida",
          "gramos": 100
        },
        {
          "id": "patata",
          "nombre": "Enfriada",
          "gramos": 200
        },
        {
          "id": "atun-natural",
          "nombre": "Atún en agua",
          "gramos": 120
        },
        {
          "id": "huevo",
          "nombre": "Huevo duro",
          "gramos": 55
        },
        {
          "id": "pimiento",
          "nombre": "Pimiento",
          "gramos": 50
        },
        {
          "id": "cebolla",
          "nombre": "Cebolla",
          "gramos": 100
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 8
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "com_022",
    "nombre": "Cuscús integral con pechuga de pollo, pasas, almendras y verduras",
    "descripcion": "Cuscús integral con pechuga de pollo, pasas, almendras y verduras. Preparación: Cocinar el pollo con verduras. Hidratar cuscús y mezclar con frutos secos.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cocinar el pollo con verduras.",
      "Hidratar cuscús y mezclar con frutos secos."
    ],
    "tipoComida": [
      "comida"
    ],
    "categorias": [
      "comida"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "quinoa",
        "nombre": "Cuscús integral",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pollo-pechuga",
        "nombre": "Pollo dados",
        "gramos": 160,
        "unidadOriginal": "g",
        "cantidadOriginal": 160,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "calabacin",
        "nombre": "Verduras variadas",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pina",
        "nombre": "Pasas",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "almendras",
        "nombre": "Almendras laminadas",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "com_022",
      "nombreOriginal": "Cuscús integral con pechuga de pollo, pasas, almendras y verduras",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "quinoa",
          "nombre": "Cuscús integral",
          "gramos": 60
        },
        {
          "id": "pollo-pechuga",
          "nombre": "Pollo dados",
          "gramos": 160
        },
        {
          "id": "calabacin",
          "nombre": "Verduras variadas",
          "gramos": 100
        },
        {
          "id": "pina",
          "nombre": "Pasas",
          "gramos": 15
        },
        {
          "id": "almendras",
          "nombre": "Almendras laminadas",
          "gramos": 10
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "com_023",
    "nombre": "Espaguetis de calabacín (Zoodles) con gambas al ajillo y pasta integral",
    "descripcion": "Espaguetis de calabacín (Zoodles) con gambas al ajillo y pasta integral. Preparación: Mezclar pasta integral hervida con zoodles salteados con gambas al ajillo.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar pasta integral hervida con zoodles salteados con gambas al ajillo."
    ],
    "tipoComida": [
      "comida"
    ],
    "categorias": [
      "comida"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "calabacin",
        "nombre": "Calabacín en espiral",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pasta-integral",
        "nombre": "Pasta integral",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "gambas",
        "nombre": "Gambas/camarones",
        "gramos": 180,
        "unidadOriginal": "g",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-ajo",
        "nombre": "Ajo",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-ajo",
        "nombre": "Guindilla",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 8,
        "unidadOriginal": "g",
        "cantidadOriginal": 8,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "com_023",
      "nombreOriginal": "Espaguetis de calabacín (Zoodles) con gambas al ajillo y pasta integral",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "calabacin",
          "nombre": "Calabacín en espiral",
          "gramos": 150
        },
        {
          "id": "pasta-integral",
          "nombre": "Pasta integral",
          "gramos": 40
        },
        {
          "id": "gambas",
          "nombre": "Gambas/camarones",
          "gramos": 180
        },
        {
          "id": "usda-ajo",
          "nombre": "Ajo",
          "gramos": 5
        },
        {
          "id": "usda-ajo",
          "nombre": "Guindilla",
          "gramos": 5
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 8
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "com_024",
    "nombre": "Arroz al horno fit con garbanzos, magro de cerdo y tomate",
    "descripcion": "Arroz al horno fit con garbanzos, magro de cerdo y tomate. Preparación: Hornear en cazuela de barro el arroz, garbanzos, carne y caldo hasta consumirse.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Hornear en cazuela de barro el arroz, garbanzos, carne y caldo hasta consumirse."
    ],
    "tipoComida": [
      "comida"
    ],
    "categorias": [
      "comida"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "arroz-integral",
        "nombre": "Arroz integral",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "garbanzos",
        "nombre": "Garbanzos",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "cerdo-lomo",
        "nombre": "Magro de cerdo",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "tomate",
        "nombre": "Tomate entero",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-agua",
        "nombre": "Caldo desgrasado",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "com_024",
      "nombreOriginal": "Arroz al horno fit con garbanzos, magro de cerdo y tomate",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "arroz-integral",
          "nombre": "Arroz integral",
          "gramos": 60
        },
        {
          "id": "garbanzos",
          "nombre": "Garbanzos",
          "gramos": 80
        },
        {
          "id": "cerdo-lomo",
          "nombre": "Magro de cerdo",
          "gramos": 120
        },
        {
          "id": "tomate",
          "nombre": "Tomate entero",
          "gramos": 80
        },
        {
          "id": "off-agua",
          "nombre": "Caldo desgrasado",
          "gramos": 100
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "com_025",
    "nombre": "Pavo a la plancha con puré de boniato y brócoli",
    "descripcion": "Pavo a la plancha con puré de boniato y brócoli. Preparación: Plancha para el pavo, boniato cocido machacado con un toque de canela y brócoli al vapor.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Plancha para el pavo, boniato cocido machacado con un toque de canela y brócoli al vapor."
    ],
    "tipoComida": [
      "comida"
    ],
    "categorias": [
      "comida"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pavo-pechuga",
        "nombre": "Solomillo de pavo",
        "gramos": 180,
        "unidadOriginal": "g",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "batata",
        "nombre": "Boniato",
        "gramos": 160,
        "unidadOriginal": "g",
        "cantidadOriginal": 160,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "brocoli",
        "nombre": "Brócoli",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aceite de oliva virgen extra",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-pimenton",
        "nombre": "Canela (opcional, una pizca)",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "com_025",
      "nombreOriginal": "Pavo a la plancha con puré de boniato y brócoli",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pavo-pechuga",
          "nombre": "Solomillo de pavo",
          "gramos": 180
        },
        {
          "id": "batata",
          "nombre": "Boniato",
          "gramos": 160
        },
        {
          "id": "brocoli",
          "nombre": "Brócoli",
          "gramos": 120
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aceite de oliva virgen extra",
          "gramos": 5
        },
        {
          "id": "off-pimenton",
          "nombre": "Canela (opcional, una pizca)",
          "gramos": 1
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "com_026",
    "nombre": "Conejo estofado con finas hierbas, champiñones y patatas cocidas",
    "descripcion": "Conejo estofado con finas hierbas, champiñones y patatas cocidas. Preparación: Dorar conejo, añadir champiñones, vino y rehogar con patatas.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Dorar conejo, añadir champiñones, vino y rehogar con patatas."
    ],
    "tipoComida": [
      "comida"
    ],
    "categorias": [
      "comida"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "cerdo-lomo",
        "nombre": "Carne de conejo",
        "gramos": 180,
        "unidadOriginal": "g",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "champinones",
        "nombre": "Champiñones",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "patata",
        "nombre": "Patata cocida",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-agua",
        "nombre": "Vino blanco para cocinar",
        "gramos": 20,
        "unidadOriginal": "ml",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "com_026",
      "nombreOriginal": "Conejo estofado con finas hierbas, champiñones y patatas cocidas",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "cerdo-lomo",
          "nombre": "Carne de conejo",
          "gramos": 180
        },
        {
          "id": "champinones",
          "nombre": "Champiñones",
          "gramos": 120
        },
        {
          "id": "patata",
          "nombre": "Patata cocida",
          "gramos": 150
        },
        {
          "id": "off-agua",
          "nombre": "Vino blanco para cocinar",
          "gramos": 20
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 5
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "com_027",
    "nombre": "Bowl de trigo sarraceno con tiras de ternera, pimientos y brotes de soja",
    "descripcion": "Bowl de trigo sarraceno con tiras de ternera, pimientos y brotes de soja. Preparación: Saltear la ternera con pimientos y brotes. Colocar sobre base de trigo sarraceno.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Saltear la ternera con pimientos y brotes.",
      "Colocar sobre base de trigo sarraceno."
    ],
    "tipoComida": [
      "comida"
    ],
    "categorias": [
      "comida"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "avena",
        "nombre": "Trigo sarraceno cocido",
        "gramos": 140,
        "unidadOriginal": "g",
        "cantidadOriginal": 140,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "ternera-solomillo",
        "nombre": "Tiras de ternera magra",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pimiento",
        "nombre": "Pimientos trisabor",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-salsa-soja",
        "nombre": "Brotes de soja",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "com_027",
      "nombreOriginal": "Bowl de trigo sarraceno con tiras de ternera, pimientos y brotes de soja",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "avena",
          "nombre": "Trigo sarraceno cocido",
          "gramos": 140
        },
        {
          "id": "ternera-solomillo",
          "nombre": "Tiras de ternera magra",
          "gramos": 150
        },
        {
          "id": "pimiento",
          "nombre": "Pimientos trisabor",
          "gramos": 100
        },
        {
          "id": "off-salsa-soja",
          "nombre": "Brotes de soja",
          "gramos": 50
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "com_028",
    "nombre": "Ensalada templada de quinoa, pechuga de pato magra sin piel y naranja",
    "descripcion": "Ensalada templada de quinoa, pechuga de pato magra sin piel y naranja. Preparación: Cocinar el pato a la plancha, cortar en lascas y montar sobre quinoa y naranja.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cocinar el pato a la plancha, cortar en lascas y montar sobre quinoa y naranja."
    ],
    "tipoComida": [
      "comida"
    ],
    "categorias": [
      "comida"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "cerdo-lomo",
        "nombre": "Magret de pato sin piel",
        "gramos": 140,
        "unidadOriginal": "g",
        "cantidadOriginal": 140,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "quinoa",
        "nombre": "Quinoa",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-ajo",
        "nombre": "Gajos de naranja",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "espinacas",
        "nombre": "Espinacas",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "com_028",
      "nombreOriginal": "Ensalada templada de quinoa, pechuga de pato magra sin piel y naranja",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "cerdo-lomo",
          "nombre": "Magret de pato sin piel",
          "gramos": 140
        },
        {
          "id": "quinoa",
          "nombre": "Quinoa",
          "gramos": 120
        },
        {
          "id": "usda-ajo",
          "nombre": "Gajos de naranja",
          "gramos": 80
        },
        {
          "id": "espinacas",
          "nombre": "Espinacas",
          "gramos": 50
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 5
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "com_029",
    "nombre": "Filete de emperador / pez espada a la plancha con ensalada de arroz salvaje y tomate",
    "descripcion": "Filete de emperador / pez espada a la plancha con ensalada de arroz salvaje y tomate. Preparación: Hacer el pescado a la plancha con ajo. Mezclar arroz salvaje con tomate y olivas.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Hacer el pescado a la plancha con ajo.",
      "Mezclar arroz salvaje con tomate y olivas."
    ],
    "tipoComida": [
      "comida"
    ],
    "categorias": [
      "comida"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "salmon",
        "nombre": "Pez espada/emperador",
        "gramos": 170,
        "unidadOriginal": "g",
        "cantidadOriginal": 170,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "arroz-blanco",
        "nombre": "Arroz salvaje cocido",
        "gramos": 140,
        "unidadOriginal": "g",
        "cantidadOriginal": 140,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "tomate",
        "nombre": "Tomate picado",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceitunas",
        "nombre": "Olivas negras",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "com_029",
      "nombreOriginal": "Filete de emperador / pez espada a la plancha con ensalada de arroz salvaje y tomate",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "salmon",
          "nombre": "Pez espada/emperador",
          "gramos": 170
        },
        {
          "id": "arroz-blanco",
          "nombre": "Arroz salvaje cocido",
          "gramos": 140
        },
        {
          "id": "tomate",
          "nombre": "Tomate picado",
          "gramos": 100
        },
        {
          "id": "aceitunas",
          "nombre": "Olivas negras",
          "gramos": 15
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 5
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "com_030",
    "nombre": "Fajitas fit de pollo con pimientos colorados, cebolla y tortilla de avena",
    "descripcion": "Fajitas fit de pollo con pimientos colorados, cebolla y tortilla de avena. Preparación: Saltear pollo con verduras a fuego vivo. Servir en tortillas tibias.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Saltear pollo con verduras a fuego vivo.",
      "Servir en tortillas tibias."
    ],
    "tipoComida": [
      "comida"
    ],
    "categorias": [
      "comida"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pollo-pechuga",
        "nombre": "Pechuga de pollo",
        "gramos": 170,
        "unidadOriginal": "g",
        "cantidadOriginal": 170,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pimiento",
        "nombre": "Pimientos",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "cebolla",
        "nombre": "Cebolla juliana",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "avena",
        "nombre": "Tortillas integrales/avena",
        "gramos": 110,
        "unidadOriginal": "g",
        "cantidadOriginal": 110,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-salsa-tomate",
        "nombre": "Salsa verde casera",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "com_030",
      "nombreOriginal": "Fajitas fit de pollo con pimientos colorados, cebolla y tortilla de avena",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pollo-pechuga",
          "nombre": "Pechuga de pollo",
          "gramos": 170
        },
        {
          "id": "pimiento",
          "nombre": "Pimientos",
          "gramos": 50
        },
        {
          "id": "cebolla",
          "nombre": "Cebolla juliana",
          "gramos": 150
        },
        {
          "id": "avena",
          "nombre": "Tortillas integrales/avena",
          "gramos": 110
        },
        {
          "id": "usda-salsa-tomate",
          "nombre": "Salsa verde casera",
          "gramos": 1
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "sna_001",
    "nombre": "Yogur griego 0% con nueces y arándanos",
    "descripcion": "Yogur griego 0% con nueces y arándanos. Preparación: Mezclar el yogur con los arándanos y las nueces en un bol.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar el yogur con los arándanos y las nueces en un bol."
    ],
    "tipoComida": [
      "snack"
    ],
    "categorias": [
      "snack_merienda"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "yogur-griego",
        "nombre": "Yogur griego 0%",
        "gramos": 170,
        "unidadOriginal": "g",
        "cantidadOriginal": 170,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "arandanos",
        "nombre": "Arándanos",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "nueces",
        "nombre": "Nueces",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "sna_001",
      "nombreOriginal": "Yogur griego 0% con nueces y arándanos",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "yogur-griego",
          "nombre": "Yogur griego 0%",
          "gramos": 170
        },
        {
          "id": "arandanos",
          "nombre": "Arándanos",
          "gramos": 50
        },
        {
          "id": "nueces",
          "nombre": "Nueces",
          "gramos": 15
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "sna_002",
    "nombre": "Tostada integral con requesón y mermelada sin azúcar",
    "descripcion": "Tostada integral con requesón y mermelada sin azúcar. Preparación: Tostar el pan, extender el requesón y añadir mermelada encima.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Tostar el pan, extender el requesón y añadir mermelada encima."
    ],
    "tipoComida": [
      "snack"
    ],
    "categorias": [
      "snack_merienda"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pan-integral",
        "nombre": "Pan integral",
        "gramos": 35,
        "unidadOriginal": "g",
        "cantidadOriginal": 35,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "requeson",
        "nombre": "Requesón bajo en grasa",
        "gramos": 70,
        "unidadOriginal": "g",
        "cantidadOriginal": 70,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "miel",
        "nombre": "Mermelada 0%",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "sna_002",
      "nombreOriginal": "Tostada integral con requesón y mermelada sin azúcar",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pan-integral",
          "nombre": "Pan integral",
          "gramos": 35
        },
        {
          "id": "requeson",
          "nombre": "Requesón bajo en grasa",
          "gramos": 70
        },
        {
          "id": "miel",
          "nombre": "Mermelada 0%",
          "gramos": 15
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "sna_003",
    "nombre": "Queso cottage con rodajas de piña natural",
    "descripcion": "Queso cottage con rodajas de piña natural. Preparación: Servir el queso cottage en un tazón y añadir la piña troceada.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Servir el queso cottage en un tazón y añadir la piña troceada."
    ],
    "tipoComida": [
      "snack"
    ],
    "categorias": [
      "snack_merienda"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "requeson",
        "nombre": "Queso cottage 0%",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pina",
        "nombre": "Piña natural",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "sna_003",
      "nombreOriginal": "Queso cottage con rodajas de piña natural",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "requeson",
          "nombre": "Queso cottage 0%",
          "gramos": 150
        },
        {
          "id": "pina",
          "nombre": "Piña natural",
          "gramos": 100
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "sna_004",
    "nombre": "Manzana laminada con crema de almendra y canela",
    "descripcion": "Manzana laminada con crema de almendra y canela. Preparación: Cortar la manzana en finas láminas y untar la crema de almendra con canela.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cortar la manzana en finas láminas y untar la crema de almendra con canela."
    ],
    "tipoComida": [
      "snack"
    ],
    "categorias": [
      "snack_merienda"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "manzana",
        "nombre": "Manzana verde",
        "gramos": 130,
        "unidadOriginal": "g",
        "cantidadOriginal": 130,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "almendras",
        "nombre": "Crema de almendra 100%",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-pimenton",
        "nombre": "Canela en polvo",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "sna_004",
      "nombreOriginal": "Manzana laminada con crema de almendra y canela",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "manzana",
          "nombre": "Manzana verde",
          "gramos": 130
        },
        {
          "id": "almendras",
          "nombre": "Crema de almendra 100%",
          "gramos": 15
        },
        {
          "id": "off-pimenton",
          "nombre": "Canela en polvo",
          "gramos": 1
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "sna_005",
    "nombre": "Rollitos de pavo con queso fresco light y orégano",
    "descripcion": "Rollitos de pavo con queso fresco light y orégano. Preparación: Envolver el queso fresco troceado con las lonchas de pavo y sazonar con orégano.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Envolver el queso fresco troceado con las lonchas de pavo y sazonar con orégano."
    ],
    "tipoComida": [
      "snack"
    ],
    "categorias": [
      "snack_merienda"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pavo-pechuga",
        "nombre": "Pechuga de pavo 95%+",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "queso-curado",
        "nombre": "Queso fresco light",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-tomillo",
        "nombre": "Orégano",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "sna_005",
      "nombreOriginal": "Rollitos de pavo con queso fresco light y orégano",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pavo-pechuga",
          "nombre": "Pechuga de pavo 95%+",
          "gramos": 80
        },
        {
          "id": "queso-curado",
          "nombre": "Queso fresco light",
          "gramos": 60
        },
        {
          "id": "off-tomillo",
          "nombre": "Orégano",
          "gramos": 1
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "sna_006",
    "nombre": "Edamame al vapor con sal marina y escamas de pimentón",
    "descripcion": "Edamame al vapor con sal marina y escamas de pimentón. Preparación: Cocer al vapor las vainas 5 minutos y espolvorear sal marina y pimentón.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cocer al vapor las vainas 5 minutos y espolvorear sal marina y pimentón."
    ],
    "tipoComida": [
      "snack"
    ],
    "categorias": [
      "snack_merienda"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "guisantes",
        "nombre": "Vainas de edamame",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-agua",
        "nombre": "Sal marina",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-pimenton",
        "nombre": "Pimentón",
        "gramos": 2,
        "unidadOriginal": "g",
        "cantidadOriginal": 2,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "sna_006",
      "nombreOriginal": "Edamame al vapor con sal marina y escamas de pimentón",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "guisantes",
          "nombre": "Vainas de edamame",
          "gramos": 150
        },
        {
          "id": "off-agua",
          "nombre": "Sal marina",
          "gramos": 1
        },
        {
          "id": "off-pimenton",
          "nombre": "Pimentón",
          "gramos": 2
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "sna_007",
    "nombre": "Smoothie proteico de fresas y leche de almendras",
    "descripcion": "Smoothie proteico de fresas y leche de almendras. Preparación: Batir a máxima potencia todos los ingredientes durante 1 minuto.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Batir a máxima potencia todos los ingredientes durante 1 minuto."
    ],
    "tipoComida": [
      "snack"
    ],
    "categorias": [
      "snack_merienda"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "arandanos",
        "nombre": "Proteína en polvo fresa",
        "gramos": 25,
        "unidadOriginal": "g",
        "cantidadOriginal": 25,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "fresas",
        "nombre": "Fresas congeladas",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "leche-desnatada",
        "nombre": "Leche de almendra sin azúcar",
        "gramos": 200,
        "unidadOriginal": "ml",
        "cantidadOriginal": 200,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "sna_007",
      "nombreOriginal": "Smoothie proteico de fresas y leche de almendras",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "arandanos",
          "nombre": "Proteína en polvo fresa",
          "gramos": 25
        },
        {
          "id": "fresas",
          "nombre": "Fresas congeladas",
          "gramos": 100
        },
        {
          "id": "leche-desnatada",
          "nombre": "Leche de almendra sin azúcar",
          "gramos": 200
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "sna_008",
    "nombre": "Pudding proteico de chía y cacao en polvo",
    "descripcion": "Pudding proteico de chía y cacao en polvo. Preparación: Mezclar bien los ingredientes secos con la leche y dejar cuajar en nevera 2 horas.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar bien los ingredientes secos con la leche y dejar cuajar en nevera 2 horas."
    ],
    "tipoComida": [
      "snack"
    ],
    "categorias": [
      "snack_merienda"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "semillas-chia",
        "nombre": "Semillas de chía",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "chocolate-85",
        "nombre": "Cacao puro desgrasado",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "leche-desnatada",
        "nombre": "Leche desnatada",
        "gramos": 150,
        "unidadOriginal": "ml",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Eritritol",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "sna_008",
      "nombreOriginal": "Pudding proteico de chía y cacao en polvo",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "semillas-chia",
          "nombre": "Semillas de chía",
          "gramos": 20
        },
        {
          "id": "chocolate-85",
          "nombre": "Cacao puro desgrasado",
          "gramos": 10
        },
        {
          "id": "leche-desnatada",
          "nombre": "Leche desnatada",
          "gramos": 150
        },
        {
          "id": "usda-azucar",
          "nombre": "Eritritol",
          "gramos": 1
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "sna_009",
    "nombre": "Hummus con bastones de zanahoria y pepino",
    "descripcion": "Hummus con bastones de zanahoria y pepino. Preparación: Cortar zanahoria y pepino en bastones y untar en el hummus.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cortar zanahoria y pepino en bastones y untar en el hummus."
    ],
    "tipoComida": [
      "snack"
    ],
    "categorias": [
      "snack_merienda"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "usda-hummus",
        "nombre": "Hummus tradicional",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "zanahoria",
        "nombre": "Zanahoria",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-pepino",
        "nombre": "Pepino",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "sna_009",
      "nombreOriginal": "Hummus con bastones de zanahoria y pepino",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "usda-hummus",
          "nombre": "Hummus tradicional",
          "gramos": 50
        },
        {
          "id": "zanahoria",
          "nombre": "Zanahoria",
          "gramos": 80
        },
        {
          "id": "usda-pepino",
          "nombre": "Pepino",
          "gramos": 80
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "sna_010",
    "nombre": "Garbanzos crujientes especidados al horno",
    "descripcion": "Garbanzos crujientes especidados al horno. Preparación: Mezclar garbanzos con especias y aceite. Hornear a 200°C por 20 minutos hasta que estén crujientes.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar garbanzos con especias y aceite.",
      "Hornear a 200°C por 20 minutos hasta que estén crujientes."
    ],
    "tipoComida": [
      "snack"
    ],
    "categorias": [
      "snack_merienda"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "garbanzos",
        "nombre": "Garbanzos cocidos",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-ajo",
        "nombre": "Comino, pimentón, ajo en polvo",
        "gramos": 3,
        "unidadOriginal": "g",
        "cantidadOriginal": 3,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 3,
        "unidadOriginal": "g",
        "cantidadOriginal": 3,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "sna_010",
      "nombreOriginal": "Garbanzos crujientes especidados al horno",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "garbanzos",
          "nombre": "Garbanzos cocidos",
          "gramos": 120
        },
        {
          "id": "usda-ajo",
          "nombre": "Comino, pimentón, ajo en polvo",
          "gramos": 3
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 3
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "sna_011",
    "nombre": "Huevos duros con un toque de sal rosada y pimienta",
    "descripcion": "Huevos duros con un toque de sal rosada y pimienta. Preparación: Cocer los huevos en agua hirviendo durante 9 minutos, pelar y sazonar.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cocer los huevos en agua hirviendo durante 9 minutos, pelar y sazonar."
    ],
    "tipoComida": [
      "snack"
    ],
    "categorias": [
      "snack_merienda"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "huevo",
        "nombre": "Huevos enteros",
        "gramos": 110,
        "unidadOriginal": "g",
        "cantidadOriginal": 110,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "sna_011",
      "nombreOriginal": "Huevos duros con un toque de sal rosada y pimienta",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "huevo",
          "nombre": "Huevos enteros",
          "gramos": 110
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "sna_012",
    "nombre": "Kéfir con semillas de calabaza y frambuesas",
    "descripcion": "Kéfir con semillas de calabaza y frambuesas. Preparación: Servir el kéfir en un vaso y añadir las semillas y frambuesas.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Servir el kéfir en un vaso y añadir las semillas y frambuesas."
    ],
    "tipoComida": [
      "snack"
    ],
    "categorias": [
      "snack_merienda"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "leche-desnatada",
        "nombre": "Kéfir de leche",
        "gramos": 180,
        "unidadOriginal": "ml",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "semillas-chia",
        "nombre": "Semillas de calabaza",
        "gramos": 12,
        "unidadOriginal": "g",
        "cantidadOriginal": 12,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "arandanos",
        "nombre": "Frambuesas",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "sna_012",
      "nombreOriginal": "Kéfir con semillas de calabaza y frambuesas",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "leche-desnatada",
          "nombre": "Kéfir de leche",
          "gramos": 180
        },
        {
          "id": "semillas-chia",
          "nombre": "Semillas de calabaza",
          "gramos": 12
        },
        {
          "id": "arandanos",
          "nombre": "Frambuesas",
          "gramos": 50
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "sna_013",
    "nombre": "Fiambre de pavo con nueces de California",
    "descripcion": "Fiambre de pavo con nueces de California. Preparación: Consumir las lonchas de pavo junto con las nueces.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Consumir las lonchas de pavo junto con las nueces."
    ],
    "tipoComida": [
      "snack"
    ],
    "categorias": [
      "snack_merienda"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pavo-pechuga",
        "nombre": "Pechuga de pavo",
        "gramos": 70,
        "unidadOriginal": "g",
        "cantidadOriginal": 70,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "nueces",
        "nombre": "Nueces de california",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "sna_013",
      "nombreOriginal": "Fiambre de pavo con nueces de California",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pavo-pechuga",
          "nombre": "Pechuga de pavo",
          "gramos": 70
        },
        {
          "id": "nueces",
          "nombre": "Nueces de california",
          "gramos": 20
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "sna_014",
    "nombre": "Barrita proteica casera de avena, cacahuete y proteína",
    "descripcion": "Barrita proteica casera de avena, cacahuete y proteína. Preparación: Mezclar ingredientes, dar forma de barrita y refrigerar durante 1 hora.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar ingredientes, dar forma de barrita y refrigerar durante 1 hora."
    ],
    "tipoComida": [
      "snack"
    ],
    "categorias": [
      "snack_merienda"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "avena",
        "nombre": "Avena",
        "gramos": 30,
        "unidadOriginal": "g",
        "cantidadOriginal": 30,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "whey",
        "nombre": "Proteína whey",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "crema-cacahuete",
        "nombre": "Crema de cacahuete",
        "gramos": 12,
        "unidadOriginal": "g",
        "cantidadOriginal": 12,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "leche-desnatada",
        "nombre": "Leche",
        "gramos": 30,
        "unidadOriginal": "ml",
        "cantidadOriginal": 30,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "sna_014",
      "nombreOriginal": "Barrita proteica casera de avena, cacahuete y proteína",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "avena",
          "nombre": "Avena",
          "gramos": 30
        },
        {
          "id": "whey",
          "nombre": "Proteína whey",
          "gramos": 15
        },
        {
          "id": "crema-cacahuete",
          "nombre": "Crema de cacahuete",
          "gramos": 12
        },
        {
          "id": "leche-desnatada",
          "nombre": "Leche",
          "gramos": 30
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "sna_015",
    "nombre": "Galletas de arroz integral con crema de cacahuete y plátano",
    "descripcion": "Galletas de arroz integral con crema de cacahuete y plátano. Preparación: Untar la crema de cacahuete sobre las galletas de arroz y cubrir con plátano.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Untar la crema de cacahuete sobre las galletas de arroz y cubrir con plátano."
    ],
    "tipoComida": [
      "snack"
    ],
    "categorias": [
      "snack_merienda"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "tortitas-arroz",
        "nombre": "Galletas de arroz",
        "gramos": 110,
        "unidadOriginal": "g",
        "cantidadOriginal": 110,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "crema-cacahuete",
        "nombre": "Crema de cacahuete",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "platano",
        "nombre": "Plátano en rodajas",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "sna_015",
      "nombreOriginal": "Galletas de arroz integral con crema de cacahuete y plátano",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "tortitas-arroz",
          "nombre": "Galletas de arroz",
          "gramos": 110
        },
        {
          "id": "crema-cacahuete",
          "nombre": "Crema de cacahuete",
          "gramos": 15
        },
        {
          "id": "platano",
          "nombre": "Plátano en rodajas",
          "gramos": 50
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "sna_016",
    "nombre": "Mousse fit de queso batido y proteina sabor chocolate",
    "descripcion": "Mousse fit de queso batido y proteina sabor chocolate. Preparación: Mezclar vigorosamente el queso batido con la proteína hasta homogeneizar.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar vigorosamente el queso batido con la proteína hasta homogeneizar."
    ],
    "tipoComida": [
      "snack"
    ],
    "categorias": [
      "snack_merienda"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "queso-batido",
        "nombre": "Queso fresco batido 0%",
        "gramos": 160,
        "unidadOriginal": "g",
        "cantidadOriginal": 160,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "whey",
        "nombre": "Proteína isolada chocolate",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "sna_016",
      "nombreOriginal": "Mousse fit de queso batido y proteina sabor chocolate",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "queso-batido",
          "nombre": "Queso fresco batido 0%",
          "gramos": 160
        },
        {
          "id": "whey",
          "nombre": "Proteína isolada chocolate",
          "gramos": 15
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "sna_017",
    "nombre": "Yogur vegetal de coco con almendras laminadas y arándanos",
    "descripcion": "Yogur vegetal de coco con almendras laminadas y arándanos. Preparación: Añadir almendras y arándanos sobre el yogur de coco.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Añadir almendras y arándanos sobre el yogur de coco."
    ],
    "tipoComida": [
      "snack"
    ],
    "categorias": [
      "snack_merienda"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "usda-azucar",
        "nombre": "Yogur de coco sin azúcar",
        "gramos": 140,
        "unidadOriginal": "g",
        "cantidadOriginal": 140,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "almendras",
        "nombre": "Almendras laminadas",
        "gramos": 12,
        "unidadOriginal": "g",
        "cantidadOriginal": 12,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "arandanos",
        "nombre": "Arándanos",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "sna_017",
      "nombreOriginal": "Yogur vegetal de coco con almendras laminadas y arándanos",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "usda-azucar",
          "nombre": "Yogur de coco sin azúcar",
          "gramos": 140
        },
        {
          "id": "almendras",
          "nombre": "Almendras laminadas",
          "gramos": 12
        },
        {
          "id": "arandanos",
          "nombre": "Arándanos",
          "gramos": 40
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "sna_018",
    "nombre": "Bol de frutos rojos congelados con leche proteica",
    "descripcion": "Bol de frutos rojos congelados con leche proteica. Preparación: Verter la leche fría sobre los frutos rojos ligeramente descongelados.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Verter la leche fría sobre los frutos rojos ligeramente descongelados."
    ],
    "tipoComida": [
      "snack"
    ],
    "categorias": [
      "snack_merienda"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "arandanos",
        "nombre": "Frutos rojos variados",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "leche-desnatada",
        "nombre": "Leche rica en proteína / skim",
        "gramos": 150,
        "unidadOriginal": "ml",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "sna_018",
      "nombreOriginal": "Bol de frutos rojos congelados con leche proteica",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "arandanos",
          "nombre": "Frutos rojos variados",
          "gramos": 120
        },
        {
          "id": "leche-desnatada",
          "nombre": "Leche rica en proteína / skim",
          "gramos": 150
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "sna_019",
    "nombre": "Tostada integral con aguacate picado y semillas de sésamo",
    "descripcion": "Tostada integral con aguacate picado y semillas de sésamo. Preparación: Machacar aguacate en la tostada y espolvorear sésamo.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Machacar aguacate en la tostada y espolvorear sésamo."
    ],
    "tipoComida": [
      "snack"
    ],
    "categorias": [
      "snack_merienda"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pan-integral",
        "nombre": "Pan integral",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aguacate",
        "nombre": "Aguacate",
        "gramos": 45,
        "unidadOriginal": "g",
        "cantidadOriginal": 45,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "semillas-chia",
        "nombre": "Semillas de sésamo",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "sna_019",
      "nombreOriginal": "Tostada integral con aguacate picado y semillas de sésamo",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pan-integral",
          "nombre": "Pan integral",
          "gramos": 40
        },
        {
          "id": "aguacate",
          "nombre": "Aguacate",
          "gramos": 45
        },
        {
          "id": "semillas-chia",
          "nombre": "Semillas de sésamo",
          "gramos": 5
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "sna_020",
    "nombre": "Lassi fit de mango con yogur y cardamomo",
    "descripcion": "Lassi fit de mango con yogur y cardamomo. Preparación: Triturar todos los ingredientes en batidora hasta obtener un batido espumoso.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Triturar todos los ingredientes en batidora hasta obtener un batido espumoso."
    ],
    "tipoComida": [
      "snack"
    ],
    "categorias": [
      "snack_merienda"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pina",
        "nombre": "Mango",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "yogur-natural",
        "nombre": "Yogur natural desnatado",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Cardamomo",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-agua",
        "nombre": "Agua",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-agua",
        "nombre": "Hielo",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "sna_020",
      "nombreOriginal": "Lassi fit de mango con yogur y cardamomo",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pina",
          "nombre": "Mango",
          "gramos": 100
        },
        {
          "id": "yogur-natural",
          "nombre": "Yogur natural desnatado",
          "gramos": 120
        },
        {
          "id": "usda-azucar",
          "nombre": "Cardamomo",
          "gramos": 1
        },
        {
          "id": "off-agua",
          "nombre": "Agua",
          "gramos": 100
        },
        {
          "id": "off-agua",
          "nombre": "Hielo",
          "gramos": 100
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "sna_021",
    "nombre": "Gelatina 0% enriquecida con queso cottage",
    "descripcion": "Gelatina 0% enriquecida con queso cottage. Preparación: Mezclar la gelatina troceada con el queso cottage.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar la gelatina troceada con el queso cottage."
    ],
    "tipoComida": [
      "snack"
    ],
    "categorias": [
      "snack_merienda"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "usda-azucar",
        "nombre": "Gelatina 0% azúcar ya hecha",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "requeson",
        "nombre": "Queso cottage",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "sna_021",
      "nombreOriginal": "Gelatina 0% enriquecida con queso cottage",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "usda-azucar",
          "nombre": "Gelatina 0% azúcar ya hecha",
          "gramos": 150
        },
        {
          "id": "requeson",
          "nombre": "Queso cottage",
          "gramos": 100
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "sna_022",
    "nombre": "Cacahuetes tostados sin sal con chocolate negro 85%",
    "descripcion": "Cacahuetes tostados sin sal con chocolate negro 85%. Preparación: Acompañar los cacahuetes con las onzas de chocolate negro.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Acompañar los cacahuetes con las onzas de chocolate negro."
    ],
    "tipoComida": [
      "snack"
    ],
    "categorias": [
      "snack_merienda"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "crema-cacahuete",
        "nombre": "Cacahuetes tostados sin sal",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "chocolate-85",
        "nombre": "Chocolate negro 85%",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "sna_022",
      "nombreOriginal": "Cacahuetes tostados sin sal con chocolate negro 85%",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "crema-cacahuete",
          "nombre": "Cacahuetes tostados sin sal",
          "gramos": 20
        },
        {
          "id": "chocolate-85",
          "nombre": "Chocolate negro 85%",
          "gramos": 15
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "sna_023",
    "nombre": "Sándwich fit de pavo y canónigos en pan de centeno",
    "descripcion": "Sándwich fit de pavo y canónigos en pan de centeno. Preparación: Montar el sándwich con el pavo y los vegetales frescos.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Montar el sándwich con el pavo y los vegetales frescos."
    ],
    "tipoComida": [
      "snack"
    ],
    "categorias": [
      "snack_merienda"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pan-integral",
        "nombre": "Pan de centeno",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pavo-pechuga",
        "nombre": "Pavo 95%+",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "lechuga",
        "nombre": "Canónigos",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "tomate",
        "nombre": "Tomate rodajas",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "sna_023",
      "nombreOriginal": "Sándwich fit de pavo y canónigos en pan de centeno",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pan-integral",
          "nombre": "Pan de centeno",
          "gramos": 40
        },
        {
          "id": "pavo-pechuga",
          "nombre": "Pavo 95%+",
          "gramos": 60
        },
        {
          "id": "lechuga",
          "nombre": "Canónigos",
          "gramos": 5
        },
        {
          "id": "tomate",
          "nombre": "Tomate rodajas",
          "gramos": 50
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "sna_024",
    "nombre": "Laminas de manzana asada con canela y nueces",
    "descripcion": "Laminas de manzana asada con canela y nueces. Preparación: Espolvorear canela sobre la manzana asada tibia y añadir nueces picadas.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Espolvorear canela sobre la manzana asada tibia y añadir nueces picadas."
    ],
    "tipoComida": [
      "snack"
    ],
    "categorias": [
      "snack_merienda"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "manzana",
        "nombre": "Manzana asada",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-pimenton",
        "nombre": "Canela",
        "gramos": 2,
        "unidadOriginal": "g",
        "cantidadOriginal": 2,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "nueces",
        "nombre": "Nueces",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "sna_024",
      "nombreOriginal": "Laminas de manzana asada con canela y nueces",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "manzana",
          "nombre": "Manzana asada",
          "gramos": 150
        },
        {
          "id": "off-pimenton",
          "nombre": "Canela",
          "gramos": 2
        },
        {
          "id": "nueces",
          "nombre": "Nueces",
          "gramos": 10
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "sna_025",
    "nombre": "Batido verde de pepino, manzana verde, apio y suero de leche",
    "descripcion": "Batido verde de pepino, manzana verde, apio y suero de leche. Preparación: Licuar los vegetales con agua y disolver la proteína en polvo.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Licuar los vegetales con agua y disolver la proteína en polvo."
    ],
    "tipoComida": [
      "snack"
    ],
    "categorias": [
      "snack_merienda"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "usda-pepino",
        "nombre": "Pepino",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "manzana",
        "nombre": "Manzana verde",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "avena",
        "nombre": "Apio",
        "gramos": 30,
        "unidadOriginal": "g",
        "cantidadOriginal": 30,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "whey",
        "nombre": "Whey protein neutra/manzana",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "sna_025",
      "nombreOriginal": "Batido verde de pepino, manzana verde, apio y suero de leche",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "usda-pepino",
          "nombre": "Pepino",
          "gramos": 60
        },
        {
          "id": "manzana",
          "nombre": "Manzana verde",
          "gramos": 80
        },
        {
          "id": "avena",
          "nombre": "Apio",
          "gramos": 30
        },
        {
          "id": "whey",
          "nombre": "Whey protein neutra/manzana",
          "gramos": 20
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "sna_026",
    "nombre": "Tostada de pan de espelta con crema de cacahuete y semillas de chía",
    "descripcion": "Tostada de pan de espelta con crema de cacahuete y semillas de chía. Preparación: Untar crema de cacahuete sobre la tostada y agregar chía.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Untar crema de cacahuete sobre la tostada y agregar chía."
    ],
    "tipoComida": [
      "snack"
    ],
    "categorias": [
      "snack_merienda"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pan-integral",
        "nombre": "Pan de espelta",
        "gramos": 35,
        "unidadOriginal": "g",
        "cantidadOriginal": 35,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "crema-cacahuete",
        "nombre": "Crema de cacahuete",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "semillas-chia",
        "nombre": "Semillas de chía",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "sna_026",
      "nombreOriginal": "Tostada de pan de espelta con crema de cacahuete y semillas de chía",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pan-integral",
          "nombre": "Pan de espelta",
          "gramos": 35
        },
        {
          "id": "crema-cacahuete",
          "nombre": "Crema de cacahuete",
          "gramos": 15
        },
        {
          "id": "semillas-chia",
          "nombre": "Semillas de chía",
          "gramos": 5
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "sna_027",
    "nombre": "Queso Oaxaca/Mozzarella light con tomates cherry",
    "descripcion": "Queso Oaxaca/Mozzarella light con tomates cherry. Preparación: Insertar alternadamente en palillos queso troceado y tomates cherry.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Insertar alternadamente en palillos queso troceado y tomates cherry."
    ],
    "tipoComida": [
      "snack"
    ],
    "categorias": [
      "snack_merienda"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "queso-curado",
        "nombre": "Queso mozzarella light",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "tomate",
        "nombre": "Tomates cherry",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "sna_027",
      "nombreOriginal": "Queso Oaxaca/Mozzarella light con tomates cherry",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "queso-curado",
          "nombre": "Queso mozzarella light",
          "gramos": 50
        },
        {
          "id": "tomate",
          "nombre": "Tomates cherry",
          "gramos": 100
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "sna_028",
    "nombre": "Atún en lata al natural con galletas de espelta integral",
    "descripcion": "Atún en lata al natural con galletas de espelta integral. Preparación: Colocar el atún escurrido sobre las galletas de espelta.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Colocar el atún escurrido sobre las galletas de espelta."
    ],
    "tipoComida": [
      "snack"
    ],
    "categorias": [
      "snack_merienda"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "atun-natural",
        "nombre": "Atún en agua",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "tortitas-arroz",
        "nombre": "Galletas/cracker de espelta",
        "gramos": 25,
        "unidadOriginal": "g",
        "cantidadOriginal": 25,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "sna_028",
      "nombreOriginal": "Atún en lata al natural con galletas de espelta integral",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "atun-natural",
          "nombre": "Atún en agua",
          "gramos": 80
        },
        {
          "id": "tortitas-arroz",
          "nombre": "Galletas/cracker de espelta",
          "gramos": 25
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "sna_029",
    "nombre": "Chips de kale (col rizada) horneados con sal y levadura nutricional",
    "descripcion": "Chips de kale (col rizada) horneados con sal y levadura nutricional. Preparación: Rociar el kale con spray de aceite y levadura nutricional, hornear 10 min a 180°C.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Rociar el kale con spray de aceite y levadura nutricional, hornear 10 min a 180°C."
    ],
    "tipoComida": [
      "snack"
    ],
    "categorias": [
      "snack_merienda"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "usda-kale",
        "nombre": "Kale/col rizada",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Levadura nutricional",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove en spray",
        "gramos": 3,
        "unidadOriginal": "g",
        "cantidadOriginal": 3,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "sna_029",
      "nombreOriginal": "Chips de kale (col rizada) horneados con sal y levadura nutricional",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "usda-kale",
          "nombre": "Kale/col rizada",
          "gramos": 80
        },
        {
          "id": "usda-azucar",
          "nombre": "Levadura nutricional",
          "gramos": 10
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove en spray",
          "gramos": 3
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "sna_030",
    "nombre": "Bowl de requesón con cacao puro y avellanas picadas",
    "descripcion": "Bowl de requesón con cacao puro y avellanas picadas. Preparación: Mezclar el requesón con el cacao y eritritol, decorar con avellanas.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar el requesón con el cacao y eritritol, decorar con avellanas."
    ],
    "tipoComida": [
      "snack"
    ],
    "categorias": [
      "snack_merienda"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "requeson",
        "nombre": "Requesón 0%",
        "gramos": 130,
        "unidadOriginal": "g",
        "cantidadOriginal": 130,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "chocolate-85",
        "nombre": "Cacao en polvo puro",
        "gramos": 8,
        "unidadOriginal": "g",
        "cantidadOriginal": 8,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "avellanas",
        "nombre": "Avellanas",
        "gramos": 12,
        "unidadOriginal": "g",
        "cantidadOriginal": 12,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Eritritol",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "sna_030",
      "nombreOriginal": "Bowl de requesón con cacao puro y avellanas picadas",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "requeson",
          "nombre": "Requesón 0%",
          "gramos": 130
        },
        {
          "id": "chocolate-85",
          "nombre": "Cacao en polvo puro",
          "gramos": 8
        },
        {
          "id": "avellanas",
          "nombre": "Avellanas",
          "gramos": 12
        },
        {
          "id": "usda-azucar",
          "nombre": "Eritritol",
          "gramos": 1
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pre_001",
    "nombre": "Batido de plátano, avena y café expreso",
    "descripcion": "Batido de plátano, avena y café expreso. Preparación: Triturar el plátano con la avena, el café frío y la leche.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Triturar el plátano con la avena, el café frío y la leche."
    ],
    "tipoComida": [
      "desayuno",
      "snack"
    ],
    "categorias": [
      "pre_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "platano",
        "nombre": "Plátano",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "avena",
        "nombre": "Avena",
        "gramos": 30,
        "unidadOriginal": "g",
        "cantidadOriginal": 30,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "bebida-almendra",
        "nombre": "Café expreso",
        "gramos": 30,
        "unidadOriginal": "ml",
        "cantidadOriginal": 30,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "leche-desnatada",
        "nombre": "Leche desnatada",
        "gramos": 150,
        "unidadOriginal": "ml",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pre_001",
      "nombreOriginal": "Batido de plátano, avena y café expreso",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "platano",
          "nombre": "Plátano",
          "gramos": 100
        },
        {
          "id": "avena",
          "nombre": "Avena",
          "gramos": 30
        },
        {
          "id": "bebida-almendra",
          "nombre": "Café expreso",
          "gramos": 30
        },
        {
          "id": "leche-desnatada",
          "nombre": "Leche desnatada",
          "gramos": 150
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pre_002",
    "nombre": "Tostadas de pan blanco con mermelada y claras de huevo cocidas",
    "descripcion": "Tostadas de pan blanco con mermelada y claras de huevo cocidas. Preparación: Untar mermelada en el pan y acompañar con las claras de huevo.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Untar mermelada en el pan y acompañar con las claras de huevo."
    ],
    "tipoComida": [
      "desayuno",
      "snack"
    ],
    "categorias": [
      "pre_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pan-blanco",
        "nombre": "Pan blanco/molde",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pina",
        "nombre": "Mermelada de melocotón",
        "gramos": 25,
        "unidadOriginal": "g",
        "cantidadOriginal": 25,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "huevo",
        "nombre": "Claras de huevo cocidas",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pre_002",
      "nombreOriginal": "Tostadas de pan blanco con mermelada y claras de huevo cocidas",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pan-blanco",
          "nombre": "Pan blanco/molde",
          "gramos": 50
        },
        {
          "id": "pina",
          "nombre": "Mermelada de melocotón",
          "gramos": 25
        },
        {
          "id": "huevo",
          "nombre": "Claras de huevo cocidas",
          "gramos": 100
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pre_003",
    "nombre": "Porridge rápido de avena con miel y pasas",
    "descripcion": "Porridge rápido de avena con miel y pasas. Preparación: Cocer la avena en agua durante 2 minutos en microondas y añadir miel y pasas.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cocer la avena en agua durante 2 minutos en microondas y añadir miel y pasas."
    ],
    "tipoComida": [
      "desayuno",
      "snack"
    ],
    "categorias": [
      "pre_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "avena",
        "nombre": "Avena rápida",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "miel",
        "nombre": "Miel de abeja",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pina",
        "nombre": "Pasas",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "leche-desnatada",
        "nombre": "Agua/leche vegetal",
        "gramos": 150,
        "unidadOriginal": "ml",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pre_003",
      "nombreOriginal": "Porridge rápido de avena con miel y pasas",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "avena",
          "nombre": "Avena rápida",
          "gramos": 40
        },
        {
          "id": "miel",
          "nombre": "Miel de abeja",
          "gramos": 15
        },
        {
          "id": "pina",
          "nombre": "Pasas",
          "gramos": 15
        },
        {
          "id": "leche-desnatada",
          "nombre": "Agua/leche vegetal",
          "gramos": 150
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pre_004",
    "nombre": "Tortitas de arroz con miel y plátano laminado",
    "descripcion": "Tortitas de arroz con miel y plátano laminado. Preparación: Colocar las rodajas de plátano sobre las tortitas y verter la miel por encima.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Colocar las rodajas de plátano sobre las tortitas y verter la miel por encima."
    ],
    "tipoComida": [
      "desayuno",
      "snack"
    ],
    "categorias": [
      "pre_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "tortitas-arroz",
        "nombre": "Tortitas de arroz blanco",
        "gramos": 165,
        "unidadOriginal": "g",
        "cantidadOriginal": 165,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "miel",
        "nombre": "Miel",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "platano",
        "nombre": "Plátano",
        "gramos": 70,
        "unidadOriginal": "g",
        "cantidadOriginal": 70,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pre_004",
      "nombreOriginal": "Tortitas de arroz con miel y plátano laminado",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "tortitas-arroz",
          "nombre": "Tortitas de arroz blanco",
          "gramos": 165
        },
        {
          "id": "miel",
          "nombre": "Miel",
          "gramos": 15
        },
        {
          "id": "platano",
          "nombre": "Plátano",
          "gramos": 70
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pre_005",
    "nombre": "Batido pre-entreno de proteína y plátano",
    "descripcion": "Batido pre-entreno de proteína y plátano. Preparación: Triturar o agitar la proteína con el plátano y el agua hasta obtener un batido homogéneo. Tomar antes de entrenar si sienta bien; ajustar el momento a la tolerancia individual.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Triturar o agitar la proteína con el plátano y el agua hasta obtener un batido homogéneo.",
      "Tomar antes de entrenar si sienta bien; ajustar el momento a la tolerancia individual."
    ],
    "tipoComida": [
      "desayuno",
      "snack"
    ],
    "categorias": [
      "pre_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "whey",
        "nombre": "Proteína whey",
        "gramos": 25,
        "unidadOriginal": "g",
        "cantidadOriginal": 25,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "platano",
        "nombre": "Plátano",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-agua",
        "nombre": "Agua",
        "gramos": 250,
        "unidadOriginal": "ml",
        "cantidadOriginal": 250,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pre_005",
      "nombreOriginal": "Batido pre-entreno de proteína y plátano",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "whey",
          "nombre": "Proteína whey",
          "gramos": 25
        },
        {
          "id": "platano",
          "nombre": "Plátano",
          "gramos": 120
        },
        {
          "id": "off-agua",
          "nombre": "Agua",
          "gramos": 250
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pre_006",
    "nombre": "Bol de copos de maíz (Corn Flakes) con leche desnatada y plátano",
    "descripcion": "Bol de copos de maíz (Corn Flakes) con leche desnatada y plátano. Preparación: Servir los copos de maíz con la leche desnatada fría y el plátano troceado.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Servir los copos de maíz con la leche desnatada fría y el plátano troceado."
    ],
    "tipoComida": [
      "desayuno",
      "snack"
    ],
    "categorias": [
      "pre_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "usda-azucar",
        "nombre": "Corn flakes sin azúcar",
        "gramos": 45,
        "unidadOriginal": "g",
        "cantidadOriginal": 45,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "leche-desnatada",
        "nombre": "Leche desnatada",
        "gramos": 150,
        "unidadOriginal": "ml",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "platano",
        "nombre": "Plátano",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pre_006",
      "nombreOriginal": "Bol de copos de maíz (Corn Flakes) con leche desnatada y plátano",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "usda-azucar",
          "nombre": "Corn flakes sin azúcar",
          "gramos": 45
        },
        {
          "id": "leche-desnatada",
          "nombre": "Leche desnatada",
          "gramos": 150
        },
        {
          "id": "platano",
          "nombre": "Plátano",
          "gramos": 80
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pre_007",
    "nombre": "Papilla de harina de arroz sabor galleta con agua y amilopectina",
    "descripcion": "Papilla de harina de arroz sabor galleta con agua y amilopectina. Preparación: Mezclar la harina de arroz con agua tibia hasta formar una papilla suave.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar la harina de arroz con agua tibia hasta formar una papilla suave."
    ],
    "tipoComida": [
      "desayuno",
      "snack"
    ],
    "categorias": [
      "pre_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "arroz-blanco",
        "nombre": "Harina de arroz instantánea",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-agua",
        "nombre": "Agua caliente",
        "gramos": 180,
        "unidadOriginal": "ml",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "miel",
        "nombre": "Miel/sirope 0%",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pre_007",
      "nombreOriginal": "Papilla de harina de arroz sabor galleta con agua y amilopectina",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "arroz-blanco",
          "nombre": "Harina de arroz instantánea",
          "gramos": 50
        },
        {
          "id": "off-agua",
          "nombre": "Agua caliente",
          "gramos": 180
        },
        {
          "id": "miel",
          "nombre": "Miel/sirope 0%",
          "gramos": 10
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pre_008",
    "nombre": "Sandwich de pan de molde con mermelada y pechuga de pavo",
    "descripcion": "Sandwich de pan de molde con mermelada y pechuga de pavo. Preparación: Rellenar el pan con el pavo y la mermelada.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Rellenar el pan con el pavo y la mermelada."
    ],
    "tipoComida": [
      "desayuno",
      "snack"
    ],
    "categorias": [
      "pre_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pan-integral",
        "nombre": "Pan de molde blanco",
        "gramos": 45,
        "unidadOriginal": "g",
        "cantidadOriginal": 45,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "miel",
        "nombre": "Mermelada sin trozos",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pavo-pechuga",
        "nombre": "Pavo 95%+",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pre_008",
      "nombreOriginal": "Sandwich de pan de molde con mermelada y pechuga de pavo",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pan-integral",
          "nombre": "Pan de molde blanco",
          "gramos": 45
        },
        {
          "id": "miel",
          "nombre": "Mermelada sin trozos",
          "gramos": 20
        },
        {
          "id": "pavo-pechuga",
          "nombre": "Pavo 95%+",
          "gramos": 50
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pre_009",
    "nombre": "Smoothie de arándanos, plátano y agua de coco",
    "descripcion": "Smoothie de arándanos, plátano y agua de coco. Preparación: Batir la fruta con el agua de coco helada.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Batir la fruta con el agua de coco helada."
    ],
    "tipoComida": [
      "desayuno",
      "snack"
    ],
    "categorias": [
      "pre_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "arandanos",
        "nombre": "Arándanos",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "platano",
        "nombre": "Plátano",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-agua",
        "nombre": "Agua de coco",
        "gramos": 200,
        "unidadOriginal": "ml",
        "cantidadOriginal": 200,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pre_009",
      "nombreOriginal": "Smoothie de arándanos, plátano y agua de coco",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "arandanos",
          "nombre": "Arándanos",
          "gramos": 60
        },
        {
          "id": "platano",
          "nombre": "Plátano",
          "gramos": 100
        },
        {
          "id": "off-agua",
          "nombre": "Agua de coco",
          "gramos": 200
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pre_010",
    "nombre": "Crema de avena con proteína en polvo y canela",
    "descripcion": "Crema de avena con proteína en polvo y canela. Preparación: Cocinar avena en agua, retirar del fuego, disolver la proteína y añadir canela.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cocinar avena en agua, retirar del fuego, disolver la proteína y añadir canela."
    ],
    "tipoComida": [
      "desayuno",
      "snack"
    ],
    "categorias": [
      "pre_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "avena",
        "nombre": "Avena molida",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "whey",
        "nombre": "Proteína whey",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-pimenton",
        "nombre": "Canela",
        "gramos": 2,
        "unidadOriginal": "g",
        "cantidadOriginal": 2,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-agua",
        "nombre": "Agua",
        "gramos": 150,
        "unidadOriginal": "ml",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pre_010",
      "nombreOriginal": "Crema de avena con proteína en polvo y canela",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "avena",
          "nombre": "Avena molida",
          "gramos": 40
        },
        {
          "id": "whey",
          "nombre": "Proteína whey",
          "gramos": 20
        },
        {
          "id": "off-pimenton",
          "nombre": "Canela",
          "gramos": 2
        },
        {
          "id": "off-agua",
          "nombre": "Agua",
          "gramos": 150
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pre_011",
    "nombre": "Tostadas de pan blanco con membrillo y queso fresco 0%",
    "descripcion": "Tostadas de pan blanco con membrillo y queso fresco 0%. Preparación: Colocar el queso y el dulce de membrillo sobre las tostadas.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Colocar el queso y el dulce de membrillo sobre las tostadas."
    ],
    "tipoComida": [
      "desayuno",
      "snack"
    ],
    "categorias": [
      "pre_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pan-blanco",
        "nombre": "Pan blanco",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "miel",
        "nombre": "Dulce de membrillo",
        "gramos": 30,
        "unidadOriginal": "g",
        "cantidadOriginal": 30,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "queso-curado",
        "nombre": "Queso fresco 0%",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pre_011",
      "nombreOriginal": "Tostadas de pan blanco con membrillo y queso fresco 0%",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pan-blanco",
          "nombre": "Pan blanco",
          "gramos": 40
        },
        {
          "id": "miel",
          "nombre": "Dulce de membrillo",
          "gramos": 30
        },
        {
          "id": "queso-curado",
          "nombre": "Queso fresco 0%",
          "gramos": 50
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pre_012",
    "nombre": "Batido pre-workout de sandía, citrulina malato y proteína aislada",
    "descripcion": "Batido pre-workout de sandía, citrulina malato y proteína aislada. Preparación: Batir la sandía natural con la citrulina y la proteína isolada.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Batir la sandía natural con la citrulina y la proteína isolada."
    ],
    "tipoComida": [
      "desayuno",
      "snack"
    ],
    "categorias": [
      "pre_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pina",
        "nombre": "Sandía fresca",
        "gramos": 200,
        "unidadOriginal": "g",
        "cantidadOriginal": 200,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "whey",
        "nombre": "Citrulina malato en polvo",
        "gramos": 6,
        "unidadOriginal": "g",
        "cantidadOriginal": 6,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "whey",
        "nombre": "Proteína isolada",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pre_012",
      "nombreOriginal": "Batido pre-workout de sandía, citrulina malato y proteína aislada",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pina",
          "nombre": "Sandía fresca",
          "gramos": 200
        },
        {
          "id": "whey",
          "nombre": "Citrulina malato en polvo",
          "gramos": 6
        },
        {
          "id": "whey",
          "nombre": "Proteína isolada",
          "gramos": 20
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pre_013",
    "nombre": "Compota de manzana casera con galletas maría fit y canela",
    "descripcion": "Compota de manzana casera con galletas maría fit y canela. Preparación: Mezclar las galletas troceadas con la compota de manzana tibia.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar las galletas troceadas con la compota de manzana tibia."
    ],
    "tipoComida": [
      "desayuno",
      "snack"
    ],
    "categorias": [
      "pre_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "manzana",
        "nombre": "Compota de manzana sin azúcar",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "tortitas-arroz",
        "nombre": "Galletas tipo maría integrales",
        "gramos": 165,
        "unidadOriginal": "g",
        "cantidadOriginal": 165,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pre_013",
      "nombreOriginal": "Compota de manzana casera con galletas maría fit y canela",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "manzana",
          "nombre": "Compota de manzana sin azúcar",
          "gramos": 150
        },
        {
          "id": "tortitas-arroz",
          "nombre": "Galletas tipo maría integrales",
          "gramos": 165
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pre_014",
    "nombre": "Yogur desnatado con copos de avena e higos secos",
    "descripcion": "Yogur desnatado con copos de avena e higos secos. Preparación: Mezclar los copos de avena e higos en el yogur desnatado.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar los copos de avena e higos en el yogur desnatado."
    ],
    "tipoComida": [
      "desayuno",
      "snack"
    ],
    "categorias": [
      "pre_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "yogur-natural",
        "nombre": "Yogur desnatado 0%",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "avena",
        "nombre": "Copos de avena",
        "gramos": 30,
        "unidadOriginal": "g",
        "cantidadOriginal": 30,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pina",
        "nombre": "Higos secos troceados",
        "gramos": 110,
        "unidadOriginal": "g",
        "cantidadOriginal": 110,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pre_014",
      "nombreOriginal": "Yogur desnatado con copos de avena e higos secos",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "yogur-natural",
          "nombre": "Yogur desnatado 0%",
          "gramos": 150
        },
        {
          "id": "avena",
          "nombre": "Copos de avena",
          "gramos": 30
        },
        {
          "id": "pina",
          "nombre": "Higos secos troceados",
          "gramos": 110
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pre_015",
    "nombre": "Bagel blanco tostado con mermelada de fresa y pechuga de pavo",
    "descripcion": "Bagel blanco tostado con mermelada de fresa y pechuga de pavo. Preparación: Tostar medio bagel, untar mermelada y añadir pavo.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Tostar medio bagel, untar mermelada y añadir pavo."
    ],
    "tipoComida": [
      "desayuno",
      "snack"
    ],
    "categorias": [
      "pre_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "avena",
        "nombre": "Bagel de harina blanca",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "miel",
        "nombre": "Mermelada de fresa",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pavo-pechuga",
        "nombre": "Pechuga de pavo",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pre_015",
      "nombreOriginal": "Bagel blanco tostado con mermelada de fresa y pechuga de pavo",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "avena",
          "nombre": "Bagel de harina blanca",
          "gramos": 60
        },
        {
          "id": "miel",
          "nombre": "Mermelada de fresa",
          "gramos": 20
        },
        {
          "id": "pavo-pechuga",
          "nombre": "Pechuga de pavo",
          "gramos": 40
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pre_016",
    "nombre": "Smoothie de remolacha, naranja y plátano",
    "descripcion": "Smoothie de remolacha, naranja y plátano. Preparación: Batir la remolacha con el zumo de naranja y el plátano.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Batir la remolacha con el zumo de naranja y el plátano."
    ],
    "tipoComida": [
      "desayuno",
      "snack"
    ],
    "categorias": [
      "pre_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "usda-remolacha",
        "nombre": "Remolacha cocida",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "naranja",
        "nombre": "Zumo de naranja natural",
        "gramos": 150,
        "unidadOriginal": "ml",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "platano",
        "nombre": "Plátano",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pre_016",
      "nombreOriginal": "Smoothie de remolacha, naranja y plátano",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "usda-remolacha",
          "nombre": "Remolacha cocida",
          "gramos": 80
        },
        {
          "id": "naranja",
          "nombre": "Zumo de naranja natural",
          "gramos": 150
        },
        {
          "id": "platano",
          "nombre": "Plátano",
          "gramos": 80
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pre_017",
    "nombre": "Bowl de sémola de trigo con leche desnatada y miel",
    "descripcion": "Bowl de sémola de trigo con leche desnatada y miel. Preparación: Cocer la sémola en la leche durante 3 minutos y endulzar con miel.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cocer la sémola en la leche durante 3 minutos y endulzar con miel."
    ],
    "tipoComida": [
      "desayuno",
      "snack"
    ],
    "categorias": [
      "pre_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pasta",
        "nombre": "Sémola de trigo",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "leche-desnatada",
        "nombre": "Leche desnatada",
        "gramos": 180,
        "unidadOriginal": "ml",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "miel",
        "nombre": "Miel",
        "gramos": 12,
        "unidadOriginal": "g",
        "cantidadOriginal": 12,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pre_017",
      "nombreOriginal": "Bowl de sémola de trigo con leche desnatada y miel",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pasta",
          "nombre": "Sémola de trigo",
          "gramos": 40
        },
        {
          "id": "leche-desnatada",
          "nombre": "Leche desnatada",
          "gramos": 180
        },
        {
          "id": "miel",
          "nombre": "Miel",
          "gramos": 12
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pre_018",
    "nombre": "Tortitas de claras y harina de avena con sirope de arce",
    "descripcion": "Tortitas de claras y harina de avena con sirope de arce. Preparación: Hacer las tortitas en sartén y cubrir con el sirope de arce.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Hacer las tortitas en sartén y cubrir con el sirope de arce."
    ],
    "tipoComida": [
      "desayuno",
      "snack"
    ],
    "categorias": [
      "pre_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "clara-huevo",
        "nombre": "Claras",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "avena",
        "nombre": "Harina de avena",
        "gramos": 35,
        "unidadOriginal": "g",
        "cantidadOriginal": 35,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "miel",
        "nombre": "Sirope de arce puro",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pre_018",
      "nombreOriginal": "Tortitas de claras y harina de avena con sirope de arce",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "clara-huevo",
          "nombre": "Claras",
          "gramos": 120
        },
        {
          "id": "avena",
          "nombre": "Harina de avena",
          "gramos": 35
        },
        {
          "id": "miel",
          "nombre": "Sirope de arce puro",
          "gramos": 15
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pre_019",
    "nombre": "Gel de frutas casero (Dátiles triturados con zumo de limón y sal)",
    "descripcion": "Gel de frutas casero (Dátiles triturados con zumo de limón y sal). Preparación: Triturar los dátiles con el agua, limón y sal hasta obtener una pasta uniforme.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Triturar los dátiles con el agua, limón y sal hasta obtener una pasta uniforme."
    ],
    "tipoComida": [
      "desayuno",
      "snack"
    ],
    "categorias": [
      "pre_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pina",
        "nombre": "Dátiles deshuesados",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "naranja",
        "nombre": "Zumo de limón",
        "gramos": 20,
        "unidadOriginal": "ml",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-agua",
        "nombre": "Sal marina",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-agua",
        "nombre": "Agua",
        "gramos": 50,
        "unidadOriginal": "ml",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pre_019",
      "nombreOriginal": "Gel de frutas casero (Dátiles triturados con zumo de limón y sal)",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pina",
          "nombre": "Dátiles deshuesados",
          "gramos": 50
        },
        {
          "id": "naranja",
          "nombre": "Zumo de limón",
          "gramos": 20
        },
        {
          "id": "off-agua",
          "nombre": "Sal marina",
          "gramos": 1
        },
        {
          "id": "off-agua",
          "nombre": "Agua",
          "gramos": 50
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pre_020",
    "nombre": "Batido de papaya, mango y proteína de suero",
    "descripcion": "Batido de papaya, mango y proteína de suero. Preparación: Triturar las frutas con la proteína y agua fría.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Triturar las frutas con la proteína y agua fría."
    ],
    "tipoComida": [
      "desayuno",
      "snack"
    ],
    "categorias": [
      "pre_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "patata",
        "nombre": "Papaya",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pina",
        "nombre": "Mango",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "whey",
        "nombre": "Proteína whey neutra",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-agua",
        "nombre": "Agua",
        "gramos": 200,
        "unidadOriginal": "ml",
        "cantidadOriginal": 200,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pre_020",
      "nombreOriginal": "Batido de papaya, mango y proteína de suero",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "patata",
          "nombre": "Papaya",
          "gramos": 100
        },
        {
          "id": "pina",
          "nombre": "Mango",
          "gramos": 80
        },
        {
          "id": "whey",
          "nombre": "Proteína whey neutra",
          "gramos": 20
        },
        {
          "id": "off-agua",
          "nombre": "Agua",
          "gramos": 200
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pre_021",
    "nombre": "Tostadas de pan francés fit con clara de huevo y sirope 0%",
    "descripcion": "Tostadas de pan francés fit con clara de huevo y sirope 0%. Preparación: Empapar el pan en claras con canela, dorar a la sartén y colocar sirope.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Empapar el pan en claras con canela, dorar a la sartén y colocar sirope."
    ],
    "tipoComida": [
      "desayuno",
      "snack"
    ],
    "categorias": [
      "pre_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pan-blanco",
        "nombre": "Pan blanco",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "clara-huevo",
        "nombre": "Claras",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "miel",
        "nombre": "Sirope de agave/0%",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-pimenton",
        "nombre": "Canela",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pre_021",
      "nombreOriginal": "Tostadas de pan francés fit con clara de huevo y sirope 0%",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pan-blanco",
          "nombre": "Pan blanco",
          "gramos": 40
        },
        {
          "id": "clara-huevo",
          "nombre": "Claras",
          "gramos": 100
        },
        {
          "id": "miel",
          "nombre": "Sirope de agave/0%",
          "gramos": 15
        },
        {
          "id": "off-pimenton",
          "nombre": "Canela",
          "gramos": 1
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pre_022",
    "nombre": "Copos de trigo espelta hinchado con leche vegetal y plátano",
    "descripcion": "Copos de trigo espelta hinchado con leche vegetal y plátano. Preparación: Mezclar la espelta hinchada con la leche y plátano rodajas.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar la espelta hinchada con la leche y plátano rodajas."
    ],
    "tipoComida": [
      "desayuno",
      "snack"
    ],
    "categorias": [
      "pre_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "avena",
        "nombre": "Espelta hinchada",
        "gramos": 30,
        "unidadOriginal": "g",
        "cantidadOriginal": 30,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "arroz-blanco",
        "nombre": "Leche de arroz/almendra",
        "gramos": 150,
        "unidadOriginal": "ml",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "platano",
        "nombre": "Plátano",
        "gramos": 90,
        "unidadOriginal": "g",
        "cantidadOriginal": 90,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pre_022",
      "nombreOriginal": "Copos de trigo espelta hinchado con leche vegetal y plátano",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "avena",
          "nombre": "Espelta hinchada",
          "gramos": 30
        },
        {
          "id": "arroz-blanco",
          "nombre": "Leche de arroz/almendra",
          "gramos": 150
        },
        {
          "id": "platano",
          "nombre": "Plátano",
          "gramos": 90
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pre_023",
    "nombre": "Bebida geotónica casera de agua de coco, maltodextrina y sal",
    "descripcion": "Bebida geotónica casera de agua de coco, maltodextrina y sal. Preparación: Disolver la maltodextrina y la sal en el agua de coco fría.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Disolver la maltodextrina y la sal en el agua de coco fría."
    ],
    "tipoComida": [
      "desayuno",
      "snack"
    ],
    "categorias": [
      "pre_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "off-agua",
        "nombre": "Agua de coco",
        "gramos": 250,
        "unidadOriginal": "ml",
        "cantidadOriginal": 250,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "avena",
        "nombre": "Maltodextrina",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-agua",
        "nombre": "Sal de mesa",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pre_023",
      "nombreOriginal": "Bebida geotónica casera de agua de coco, maltodextrina y sal",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "off-agua",
          "nombre": "Agua de coco",
          "gramos": 250
        },
        {
          "id": "avena",
          "nombre": "Maltodextrina",
          "gramos": 20
        },
        {
          "id": "off-agua",
          "nombre": "Sal de mesa",
          "gramos": 1
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pre_024",
    "nombre": "Galletas de avena caseras de 2 ingredientes (Plátano y avena)",
    "descripcion": "Galletas de avena caseras de 2 ingredientes (Plátano y avena). Preparación: Machacar el plátano, mezclar con avena y hornear 12 min a 180°C.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Machacar el plátano, mezclar con avena y hornear 12 min a 180°C."
    ],
    "tipoComida": [
      "desayuno",
      "snack"
    ],
    "categorias": [
      "pre_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "platano",
        "nombre": "Plátano maduro",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "avena",
        "nombre": "Avena en hojuelas",
        "gramos": 35,
        "unidadOriginal": "g",
        "cantidadOriginal": 35,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pre_024",
      "nombreOriginal": "Galletas de avena caseras de 2 ingredientes (Plátano y avena)",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "platano",
          "nombre": "Plátano maduro",
          "gramos": 100
        },
        {
          "id": "avena",
          "nombre": "Avena en hojuelas",
          "gramos": 35
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pre_025",
    "nombre": "Yogur líquido desnatado con muesli refinado sin frutos secos",
    "descripcion": "Yogur líquido desnatado con muesli refinado sin frutos secos. Preparación: Mezclar el muesli en el yogur líquido y beber inmediatamente.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar el muesli en el yogur líquido y beber inmediatamente."
    ],
    "tipoComida": [
      "desayuno",
      "snack"
    ],
    "categorias": [
      "pre_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "yogur-natural",
        "nombre": "Yogur líquido 0%",
        "gramos": 200,
        "unidadOriginal": "ml",
        "cantidadOriginal": 200,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "avena",
        "nombre": "Muesli de cereales simples",
        "gramos": 35,
        "unidadOriginal": "g",
        "cantidadOriginal": 35,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pre_025",
      "nombreOriginal": "Yogur líquido desnatado con muesli refinado sin frutos secos",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "yogur-natural",
          "nombre": "Yogur líquido 0%",
          "gramos": 200
        },
        {
          "id": "avena",
          "nombre": "Muesli de cereales simples",
          "gramos": 35
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pre_026",
    "nombre": "Puré de fruta infantil fit (Manzana, plátano y galleta sin grasa)",
    "descripcion": "Puré de fruta infantil fit (Manzana, plátano y galleta sin grasa). Preparación: Triturar las frutas con la galleta hasta lograr un puré homogéneo.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Triturar las frutas con la galleta hasta lograr un puré homogéneo."
    ],
    "tipoComida": [
      "desayuno",
      "snack"
    ],
    "categorias": [
      "pre_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "manzana",
        "nombre": "Manzana",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "platano",
        "nombre": "Plátano",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "tortitas-arroz",
        "nombre": "Galleta maría",
        "gramos": 55,
        "unidadOriginal": "g",
        "cantidadOriginal": 55,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pre_026",
      "nombreOriginal": "Puré de fruta infantil fit (Manzana, plátano y galleta sin grasa)",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "manzana",
          "nombre": "Manzana",
          "gramos": 80
        },
        {
          "id": "platano",
          "nombre": "Plátano",
          "gramos": 80
        },
        {
          "id": "tortitas-arroz",
          "nombre": "Galleta maría",
          "gramos": 55
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pre_027",
    "nombre": "Infusión de té verde con miel y tostada con mermelada",
    "descripcion": "Infusión de té verde con miel y tostada con mermelada. Preparación: Acompañar la tostada con mermelada junto a la infusión de té verde endulzada con miel.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Acompañar la tostada con mermelada junto a la infusión de té verde endulzada con miel."
    ],
    "tipoComida": [
      "desayuno",
      "snack"
    ],
    "categorias": [
      "pre_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pan-blanco",
        "nombre": "Pan blanco",
        "gramos": 35,
        "unidadOriginal": "g",
        "cantidadOriginal": 35,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "miel",
        "nombre": "Mermelada",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "miel",
        "nombre": "Miel en té",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "bebida-almendra",
        "nombre": "Té verde",
        "gramos": 200,
        "unidadOriginal": "g",
        "cantidadOriginal": 200,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pre_027",
      "nombreOriginal": "Infusión de té verde con miel y tostada con mermelada",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pan-blanco",
          "nombre": "Pan blanco",
          "gramos": 35
        },
        {
          "id": "miel",
          "nombre": "Mermelada",
          "gramos": 20
        },
        {
          "id": "miel",
          "nombre": "Miel en té",
          "gramos": 10
        },
        {
          "id": "bebida-almendra",
          "nombre": "Té verde",
          "gramos": 200
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pre_028",
    "nombre": "Tostadas integrales con pasta de dátiles casera",
    "descripcion": "Tostadas integrales con pasta de dátiles casera. Preparación: Untar la pasta de dátiles sobre las tostadas.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Untar la pasta de dátiles sobre las tostadas."
    ],
    "tipoComida": [
      "desayuno",
      "snack"
    ],
    "categorias": [
      "pre_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pan-integral",
        "nombre": "Pan integral",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pasta",
        "nombre": "Pasta de dátiles",
        "gramos": 30,
        "unidadOriginal": "g",
        "cantidadOriginal": 30,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pre_028",
      "nombreOriginal": "Tostadas integrales con pasta de dátiles casera",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pan-integral",
          "nombre": "Pan integral",
          "gramos": 40
        },
        {
          "id": "pasta",
          "nombre": "Pasta de dátiles",
          "gramos": 30
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pre_029",
    "nombre": "Smoothie de melocotón en almíbar fit y proteína isolada",
    "descripcion": "Smoothie de melocotón en almíbar fit y proteína isolada. Preparación: Triturar el melocotón con su jugo, agua y proteína.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Triturar el melocotón con su jugo, agua y proteína."
    ],
    "tipoComida": [
      "desayuno",
      "snack"
    ],
    "categorias": [
      "pre_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pina",
        "nombre": "Melocotón en su jugo/ligero",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "whey",
        "nombre": "Proteína isolada",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-agua",
        "nombre": "Agua",
        "gramos": 150,
        "unidadOriginal": "ml",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pre_029",
      "nombreOriginal": "Smoothie de melocotón en almíbar fit y proteína isolada",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pina",
          "nombre": "Melocotón en su jugo/ligero",
          "gramos": 120
        },
        {
          "id": "whey",
          "nombre": "Proteína isolada",
          "gramos": 20
        },
        {
          "id": "off-agua",
          "nombre": "Agua",
          "gramos": 150
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pre_030",
    "nombre": "Bol de tapioca cocida con leche desnatada y canela",
    "descripcion": "Bol de tapioca cocida con leche desnatada y canela. Preparación: Cocer la tapioca en la leche hasta estar transparente y endulzar.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cocer la tapioca en la leche hasta estar transparente y endulzar."
    ],
    "tipoComida": [
      "desayuno",
      "snack"
    ],
    "categorias": [
      "pre_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "avena",
        "nombre": "Perlas de tapioca",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "leche-desnatada",
        "nombre": "Leche desnatada",
        "gramos": 180,
        "unidadOriginal": "ml",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "miel",
        "nombre": "Miel",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pre_030",
      "nombreOriginal": "Bol de tapioca cocida con leche desnatada y canela",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "avena",
          "nombre": "Perlas de tapioca",
          "gramos": 40
        },
        {
          "id": "leche-desnatada",
          "nombre": "Leche desnatada",
          "gramos": 180
        },
        {
          "id": "miel",
          "nombre": "Miel",
          "gramos": 10
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_001",
    "nombre": "Batido de proteína whey con plátano y leche desnatada",
    "descripcion": "Batido de proteína whey con plátano y leche desnatada. Preparación: Batir todos los ingredientes en shaker o batidora.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Batir todos los ingredientes en shaker o batidora."
    ],
    "tipoComida": [
      "comida",
      "cena",
      "snack"
    ],
    "categorias": [
      "post_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "whey",
        "nombre": "Proteína whey isolate",
        "gramos": 30,
        "unidadOriginal": "g",
        "cantidadOriginal": 30,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "platano",
        "nombre": "Plátano maduro",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "leche-desnatada",
        "nombre": "Leche desnatada",
        "gramos": 250,
        "unidadOriginal": "ml",
        "cantidadOriginal": 250,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_001",
      "nombreOriginal": "Batido de proteína whey con plátano y leche desnatada",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "whey",
          "nombre": "Proteína whey isolate",
          "gramos": 30
        },
        {
          "id": "platano",
          "nombre": "Plátano maduro",
          "gramos": 120
        },
        {
          "id": "leche-desnatada",
          "nombre": "Leche desnatada",
          "gramos": 250
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_002",
    "nombre": "Arroz blanco con pechuga de pollo a la plancha y salsa de soja",
    "descripcion": "Arroz blanco con pechuga de pollo a la plancha y salsa de soja. Preparación: Mezclar el arroz recién cocido con el pollo salteado y aderezar con soja.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar el arroz recién cocido con el pollo salteado y aderezar con soja."
    ],
    "tipoComida": [
      "comida",
      "cena",
      "snack"
    ],
    "categorias": [
      "post_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "arroz-blanco",
        "nombre": "Arroz blanco cocido",
        "gramos": 180,
        "unidadOriginal": "g",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pollo-pechuga",
        "nombre": "Pechuga de pollo",
        "gramos": 170,
        "unidadOriginal": "g",
        "cantidadOriginal": 170,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-salsa-soja",
        "nombre": "Salsa de soja baja en sodio",
        "gramos": 10,
        "unidadOriginal": "ml",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_002",
      "nombreOriginal": "Arroz blanco con pechuga de pollo a la plancha y salsa de soja",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "arroz-blanco",
          "nombre": "Arroz blanco cocido",
          "gramos": 180
        },
        {
          "id": "pollo-pechuga",
          "nombre": "Pechuga de pollo",
          "gramos": 170
        },
        {
          "id": "off-salsa-soja",
          "nombre": "Salsa de soja baja en sodio",
          "gramos": 10
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_003",
    "nombre": "Torta de claras, avena y proteína sabor chocolate",
    "descripcion": "Torta de claras, avena y proteína sabor chocolate. Preparación: Mezclar los ingredientes y cocinar a la sartén como una torta gruesa.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar los ingredientes y cocinar a la sartén como una torta gruesa."
    ],
    "tipoComida": [
      "comida",
      "cena",
      "snack"
    ],
    "categorias": [
      "post_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "clara-huevo",
        "nombre": "Claras de huevo",
        "gramos": 180,
        "unidadOriginal": "g",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "avena",
        "nombre": "Avena molida",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "chocolate-85",
        "nombre": "Proteína de chocolate",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_003",
      "nombreOriginal": "Torta de claras, avena y proteína sabor chocolate",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "clara-huevo",
          "nombre": "Claras de huevo",
          "gramos": 180
        },
        {
          "id": "avena",
          "nombre": "Avena molida",
          "gramos": 40
        },
        {
          "id": "chocolate-85",
          "nombre": "Proteína de chocolate",
          "gramos": 20
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_004",
    "nombre": "Yogur griego 0% con miel, plátano y proteína aislada disuelta",
    "descripcion": "Yogur griego 0% con miel, plátano y proteína aislada disuelta. Preparación: Mezclar la proteína con el yogur, decorar con plátano y verter miel.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar la proteína con el yogur, decorar con plátano y verter miel."
    ],
    "tipoComida": [
      "comida",
      "cena",
      "snack"
    ],
    "categorias": [
      "post_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "yogur-griego",
        "nombre": "Yogur griego 0%",
        "gramos": 200,
        "unidadOriginal": "g",
        "cantidadOriginal": 200,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "whey",
        "nombre": "Proteína isolada",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "platano",
        "nombre": "Plátano",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "miel",
        "nombre": "Miel",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_004",
      "nombreOriginal": "Yogur griego 0% con miel, plátano y proteína aislada disuelta",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "yogur-griego",
          "nombre": "Yogur griego 0%",
          "gramos": 200
        },
        {
          "id": "whey",
          "nombre": "Proteína isolada",
          "gramos": 15
        },
        {
          "id": "platano",
          "nombre": "Plátano",
          "gramos": 100
        },
        {
          "id": "miel",
          "nombre": "Miel",
          "gramos": 15
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_005",
    "nombre": "Sándwich de pan blanco con lata de atún al natural y tomate",
    "descripcion": "Sándwich de pan blanco con lata de atún al natural y tomate. Preparación: Rellenar el pan blanco con el atún escurrido y tomate rodajas.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Rellenar el pan blanco con el atún escurrido y tomate rodajas."
    ],
    "tipoComida": [
      "comida",
      "cena",
      "snack"
    ],
    "categorias": [
      "post_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pan-integral",
        "nombre": "Pan de molde blanco",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "atun-natural",
        "nombre": "Atún al natural",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "tomate",
        "nombre": "Tomate rodajas",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_005",
      "nombreOriginal": "Sándwich de pan blanco con lata de atún al natural y tomate",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pan-integral",
          "nombre": "Pan de molde blanco",
          "gramos": 60
        },
        {
          "id": "atun-natural",
          "nombre": "Atún al natural",
          "gramos": 120
        },
        {
          "id": "tomate",
          "nombre": "Tomate rodajas",
          "gramos": 50
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_006",
    "nombre": "Poke de salmón, arroz blanco, piña y edamame",
    "descripcion": "Poke de salmón, arroz blanco, piña y edamame. Preparación: Montar el arroz, salmón troceado, piña en dados y edamame.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Montar el arroz, salmón troceado, piña en dados y edamame."
    ],
    "tipoComida": [
      "comida",
      "cena",
      "snack"
    ],
    "categorias": [
      "post_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "salmon",
        "nombre": "Salmón fresco",
        "gramos": 140,
        "unidadOriginal": "g",
        "cantidadOriginal": 140,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "arroz-blanco",
        "nombre": "Arroz blanco cocido",
        "gramos": 170,
        "unidadOriginal": "g",
        "cantidadOriginal": 170,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pina",
        "nombre": "Piña",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "guisantes",
        "nombre": "Edamame",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_006",
      "nombreOriginal": "Poke de salmón, arroz blanco, piña y edamame",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "salmon",
          "nombre": "Salmón fresco",
          "gramos": 140
        },
        {
          "id": "arroz-blanco",
          "nombre": "Arroz blanco cocido",
          "gramos": 170
        },
        {
          "id": "pina",
          "nombre": "Piña",
          "gramos": 60
        },
        {
          "id": "guisantes",
          "nombre": "Edamame",
          "gramos": 40
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_007",
    "nombre": "Batido de proteína whey con crema de arroz y cacao",
    "descripcion": "Batido de proteína whey con crema de arroz y cacao. Preparación: Mezclar la crema de arroz con agua caliente y disolver la proteína y cacao.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar la crema de arroz con agua caliente y disolver la proteína y cacao."
    ],
    "tipoComida": [
      "comida",
      "cena",
      "snack"
    ],
    "categorias": [
      "post_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "whey",
        "nombre": "Proteína whey",
        "gramos": 30,
        "unidadOriginal": "g",
        "cantidadOriginal": 30,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "arroz-blanco",
        "nombre": "Harina/crema de arroz",
        "gramos": 45,
        "unidadOriginal": "g",
        "cantidadOriginal": 45,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "chocolate-85",
        "nombre": "Cacao 100%",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-agua",
        "nombre": "Agua",
        "gramos": 300,
        "unidadOriginal": "ml",
        "cantidadOriginal": 300,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_007",
      "nombreOriginal": "Batido de proteína whey con crema de arroz y cacao",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "whey",
          "nombre": "Proteína whey",
          "gramos": 30
        },
        {
          "id": "arroz-blanco",
          "nombre": "Harina/crema de arroz",
          "gramos": 45
        },
        {
          "id": "chocolate-85",
          "nombre": "Cacao 100%",
          "gramos": 5
        },
        {
          "id": "off-agua",
          "nombre": "Agua",
          "gramos": 300
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_008",
    "nombre": "Patata cocida al horno con pechuga de pavo y queso fresco 0%",
    "descripcion": "Patata cocida al horno con pechuga de pavo y queso fresco 0%. Preparación: Abrir la patata caliente por la mitad y rellenar con pavo y queso fresco.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Abrir la patata caliente por la mitad y rellenar con pavo y queso fresco."
    ],
    "tipoComida": [
      "comida",
      "cena",
      "snack"
    ],
    "categorias": [
      "post_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "patata",
        "nombre": "Patata asada/cocida",
        "gramos": 200,
        "unidadOriginal": "g",
        "cantidadOriginal": 200,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pavo-pechuga",
        "nombre": "Pechuga de pavo",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "queso-curado",
        "nombre": "Queso fresco 0%",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_008",
      "nombreOriginal": "Patata cocida al horno con pechuga de pavo y queso fresco 0%",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "patata",
          "nombre": "Patata asada/cocida",
          "gramos": 200
        },
        {
          "id": "pavo-pechuga",
          "nombre": "Pechuga de pavo",
          "gramos": 150
        },
        {
          "id": "queso-curado",
          "nombre": "Queso fresco 0%",
          "gramos": 60
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_009",
    "nombre": "Queso fresco batido con plátano y avena",
    "descripcion": "Queso fresco batido con plátano y avena. Preparación: Poner el queso fresco batido en un bol. Añadir el plátano en rodajas y la avena. Mezclar y espolvorear canela si se desea.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Poner el queso fresco batido en un bol.",
      "Añadir el plátano en rodajas y la avena.",
      "Mezclar y espolvorear canela si se desea."
    ],
    "tipoComida": [
      "comida",
      "cena",
      "snack"
    ],
    "categorias": [
      "post_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "queso-batido",
        "nombre": "Queso fresco batido 0%",
        "gramos": 200,
        "unidadOriginal": "g",
        "cantidadOriginal": 200,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "platano",
        "nombre": "Plátano",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "avena",
        "nombre": "Avena",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-pimenton",
        "nombre": "Canela (opcional)",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_009",
      "nombreOriginal": "Queso fresco batido con plátano y avena",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "queso-batido",
          "nombre": "Queso fresco batido 0%",
          "gramos": 200
        },
        {
          "id": "platano",
          "nombre": "Plátano",
          "gramos": 100
        },
        {
          "id": "avena",
          "nombre": "Avena",
          "gramos": 20
        },
        {
          "id": "off-pimenton",
          "nombre": "Canela (opcional)",
          "gramos": 1
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_010",
    "nombre": "Huevos revueltos con claras, tostadas de pan blanco y pavo",
    "descripcion": "Huevos revueltos con claras, tostadas de pan blanco y pavo. Preparación: Cuajar las claras con el huevo y pavo. Servir sobre pan blanco tostado.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cuajar las claras con el huevo y pavo.",
      "Servir sobre pan blanco tostado."
    ],
    "tipoComida": [
      "comida",
      "cena",
      "snack"
    ],
    "categorias": [
      "post_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "huevo",
        "nombre": "Huevo",
        "gramos": 55,
        "unidadOriginal": "g",
        "cantidadOriginal": 55,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "clara-huevo",
        "nombre": "Claras",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pan-blanco",
        "nombre": "Pan blanco",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pavo-pechuga",
        "nombre": "Pavo",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_010",
      "nombreOriginal": "Huevos revueltos con claras, tostadas de pan blanco y pavo",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "huevo",
          "nombre": "Huevo",
          "gramos": 55
        },
        {
          "id": "clara-huevo",
          "nombre": "Claras",
          "gramos": 150
        },
        {
          "id": "pan-blanco",
          "nombre": "Pan blanco",
          "gramos": 50
        },
        {
          "id": "pavo-pechuga",
          "nombre": "Pavo",
          "gramos": 60
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_011",
    "nombre": "Bowl de cereales proteicos con leche de proteína y plátano",
    "descripcion": "Bowl de cereales proteicos con leche de proteína y plátano. Preparación: Verter la leche fría sobre los cereales y añadir el plátano rodajas.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Verter la leche fría sobre los cereales y añadir el plátano rodajas."
    ],
    "tipoComida": [
      "comida",
      "cena",
      "snack"
    ],
    "categorias": [
      "post_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "avena",
        "nombre": "Cereales extrusionados proteicos",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "leche-desnatada",
        "nombre": "Leche rica en proteína",
        "gramos": 200,
        "unidadOriginal": "ml",
        "cantidadOriginal": 200,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "platano",
        "nombre": "Plátano",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_011",
      "nombreOriginal": "Bowl de cereales proteicos con leche de proteína y plátano",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "avena",
          "nombre": "Cereales extrusionados proteicos",
          "gramos": 40
        },
        {
          "id": "leche-desnatada",
          "nombre": "Leche rica en proteína",
          "gramos": 200
        },
        {
          "id": "platano",
          "nombre": "Plátano",
          "gramos": 100
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_012",
    "nombre": "Batido de proteína de suero con agua de coco y mango",
    "descripcion": "Batido de proteína de suero con agua de coco y mango. Preparación: Triturar la fruta con el agua de coco y disolver el aislado proteico.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Triturar la fruta con el agua de coco y disolver el aislado proteico."
    ],
    "tipoComida": [
      "comida",
      "cena",
      "snack"
    ],
    "categorias": [
      "post_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "whey",
        "nombre": "Proteína aislada",
        "gramos": 25,
        "unidadOriginal": "g",
        "cantidadOriginal": 25,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-agua",
        "nombre": "Agua de coco",
        "gramos": 250,
        "unidadOriginal": "ml",
        "cantidadOriginal": 250,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pina",
        "nombre": "Mango congelado",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_012",
      "nombreOriginal": "Batido de proteína de suero con agua de coco y mango",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "whey",
          "nombre": "Proteína aislada",
          "gramos": 25
        },
        {
          "id": "off-agua",
          "nombre": "Agua de coco",
          "gramos": 250
        },
        {
          "id": "pina",
          "nombre": "Mango congelado",
          "gramos": 100
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_013",
    "nombre": "Pasta blanca con pechuga de pavo picada y salsa de tomate casera",
    "descripcion": "Pasta blanca con pechuga de pavo picada y salsa de tomate casera. Preparación: Hervir la pasta, cocinar el pavo con tomate y mezclar bien.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Hervir la pasta, cocinar el pavo con tomate y mezclar bien."
    ],
    "tipoComida": [
      "comida",
      "cena",
      "snack"
    ],
    "categorias": [
      "post_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pasta",
        "nombre": "Pasta blanca",
        "gramos": 75,
        "unidadOriginal": "g",
        "cantidadOriginal": 75,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pavo-pechuga",
        "nombre": "Pavo picado",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-salsa-tomate",
        "nombre": "Salsa de tomate",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_013",
      "nombreOriginal": "Pasta blanca con pechuga de pavo picada y salsa de tomate casera",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pasta",
          "nombre": "Pasta blanca",
          "gramos": 75
        },
        {
          "id": "pavo-pechuga",
          "nombre": "Pavo picado",
          "gramos": 150
        },
        {
          "id": "usda-salsa-tomate",
          "nombre": "Salsa de tomate",
          "gramos": 100
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_014",
    "nombre": "Tortitas de arroz con requesón, lonchas de pavo y miel",
    "descripcion": "Tortitas de arroz con requesón, lonchas de pavo y miel. Preparación: Montar el requesón y pavo en las tortitas y rociar miel.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Montar el requesón y pavo en las tortitas y rociar miel."
    ],
    "tipoComida": [
      "comida",
      "cena",
      "snack"
    ],
    "categorias": [
      "post_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "tortitas-arroz",
        "nombre": "Tortitas de arroz",
        "gramos": 220,
        "unidadOriginal": "g",
        "cantidadOriginal": 220,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "requeson",
        "nombre": "Requesón 0%",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pavo-pechuga",
        "nombre": "Pavo",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "miel",
        "nombre": "Miel",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_014",
      "nombreOriginal": "Tortitas de arroz con requesón, lonchas de pavo y miel",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "tortitas-arroz",
          "nombre": "Tortitas de arroz",
          "gramos": 220
        },
        {
          "id": "requeson",
          "nombre": "Requesón 0%",
          "gramos": 80
        },
        {
          "id": "pavo-pechuga",
          "nombre": "Pavo",
          "gramos": 50
        },
        {
          "id": "miel",
          "nombre": "Miel",
          "gramos": 10
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_015",
    "nombre": "Omelette dulce de claras con harina de arroz y mermelada",
    "descripcion": "Omelette dulce de claras con harina de arroz y mermelada. Preparación: Mezclar claras con harina de arroz, hacer tortilla y cubrir con mermelada.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar claras con harina de arroz, hacer tortilla y cubrir con mermelada."
    ],
    "tipoComida": [
      "comida",
      "cena",
      "snack"
    ],
    "categorias": [
      "post_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "clara-huevo",
        "nombre": "Claras",
        "gramos": 200,
        "unidadOriginal": "g",
        "cantidadOriginal": 200,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "arroz-blanco",
        "nombre": "Harina de arroz",
        "gramos": 35,
        "unidadOriginal": "g",
        "cantidadOriginal": 35,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "miel",
        "nombre": "Mermelada 0%",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_015",
      "nombreOriginal": "Omelette dulce de claras con harina de arroz y mermelada",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "clara-huevo",
          "nombre": "Claras",
          "gramos": 200
        },
        {
          "id": "arroz-blanco",
          "nombre": "Harina de arroz",
          "gramos": 35
        },
        {
          "id": "miel",
          "nombre": "Mermelada 0%",
          "gramos": 20
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_016",
    "nombre": "Bowl de cuscús con lata de atún, tomate picado y maíz dulce",
    "descripcion": "Bowl de cuscús con lata de atún, tomate picado y maíz dulce. Preparación: Hidratar cuscús, agregar atún, maíz y tomate.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Hidratar cuscús, agregar atún, maíz y tomate."
    ],
    "tipoComida": [
      "comida",
      "cena",
      "snack"
    ],
    "categorias": [
      "post_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "quinoa",
        "nombre": "Cuscús",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "atun-natural",
        "nombre": "Atún en agua",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "maiz",
        "nombre": "Maíz dulce",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "tomate",
        "nombre": "Tomate picado",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_016",
      "nombreOriginal": "Bowl de cuscús con lata de atún, tomate picado y maíz dulce",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "quinoa",
          "nombre": "Cuscús",
          "gramos": 60
        },
        {
          "id": "atun-natural",
          "nombre": "Atún en agua",
          "gramos": 120
        },
        {
          "id": "maiz",
          "nombre": "Maíz dulce",
          "gramos": 50
        },
        {
          "id": "tomate",
          "nombre": "Tomate picado",
          "gramos": 80
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_017",
    "nombre": "Tacos post-workout de pollo con tortillas de trigo blanco y pico de gallo",
    "descripcion": "Tacos post-workout de pollo con tortillas de trigo blanco y pico de gallo. Preparación: Rellenar las tortillas calientes con el pollo y sazonar con pico de gallo.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Rellenar las tortillas calientes con el pollo y sazonar con pico de gallo."
    ],
    "tipoComida": [
      "comida",
      "cena",
      "snack"
    ],
    "categorias": [
      "post_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pollo-pechuga",
        "nombre": "Pollo desmenuzado",
        "gramos": 160,
        "unidadOriginal": "g",
        "cantidadOriginal": 160,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pan-blanco",
        "nombre": "Tortillas de trigo blanco",
        "gramos": 110,
        "unidadOriginal": "g",
        "cantidadOriginal": 110,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "tomate",
        "nombre": "Pico de gallo",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_017",
      "nombreOriginal": "Tacos post-workout de pollo con tortillas de trigo blanco y pico de gallo",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pollo-pechuga",
          "nombre": "Pollo desmenuzado",
          "gramos": 160
        },
        {
          "id": "pan-blanco",
          "nombre": "Tortillas de trigo blanco",
          "gramos": 110
        },
        {
          "id": "tomate",
          "nombre": "Pico de gallo",
          "gramos": 60
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_018",
    "nombre": "Smoothie bowl de proteína, plátano, arándanos y muesli",
    "descripcion": "Smoothie bowl de proteína, plátano, arándanos y muesli. Preparación: Batir proteína con plátano congelado espesito y decorar con arándanos y muesli.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Batir proteína con plátano congelado espesito y decorar con arándanos y muesli."
    ],
    "tipoComida": [
      "comida",
      "cena",
      "snack"
    ],
    "categorias": [
      "post_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "whey",
        "nombre": "Proteína de suero",
        "gramos": 25,
        "unidadOriginal": "g",
        "cantidadOriginal": 25,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "platano",
        "nombre": "Plátano congelado",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "arandanos",
        "nombre": "Arándanos",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "avena",
        "nombre": "Muesli crujiente",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_018",
      "nombreOriginal": "Smoothie bowl de proteína, plátano, arándanos y muesli",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "whey",
          "nombre": "Proteína de suero",
          "gramos": 25
        },
        {
          "id": "platano",
          "nombre": "Plátano congelado",
          "gramos": 120
        },
        {
          "id": "arandanos",
          "nombre": "Arándanos",
          "gramos": 50
        },
        {
          "id": "avena",
          "nombre": "Muesli crujiente",
          "gramos": 20
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_019",
    "nombre": "Boniato asado con pechuga de pollo a la plancha y canela",
    "descripcion": "Boniato asado con pechuga de pollo a la plancha y canela. Preparación: Acompañar la pechuga de pollo con el boniato caliente espolvoreado con canela.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Acompañar la pechuga de pollo con el boniato caliente espolvoreado con canela."
    ],
    "tipoComida": [
      "comida",
      "cena",
      "snack"
    ],
    "categorias": [
      "post_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "batata",
        "nombre": "Boniato asado",
        "gramos": 200,
        "unidadOriginal": "g",
        "cantidadOriginal": 200,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pollo-pechuga",
        "nombre": "Pechuga de pollo",
        "gramos": 170,
        "unidadOriginal": "g",
        "cantidadOriginal": 170,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-pimenton",
        "nombre": "Canela",
        "gramos": 2,
        "unidadOriginal": "g",
        "cantidadOriginal": 2,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_019",
      "nombreOriginal": "Boniato asado con pechuga de pollo a la plancha y canela",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "batata",
          "nombre": "Boniato asado",
          "gramos": 200
        },
        {
          "id": "pollo-pechuga",
          "nombre": "Pechuga de pollo",
          "gramos": 170
        },
        {
          "id": "off-pimenton",
          "nombre": "Canela",
          "gramos": 2
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_020",
    "nombre": "Batido de proteína con copos de avena instantáneos y kiwi",
    "descripcion": "Batido de proteína con copos de avena instantáneos y kiwi. Preparación: Batir todos los ingredientes en frío.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Batir todos los ingredientes en frío."
    ],
    "tipoComida": [
      "comida",
      "cena",
      "snack"
    ],
    "categorias": [
      "post_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "whey",
        "nombre": "Proteína whey",
        "gramos": 25,
        "unidadOriginal": "g",
        "cantidadOriginal": 25,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "avena",
        "nombre": "Avena instantánea",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "kiwi",
        "nombre": "Kiwi",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-agua",
        "nombre": "Agua",
        "gramos": 250,
        "unidadOriginal": "ml",
        "cantidadOriginal": 250,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_020",
      "nombreOriginal": "Batido de proteína con copos de avena instantáneos y kiwi",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "whey",
          "nombre": "Proteína whey",
          "gramos": 25
        },
        {
          "id": "avena",
          "nombre": "Avena instantánea",
          "gramos": 40
        },
        {
          "id": "kiwi",
          "nombre": "Kiwi",
          "gramos": 80
        },
        {
          "id": "off-agua",
          "nombre": "Agua",
          "gramos": 250
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_021",
    "nombre": "Bagel blanco con claras revueltas, queso mozzarella light y jamón de pavo",
    "descripcion": "Bagel blanco con claras revueltas, queso mozzarella light y jamón de pavo. Preparación: Tostar el bagel y rellenar con las claras revueltas, pavo y mozzarella.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Tostar el bagel y rellenar con las claras revueltas, pavo y mozzarella."
    ],
    "tipoComida": [
      "comida",
      "cena",
      "snack"
    ],
    "categorias": [
      "post_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pan-blanco",
        "nombre": "Bagel blanco",
        "gramos": 70,
        "unidadOriginal": "g",
        "cantidadOriginal": 70,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "clara-huevo",
        "nombre": "Claras",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "queso-curado",
        "nombre": "Mozzarella light",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pavo-pechuga",
        "nombre": "Pavo",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_021",
      "nombreOriginal": "Bagel blanco con claras revueltas, queso mozzarella light y jamón de pavo",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pan-blanco",
          "nombre": "Bagel blanco",
          "gramos": 70
        },
        {
          "id": "clara-huevo",
          "nombre": "Claras",
          "gramos": 120
        },
        {
          "id": "queso-curado",
          "nombre": "Mozzarella light",
          "gramos": 20
        },
        {
          "id": "pavo-pechuga",
          "nombre": "Pavo",
          "gramos": 40
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_022",
    "nombre": "Porridge post-entreno de avena con proteína aislada y fresas",
    "descripcion": "Porridge post-entreno de avena con proteína aislada y fresas. Preparación: Cocer la avena, dejar templar, integrar la proteína aislada y añadir las fresas.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cocer la avena, dejar templar, integrar la proteína aislada y añadir las fresas."
    ],
    "tipoComida": [
      "comida",
      "cena",
      "snack"
    ],
    "categorias": [
      "post_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "avena",
        "nombre": "Avena",
        "gramos": 45,
        "unidadOriginal": "g",
        "cantidadOriginal": 45,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "whey",
        "nombre": "Proteína isolada",
        "gramos": 25,
        "unidadOriginal": "g",
        "cantidadOriginal": 25,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "fresas",
        "nombre": "Fresas frescas",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-agua",
        "nombre": "Agua",
        "gramos": 200,
        "unidadOriginal": "ml",
        "cantidadOriginal": 200,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_022",
      "nombreOriginal": "Porridge post-entreno de avena con proteína aislada y fresas",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "avena",
          "nombre": "Avena",
          "gramos": 45
        },
        {
          "id": "whey",
          "nombre": "Proteína isolada",
          "gramos": 25
        },
        {
          "id": "fresas",
          "nombre": "Fresas frescas",
          "gramos": 100
        },
        {
          "id": "off-agua",
          "nombre": "Agua",
          "gramos": 200
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_023",
    "nombre": "Solomillo de pavo con puré de patata instantáneo y salsa barbacoa 0%",
    "descripcion": "Solomillo de pavo con puré de patata instantáneo y salsa barbacoa 0%. Preparación: Cocinar pavo a la plancha. Elaborar el puré con agua caliente y acompañar.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cocinar pavo a la plancha.",
      "Elaborar el puré con agua caliente y acompañar."
    ],
    "tipoComida": [
      "comida",
      "cena",
      "snack"
    ],
    "categorias": [
      "post_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pavo-pechuga",
        "nombre": "Solomillo de pavo",
        "gramos": 180,
        "unidadOriginal": "g",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "patata",
        "nombre": "Puré de patata en copos",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-salsa-tomate",
        "nombre": "Salsa bbq 0%",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_023",
      "nombreOriginal": "Solomillo de pavo con puré de patata instantáneo y salsa barbacoa 0%",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pavo-pechuga",
          "nombre": "Solomillo de pavo",
          "gramos": 180
        },
        {
          "id": "patata",
          "nombre": "Puré de patata en copos",
          "gramos": 40
        },
        {
          "id": "usda-salsa-tomate",
          "nombre": "Salsa bbq 0%",
          "gramos": 20
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_024",
    "nombre": "Queso cottage 0% con manzana asada, miel y proteína aislada",
    "descripcion": "Queso cottage 0% con manzana asada, miel y proteína aislada. Preparación: Mezclar el cottage con la proteína y acompañar con la manzana asada tibia.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar el cottage con la proteína y acompañar con la manzana asada tibia."
    ],
    "tipoComida": [
      "comida",
      "cena",
      "snack"
    ],
    "categorias": [
      "post_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "requeson",
        "nombre": "Queso cottage 0%",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "whey",
        "nombre": "Proteína isolada",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "manzana",
        "nombre": "Manzana asada",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "miel",
        "nombre": "Miel",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_024",
      "nombreOriginal": "Queso cottage 0% con manzana asada, miel y proteína aislada",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "requeson",
          "nombre": "Queso cottage 0%",
          "gramos": 150
        },
        {
          "id": "whey",
          "nombre": "Proteína isolada",
          "gramos": 15
        },
        {
          "id": "manzana",
          "nombre": "Manzana asada",
          "gramos": 120
        },
        {
          "id": "miel",
          "nombre": "Miel",
          "gramos": 10
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_025",
    "nombre": "Smoothie de kefir, plátano, miel y proteína whey",
    "descripcion": "Smoothie de kefir, plátano, miel y proteína whey. Preparación: Batir el kéfir con la fruta, la miel y la proteína.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Batir el kéfir con la fruta, la miel y la proteína."
    ],
    "tipoComida": [
      "comida",
      "cena",
      "snack"
    ],
    "categorias": [
      "post_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "yogur-natural",
        "nombre": "Kéfir desnatado",
        "gramos": 180,
        "unidadOriginal": "ml",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "platano",
        "nombre": "Plátano",
        "gramos": 110,
        "unidadOriginal": "g",
        "cantidadOriginal": 110,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "miel",
        "nombre": "Miel",
        "gramos": 12,
        "unidadOriginal": "g",
        "cantidadOriginal": 12,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "whey",
        "nombre": "Proteína whey",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_025",
      "nombreOriginal": "Smoothie de kefir, plátano, miel y proteína whey",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "yogur-natural",
          "nombre": "Kéfir desnatado",
          "gramos": 180
        },
        {
          "id": "platano",
          "nombre": "Plátano",
          "gramos": 110
        },
        {
          "id": "miel",
          "nombre": "Miel",
          "gramos": 12
        },
        {
          "id": "whey",
          "nombre": "Proteína whey",
          "gramos": 20
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_026",
    "nombre": "Ensalada de arroz blanco, atún, claras de huevo duro y maíz",
    "descripcion": "Ensalada de arroz blanco, atún, claras de huevo duro y maíz. Preparación: Mezclar los ingredientes fríos en un bol.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar los ingredientes fríos en un bol."
    ],
    "tipoComida": [
      "comida",
      "cena",
      "snack"
    ],
    "categorias": [
      "post_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "arroz-blanco",
        "nombre": "Arroz blanco cocido",
        "gramos": 170,
        "unidadOriginal": "g",
        "cantidadOriginal": 170,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "atun-natural",
        "nombre": "Atún natural",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "huevo",
        "nombre": "Claras de huevo duro",
        "gramos": 165,
        "unidadOriginal": "g",
        "cantidadOriginal": 165,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "maiz",
        "nombre": "Maíz",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_026",
      "nombreOriginal": "Ensalada de arroz blanco, atún, claras de huevo duro y maíz",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "arroz-blanco",
          "nombre": "Arroz blanco cocido",
          "gramos": 170
        },
        {
          "id": "atun-natural",
          "nombre": "Atún natural",
          "gramos": 100
        },
        {
          "id": "huevo",
          "nombre": "Claras de huevo duro",
          "gramos": 165
        },
        {
          "id": "maiz",
          "nombre": "Maíz",
          "gramos": 40
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_027",
    "nombre": "Nyoquis de patata con pechuga de pollo y salsa de tomate",
    "descripcion": "Nyoquis de patata con pechuga de pollo y salsa de tomate. Preparación: Hervir los nyoquis (2 min) y saltear con el pollo troceado y tomate.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Hervir los nyoquis (2 min) y saltear con el pollo troceado y tomate."
    ],
    "tipoComida": [
      "comida",
      "cena",
      "snack"
    ],
    "categorias": [
      "post_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "patata",
        "nombre": "Nyoquis de patata",
        "gramos": 180,
        "unidadOriginal": "g",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pollo-pechuga",
        "nombre": "Pechuga de pollo",
        "gramos": 160,
        "unidadOriginal": "g",
        "cantidadOriginal": 160,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "tomate",
        "nombre": "Salsa de tomate casera",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_027",
      "nombreOriginal": "Nyoquis de patata con pechuga de pollo y salsa de tomate",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "patata",
          "nombre": "Nyoquis de patata",
          "gramos": 180
        },
        {
          "id": "pollo-pechuga",
          "nombre": "Pechuga de pollo",
          "gramos": 160
        },
        {
          "id": "tomate",
          "nombre": "Salsa de tomate casera",
          "gramos": 80
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_028",
    "nombre": "Sandwich integral con pechuga de pollo, hummus y mermelada de arándanos",
    "descripcion": "Sandwich integral con pechuga de pollo, hummus y mermelada de arándanos. Preparación: Montar el sándwich con el pollo, hummus y mermelada.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Montar el sándwich con el pollo, hummus y mermelada."
    ],
    "tipoComida": [
      "comida",
      "cena",
      "snack"
    ],
    "categorias": [
      "post_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pan-integral",
        "nombre": "Pan integral",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pollo-pechuga",
        "nombre": "Pollo a la plancha",
        "gramos": 140,
        "unidadOriginal": "g",
        "cantidadOriginal": 140,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-hummus",
        "nombre": "Hummus",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "arandanos",
        "nombre": "Mermelada de arándanos 0%",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_028",
      "nombreOriginal": "Sandwich integral con pechuga de pollo, hummus y mermelada de arándanos",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pan-integral",
          "nombre": "Pan integral",
          "gramos": 60
        },
        {
          "id": "pollo-pechuga",
          "nombre": "Pollo a la plancha",
          "gramos": 140
        },
        {
          "id": "usda-hummus",
          "nombre": "Hummus",
          "gramos": 20
        },
        {
          "id": "arandanos",
          "nombre": "Mermelada de arándanos 0%",
          "gramos": 15
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_029",
    "nombre": "Crema de harina de avena con proteína en polvo, plátano y cacao",
    "descripcion": "Crema de harina de avena con proteína en polvo, plátano y cacao. Preparación: Cocinar harina de avena con agua, retirar e incorporar la proteína y el plátano.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cocinar harina de avena con agua, retirar e incorporar la proteína y el plátano."
    ],
    "tipoComida": [
      "comida",
      "cena",
      "snack"
    ],
    "categorias": [
      "post_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "avena",
        "nombre": "Harina de avena",
        "gramos": 45,
        "unidadOriginal": "g",
        "cantidadOriginal": 45,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "chocolate-85",
        "nombre": "Proteína de chocolate",
        "gramos": 25,
        "unidadOriginal": "g",
        "cantidadOriginal": 25,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "platano",
        "nombre": "Plátano",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "chocolate-85",
        "nombre": "Cacao",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_029",
      "nombreOriginal": "Crema de harina de avena con proteína en polvo, plátano y cacao",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "avena",
          "nombre": "Harina de avena",
          "gramos": 45
        },
        {
          "id": "chocolate-85",
          "nombre": "Proteína de chocolate",
          "gramos": 25
        },
        {
          "id": "platano",
          "nombre": "Plátano",
          "gramos": 80
        },
        {
          "id": "chocolate-85",
          "nombre": "Cacao",
          "gramos": 5
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_030",
    "nombre": "Waffles post-entreno de claras, arroz molido y proteína de suero",
    "descripcion": "Waffles post-entreno de claras, arroz molido y proteína de suero. Preparación: Triturar la mezcla, verter en gofrera y cocinar 4 minutos.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Triturar la mezcla, verter en gofrera y cocinar 4 minutos."
    ],
    "tipoComida": [
      "comida",
      "cena",
      "snack"
    ],
    "categorias": [
      "post_entreno"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "clara-huevo",
        "nombre": "Claras",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "arroz-blanco",
        "nombre": "Harina de arroz",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "whey",
        "nombre": "Proteína whey",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_030",
      "nombreOriginal": "Waffles post-entreno de claras, arroz molido y proteína de suero",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "clara-huevo",
          "nombre": "Claras",
          "gramos": 150
        },
        {
          "id": "arroz-blanco",
          "nombre": "Harina de arroz",
          "gramos": 40
        },
        {
          "id": "whey",
          "nombre": "Proteína whey",
          "gramos": 15
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "cen_001",
    "nombre": "Filete de pescado blanco (Lubina/Dorada) al horno con verduras asadas",
    "descripcion": "Filete de pescado blanco (Lubina/Dorada) al horno con verduras asadas. Preparación: Hornear las verduras laminadas y colocar el pescado encima los últimos 15 min.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Hornear las verduras laminadas y colocar el pescado encima los últimos 15 min."
    ],
    "tipoComida": [
      "cena"
    ],
    "categorias": [
      "cena"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "merluza",
        "nombre": "Filete de lubina o dorada",
        "gramos": 200,
        "unidadOriginal": "g",
        "cantidadOriginal": 200,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "calabacin",
        "nombre": "Calabacín, pimiento",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-berenjena",
        "nombre": "Berenjena",
        "gramos": 200,
        "unidadOriginal": "g",
        "cantidadOriginal": 200,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "cen_001",
      "nombreOriginal": "Filete de pescado blanco (Lubina/Dorada) al horno con verduras asadas",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "merluza",
          "nombre": "Filete de lubina o dorada",
          "gramos": 200
        },
        {
          "id": "calabacin",
          "nombre": "Calabacín, pimiento",
          "gramos": 50
        },
        {
          "id": "usda-berenjena",
          "nombre": "Berenjena",
          "gramos": 200
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 10
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "cen_002",
    "nombre": "Tortilla de claras y un huevo con espinacas, champiñones y ensalada verde",
    "descripcion": "Tortilla de claras y un huevo con espinacas, champiñones y ensalada verde. Preparación: Saltear vegetales, agregar el huevo y claras batidas y cuajar lentamente.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Saltear vegetales, agregar el huevo y claras batidas y cuajar lentamente."
    ],
    "tipoComida": [
      "cena"
    ],
    "categorias": [
      "cena"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "huevo",
        "nombre": "Huevo entero",
        "gramos": 55,
        "unidadOriginal": "g",
        "cantidadOriginal": 55,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "clara-huevo",
        "nombre": "Claras",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "espinacas",
        "nombre": "Espinacas",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "champinones",
        "nombre": "Champiñones",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 8,
        "unidadOriginal": "g",
        "cantidadOriginal": 8,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "cen_002",
      "nombreOriginal": "Tortilla de claras y un huevo con espinacas, champiñones y ensalada verde",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "huevo",
          "nombre": "Huevo entero",
          "gramos": 55
        },
        {
          "id": "clara-huevo",
          "nombre": "Claras",
          "gramos": 150
        },
        {
          "id": "espinacas",
          "nombre": "Espinacas",
          "gramos": 60
        },
        {
          "id": "champinones",
          "nombre": "Champiñones",
          "gramos": 80
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 8
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "cen_003",
    "nombre": "Salmón al horno con espárragos trigueros y ensalada de canónigos",
    "descripcion": "Salmón al horno con espárragos trigueros y ensalada de canónigos. Preparación: Hornear el salmón junto a los espárragos a 190°C durante 14 minutos.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Hornear el salmón junto a los espárragos a 190°C durante 14 minutos."
    ],
    "tipoComida": [
      "cena"
    ],
    "categorias": [
      "cena"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "salmon",
        "nombre": "Lomo de salmón",
        "gramos": 160,
        "unidadOriginal": "g",
        "cantidadOriginal": 160,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-n-esparrago-crudo",
        "nombre": "Espárragos trigueros",
        "gramos": 140,
        "unidadOriginal": "g",
        "cantidadOriginal": 140,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "lechuga",
        "nombre": "Canónigos",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "cen_003",
      "nombreOriginal": "Salmón al horno con espárragos trigueros y ensalada de canónigos",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "salmon",
          "nombre": "Lomo de salmón",
          "gramos": 160
        },
        {
          "id": "usda-n-esparrago-crudo",
          "nombre": "Espárragos trigueros",
          "gramos": 140
        },
        {
          "id": "lechuga",
          "nombre": "Canónigos",
          "gramos": 50
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 5
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "cen_004",
    "nombre": "Ensalada de atún en agua con aguacate, tomate cherry y pepino",
    "descripcion": "Ensalada de atún en agua con aguacate, tomate cherry y pepino. Preparación: Mezclar los vegetales picados con el atún escurrido y aguacate.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar los vegetales picados con el atún escurrido y aguacate."
    ],
    "tipoComida": [
      "cena"
    ],
    "categorias": [
      "cena"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "atun-natural",
        "nombre": "Atún al natural",
        "gramos": 130,
        "unidadOriginal": "g",
        "cantidadOriginal": 130,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aguacate",
        "nombre": "Aguacate",
        "gramos": 70,
        "unidadOriginal": "g",
        "cantidadOriginal": 70,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "tomate",
        "nombre": "Tomates cherry",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-pepino",
        "nombre": "Pepino",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "cen_004",
      "nombreOriginal": "Ensalada de atún en agua con aguacate, tomate cherry y pepino",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "atun-natural",
          "nombre": "Atún al natural",
          "gramos": 130
        },
        {
          "id": "aguacate",
          "nombre": "Aguacate",
          "gramos": 70
        },
        {
          "id": "tomate",
          "nombre": "Tomates cherry",
          "gramos": 100
        },
        {
          "id": "usda-pepino",
          "nombre": "Pepino",
          "gramos": 80
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 5
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "cen_005",
    "nombre": "Pechuga de pavo a la plancha con puré de calabaza y judías verdes",
    "descripcion": "Pechuga de pavo a la plancha con puré de calabaza y judías verdes. Preparación: Hacer el pavo a la plancha y acompañar con el puré de calabaza y judías al vapor.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Hacer el pavo a la plancha y acompañar con el puré de calabaza y judías al vapor."
    ],
    "tipoComida": [
      "cena"
    ],
    "categorias": [
      "cena"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pavo-pechuga",
        "nombre": "Pechuga de pavo",
        "gramos": 180,
        "unidadOriginal": "g",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "batata",
        "nombre": "Calabaza cocida para puré",
        "gramos": 180,
        "unidadOriginal": "g",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "guisantes",
        "nombre": "Judías verdes",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "cen_005",
      "nombreOriginal": "Pechuga de pavo a la plancha con puré de calabaza y judías verdes",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pavo-pechuga",
          "nombre": "Pechuga de pavo",
          "gramos": 180
        },
        {
          "id": "batata",
          "nombre": "Calabaza cocida para puré",
          "gramos": 180
        },
        {
          "id": "guisantes",
          "nombre": "Judías verdes",
          "gramos": 100
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 5
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "cen_006",
    "nombre": "Sopa de marisco e hinojo con dados de merluza y gambas",
    "descripcion": "Sopa de marisco e hinojo con dados de merluza y gambas. Preparación: Cocer las verduras en el caldo, incorporar la merluza y gambas 5 minutos.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cocer las verduras en el caldo, incorporar la merluza y gambas 5 minutos."
    ],
    "tipoComida": [
      "cena"
    ],
    "categorias": [
      "cena"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "merluza",
        "nombre": "Merluza",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "gambas",
        "nombre": "Gambas peladas",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "calabacin",
        "nombre": "Hinojo",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "cebolla",
        "nombre": "Cebolla",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-agua",
        "nombre": "Caldo de pescado desgrasado",
        "gramos": 250,
        "unidadOriginal": "ml",
        "cantidadOriginal": 250,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "cen_006",
      "nombreOriginal": "Sopa de marisco e hinojo con dados de merluza y gambas",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "merluza",
          "nombre": "Merluza",
          "gramos": 120
        },
        {
          "id": "gambas",
          "nombre": "Gambas peladas",
          "gramos": 100
        },
        {
          "id": "calabacin",
          "nombre": "Hinojo",
          "gramos": 5
        },
        {
          "id": "cebolla",
          "nombre": "Cebolla",
          "gramos": 100
        },
        {
          "id": "off-agua",
          "nombre": "Caldo de pescado desgrasado",
          "gramos": 250
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "cen_007",
    "nombre": "Pechuga de pollo a las finas hierbas con parrillada de hortalizas",
    "descripcion": "Pechuga de pollo a las finas hierbas con parrillada de hortalizas. Preparación: Marcar la pechuga a la plancha con hierbas y asar las hortalizas a fuego lento.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Marcar la pechuga a la plancha con hierbas y asar las hortalizas a fuego lento."
    ],
    "tipoComida": [
      "cena"
    ],
    "categorias": [
      "cena"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pollo-pechuga",
        "nombre": "Pechuga de pollo",
        "gramos": 180,
        "unidadOriginal": "g",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "cebolla",
        "nombre": "Calabacín, berenjena, cebolla",
        "gramos": 200,
        "unidadOriginal": "g",
        "cantidadOriginal": 200,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 8,
        "unidadOriginal": "g",
        "cantidadOriginal": 8,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "cen_007",
      "nombreOriginal": "Pechuga de pollo a las finas hierbas con parrillada de hortalizas",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pollo-pechuga",
          "nombre": "Pechuga de pollo",
          "gramos": 180
        },
        {
          "id": "cebolla",
          "nombre": "Calabacín, berenjena, cebolla",
          "gramos": 200
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 8
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "cen_008",
    "nombre": "Hamburguesa de salmón casera con ensalada de rúcula y aguacate",
    "descripcion": "Hamburguesa de salmón casera con ensalada de rúcula y aguacate. Preparación: Formar la hamburguesa de salmón, cocinar a la plancha y servir sobre rúcula y aguacate.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Formar la hamburguesa de salmón, cocinar a la plancha y servir sobre rúcula y aguacate."
    ],
    "tipoComida": [
      "cena"
    ],
    "categorias": [
      "cena"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "salmon",
        "nombre": "Picado de salmón fresco",
        "gramos": 160,
        "unidadOriginal": "g",
        "cantidadOriginal": 160,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "espinacas",
        "nombre": "Rúcula",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aguacate",
        "nombre": "Aguacate",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "cen_008",
      "nombreOriginal": "Hamburguesa de salmón casera con ensalada de rúcula y aguacate",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "salmon",
          "nombre": "Picado de salmón fresco",
          "gramos": 160
        },
        {
          "id": "espinacas",
          "nombre": "Rúcula",
          "gramos": 50
        },
        {
          "id": "aguacate",
          "nombre": "Aguacate",
          "gramos": 50
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 5
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "cen_009",
    "nombre": "Revuelto de gambas, espárragos trigueros y ajos tiernos",
    "descripcion": "Revuelto de gambas, espárragos trigueros y ajos tiernos. Preparación: Saltear ajos tiernos y espárragos, añadir gambas y cuajar con el huevo y claras.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Saltear ajos tiernos y espárragos, añadir gambas y cuajar con el huevo y claras."
    ],
    "tipoComida": [
      "cena"
    ],
    "categorias": [
      "cena"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "gambas",
        "nombre": "Gambas peladas",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-n-esparrago-crudo",
        "nombre": "Espárragos trigueros",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-ajo",
        "nombre": "Ajos tiernos",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "huevo",
        "nombre": "Huevos",
        "gramos": 55,
        "unidadOriginal": "g",
        "cantidadOriginal": 55,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "clara-huevo",
        "nombre": "Claras",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "cen_009",
      "nombreOriginal": "Revuelto de gambas, espárragos trigueros y ajos tiernos",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "gambas",
          "nombre": "Gambas peladas",
          "gramos": 150
        },
        {
          "id": "usda-n-esparrago-crudo",
          "nombre": "Espárragos trigueros",
          "gramos": 100
        },
        {
          "id": "usda-ajo",
          "nombre": "Ajos tiernos",
          "gramos": 40
        },
        {
          "id": "huevo",
          "nombre": "Huevos",
          "gramos": 55
        },
        {
          "id": "clara-huevo",
          "nombre": "Claras",
          "gramos": 100
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "cen_010",
    "nombre": "Crema de calabacín y puerro light con proteína de huevo y semillas",
    "descripcion": "Crema de calabacín y puerro light con proteína de huevo y semillas. Preparación: Triturar la verdura cocida con el queso light o claras y decorar con semillas.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Triturar la verdura cocida con el queso light o claras y decorar con semillas."
    ],
    "tipoComida": [
      "cena"
    ],
    "categorias": [
      "cena"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "calabacin",
        "nombre": "Calabacín",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "cebolla",
        "nombre": "Puerro",
        "gramos": 250,
        "unidadOriginal": "g",
        "cantidadOriginal": 250,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "clara-huevo",
        "nombre": "Claras cocidas/queso light",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "semillas-chia",
        "nombre": "Semillas de girasol",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "cen_010",
      "nombreOriginal": "Crema de calabacín y puerro light con proteína de huevo y semillas",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "calabacin",
          "nombre": "Calabacín",
          "gramos": 50
        },
        {
          "id": "cebolla",
          "nombre": "Puerro",
          "gramos": 250
        },
        {
          "id": "clara-huevo",
          "nombre": "Claras cocidas/queso light",
          "gramos": 100
        },
        {
          "id": "semillas-chia",
          "nombre": "Semillas de girasol",
          "gramos": 10
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "cen_011",
    "nombre": "Wok de tiras de pavo con pimientos, calabacín y germinados de soja",
    "descripcion": "Wok de tiras de pavo con pimientos, calabacín y germinados de soja. Preparación: Saltear a fuego vivo el pavo con las verduras y soja en un wok.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Saltear a fuego vivo el pavo con las verduras y soja en un wok."
    ],
    "tipoComida": [
      "cena"
    ],
    "categorias": [
      "cena"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pavo-pechuga",
        "nombre": "Tiras de pechuga de pavo",
        "gramos": 170,
        "unidadOriginal": "g",
        "cantidadOriginal": 170,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pimiento",
        "nombre": "Pimientos trisabor",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "calabacin",
        "nombre": "Calabacín",
        "gramos": 180,
        "unidadOriginal": "g",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-salsa-soja",
        "nombre": "Germinados de soja",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "cen_011",
      "nombreOriginal": "Wok de tiras de pavo con pimientos, calabacín y germinados de soja",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pavo-pechuga",
          "nombre": "Tiras de pechuga de pavo",
          "gramos": 170
        },
        {
          "id": "pimiento",
          "nombre": "Pimientos trisabor",
          "gramos": 50
        },
        {
          "id": "calabacin",
          "nombre": "Calabacín",
          "gramos": 180
        },
        {
          "id": "off-salsa-soja",
          "nombre": "Germinados de soja",
          "gramos": 40
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 5
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "cen_012",
    "nombre": "Lomo de bacalao al vapor con cama de pimientos asados y ajo",
    "descripcion": "Lomo de bacalao al vapor con cama de pimientos asados y ajo. Preparación: Cocinar el bacalao al vapor sobre los pimientos asados templados.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cocinar el bacalao al vapor sobre los pimientos asados templados."
    ],
    "tipoComida": [
      "cena"
    ],
    "categorias": [
      "cena"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "merluza",
        "nombre": "Lomo de bacalao",
        "gramos": 180,
        "unidadOriginal": "g",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pimiento",
        "nombre": "Pimientos rojos asados",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-ajo",
        "nombre": "Ajo laminado",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 8,
        "unidadOriginal": "g",
        "cantidadOriginal": 8,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "cen_012",
      "nombreOriginal": "Lomo de bacalao al vapor con cama de pimientos asados y ajo",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "merluza",
          "nombre": "Lomo de bacalao",
          "gramos": 180
        },
        {
          "id": "pimiento",
          "nombre": "Pimientos rojos asados",
          "gramos": 150
        },
        {
          "id": "usda-ajo",
          "nombre": "Ajo laminado",
          "gramos": 5
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 8
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "cen_013",
    "nombre": "Ensalada griega fit con queso feta light, pepino, tomate y pollo",
    "descripcion": "Ensalada griega fit con queso feta light, pepino, tomate y pollo. Preparación: Mezclar los vegetales, pollo en dados y queso feta con un toque de orégano.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar los vegetales, pollo en dados y queso feta con un toque de orégano."
    ],
    "tipoComida": [
      "cena"
    ],
    "categorias": [
      "cena"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pollo-pechuga",
        "nombre": "Pechuga de pollo",
        "gramos": 140,
        "unidadOriginal": "g",
        "cantidadOriginal": 140,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "queso-curado",
        "nombre": "Queso feta light",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-pepino",
        "nombre": "Pepino",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "tomate",
        "nombre": "Tomate",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceitunas",
        "nombre": "Aceitunas negras",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "cen_013",
      "nombreOriginal": "Ensalada griega fit con queso feta light, pepino, tomate y pollo",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pollo-pechuga",
          "nombre": "Pechuga de pollo",
          "gramos": 140
        },
        {
          "id": "queso-curado",
          "nombre": "Queso feta light",
          "gramos": 40
        },
        {
          "id": "usda-pepino",
          "nombre": "Pepino",
          "gramos": 50
        },
        {
          "id": "tomate",
          "nombre": "Tomate",
          "gramos": 150
        },
        {
          "id": "aceitunas",
          "nombre": "Aceitunas negras",
          "gramos": 10
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 5
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "cen_014",
    "nombre": "Cazuela de tentáculos de pota/pulpo a la gallega con pimentón y cachelos ligeros",
    "descripcion": "Cazuela de tentáculos de pota/pulpo a la gallega con pimentón y cachelos ligeros. Preparación: Templar el pulpo sobre las rodajas de patata y aderezar con pimentón y AOVE.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Templar el pulpo sobre las rodajas de patata y aderezar con pimentón y AOVE."
    ],
    "tipoComida": [
      "cena"
    ],
    "categorias": [
      "cena"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "gambas",
        "nombre": "Pulpo cocido",
        "gramos": 170,
        "unidadOriginal": "g",
        "cantidadOriginal": 170,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "patata",
        "nombre": "Patata cocida pequeña",
        "gramos": 90,
        "unidadOriginal": "g",
        "cantidadOriginal": 90,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-pimenton",
        "nombre": "Pimentón de la vera",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 8,
        "unidadOriginal": "g",
        "cantidadOriginal": 8,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "cen_014",
      "nombreOriginal": "Cazuela de tentáculos de pota/pulpo a la gallega con pimentón y cachelos ligeros",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "gambas",
          "nombre": "Pulpo cocido",
          "gramos": 170
        },
        {
          "id": "patata",
          "nombre": "Patata cocida pequeña",
          "gramos": 90
        },
        {
          "id": "off-pimenton",
          "nombre": "Pimentón de la vera",
          "gramos": 1
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 8
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "cen_015",
    "nombre": "Tofu firme a la plancha con salsa de soja y parrillada de verduras",
    "descripcion": "Tofu firme a la plancha con salsa de soja y parrillada de verduras. Preparación: Marinar el tofu en soja, dorar a la plancha y acompañar de verduras asadas.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Marinar el tofu en soja, dorar a la plancha y acompañar de verduras asadas."
    ],
    "tipoComida": [
      "cena"
    ],
    "categorias": [
      "cena"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "tofu",
        "nombre": "Tofu firme",
        "gramos": 170,
        "unidadOriginal": "g",
        "cantidadOriginal": 170,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-berenjena",
        "nombre": "Berenjena, pimiento",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "calabacin",
        "nombre": "Calabacín",
        "gramos": 200,
        "unidadOriginal": "g",
        "cantidadOriginal": 200,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-salsa-soja",
        "nombre": "Salsa de soja baja en sodio",
        "gramos": 10,
        "unidadOriginal": "ml",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "cen_015",
      "nombreOriginal": "Tofu firme a la plancha con salsa de soja y parrillada de verduras",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "tofu",
          "nombre": "Tofu firme",
          "gramos": 170
        },
        {
          "id": "usda-berenjena",
          "nombre": "Berenjena, pimiento",
          "gramos": 50
        },
        {
          "id": "calabacin",
          "nombre": "Calabacín",
          "gramos": 200
        },
        {
          "id": "off-salsa-soja",
          "nombre": "Salsa de soja baja en sodio",
          "gramos": 10
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 5
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "cen_016",
    "nombre": "Solomillo de ternera magra a la plancha con ensalada de canónigos y nueces",
    "descripcion": "Solomillo de ternera magra a la plancha con ensalada de canónigos y nueces. Preparación: Cocinar la ternera al punto y acompañar de canónigos y nueces.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cocinar la ternera al punto y acompañar de canónigos y nueces."
    ],
    "tipoComida": [
      "cena"
    ],
    "categorias": [
      "cena"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "ternera-solomillo",
        "nombre": "Solomillo de ternera",
        "gramos": 160,
        "unidadOriginal": "g",
        "cantidadOriginal": 160,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "lechuga",
        "nombre": "Canónigos",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "nueces",
        "nombre": "Nueces",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "cen_016",
      "nombreOriginal": "Solomillo de ternera magra a la plancha con ensalada de canónigos y nueces",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "ternera-solomillo",
          "nombre": "Solomillo de ternera",
          "gramos": 160
        },
        {
          "id": "lechuga",
          "nombre": "Canónigos",
          "gramos": 50
        },
        {
          "id": "nueces",
          "nombre": "Nueces",
          "gramos": 15
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 5
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "cen_017",
    "nombre": "Merluza a la plancha con patata cocida y verduras",
    "descripcion": "Merluza a la plancha con patata cocida y verduras. Preparación: Cocer la patata y las verduras hasta que estén tiernas. Cocinar la merluza a la plancha con el aceite, hasta que quede completamente hecha. Servir con la patata y las verduras y añadir limón y perejil. Los tiempos dependen del grosor del pescado y del tamaño de los trozos.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cocer la patata y las verduras hasta que estén tiernas.",
      "Cocinar la merluza a la plancha con el aceite, hasta que quede completamente hecha.",
      "Servir con la patata y las verduras y añadir limón y perejil.",
      "Los tiempos dependen del grosor del pescado y del tamaño de los trozos."
    ],
    "tipoComida": [
      "cena"
    ],
    "categorias": [
      "cena"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "merluza",
        "nombre": "Merluza fresca",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "patata",
        "nombre": "Patata",
        "gramos": 180,
        "unidadOriginal": "g",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "guisantes",
        "nombre": "Judías verdes",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "zanahoria",
        "nombre": "Zanahoria",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aceite de oliva virgen extra",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "naranja",
        "nombre": "Limón, perejil",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-agua",
        "nombre": "Sal (al gusto)",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "cen_017",
      "nombreOriginal": "Merluza a la plancha con patata cocida y verduras",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "merluza",
          "nombre": "Merluza fresca",
          "gramos": 150
        },
        {
          "id": "patata",
          "nombre": "Patata",
          "gramos": 180
        },
        {
          "id": "guisantes",
          "nombre": "Judías verdes",
          "gramos": 50
        },
        {
          "id": "zanahoria",
          "nombre": "Zanahoria",
          "gramos": 150
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aceite de oliva virgen extra",
          "gramos": 5
        },
        {
          "id": "naranja",
          "nombre": "Limón, perejil",
          "gramos": 10
        },
        {
          "id": "off-agua",
          "nombre": "Sal (al gusto)",
          "gramos": 1
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "cen_018",
    "nombre": "Calamares a la plancha con ajo, perejil y ensalada mixta",
    "descripcion": "Calamares a la plancha con ajo, perejil y ensalada mixta. Preparación: Marcar los calamares a fuego muy alto en la plancha con ajo y perejil.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Marcar los calamares a fuego muy alto en la plancha con ajo y perejil."
    ],
    "tipoComida": [
      "cena"
    ],
    "categorias": [
      "cena"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "gambas",
        "nombre": "Calamares limpios",
        "gramos": 200,
        "unidadOriginal": "g",
        "cantidadOriginal": 200,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-ajo",
        "nombre": "Ajo",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-tomillo",
        "nombre": "Perejil picados",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-agua",
        "nombre": "Ensalada mixta",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 8,
        "unidadOriginal": "g",
        "cantidadOriginal": 8,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "cen_018",
      "nombreOriginal": "Calamares a la plancha con ajo, perejil y ensalada mixta",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "gambas",
          "nombre": "Calamares limpios",
          "gramos": 200
        },
        {
          "id": "usda-ajo",
          "nombre": "Ajo",
          "gramos": 5
        },
        {
          "id": "off-tomillo",
          "nombre": "Perejil picados",
          "gramos": 5
        },
        {
          "id": "off-agua",
          "nombre": "Ensalada mixta",
          "gramos": 120
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 8
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "cen_019",
    "nombre": "Consomé/Caldo de pollo clarificado con claras hiladas y taco de jamón ibérico magro",
    "descripcion": "Consomé/Caldo de pollo clarificado con claras hiladas y taco de jamón ibérico magro. Preparación: Calentar el caldo, verter las claras removiendo para formar hilos y agregar jamón.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Calentar el caldo, verter las claras removiendo para formar hilos y agregar jamón."
    ],
    "tipoComida": [
      "cena"
    ],
    "categorias": [
      "cena"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pollo-pechuga",
        "nombre": "Caldo de pollo casero desgrasado",
        "gramos": 250,
        "unidadOriginal": "ml",
        "cantidadOriginal": 250,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "clara-huevo",
        "nombre": "Claras de huevo",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "jamon-serrano",
        "nombre": "Jamón ibérico magro picado",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "cen_019",
      "nombreOriginal": "Consomé/Caldo de pollo clarificado con claras hiladas y taco de jamón ibérico magro",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pollo-pechuga",
          "nombre": "Caldo de pollo casero desgrasado",
          "gramos": 250
        },
        {
          "id": "clara-huevo",
          "nombre": "Claras de huevo",
          "gramos": 120
        },
        {
          "id": "jamon-serrano",
          "nombre": "Jamón ibérico magro picado",
          "gramos": 20
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "cen_020",
    "nombre": "Pavo relleno de espinacas y queso ricotta light con espárragos",
    "descripcion": "Pavo relleno de espinacas y queso ricotta light con espárragos. Preparación: Rellenar la pechuga con espinacas y ricotta, cerrar con palillos y hornear.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Rellenar la pechuga con espinacas y ricotta, cerrar con palillos y hornear."
    ],
    "tipoComida": [
      "cena"
    ],
    "categorias": [
      "cena"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pavo-pechuga",
        "nombre": "Pechuga de pavo abierta",
        "gramos": 180,
        "unidadOriginal": "g",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "espinacas",
        "nombre": "Espinacas",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "queso-batido",
        "nombre": "Ricotta light",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-n-esparrago-crudo",
        "nombre": "Espárragos",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "cen_020",
      "nombreOriginal": "Pavo relleno de espinacas y queso ricotta light con espárragos",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pavo-pechuga",
          "nombre": "Pechuga de pavo abierta",
          "gramos": 180
        },
        {
          "id": "espinacas",
          "nombre": "Espinacas",
          "gramos": 50
        },
        {
          "id": "queso-batido",
          "nombre": "Ricotta light",
          "gramos": 40
        },
        {
          "id": "usda-n-esparrago-crudo",
          "nombre": "Espárragos",
          "gramos": 100
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "cen_021",
    "nombre": "Atún a la plancha con huevo y ensalada sencilla",
    "descripcion": "Atún a la plancha con huevo y ensalada sencilla. Preparación: Cocinar el atún a la plancha hasta que esté completamente hecho. Cocer el huevo, cortar el tomate y el pepino y servir todo junto. Aliñar la ensalada con el aceite, limón y una pizca de sal.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cocinar el atún a la plancha hasta que esté completamente hecho.",
      "Cocer el huevo, cortar el tomate y el pepino y servir todo junto.",
      "Aliñar la ensalada con el aceite, limón y una pizca de sal."
    ],
    "tipoComida": [
      "cena"
    ],
    "categorias": [
      "cena"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "atun-natural",
        "nombre": "Lomo de atún fresco",
        "gramos": 130,
        "unidadOriginal": "g",
        "cantidadOriginal": 130,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "huevo",
        "nombre": "Huevo (1 unidad)",
        "gramos": 55,
        "unidadOriginal": "g",
        "cantidadOriginal": 55,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "tomate",
        "nombre": "Tomate",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-pepino",
        "nombre": "Pepino",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aceite de oliva virgen extra",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "naranja",
        "nombre": "Limón",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-agua",
        "nombre": "Sal (al gusto)",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "cen_021",
      "nombreOriginal": "Atún a la plancha con huevo y ensalada sencilla",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "atun-natural",
          "nombre": "Lomo de atún fresco",
          "gramos": 130
        },
        {
          "id": "huevo",
          "nombre": "Huevo (1 unidad)",
          "gramos": 55
        },
        {
          "id": "tomate",
          "nombre": "Tomate",
          "gramos": 50
        },
        {
          "id": "usda-pepino",
          "nombre": "Pepino",
          "gramos": 150
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aceite de oliva virgen extra",
          "gramos": 5
        },
        {
          "id": "naranja",
          "nombre": "Limón",
          "gramos": 10
        },
        {
          "id": "off-agua",
          "nombre": "Sal (al gusto)",
          "gramos": 1
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "cen_022",
    "nombre": "Pastel de calabacín, claras y atún al horno",
    "descripcion": "Pastel de calabacín, claras y atún al horno. Preparación: Mezclar los ingredientes en molde y hornear a 180°C durante 25 minutos.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar los ingredientes en molde y hornear a 180°C durante 25 minutos."
    ],
    "tipoComida": [
      "cena"
    ],
    "categorias": [
      "cena"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "calabacin",
        "nombre": "Calabacín rallado",
        "gramos": 180,
        "unidadOriginal": "g",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "clara-huevo",
        "nombre": "Claras de huevo",
        "gramos": 160,
        "unidadOriginal": "g",
        "cantidadOriginal": 160,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "atun-natural",
        "nombre": "Atún al natural",
        "gramos": 90,
        "unidadOriginal": "g",
        "cantidadOriginal": 90,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "cen_022",
      "nombreOriginal": "Pastel de calabacín, claras y atún al horno",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "calabacin",
          "nombre": "Calabacín rallado",
          "gramos": 180
        },
        {
          "id": "clara-huevo",
          "nombre": "Claras de huevo",
          "gramos": 160
        },
        {
          "id": "atun-natural",
          "nombre": "Atún al natural",
          "gramos": 90
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 5
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "cen_023",
    "nombre": "Brochetas de pollo y pimientos a la parrilla con ensalada de pepino",
    "descripcion": "Brochetas de pollo y pimientos a la parrilla con ensalada de pepino. Preparación: Montar brochetas alternando pollo y pimientos, asar y servir con pepino.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Montar brochetas alternando pollo y pimientos, asar y servir con pepino."
    ],
    "tipoComida": [
      "cena"
    ],
    "categorias": [
      "cena"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pollo-pechuga",
        "nombre": "Pechuga de pollo dados",
        "gramos": 170,
        "unidadOriginal": "g",
        "cantidadOriginal": 170,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pimiento",
        "nombre": "Pimientos e hinojo",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-pepino",
        "nombre": "Pepino ensalada",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 8,
        "unidadOriginal": "g",
        "cantidadOriginal": 8,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "cen_023",
      "nombreOriginal": "Brochetas de pollo y pimientos a la parrilla con ensalada de pepino",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pollo-pechuga",
          "nombre": "Pechuga de pollo dados",
          "gramos": 170
        },
        {
          "id": "pimiento",
          "nombre": "Pimientos e hinojo",
          "gramos": 120
        },
        {
          "id": "usda-pepino",
          "nombre": "Pepino ensalada",
          "gramos": 100
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 8
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "cen_024",
    "nombre": "Lomo de lubina a la espalda con ajos dorados y vinagre de manzana",
    "descripcion": "Lomo de lubina a la espalda con ajos dorados y vinagre de manzana. Preparación: Hacer la lubina a la plancha por la piel, verter refrito suave de ajo y vinagre.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Hacer la lubina a la plancha por la piel, verter refrito suave de ajo y vinagre."
    ],
    "tipoComida": [
      "cena"
    ],
    "categorias": [
      "cena"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "merluza",
        "nombre": "Lomo de lubina",
        "gramos": 190,
        "unidadOriginal": "g",
        "cantidadOriginal": 190,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-ajo",
        "nombre": "Dientes de ajo",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "manzana",
        "nombre": "Vinagre de manzana",
        "gramos": 10,
        "unidadOriginal": "ml",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "cen_024",
      "nombreOriginal": "Lomo de lubina a la espalda con ajos dorados y vinagre de manzana",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "merluza",
          "nombre": "Lomo de lubina",
          "gramos": 190
        },
        {
          "id": "usda-ajo",
          "nombre": "Dientes de ajo",
          "gramos": 10
        },
        {
          "id": "manzana",
          "nombre": "Vinagre de manzana",
          "gramos": 10
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 10
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "cen_025",
    "nombre": "Crema de espárragos trigueros y espinacas con pechuga de pavo",
    "descripcion": "Crema de espárragos trigueros y espinacas con pechuga de pavo. Preparación: Cocer y triturar los vegetales con queso light. Servir con dados de pavo.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cocer y triturar los vegetales con queso light.",
      "Servir con dados de pavo."
    ],
    "tipoComida": [
      "cena"
    ],
    "categorias": [
      "cena"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "usda-n-esparrago-crudo",
        "nombre": "Espárragos trigueros",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "espinacas",
        "nombre": "Espinacas",
        "gramos": 220,
        "unidadOriginal": "g",
        "cantidadOriginal": 220,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pavo-pechuga",
        "nombre": "Pechuga de pavo dados",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "queso-curado",
        "nombre": "Queso fresco light",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "cen_025",
      "nombreOriginal": "Crema de espárragos trigueros y espinacas con pechuga de pavo",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "usda-n-esparrago-crudo",
          "nombre": "Espárragos trigueros",
          "gramos": 50
        },
        {
          "id": "espinacas",
          "nombre": "Espinacas",
          "gramos": 220
        },
        {
          "id": "pavo-pechuga",
          "nombre": "Pechuga de pavo dados",
          "gramos": 100
        },
        {
          "id": "queso-curado",
          "nombre": "Queso fresco light",
          "gramos": 40
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "cen_026",
    "nombre": "Hamburguesas de pavo y calabacín con ensalada de canónigos y tomate",
    "descripcion": "Hamburguesas de pavo y calabacín con ensalada de canónigos y tomate. Preparación: Formar las hamburguesas e incorporarle calabacín rallado. Dorar a la plancha.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Formar las hamburguesas e incorporarle calabacín rallado.",
      "Dorar a la plancha."
    ],
    "tipoComida": [
      "cena"
    ],
    "categorias": [
      "cena"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pavo-pechuga",
        "nombre": "Pavo picado con calabacín",
        "gramos": 170,
        "unidadOriginal": "g",
        "cantidadOriginal": 170,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "lechuga",
        "nombre": "Canónigos",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "tomate",
        "nombre": "Tomate",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "cen_026",
      "nombreOriginal": "Hamburguesas de pavo y calabacín con ensalada de canónigos y tomate",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pavo-pechuga",
          "nombre": "Pavo picado con calabacín",
          "gramos": 170
        },
        {
          "id": "lechuga",
          "nombre": "Canónigos",
          "gramos": 5
        },
        {
          "id": "tomate",
          "nombre": "Tomate",
          "gramos": 120
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 5
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "cen_027",
    "nombre": "Sopa miso fit con tofu, algas wakame y setas shiitake",
    "descripcion": "Sopa miso fit con tofu, algas wakame y setas shiitake. Preparación: Disolver pasta miso en caldo caliente sin hervir, añadir tofu, wakame y setas.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Disolver pasta miso en caldo caliente sin hervir, añadir tofu, wakame y setas."
    ],
    "tipoComida": [
      "cena"
    ],
    "categorias": [
      "cena"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "off-salsa-soja",
        "nombre": "Caldo miso",
        "gramos": 250,
        "unidadOriginal": "ml",
        "cantidadOriginal": 250,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "tofu",
        "nombre": "Tofu en cubos",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "espinacas",
        "nombre": "Alga wakame rehidratada",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "champinones",
        "nombre": "Setas shiitake",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "cen_027",
      "nombreOriginal": "Sopa miso fit con tofu, algas wakame y setas shiitake",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "off-salsa-soja",
          "nombre": "Caldo miso",
          "gramos": 250
        },
        {
          "id": "tofu",
          "nombre": "Tofu en cubos",
          "gramos": 120
        },
        {
          "id": "espinacas",
          "nombre": "Alga wakame rehidratada",
          "gramos": 15
        },
        {
          "id": "champinones",
          "nombre": "Setas shiitake",
          "gramos": 60
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "cen_028",
    "nombre": "Pescada/Pescadilla al vapor con brócoli y toque de limón",
    "descripcion": "Pescada/Pescadilla al vapor con brócoli y toque de limón. Preparación: Cocer pescadilla y brócoli al vapor durante 10 minutos. Aliñar con limón y AOVE.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cocer pescadilla y brócoli al vapor durante 10 minutos.",
      "Aliñar con limón y AOVE."
    ],
    "tipoComida": [
      "cena"
    ],
    "categorias": [
      "cena"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "merluza",
        "nombre": "Pescadilla fresca",
        "gramos": 180,
        "unidadOriginal": "g",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "brocoli",
        "nombre": "Brócoli",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "naranja",
        "nombre": "Zumo de limón",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "cen_028",
      "nombreOriginal": "Pescada/Pescadilla al vapor con brócoli y toque de limón",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "merluza",
          "nombre": "Pescadilla fresca",
          "gramos": 180
        },
        {
          "id": "brocoli",
          "nombre": "Brócoli",
          "gramos": 150
        },
        {
          "id": "naranja",
          "nombre": "Zumo de limón",
          "gramos": 10
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 5
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "cen_029",
    "nombre": "Pechuga de pollo marinada en yogur y hierbas con ensalada de pimientos",
    "descripcion": "Pechuga de pollo marinada en yogur y hierbas con ensalada de pimientos. Preparación: Marinar pollo en yogur y especias 2 horas, dorar a la plancha y servir con pimientos.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Marinar pollo en yogur y especias 2 horas, dorar a la plancha y servir con pimientos."
    ],
    "tipoComida": [
      "cena"
    ],
    "categorias": [
      "cena"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pollo-pechuga",
        "nombre": "Pechuga de pollo",
        "gramos": 170,
        "unidadOriginal": "g",
        "cantidadOriginal": 170,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "yogur-natural",
        "nombre": "Yogur natural desnatado",
        "gramos": 50,
        "unidadOriginal": "g",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pimiento",
        "nombre": "Pimientos asados",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "cen_029",
      "nombreOriginal": "Pechuga de pollo marinada en yogur y hierbas con ensalada de pimientos",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pollo-pechuga",
          "nombre": "Pechuga de pollo",
          "gramos": 170
        },
        {
          "id": "yogur-natural",
          "nombre": "Yogur natural desnatado",
          "gramos": 50
        },
        {
          "id": "pimiento",
          "nombre": "Pimientos asados",
          "gramos": 100
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 5
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "cen_030",
    "nombre": "Huevos escalfados sobre cama de champiñones al ajillo y alcachofas",
    "descripcion": "Huevos escalfados sobre cama de champiñones al ajillo y alcachofas. Preparación: Saltear champiñones y alcachofas con ajo. Colocar los huevos escalfados encima.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Saltear champiñones y alcachofas con ajo.",
      "Colocar los huevos escalfados encima."
    ],
    "tipoComida": [
      "cena"
    ],
    "categorias": [
      "cena"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "huevo",
        "nombre": "Huevos enteros",
        "gramos": 110,
        "unidadOriginal": "g",
        "cantidadOriginal": 110,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "champinones",
        "nombre": "Champiñones",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "calabacin",
        "nombre": "Corazones de alcachofa",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Aove",
        "gramos": 8,
        "unidadOriginal": "g",
        "cantidadOriginal": 8,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "cen_030",
      "nombreOriginal": "Huevos escalfados sobre cama de champiñones al ajillo y alcachofas",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "huevo",
          "nombre": "Huevos enteros",
          "gramos": 110
        },
        {
          "id": "champinones",
          "nombre": "Champiñones",
          "gramos": 100
        },
        {
          "id": "calabacin",
          "nombre": "Corazones de alcachofa",
          "gramos": 100
        },
        {
          "id": "aceite-oliva",
          "nombre": "Aove",
          "gramos": 8
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_des_001",
    "nombre": "Mousse proteica de cacao puro y aguacate",
    "descripcion": "Mousse proteica de cacao puro y aguacate. Preparación: Triturar el aguacate con el cacao, la proteína, la leche y edulcorante hasta obtener una textura suave.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Triturar el aguacate con el cacao, la proteína, la leche y edulcorante hasta obtener una textura suave."
    ],
    "tipoComida": [
      "snack",
      "cena"
    ],
    "categorias": [
      "postres_saludables"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "aguacate",
        "nombre": "Aguacate maduro",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "chocolate-85",
        "nombre": "Cacao puro en polvo",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "whey",
        "nombre": "Proteína whey chocolate",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "leche-desnatada",
        "nombre": "Leche vegetal",
        "gramos": 50,
        "unidadOriginal": "ml",
        "cantidadOriginal": 50,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Eritritol",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_des_001",
      "nombreOriginal": "Mousse proteica de cacao puro y aguacate",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "aguacate",
          "nombre": "Aguacate maduro",
          "gramos": 60
        },
        {
          "id": "chocolate-85",
          "nombre": "Cacao puro en polvo",
          "gramos": 15
        },
        {
          "id": "whey",
          "nombre": "Proteína whey chocolate",
          "gramos": 15
        },
        {
          "id": "leche-desnatada",
          "nombre": "Leche vegetal",
          "gramos": 50
        },
        {
          "id": "usda-azucar",
          "nombre": "Eritritol",
          "gramos": 1
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_des_002",
    "nombre": "Brownie fit de judías negras (frijoles) y cacao",
    "descripcion": "Brownie fit de judías negras (frijoles) y cacao. Preparación: Triturar todos los ingredientes, verter en molde y hornear a 180°C durante 20 minutos.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Triturar todos los ingredientes, verter en molde y hornear a 180°C durante 20 minutos."
    ],
    "tipoComida": [
      "snack",
      "cena"
    ],
    "categorias": [
      "postres_saludables"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "alubias",
        "nombre": "Frijoles negros cocidos",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "alubias",
        "nombre": "Lavados",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "chocolate-85",
        "nombre": "Cacao puro",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "clara-huevo",
        "nombre": "Claras",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Eritritol",
        "gramos": 30,
        "unidadOriginal": "g",
        "cantidadOriginal": 30,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Levadura",
        "gramos": 3,
        "unidadOriginal": "g",
        "cantidadOriginal": 3,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_des_002",
      "nombreOriginal": "Brownie fit de judías negras (frijoles) y cacao",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "alubias",
          "nombre": "Frijoles negros cocidos",
          "gramos": 100
        },
        {
          "id": "alubias",
          "nombre": "Lavados",
          "gramos": 100
        },
        {
          "id": "chocolate-85",
          "nombre": "Cacao puro",
          "gramos": 20
        },
        {
          "id": "clara-huevo",
          "nombre": "Claras",
          "gramos": 80
        },
        {
          "id": "usda-azucar",
          "nombre": "Eritritol",
          "gramos": 30
        },
        {
          "id": "usda-azucar",
          "nombre": "Levadura",
          "gramos": 3
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_des_003",
    "nombre": "Cheesecake fit en vaso con base de avena y frutos rojos",
    "descripcion": "Cheesecake fit en vaso con base de avena y frutos rojos. Preparación: Colocar la avena de base, mezclar queso batido con proteína y cubrir con mermelada.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Colocar la avena de base, mezclar queso batido con proteína y cubrir con mermelada."
    ],
    "tipoComida": [
      "snack",
      "cena"
    ],
    "categorias": [
      "postres_saludables"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "queso-batido",
        "nombre": "Queso fresco batido 0%",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Proteína vainilla",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "avena",
        "nombre": "Avena tostada",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "arandanos",
        "nombre": "Mermelada de frutos rojos 0%",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_des_003",
      "nombreOriginal": "Cheesecake fit en vaso con base de avena y frutos rojos",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "queso-batido",
          "nombre": "Queso fresco batido 0%",
          "gramos": 120
        },
        {
          "id": "usda-azucar",
          "nombre": "Proteína vainilla",
          "gramos": 10
        },
        {
          "id": "avena",
          "nombre": "Avena tostada",
          "gramos": 20
        },
        {
          "id": "arandanos",
          "nombre": "Mermelada de frutos rojos 0%",
          "gramos": 20
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_des_004",
    "nombre": "Helado fit proteico de plátano congelado y crema de cacahuete",
    "descripcion": "Helado fit proteico de plátano congelado y crema de cacahuete. Preparación: Procesar el plátano congelado con la proteína y crema de cacahuete hasta lograr textura soft-serve.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Procesar el plátano congelado con la proteína y crema de cacahuete hasta lograr textura soft-serve."
    ],
    "tipoComida": [
      "snack",
      "cena"
    ],
    "categorias": [
      "postres_saludables"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "platano",
        "nombre": "Plátano congelado en rodajas",
        "gramos": 110,
        "unidadOriginal": "g",
        "cantidadOriginal": 110,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "whey",
        "nombre": "Proteína isolada",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "crema-cacahuete",
        "nombre": "Crema de cacahuete",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "leche-desnatada",
        "nombre": "Un chorrito de leche",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_des_004",
      "nombreOriginal": "Helado fit proteico de plátano congelado y crema de cacahuete",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "platano",
          "nombre": "Plátano congelado en rodajas",
          "gramos": 110
        },
        {
          "id": "whey",
          "nombre": "Proteína isolada",
          "gramos": 15
        },
        {
          "id": "crema-cacahuete",
          "nombre": "Crema de cacahuete",
          "gramos": 10
        },
        {
          "id": "leche-desnatada",
          "nombre": "Un chorrito de leche",
          "gramos": 5
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_des_005",
    "nombre": "Flan proteico de claras, leche desnatada y vainilla",
    "descripcion": "Flan proteico de claras, leche desnatada y vainilla. Preparación: Batir las claras con leche, vainilla y edulcorante. Cocinar al baño María 25 min.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Batir las claras con leche, vainilla y edulcorante.",
      "Cocinar al baño María 25 min."
    ],
    "tipoComida": [
      "snack",
      "cena"
    ],
    "categorias": [
      "postres_saludables"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "clara-huevo",
        "nombre": "Claras de huevo",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "leche-desnatada",
        "nombre": "Leche desnatada",
        "gramos": 100,
        "unidadOriginal": "ml",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Esencia de vainilla",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Eritritol",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_des_005",
      "nombreOriginal": "Flan proteico de claras, leche desnatada y vainilla",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "clara-huevo",
          "nombre": "Claras de huevo",
          "gramos": 150
        },
        {
          "id": "leche-desnatada",
          "nombre": "Leche desnatada",
          "gramos": 100
        },
        {
          "id": "usda-azucar",
          "nombre": "Esencia de vainilla",
          "gramos": 1
        },
        {
          "id": "usda-azucar",
          "nombre": "Eritritol",
          "gramos": 20
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_des_006",
    "nombre": "Tarta de manzana fit con base de yogur y avena",
    "descripcion": "Tarta de manzana fit con base de yogur y avena. Preparación: Mezclar la masa, cubrir con las láminas de manzana y hornear a 180°C por 30 minutos.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar la masa, cubrir con las láminas de manzana y hornear a 180°C por 30 minutos."
    ],
    "tipoComida": [
      "snack",
      "cena"
    ],
    "categorias": [
      "postres_saludables"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "manzana",
        "nombre": "Manzana en láminas",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "yogur-natural",
        "nombre": "Yogur natural desnatado",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "avena",
        "nombre": "Avena molida",
        "gramos": 25,
        "unidadOriginal": "g",
        "cantidadOriginal": 25,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "huevo",
        "nombre": "Huevo",
        "gramos": 55,
        "unidadOriginal": "g",
        "cantidadOriginal": 55,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-pimenton",
        "nombre": "Canela",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_des_006",
      "nombreOriginal": "Tarta de manzana fit con base de yogur y avena",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "manzana",
          "nombre": "Manzana en láminas",
          "gramos": 120
        },
        {
          "id": "yogur-natural",
          "nombre": "Yogur natural desnatado",
          "gramos": 80
        },
        {
          "id": "avena",
          "nombre": "Avena molida",
          "gramos": 25
        },
        {
          "id": "huevo",
          "nombre": "Huevo",
          "gramos": 55
        },
        {
          "id": "off-pimenton",
          "nombre": "Canela",
          "gramos": 1
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_des_007",
    "nombre": "Trufas proteicas de avena, cacao y mantequilla de almendras",
    "descripcion": "Trufas proteicas de avena, cacao y mantequilla de almendras. Preparación: Mezclar ingredientes con un chorrito de agua, formar bolitas y rebozar en cacao.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar ingredientes con un chorrito de agua, formar bolitas y rebozar en cacao."
    ],
    "tipoComida": [
      "snack",
      "cena"
    ],
    "categorias": [
      "postres_saludables"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "avena",
        "nombre": "Avena",
        "gramos": 25,
        "unidadOriginal": "g",
        "cantidadOriginal": 25,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "chocolate-85",
        "nombre": "Proteína de chocolate",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "almendras",
        "nombre": "Crema de almendra",
        "gramos": 12,
        "unidadOriginal": "g",
        "cantidadOriginal": 12,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "chocolate-85",
        "nombre": "Cacao para rebozar",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_des_007",
      "nombreOriginal": "Trufas proteicas de avena, cacao y mantequilla de almendras",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "avena",
          "nombre": "Avena",
          "gramos": 25
        },
        {
          "id": "chocolate-85",
          "nombre": "Proteína de chocolate",
          "gramos": 15
        },
        {
          "id": "almendras",
          "nombre": "Crema de almendra",
          "gramos": 12
        },
        {
          "id": "chocolate-85",
          "nombre": "Cacao para rebozar",
          "gramos": 1
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_des_008",
    "nombre": "Panacotta fit de kéfir y mermelada de mango 0%",
    "descripcion": "Panacotta fit de kéfir y mermelada de mango 0%. Preparación: Hidratar gelatina, disolver en un poco de kéfir caliente, mezclar con el resto y cuajar.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Hidratar gelatina, disolver en un poco de kéfir caliente, mezclar con el resto y cuajar."
    ],
    "tipoComida": [
      "snack",
      "cena"
    ],
    "categorias": [
      "postres_saludables"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "yogur-natural",
        "nombre": "Kéfir",
        "gramos": 150,
        "unidadOriginal": "ml",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Gelatina en láminas",
        "gramos": 110,
        "unidadOriginal": "g",
        "cantidadOriginal": 110,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "pina",
        "nombre": "Mermelada de mango 0%",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Eritritol",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_des_008",
      "nombreOriginal": "Panacotta fit de kéfir y mermelada de mango 0%",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "yogur-natural",
          "nombre": "Kéfir",
          "gramos": 150
        },
        {
          "id": "usda-azucar",
          "nombre": "Gelatina en láminas",
          "gramos": 110
        },
        {
          "id": "pina",
          "nombre": "Mermelada de mango 0%",
          "gramos": 20
        },
        {
          "id": "usda-azucar",
          "nombre": "Eritritol",
          "gramos": 1
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_des_009",
    "nombre": "Crumble fit de manzana y canela con avena crujiente",
    "descripcion": "Crumble fit de manzana y canela con avena crujiente. Preparación: Saltear manzana con canela, cubrir con la avena mezclada con crema de maní y hornear 10 min.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Saltear manzana con canela, cubrir con la avena mezclada con crema de maní y hornear 10 min."
    ],
    "tipoComida": [
      "snack",
      "cena"
    ],
    "categorias": [
      "postres_saludables"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "manzana",
        "nombre": "Manzana en cubos",
        "gramos": 130,
        "unidadOriginal": "g",
        "cantidadOriginal": 130,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "avena",
        "nombre": "Avena en hojuelas",
        "gramos": 25,
        "unidadOriginal": "g",
        "cantidadOriginal": 25,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "aceite-oliva",
        "nombre": "Mantequilla de maní",
        "gramos": 8,
        "unidadOriginal": "g",
        "cantidadOriginal": 8,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-pimenton",
        "nombre": "Canela",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Eritritol",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_des_009",
      "nombreOriginal": "Crumble fit de manzana y canela con avena crujiente",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "manzana",
          "nombre": "Manzana en cubos",
          "gramos": 130
        },
        {
          "id": "avena",
          "nombre": "Avena en hojuelas",
          "gramos": 25
        },
        {
          "id": "aceite-oliva",
          "nombre": "Mantequilla de maní",
          "gramos": 8
        },
        {
          "id": "off-pimenton",
          "nombre": "Canela",
          "gramos": 1
        },
        {
          "id": "usda-azucar",
          "nombre": "Eritritol",
          "gramos": 1
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_des_010",
    "nombre": "Galletas fit de avena, chispas de chocolate negro y claras",
    "descripcion": "Galletas fit de avena, chispas de chocolate negro y claras. Preparación: Mezclar la masa, formar galletas en bandeja y hornear a 180°C por 12 minutos.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar la masa, formar galletas en bandeja y hornear a 180°C por 12 minutos."
    ],
    "tipoComida": [
      "snack",
      "cena"
    ],
    "categorias": [
      "postres_saludables"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "avena",
        "nombre": "Avena",
        "gramos": 30,
        "unidadOriginal": "g",
        "cantidadOriginal": 30,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "clara-huevo",
        "nombre": "Claras",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "chocolate-85",
        "nombre": "Chispas chocolate 85%",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Eritritol",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_des_010",
      "nombreOriginal": "Galletas fit de avena, chispas de chocolate negro y claras",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "avena",
          "nombre": "Avena",
          "gramos": 30
        },
        {
          "id": "clara-huevo",
          "nombre": "Claras",
          "gramos": 40
        },
        {
          "id": "chocolate-85",
          "nombre": "Chispas chocolate 85%",
          "gramos": 10
        },
        {
          "id": "usda-azucar",
          "nombre": "Eritritol",
          "gramos": 1
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_des_011",
    "nombre": "Natillas proteicas de vainilla y canela",
    "descripcion": "Natillas proteicas de vainilla y canela. Preparación: Calentar leche con maizena y yema sin hervir, retirar, mezclar proteína y enfriar.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Calentar leche con maizena y yema sin hervir, retirar, mezclar proteína y enfriar."
    ],
    "tipoComida": [
      "snack",
      "cena"
    ],
    "categorias": [
      "postres_saludables"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "leche-desnatada",
        "nombre": "Leche desnatada",
        "gramos": 180,
        "unidadOriginal": "ml",
        "cantidadOriginal": 180,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "whey",
        "nombre": "Proteína isolada vainilla",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "maiz",
        "nombre": "Maizena",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "huevo",
        "nombre": "Yema de huevo",
        "gramos": 55,
        "unidadOriginal": "g",
        "cantidadOriginal": 55,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-pimenton",
        "nombre": "Canela",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_des_011",
      "nombreOriginal": "Natillas proteicas de vainilla y canela",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "leche-desnatada",
          "nombre": "Leche desnatada",
          "gramos": 180
        },
        {
          "id": "whey",
          "nombre": "Proteína isolada vainilla",
          "gramos": 20
        },
        {
          "id": "maiz",
          "nombre": "Maizena",
          "gramos": 5
        },
        {
          "id": "huevo",
          "nombre": "Yema de huevo",
          "gramos": 55
        },
        {
          "id": "off-pimenton",
          "nombre": "Canela",
          "gramos": 1
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_des_012",
    "nombre": "Mousse de fresas fit con queso batido y clara a punto de nieve",
    "descripcion": "Mousse de fresas fit con queso batido y clara a punto de nieve. Preparación: Mezclar fresas con queso batido e incorporar delicadamente la clara montada.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar fresas con queso batido e incorporar delicadamente la clara montada."
    ],
    "tipoComida": [
      "snack",
      "cena"
    ],
    "categorias": [
      "postres_saludables"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "fresas",
        "nombre": "Fresas trituradas",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "queso-batido",
        "nombre": "Queso fresco batido 0%",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "clara-huevo",
        "nombre": "Clara a punto de nieve",
        "gramos": 55,
        "unidadOriginal": "g",
        "cantidadOriginal": 55,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Eritritol",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_des_012",
      "nombreOriginal": "Mousse de fresas fit con queso batido y clara a punto de nieve",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "fresas",
          "nombre": "Fresas trituradas",
          "gramos": 100
        },
        {
          "id": "queso-batido",
          "nombre": "Queso fresco batido 0%",
          "gramos": 80
        },
        {
          "id": "clara-huevo",
          "nombre": "Clara a punto de nieve",
          "gramos": 55
        },
        {
          "id": "usda-azucar",
          "nombre": "Eritritol",
          "gramos": 1
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_des_013",
    "nombre": "Pudding de chía, cacao puro y leche de avellanas",
    "descripcion": "Pudding de chía, cacao puro y leche de avellanas. Preparación: Hidratar chía y cacao en la leche durante mínimo 3 horas en refrigeración.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Hidratar chía y cacao en la leche durante mínimo 3 horas en refrigeración."
    ],
    "tipoComida": [
      "snack",
      "cena"
    ],
    "categorias": [
      "postres_saludables"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "semillas-chia",
        "nombre": "Semillas de chía",
        "gramos": 22,
        "unidadOriginal": "g",
        "cantidadOriginal": 22,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "chocolate-85",
        "nombre": "Cacao en polvo",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "leche-desnatada",
        "nombre": "Leche de avellana sin azúcar",
        "gramos": 150,
        "unidadOriginal": "ml",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Stevia",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_des_013",
      "nombreOriginal": "Pudding de chía, cacao puro y leche de avellanas",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "semillas-chia",
          "nombre": "Semillas de chía",
          "gramos": 22
        },
        {
          "id": "chocolate-85",
          "nombre": "Cacao en polvo",
          "gramos": 10
        },
        {
          "id": "leche-desnatada",
          "nombre": "Leche de avellana sin azúcar",
          "gramos": 150
        },
        {
          "id": "usda-azucar",
          "nombre": "Stevia",
          "gramos": 1
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_des_014",
    "nombre": "Donuts fit de calabaza, avena y especias chai",
    "descripcion": "Donuts fit de calabaza, avena y especias chai. Preparación: Mezclar ingredientes, verter en moldes de donut y hornear 15 minutos.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar ingredientes, verter en moldes de donut y hornear 15 minutos."
    ],
    "tipoComida": [
      "snack",
      "cena"
    ],
    "categorias": [
      "postres_saludables"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "batata",
        "nombre": "Puré de calabaza",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "avena",
        "nombre": "Harina de avena",
        "gramos": 30,
        "unidadOriginal": "g",
        "cantidadOriginal": 30,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "huevo",
        "nombre": "Huevo",
        "gramos": 55,
        "unidadOriginal": "g",
        "cantidadOriginal": 55,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Especias chai",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Levadura",
        "gramos": 3,
        "unidadOriginal": "g",
        "cantidadOriginal": 3,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_des_014",
      "nombreOriginal": "Donuts fit de calabaza, avena y especias chai",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "batata",
          "nombre": "Puré de calabaza",
          "gramos": 80
        },
        {
          "id": "avena",
          "nombre": "Harina de avena",
          "gramos": 30
        },
        {
          "id": "huevo",
          "nombre": "Huevo",
          "gramos": 55
        },
        {
          "id": "usda-azucar",
          "nombre": "Especias chai",
          "gramos": 1
        },
        {
          "id": "usda-azucar",
          "nombre": "Levadura",
          "gramos": 3
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_des_015",
    "nombre": "Tarta de queso fit tipo San Sebastián (Baked Cheesecake)",
    "descripcion": "Tarta de queso fit tipo San Sebastián (Baked Cheesecake). Preparación: Batir todos los ingredientes, verter en molde con papel vegetal y hornear 30 min a 200°C.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Batir todos los ingredientes, verter en molde con papel vegetal y hornear 30 min a 200°C."
    ],
    "tipoComida": [
      "snack",
      "cena"
    ],
    "categorias": [
      "postres_saludables"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "queso-curado",
        "nombre": "Queso cream cheese light",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "queso-batido",
        "nombre": "Queso batido 0%",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "huevo",
        "nombre": "Huevos",
        "gramos": 110,
        "unidadOriginal": "g",
        "cantidadOriginal": 110,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Eritritol",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_des_015",
      "nombreOriginal": "Tarta de queso fit tipo San Sebastián (Baked Cheesecake)",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "queso-curado",
          "nombre": "Queso cream cheese light",
          "gramos": 100
        },
        {
          "id": "queso-batido",
          "nombre": "Queso batido 0%",
          "gramos": 100
        },
        {
          "id": "huevo",
          "nombre": "Huevos",
          "gramos": 110
        },
        {
          "id": "usda-azucar",
          "nombre": "Eritritol",
          "gramos": 40
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_des_016",
    "nombre": "Helado fit de frutos rojos y yogur griego",
    "descripcion": "Helado fit de frutos rojos y yogur griego. Preparación: Procesar los frutos rojos congelados junto al yogur en batidora potente.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Procesar los frutos rojos congelados junto al yogur en batidora potente."
    ],
    "tipoComida": [
      "snack",
      "cena"
    ],
    "categorias": [
      "postres_saludables"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "arandanos",
        "nombre": "Frutos rojos congelados",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "yogur-griego",
        "nombre": "Yogur griego 0%",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Eritritol",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_des_016",
      "nombreOriginal": "Helado fit de frutos rojos y yogur griego",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "arandanos",
          "nombre": "Frutos rojos congelados",
          "gramos": 120
        },
        {
          "id": "yogur-griego",
          "nombre": "Yogur griego 0%",
          "gramos": 100
        },
        {
          "id": "usda-azucar",
          "nombre": "Eritritol",
          "gramos": 15
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_des_017",
    "nombre": "Bizcocho proteico en taza (Mug Cake) de chocolate fit",
    "descripcion": "Bizcocho proteico en taza (Mug Cake) de chocolate fit. Preparación: Mezclar en taza y cocinar en microondas durante 80 segundos.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar en taza y cocinar en microondas durante 80 segundos."
    ],
    "tipoComida": [
      "snack",
      "cena"
    ],
    "categorias": [
      "postres_saludables"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "whey",
        "nombre": "Proteína en polvo",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "avena",
        "nombre": "Harina de avena",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "clara-huevo",
        "nombre": "Claras",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "leche-desnatada",
        "nombre": "Leche",
        "gramos": 30,
        "unidadOriginal": "ml",
        "cantidadOriginal": 30,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Levadura",
        "gramos": 2,
        "unidadOriginal": "g",
        "cantidadOriginal": 2,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_des_017",
      "nombreOriginal": "Bizcocho proteico en taza (Mug Cake) de chocolate fit",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "whey",
          "nombre": "Proteína en polvo",
          "gramos": 20
        },
        {
          "id": "avena",
          "nombre": "Harina de avena",
          "gramos": 20
        },
        {
          "id": "clara-huevo",
          "nombre": "Claras",
          "gramos": 60
        },
        {
          "id": "leche-desnatada",
          "nombre": "Leche",
          "gramos": 30
        },
        {
          "id": "usda-azucar",
          "nombre": "Levadura",
          "gramos": 2
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_des_018",
    "nombre": "Barritas heladas de yogur, miel y arándanos",
    "descripcion": "Barritas heladas de yogur, miel y arándanos. Preparación: Extender yogur con miel en bandeja, colocar arándanos, congelar y cortar en barritas.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Extender yogur con miel en bandeja, colocar arándanos, congelar y cortar en barritas."
    ],
    "tipoComida": [
      "snack",
      "cena"
    ],
    "categorias": [
      "postres_saludables"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "yogur-griego",
        "nombre": "Yogur griego 0%",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "miel",
        "nombre": "Miel",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "arandanos",
        "nombre": "Arándanos frescos",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_des_018",
      "nombreOriginal": "Barritas heladas de yogur, miel y arándanos",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "yogur-griego",
          "nombre": "Yogur griego 0%",
          "gramos": 150
        },
        {
          "id": "miel",
          "nombre": "Miel",
          "gramos": 10
        },
        {
          "id": "arandanos",
          "nombre": "Arándanos frescos",
          "gramos": 40
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_des_019",
    "nombre": "Crepes fit de avena rellenas de crema de cacahuete y cacao",
    "descripcion": "Crepes fit de avena rellenas de crema de cacahuete y cacao. Preparación: Hacer las crepes finas y rellenar con la crema de cacahuete disuelta con cacao y agua.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Hacer las crepes finas y rellenar con la crema de cacahuete disuelta con cacao y agua."
    ],
    "tipoComida": [
      "snack",
      "cena"
    ],
    "categorias": [
      "postres_saludables"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "avena",
        "nombre": "Harina de avena",
        "gramos": 30,
        "unidadOriginal": "g",
        "cantidadOriginal": 30,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "clara-huevo",
        "nombre": "Claras",
        "gramos": 100,
        "unidadOriginal": "g",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "chocolate-85",
        "nombre": "Cacao desgrasado",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "crema-cacahuete",
        "nombre": "Crema de cacahuete",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_des_019",
      "nombreOriginal": "Crepes fit de avena rellenas de crema de cacahuete y cacao",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "avena",
          "nombre": "Harina de avena",
          "gramos": 30
        },
        {
          "id": "clara-huevo",
          "nombre": "Claras",
          "gramos": 100
        },
        {
          "id": "chocolate-85",
          "nombre": "Cacao desgrasado",
          "gramos": 1
        },
        {
          "id": "crema-cacahuete",
          "nombre": "Crema de cacahuete",
          "gramos": 15
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_des_020",
    "nombre": "Tartaleta fit de lima (Key Lime Pie) individual",
    "descripcion": "Tartaleta fit de lima (Key Lime Pie) individual. Preparación: Montar la base de galleta y cubrir con la mezcla cremosa de lima refrigerada.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Montar la base de galleta y cubrir con la mezcla cremosa de lima refrigerada."
    ],
    "tipoComida": [
      "snack",
      "cena"
    ],
    "categorias": [
      "postres_saludables"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "avena",
        "nombre": "Base: galleta integral molida",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "queso-batido",
        "nombre": "Relleno: queso batido (100g) + zumo de lima (20ml) + proteína",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_des_020",
      "nombreOriginal": "Tartaleta fit de lima (Key Lime Pie) individual",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "avena",
          "nombre": "Base: galleta integral molida",
          "gramos": 15
        },
        {
          "id": "queso-batido",
          "nombre": "Relleno: queso batido (100g) + zumo de lima (20ml) + proteína",
          "gramos": 10
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_des_021",
    "nombre": "Peras al vino tinto fit con especias (Canela y anís estrellado)",
    "descripcion": "Peras al vino tinto fit con especias (Canela y anís estrellado). Preparación: Cocer la pera pelada en el vino tinto con las especias y edulcorante 25 minutos.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cocer la pera pelada en el vino tinto con las especias y edulcorante 25 minutos."
    ],
    "tipoComida": [
      "snack",
      "cena"
    ],
    "categorias": [
      "postres_saludables"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pina",
        "nombre": "Pera",
        "gramos": 55,
        "unidadOriginal": "g",
        "cantidadOriginal": 55,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-agua",
        "nombre": "Vino tinto",
        "gramos": 100,
        "unidadOriginal": "ml",
        "cantidadOriginal": 100,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Anís estrellado",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-pimenton",
        "nombre": "Canela",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Eritritol",
        "gramos": 25,
        "unidadOriginal": "g",
        "cantidadOriginal": 25,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_des_021",
      "nombreOriginal": "Peras al vino tinto fit con especias (Canela y anís estrellado)",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pina",
          "nombre": "Pera",
          "gramos": 55
        },
        {
          "id": "off-agua",
          "nombre": "Vino tinto",
          "gramos": 100
        },
        {
          "id": "usda-azucar",
          "nombre": "Anís estrellado",
          "gramos": 1
        },
        {
          "id": "off-pimenton",
          "nombre": "Canela",
          "gramos": 1
        },
        {
          "id": "usda-azucar",
          "nombre": "Eritritol",
          "gramos": 25
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_des_022",
    "nombre": "Tarta mousse de limón fit sin horno",
    "descripcion": "Tarta mousse de limón fit sin horno. Preparación: Disolver gelatina en zumo de limón caliente, mezclar con queso batido y enfriar.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Disolver gelatina en zumo de limón caliente, mezclar con queso batido y enfriar."
    ],
    "tipoComida": [
      "snack",
      "cena"
    ],
    "categorias": [
      "postres_saludables"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "naranja",
        "nombre": "Zumo de limón",
        "gramos": 30,
        "unidadOriginal": "ml",
        "cantidadOriginal": 30,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "queso-batido",
        "nombre": "Queso batido 0%",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Gelatina en láminas",
        "gramos": 3,
        "unidadOriginal": "g",
        "cantidadOriginal": 3,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Eritritol",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_des_022",
      "nombreOriginal": "Tarta mousse de limón fit sin horno",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "naranja",
          "nombre": "Zumo de limón",
          "gramos": 30
        },
        {
          "id": "queso-batido",
          "nombre": "Queso batido 0%",
          "gramos": 120
        },
        {
          "id": "usda-azucar",
          "nombre": "Gelatina en láminas",
          "gramos": 3
        },
        {
          "id": "usda-azucar",
          "nombre": "Eritritol",
          "gramos": 1
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_des_023",
    "nombre": "Coulant fit de chocolate con corazón fundido",
    "descripcion": "Coulant fit de chocolate con corazón fundido. Preparación: Mezclar la masa, colocar la onza en el centro y hornear 8 minutos a 190°C.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar la masa, colocar la onza en el centro y hornear 8 minutos a 190°C."
    ],
    "tipoComida": [
      "snack",
      "cena"
    ],
    "categorias": [
      "postres_saludables"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "chocolate-85",
        "nombre": "Proteína de chocolate",
        "gramos": 20,
        "unidadOriginal": "g",
        "cantidadOriginal": 20,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "chocolate-85",
        "nombre": "Cacao puro",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "huevo",
        "nombre": "Huevo",
        "gramos": 55,
        "unidadOriginal": "g",
        "cantidadOriginal": 55,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "chocolate-85",
        "nombre": "Onza de chocolate 85% para el centro",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_des_023",
      "nombreOriginal": "Coulant fit de chocolate con corazón fundido",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "chocolate-85",
          "nombre": "Proteína de chocolate",
          "gramos": 20
        },
        {
          "id": "chocolate-85",
          "nombre": "Cacao puro",
          "gramos": 10
        },
        {
          "id": "huevo",
          "nombre": "Huevo",
          "gramos": 55
        },
        {
          "id": "chocolate-85",
          "nombre": "Onza de chocolate 85% para el centro",
          "gramos": 10
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_des_024",
    "nombre": "Soufflé fit de queso cottage y vainilla",
    "descripcion": "Soufflé fit de queso cottage y vainilla. Preparación: Mezclar cottage con vainilla e integrar la clara montada. Hornear 15 min.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar cottage con vainilla e integrar la clara montada.",
      "Hornear 15 min."
    ],
    "tipoComida": [
      "snack",
      "cena"
    ],
    "categorias": [
      "postres_saludables"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "requeson",
        "nombre": "Queso cottage",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "clara-huevo",
        "nombre": "Clara a punto de nieve",
        "gramos": 110,
        "unidadOriginal": "g",
        "cantidadOriginal": 110,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Vainilla",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Eritritol",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_des_024",
      "nombreOriginal": "Soufflé fit de queso cottage y vainilla",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "requeson",
          "nombre": "Queso cottage",
          "gramos": 120
        },
        {
          "id": "clara-huevo",
          "nombre": "Clara a punto de nieve",
          "gramos": 110
        },
        {
          "id": "usda-azucar",
          "nombre": "Vainilla",
          "gramos": 1
        },
        {
          "id": "usda-azucar",
          "nombre": "Eritritol",
          "gramos": 1
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_des_025",
    "nombre": "Helado fit de té matcha y leche de coco ligera",
    "descripcion": "Helado fit de té matcha y leche de coco ligera. Preparación: Batir todos los ingredientes helados hasta lograr consistencia cremosa.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Batir todos los ingredientes helados hasta lograr consistencia cremosa."
    ],
    "tipoComida": [
      "snack",
      "cena"
    ],
    "categorias": [
      "postres_saludables"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "chocolate-85",
        "nombre": "Té matcha en polvo",
        "gramos": 5,
        "unidadOriginal": "g",
        "cantidadOriginal": 5,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "leche-desnatada",
        "nombre": "Leche de coco ligera",
        "gramos": 120,
        "unidadOriginal": "ml",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "platano",
        "nombre": "Plátano congelado",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Stevia",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_des_025",
      "nombreOriginal": "Helado fit de té matcha y leche de coco ligera",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "chocolate-85",
          "nombre": "Té matcha en polvo",
          "gramos": 5
        },
        {
          "id": "leche-desnatada",
          "nombre": "Leche de coco ligera",
          "gramos": 120
        },
        {
          "id": "platano",
          "nombre": "Plátano congelado",
          "gramos": 60
        },
        {
          "id": "usda-azucar",
          "nombre": "Stevia",
          "gramos": 1
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_des_026",
    "nombre": "Pastelitos fit de zanahoria (Carrot Cake Muffins)",
    "descripcion": "Pastelitos fit de zanahoria (Carrot Cake Muffins). Preparación: Mezclar ingredientes, verter en moldes de muffin y hornear 18 minutos.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar ingredientes, verter en moldes de muffin y hornear 18 minutos."
    ],
    "tipoComida": [
      "snack",
      "cena"
    ],
    "categorias": [
      "postres_saludables"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "zanahoria",
        "nombre": "Zanahoria rallada",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "avena",
        "nombre": "Harina de avena",
        "gramos": 30,
        "unidadOriginal": "g",
        "cantidadOriginal": 30,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "clara-huevo",
        "nombre": "Claras",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "nueces",
        "nombre": "Nueces picadas",
        "gramos": 8,
        "unidadOriginal": "g",
        "cantidadOriginal": 8,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-pimenton",
        "nombre": "Canela",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_des_026",
      "nombreOriginal": "Pastelitos fit de zanahoria (Carrot Cake Muffins)",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "zanahoria",
          "nombre": "Zanahoria rallada",
          "gramos": 60
        },
        {
          "id": "avena",
          "nombre": "Harina de avena",
          "gramos": 30
        },
        {
          "id": "clara-huevo",
          "nombre": "Claras",
          "gramos": 60
        },
        {
          "id": "nueces",
          "nombre": "Nueces picadas",
          "gramos": 8
        },
        {
          "id": "off-pimenton",
          "nombre": "Canela",
          "gramos": 1
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_des_027",
    "nombre": "Compota de ciruelas rojas con yogur griego y piñones",
    "descripcion": "Compota de ciruelas rojas con yogur griego y piñones. Preparación: Cocer ciruelas con un poco de agua hasta deshacer, servir tibia sobre yogur y piñones.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Cocer ciruelas con un poco de agua hasta deshacer, servir tibia sobre yogur y piñones."
    ],
    "tipoComida": [
      "snack",
      "cena"
    ],
    "categorias": [
      "postres_saludables"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pina",
        "nombre": "Ciruelas rojas",
        "gramos": 120,
        "unidadOriginal": "g",
        "cantidadOriginal": 120,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "yogur-griego",
        "nombre": "Yogur griego 0%",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "champinones",
        "nombre": "Piñones",
        "gramos": 8,
        "unidadOriginal": "g",
        "cantidadOriginal": 8,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Eritritol",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_des_027",
      "nombreOriginal": "Compota de ciruelas rojas con yogur griego y piñones",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pina",
          "nombre": "Ciruelas rojas",
          "gramos": 120
        },
        {
          "id": "yogur-griego",
          "nombre": "Yogur griego 0%",
          "gramos": 80
        },
        {
          "id": "champinones",
          "nombre": "Piñones",
          "gramos": 8
        },
        {
          "id": "usda-azucar",
          "nombre": "Eritritol",
          "gramos": 1
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_des_028",
    "nombre": "Polos helados fit de sandía, menta y lima",
    "descripcion": "Polos helados fit de sandía, menta y lima. Preparación: Triturar la sandía con lima y menta, verter en moldes de polo y congelar.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Triturar la sandía con lima y menta, verter en moldes de polo y congelar."
    ],
    "tipoComida": [
      "snack",
      "cena"
    ],
    "categorias": [
      "postres_saludables"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pina",
        "nombre": "Sandía",
        "gramos": 150,
        "unidadOriginal": "g",
        "cantidadOriginal": 150,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "off-tomillo",
        "nombre": "Hojas de menta fresca",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "naranja",
        "nombre": "Zumo de lima",
        "gramos": 15,
        "unidadOriginal": "ml",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_des_028",
      "nombreOriginal": "Polos helados fit de sandía, menta y lima",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pina",
          "nombre": "Sandía",
          "gramos": 150
        },
        {
          "id": "off-tomillo",
          "nombre": "Hojas de menta fresca",
          "gramos": 1
        },
        {
          "id": "naranja",
          "nombre": "Zumo de lima",
          "gramos": 15
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_des_029",
    "nombre": "Snack dulce de higos frescos con queso ricota y nueces",
    "descripcion": "Snack dulce de higos frescos con queso ricota y nueces. Preparación: Abrir los higos en cruz, rellenar con ricota y decorar con nueces.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Abrir los higos en cruz, rellenar con ricota y decorar con nueces."
    ],
    "tipoComida": [
      "snack",
      "cena"
    ],
    "categorias": [
      "postres_saludables"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "pina",
        "nombre": "Higos frescos",
        "gramos": 110,
        "unidadOriginal": "g",
        "cantidadOriginal": 110,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "queso-curado",
        "nombre": "Queso ricota light",
        "gramos": 40,
        "unidadOriginal": "g",
        "cantidadOriginal": 40,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "nueces",
        "nombre": "Nueces picadas",
        "gramos": 10,
        "unidadOriginal": "g",
        "cantidadOriginal": 10,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_des_029",
      "nombreOriginal": "Snack dulce de higos frescos con queso ricota y nueces",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "pina",
          "nombre": "Higos frescos",
          "gramos": 110
        },
        {
          "id": "queso-curado",
          "nombre": "Queso ricota light",
          "gramos": 40
        },
        {
          "id": "nueces",
          "nombre": "Nueces picadas",
          "gramos": 10
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  },
,
  {
    "id": "pos_des_030",
    "nombre": "Tarta fit de calabacín y cacao (Zucchini Chocolate Cake)",
    "descripcion": "Tarta fit de calabacín y cacao (Zucchini Chocolate Cake). Preparación: Mezclar el calabacín con la harina, cacao y claras. Hornear a 180°C por 20 minutos.",
    "imagen": "",
    "creditosImagen": {
      "autor": "",
      "licencia": ""
    },
    "raciones": 1,
    "tiempoPrep": 10,
    "tiempoCoccion": 10,
    "pasos": [
      "Mezclar el calabacín con la harina, cacao y claras.",
      "Hornear a 180°C por 20 minutos."
    ],
    "tipoComida": [
      "snack",
      "cena"
    ],
    "categorias": [
      "postres_saludables"
    ],
    "alergenos": [],
    "alergenosEstado": "pendiente",
    "ingredientes": [
      {
        "id": "calabacin",
        "nombre": "Calabacín rallado fino",
        "gramos": 80,
        "unidadOriginal": "g",
        "cantidadOriginal": 80,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "chocolate-85",
        "nombre": "Cacao en polvo",
        "gramos": 15,
        "unidadOriginal": "g",
        "cantidadOriginal": 15,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "avena",
        "nombre": "Harina de avena",
        "gramos": 25,
        "unidadOriginal": "g",
        "cantidadOriginal": 25,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "clara-huevo",
        "nombre": "Claras",
        "gramos": 60,
        "unidadOriginal": "g",
        "cantidadOriginal": 60,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      },
      {
        "id": "usda-azucar",
        "nombre": "Eritritol",
        "gramos": 1,
        "unidadOriginal": "g",
        "cantidadOriginal": 1,
        "conversion": "directa",
        "fuente": "recetas_210_revisadas.json"
      }
    ],
    "estado": "estimado",
    "fuente": {
      "nombre": "recetas_210_revisadas.json",
      "licencia": "CC BY-SA 4.0",
      "url": "",
      "licenciaUrl": "",
      "atribucionRequerida": false,
      "modificada": true,
      "licenciaObraDerivada": "CC BY-SA 4.0",
      "atribucion": "Adaptación DANTAL de recetas_210_revisadas.json. Recálculo de macros con js/alimentos.js.",
      "avisoModificaciones": "Obra derivada: conversión de formato, mapeo de ingredientes a catálogo nutricional, recálculo de macros."
    },
    "alergenosPorVerificar": [],
    "alergenosNota": "Alérgenos pendientes de verificar. La ausencia de un alérgeno en esta lista no implica que esté ausente.",
    "adaptacion": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "idOriginal": "pos_des_030",
      "nombreOriginal": "Tarta fit de calabacín y cacao (Zucchini Chocolate Cake)",
      "idiomaOriginal": "es",
      "estadoOriginal": "calculado",
      "urlOriginal": "",
      "licenciaOriginal": "CC BY-SA 4.0",
      "motivoSeleccion": "Receta saludable orientada a nutrición deportiva",
      "cambios": [],
      "elaboracion": "Receta convertida desde recetas_210_revisadas.json con mapeo automático de ingredientes.",
      "objetivos": [
        "ganancia muscular",
        "pérdida de grasa",
        "mantenimiento",
        "rendimiento deportivo"
      ],
      "criterios": [
        "Ingredientes identificables en el motor nutricional existente",
        "Cantidades expresadas en gramos",
        "Estado estimado: requiere verificación completa de nutrientes"
      ],
      "identidad": {
        "esenciales": [],
        "conservados": [],
        "sustituciones": []
      },
      "ingredientesPorRacion": [
        {
          "id": "calabacin",
          "nombre": "Calabacín rallado fino",
          "gramos": 80
        },
        {
          "id": "chocolate-85",
          "nombre": "Cacao en polvo",
          "gramos": 15
        },
        {
          "id": "avena",
          "nombre": "Harina de avena",
          "gramos": 25
        },
        {
          "id": "clara-huevo",
          "nombre": "Claras",
          "gramos": 60
        },
        {
          "id": "usda-azucar",
          "nombre": "Eritritol",
          "gramos": 1
        }
      ]
    },
    "revisionCorrectiva": {
      "lote": "INTEGRACIÓN 210 RECETAS",
      "fecha": "2026-12-14",
      "alcance": "Conversión de formato, mapeo ingredientes, recálculo macros",
      "sinCambioEn": [
        "js/alimentos.js",
        "Supabase",
        "interfaz"
      ]
    }
  }

];

