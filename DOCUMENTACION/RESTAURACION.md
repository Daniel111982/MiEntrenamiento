# Restauración de copias — DanTal

Estado: **probada con éxito el 2027-01-01** en un proyecto Supabase de
prueba (nunca en producción), con autorización expresa de Daniel. La
restauración completa tardó **1 min 36 s** dentro de GitHub Actions,
sin que la frase de cifrado ni los SQL descifrados salieran del runner.
Al terminar se borraron el proyecto de prueba, el secreto temporal
`SUPABASE_TEST_DB_URL` y el workflow temporal de restauración.

Avisos importantes:

- **Las copias se borran a los 30 días**: el artefacto de GitHub Actions
  tiene retención de 30 días; pasada esa fecha ya no se puede descargar.
  Para conservar una copia más tiempo hay que descargarla antes.
- **Sin la frase de cifrado las copias no sirven**: el artefacto va
  cifrado con GPG AES256 usando `BACKUP_ENCRYPTION_PASSPHRASE`; si esa
  frase se pierde, el volcado no se puede descifrar ni restaurar.
  Guardarla en el gestor de contraseñas de Daniel. Nunca pegarla en el
  chat ni en el repositorio.
- El comando de restauración es el de la **guía oficial de Supabase**
  (backup/restore con volcado lógico); no inventar variantes.
- `supabase/restaurar-extras.sql` (ya en `main`) es solo para el
  **proyecto de prueba**: no ejecutarlo en producción.
- Nunca restaurar en producción. Sin commit, SQL ni creación de
  proyectos sin autorización expresa de Daniel.

## Qué hay

- Workflow `.github/workflows/supabase-backup.yml` («Supabase logical
  backup»): volcado lógico con la CLI oficial (roles + schema + data),
  cifrado GPG AES256, artefacto `supabase-backup-<run_id>` con retención
  de 30 días. Se lanza a mano (`workflow_dispatch`) y los domingos a las
  03:00 UTC. Requiere los secretos `SUPABASE_DB_URL` y
  `BACKUP_ENCRYPTION_PASSPHRASE` en GitHub; sin ellos falla sin exponer
  datos.
- `supabase/restaurar-extras.sql`: lo que el volcado no incluye — trigger
  `al_crear_usuario` sobre `auth.users`, bucket `exercise-media` y sus
  políticas de lectura pública y escritura de administración.

## Cómo se probó (2027-01-01)

1. Backup lanzado a mano en Actions («Supabase logical backup», run
   53128927599): en verde en 2 min 34 s, artefacto cifrado de 89 KB con
   retención de 30 días.
2. Proyecto Supabase de prueba creado con autorización de Daniel y
   secreto temporal `SUPABASE_TEST_DB_URL` en GitHub con su conexión
   (session pooler, ver errores abajo).
3. Workflow temporal de restauración en GitHub (borrado al terminar):
   guarda anti-producción (aborta si el ref o la URL coinciden con
   producción), descarga del artefacto, descifrado con el secreto
   `BACKUP_ENCRYPTION_PASSPHRASE` dentro del runner, verificación de
   SHA-256 y restauración con el comando de la guía oficial:

   ```bash
   psql --single-transaction --variable ON_ERROR_STOP=1 \
     --file roles.sql --file schema.sql \
     --command 'SET session_replication_role = replica' \
     --file data.sql --dbname <conexión de prueba>
   ```

4. Después, `supabase/restaurar-extras.sql` en el proyecto de prueba.
5. Verificación: conteos de filas por tabla correctos, alta nueva que
   crea su perfil (trigger `al_crear_usuario` funcionando) e inicio de
   sesión con cuenta restaurada respondiendo **200**.
6. Limpieza: proyecto de prueba borrado, secreto temporal
   `SUPABASE_TEST_DB_URL` eliminado, workflow temporal retirado de
   `main` y SQL descifrados destruidos con el runner (contienen datos
   personales). Las imágenes de Storage no van en el volcado: se copian
   aparte si hiciera falta.

## Errores encontrados y solución

- **IPv6**: la conexión directa al proyecto de prueba
  (`db.<ref>.supabase.co`) resuelve solo por IPv6 y el runner de GitHub
  no tiene salida IPv6, así que `psql` no conectaba. Solución: usar la
  conexión del **session pooler** (IPv4) en `SUPABASE_TEST_DB_URL`.
- **`log_min_messages` y parámetros `log_*` vía pooler**: `roles.sql`
  fija parámetros de registro del servidor (`log_min_messages`,
  `log_statement`, etc.) con `ALTER ROLE/USER/DATABASE`, `SET` y también
  `GRANT/REVOKE SET ON PARAMETER`, algunos en sentencias multilínea.
  Vía pooler el rol de restauración no tiene permiso para fijarlos
  («permission denied») y la restauración abortaba. Solución: antes de
  restaurar, retirar de `roles.sql` y `schema.sql` (nunca de
  `data.sql`, para no tocar datos que contengan esos textos) las
  sentencias completas que fijan parámetros `log_*`. Son ajustes de
  registro sin efecto en los datos ni en el funcionamiento de la app.
  Imprimir solo cuántas líneas salen de cada archivo, nunca contenido
  del volcado.
- Aviso de deprecación de Node.js 20 en las acciones del backup, sin
  impacto en el resultado.

## Tiempo

- Backup manual: 2 min 34 s (artefacto de 89 KB).
- Restauración completa probada (descarga, descifrado, checksums,
  filtro `log_*`, `psql` roles/schema/data, extras y verificación):
  **1 min 36 s**.
