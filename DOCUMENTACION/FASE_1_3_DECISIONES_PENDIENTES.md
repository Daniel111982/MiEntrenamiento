# FASE 1.3 — Decisiones pendientes del propietario

**Estado:** ninguna de estas decisiones ha sido aprobada. No se interpreta el silencio como autorización. No se han tomado decisiones de negocio por delegación.

| ID | Decisión que debes tomar | Alternativas | Consecuencias técnicas | Recomendación | ¿Bloquea? |
|---|---|---|---|---|---|
| **D-2** | ¿Pueden publicarse al catálogo global los productos manuales creados por un usuario? | A) No publicar: el producto queda `privada`/`compartida`. B) Publicar con revisión admin. C) Publicar automáticamente. | A mantiene `usuario_id` no nulo y no expone datos del usuario; B exige cola de aprobación y `es_admin()`; C puede fabricar catálogo sin licencia verificable y debe impedir EAN duplicados (`unique (tipo,valor)`). | **A** ahora; reevaluar B cuando exista revisión administrativa. | No bloquea el diseño; bloquea el flujo de escaneo en Fase 5. |
| **D-7** | ¿Instalar `pg_trgm` para búsqueda difusa de alimentos? | A) No: índice btree sobre `nombre_normalizado`. B) Sí: `create extension pg_trgm` + GIN. | A ya está en el SQL y no requiere permisos de extensión; B mejora búsqueda pero depende de que el proveedor permita la extensión y cambia el plan de índices. | **A** para Fase 1; B como mejora posterior tras comprobar disponibilidad. | No bloquea; afecta al rendimiento de búsqueda. |
| **D-10** | ¿Qué fórmula pública de `confianza` y qué umbrales se muestran al usuario? | A) Solo `grado_verificacion`, sin número. B) `confianza [0,1]` con umbrales declarados. C) Mostrar ambos con leyenda. | El modelo ya guarda `confianza` y `calidad_regla_id`, pero no define la fórmula. Sin decisión, la UI no debe mostrar valores numéricos como fiables. | **C**, con `calidad_reglas.formula_confianza` publicada y umbrales aprobados por ti. | No bloquea la estructura; bloquea la visualización de confianza. |
| **D-12** | ¿Cuánto tiempo se conservan las bajas lógicas (`tombstones`) antes de borrado físico? | A) No borrar nunca (histórico completo). B) Plazo fijo (p. ej. 12 meses). C) Borrado solo a petición del usuario. | El SQL implementa `deleted_at`, `deleted_by_device`, `motivo_baja`. Sin plazo, la retención crece; con plazo hace falta un job de purga que **no** está en este diseño. | **A** por ahora; definir B o C antes de activar retención automática. | No bloquea el modelo; bloquea cualquier política de retención/purga. |
| **D-13** | ¿Cómo tratar los `403 42501` de `service_role` en `datos`/`perfiles` detectados en Fase 0.1? | A) Documentar y no conceder nada. B) Conceder permisos puntuales a `service_role`. C) Cambiar el cliente para no usar `service_role`. | El SQL 1.3 **no** concede GRANT de tabla a `service_role` y mantiene las 5 tablas reales intactas. B contradice la decisión previa de no ampliar permisos; C exige cambios de código, fuera de alcance. | **A**. Los GRANT propuestos son solo `EXECUTE` de funciones a `service_role`, sin privilegios de tabla. | No bloquea el diseño; bloquea cualquier intento de «arreglar» el 403 con GRANT. |
| **D-14** | Confirmar o completar el texto original del Bloque F, truncado en «Hist…». | A) Aportar el texto original. B) Confirmar que significaba historial de objetivos, peso y medidas. C) Decidir que no era requisito. | El modelo implementa `perfil_nutricional_versiones`, `mediciones`, `objetivos_nutricionales` y `metas_micros`, pero **no se inventó** el contenido perdido. Si había más requisitos, el esquema podría necesitar cambios. | **A**. No aceptar B ni C sin que tú lo escribas. | **Sí bloquea aprobación.** |
| **D-15** | Autorización expresa para ejecutar el SQL y abrir Fase 2. | A) No autorizar todavía. B) Autorizar solo base de pruebas. C) Autorizar producción. | No se ha ejecutado nada. B es el paso seguro: permite las pruebas de `FASE_1_3_AUDITORIA_Y_CORRECCIONES.md` §5.2 sin tocar datos reales. C requiere copia nueva, compuertas y tu visto bueno. | **B** primero; **C** solo tras pruebas y aprobación. | **Sí bloquea cualquier ejecución.** |

## Resumen para ti

Necesito que me digas explícitamente:

1. El texto del Bloque F (D-14).
2. Si autorizas **solo** una base de pruebas aislada (D-15 opción B). No ejecutaré nada en producción sin otra autorización.
3. Tu preferencia para D-2, D-7, D-10, D-12 y D-13 (las recomendaciones son solo propuestas técnicas).

Mientras tanto: D-2 = no publicar, D-7 = btree, D-10 = sin umbrales visibles, D-12 = sin purga, D-13 = documentar sin GRANT. Ninguno está marcado como aprobado.
