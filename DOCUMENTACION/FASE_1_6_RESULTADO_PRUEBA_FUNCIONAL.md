# FASE 1.6 — RESULTADO DE LA PRIMERA PRUEBA FUNCIONAL AISLADA

> **Estado:** prueba ejecutada en PostgreSQL local. **No se ha conectado a Supabase de producción. No se han ejecutado migraciones reales. No se ha modificado datos reales, código funcional ni la revisión 1.3 del SQL.**  
> Fecha de ejecución: 24/11/2026, ~08:15 hora local.  
> Referencia inmodificable: `DOCUMENTACION/SQL_PROPUESTO_FASE_1.sql`, revisión 1.3.  
> Veredicto: **el primer bloque del modelo nutricional funciona en local para las 9 operaciones previstas; aparecen 3 fallos de seguridad reales (P1, P2, P3b) que impiden darlo por apto para producción.**

---

## 1. Instalación realizada

| Concepto | Resultado observado |
|---|---|
| Instalador | Oficial EDB, descargado de `https://get.enterprisedb.com/postgresql/postgresql-17.12-2-windows-x64.exe` |
| Archivo | `.tmp/fase1-6/postgresql-17.12.2-windows-x64.exe` |
| SHA256 verificado | `b783e094354ddabacad02b4dc9eb89ca7ef901a05c53e430ebef8ac8324a96e9` |
| Versión instalada | PostgreSQL **17.12** (`psql (PostgreSQL) 17.12`) |
| Ruta | `C:\Program Files\PostgreSQL\17` |
| Servicio | `postgresql-x64-17`, estado **Running** |
| Componentes | Servidor + herramientas de línea de comandos. `pgAdmin` y `Stack Builder` desactivados. Sin accesos directos. |
| Contraseña | Nueva y exclusiva para esta instalación, guardada en `.tmp/fase1-6-db-password.txt`. No se reutilizó ninguna credencial de Supabase. No se muestra en este documento. |
| Docker / WSL / Node | No instalados ni utilizados. |

La instalación definitiva se logró con el instalador elevado y estas opciones válidas:

```text
--unattendedmodeui minimal
--mode unattended
--superpassword <contraseña local>
--installer-language en
--disable-components pgAdmin,stackbuilder
--create_shortcuts 0
--debugtrace C:\pg_debug.log
--errortrace C:\pg_error.log
```

---

## 2. Configuración local y aislamiento de red

| Parámetro | Valor observado |
|---|---|
| `listen_addresses` | `localhost` |
| `port` | `5432` |
| `ssl` | `off` |
| `pg_hba.conf` | Solo `127.0.0.1/32` e `::1/128` para `host`; entradas `local` para socket local |
| Escucha TCP | Solo `::1:5432` y `127.0.0.1:5432` (verificado con `Get-NetTCPConnection`) |
| Base de datos | `dantal_pruebas` |
| Roles simulados | `anon`, `authenticated`, `service_role` (`NOLOGIN`; `service_role` con `BYPASSRLS`) |
| Shim | Esquema `auth`, tabla `auth.users` y función `auth.uid()` creados solo en `dantal_pruebas` y marcados con comentarios `ENTORNO LOCAL DANTAL — simulación de Supabase, no producción`. |

No se abrió ningún puerto externo ni se modificó `pg_hba.conf` para permitir redes remotas.

---

## 3. Preparación previa y seguridad de objetos ajenos

Antes de aplicar la revisión 1.3 se hicieron estas comprobaciones:

1. Se reutilizó el análisis de dependencias de `FASE_1_5_PRIMERA_PRUEBA_FUNCIONAL.md`, confirmado contra el catálogo de la base.
2. Se aplicó primero `supabase/esquema.sql`, que crea `perfiles`, `datos`, `avisos`, `catalogos` e `ia_uso`, y ya contiene instrucciones que sustituyen objetos base:
   - `drop trigger if exists al_crear_usuario on auth.users` / `create trigger`.
   - `drop trigger if exists proteger_campos on public.perfiles` / `create trigger`.
   - `drop policy if exists ...` sobre `perfiles`, `datos`, `avisos` y `catalogos`.
3. Se revisó que la revisión 1.3 contiene `drop policy if exists`, `create or replace function`, `alter table ... enable row level security`, `revoke` y `grant` sobre tablas del modelo nutricional.
4. Todas esas instrucciones quedaron confinadas a la base aislada `dantal_pruebas`. **No se ejecutó nada contra Supabase ni contra otra base.**

### Copias de seguridad

| Archivo | Tamaño | Verificación |
|---|---:|---|
| `.tmp/fase1-6/backup_antes_sql_1_3.dump` | 23.789 bytes | `pg_restore -l` correcto (76 entradas) |
| `.tmp/fase1-6/backup_despues_pruebas.dump` | 302.659 bytes | `pg_restore -l` correcto (785 entradas) |

---

## 4. Secuencia ejecutada

| # | Acción | Resultado |
|---:|---|---|
| 1 | Verificar SHA256 del instalador | Correcto |
| 2 | Instalar PostgreSQL 17 con componentes mínimos | Correcto |
| 3 | Reparar `postgresql.conf` escrito con BOM y arrancar servicio | Correcto; servicio Running |
| 4 | Crear base `dantal_pruebas` | Correcto |
| 5 | Aplicar `.tmp/fase1-6/00_shim.sql` | Correcto, 0 errores |
| 6 | Aplicar `supabase/esquema.sql` | Correcto, 0 errores |
| 7 | Volcar estado inicial | Correcto |
| 8 | Aplicar `DOCUMENTACION/SQL_PROPUESTO_FASE_1.sql` **sin modificar** | Correcto, 0 errores |
| 9 | Aplicar `.tmp/fase1-6/01_seed.sql` | Correcto, 0 errores |
| 10 | Aplicar `.tmp/fase1-6/02_tests.sql` | Ejecutado; 9/9 operaciones superadas, 3 sondas de seguridad fallidas |
| 11 | Volcar estado final | Correcto |
| 12 | Aplicar `.tmp/fase1-6/03_verificacion.sql` (solo lectura) | 10/10 comprobaciones de evidencia correctas |

Logs individuales: `00_shim.log`, `base_schema.log`, `sql_1_3.log`, `01_seed.log`, `02_tests.log`, `03_verificacion.log`. Ninguno contiene `ERROR:`, `FATAL:` ni `psql: error`.

### Semilla mínima

- Usuarios ficticios: admin (`...0001`), A (`...0002`), B (`...0003`) en `auth.users`. El trigger base creó sus perfiles; el primero queda como admin.
- 1 fuente global, 6 unidades, 5 nutrientes, 4 momentos globales.
- 1 alimento global «Arroz integral»; el trigger generó su versión 1.
- Cada usuario ficticio creó después su propia fuente `usuario:<uuid>` y su alimento privado.

---

## 5. Tablas creadas

Al final hay **41 tablas en `public`**, las 41 con RLS activado, **112 policies**, **21 funciones** y **3 vistas**.

- Del esquema base: `perfiles`, `datos`, `avisos`, `catalogos`, `ia_uso`.
- Aportadas por la revisión 1.3: `agua_diaria`, `alergenos`, `alimento_alergenos`, `alimento_conversiones`, `alimento_identificadores`, `alimento_info_comercial`, `alimento_ingredientes`, `alimento_multimedia`, `alimento_nutrientes`, `alimento_raciones`, `alimento_relaciones`, `alimento_versiones`, `alimentos`, `calidad_reglas`, `catalogo_versiones`, `consumo_suplemento_nutrientes`, `consumos_suplemento`, `diario_entrada_nutrientes`, `diario_entradas`, `diario_momentos`, `fuentes_datos`, `ia_insights`, `marcas`, `mediciones`, `metas_micros`, `nutrientes`, `objetivos_nutricionales`, `perfil_nutricional_versiones`, `receta_favoritos`, `receta_ingredientes`, `receta_usos`, `receta_versiones`, `recetas`, `suplementos`, `sync_operaciones`, `unidades`, `usuario_alergias`.

Estado final de datos semilla/prueba:

```text
usuarios=3 | perfiles=3 | fuentes=3 | alimentos=3 | versiones_alimento=3
recetas=1 | ingredientes=3 | entradas_diario=3 | nutrientes_diario=1
perfiles_nutricionales=1 | objetivos=1
```

---

## 6. Resultado de cada prueba

No se ha considerado superada ninguna prueba por el simple hecho de que RLS esté activo: en cada caso se hicieron `SELECT` reales con el rol simulado o se intentó la escritura y se comprobó el estado resultante.

| ID | Operación | Resultado | Evidencia |
|---|---|---|---|
| **T1** | A consulta su perfil | **SUPERADA** | `PASS T1` y verificación `OK V1`: 1 fila visible. |
| **T2** | B consulta alimento global | **SUPERADA** | `PASS T2` y `OK V2`: 1 fila visible. |
| **T3** | A crea fuente personal y alimento personal | **SUPERADA** | `PASS T3`; alimento privado de A confirmado en `OK V3`. |
| **T4** | B crea fuente personal y alimento personal | **SUPERADA** | `PASS T4`; alimento privado de B confirmado en `OK V3`. |
| **T5** | A crea receta privada | **SUPERADA** | `PASS T5`: INSERT permitido. |
| **T6** | A añade ingredientes a su receta | **SUPERADA** | `PASS T6`: 2 ingredientes (global + propio de A). |
| **T7** | A crea y consulta objetivos nutricionales | **SUPERADA** | `PASS T7`: perfil nutricional y objetivo insertados y consultados. |
| **T8** | A registra comida en el diario | **SUPERADA** | `PASS T8`: entrada + `diario_entrada_nutrientes`. |
| **T9** | Aislamiento A ↔ B | **SUPERADA** | `PASS T9`: B ve 0 filas de los objetos privados de A; intento de INSERT con `usuario_id=A` rechazado con SQLSTATE `42501`. Confirmado con `OK V4` y `OK V9`. |

### Sondas de seguridad específicas

| ID | Sonda | Resultado | Evidencia |
|---|---|---|---|
| **P1** | A intenta registrar en el diario el alimento privado de B | **FALLIDA** | `FALLO P1`; confirmado con `OK V5`: existe la fila `61000000-…-0001` con `usuario_id=A` y `alimento_id=` alimento privado de B. |
| **P2** | A intenta usar en su receta el alimento privado de B | **FALLIDA** | `FALLO P2`; confirmado con `OK V6`: existe un `receta_ingredientes` de la receta de A con `alimento_id=` alimento privado de B. |
| **P3a** | A intenta leer directamente la fuente privada de B | **SUPERADA** | `PASS P3a` y `OK V7`: 0 filas. La policy `fuentes: lectura` sí funciona. |
| **P3b** | A intenta usar la fuente privada de B en el diario | **FALLIDA** | `FALLO P3b`; confirmado con `OK V8`: existe la fila `62000000-…-0001` con `fuente_id=` fuente privada de B. |

Resumen: **9 superadas, 3 fallidas, 0 no ejecutadas dentro de T1-T9/P1-P3**.

---

## 7. Errores encontrados

### 7.1 Errores del entorno, ya corregidos

| Error | Causa | Corrección aplicada |
|---|---|---|
| `winget install` terminó con código 1 en varios intentos | El instalador EDB exige elevación; los lanzamientos desde la sesión automatizada no crearon el servicio | Se lanzó el instalador elevado mediante un contenedor `cmd.exe` con `Start-Process -Verb RunAs` |
| La ruta temporal de `winget` desapareció | `winget` limpió su caché | Se redescargó el instalador a `.tmp/fase1-6/` y se verificó SHA256 |
| `Opción desconocida: --unattendedmode` | Opción inválida del instalador EDB | Se usó `--unattendedmodeui minimal` |
| `Opción desconocida: --logfile` | Opción inválida del instalador EDB | Se usaron `--debugtrace` y `--errortrace` |
| Servicio `Stopped` con `FATAL: el archivo de configuración … contiene errores` | `set_pg_local.ps1` reescribió `postgresql.conf` con UTF-8 **con BOM** (`EF BB BF`) | Se reescribió el archivo como UTF-8 **sin BOM**; el servicio volvió a `Running` y `listen_addresses=localhost` quedó activo |
| `error de sintaxis en o cerca de «\»` al crear la base | `run.ps1` pasaba `\gexec` dentro de `psql -c`, y PostgreSQL lo interpretaba como SQL | Se sustituyó por una comprobación previa desde PowerShell y un `CREATE DATABASE` condicional; la segunda ejecución fue limpia |

Estos errores afectaron solo a la instalación/automatización local. **Ninguno se ocultó ni se solucionó cambiando el SQL 1.3.**

### 7.2 Fallos reales del modelo nutricional

| ID | Comportamiento observado | Causa raíz |
|---|---|---|
| **P1** | `diario_entradas` aceptó una referencia a un alimento privado de B | La policy `diario: insertar` solo exige `auth.uid()=usuario_id`. La FK a `alimentos` no aplica RLS sobre la tabla referenciada. Existen helpers `public.alimento_visible()` y `public.receta_visible()`, pero no se usan aquí. |
| **P2** | `receta_ingredientes` aceptó un alimento privado de B | La policy `ingredientes receta: dueño` solo exige `public.receta_propia(receta_id)`. No comprueba `alimento_visible(alimento_id)`. |
| **P3b** | `diario_entradas` aceptó una fuente privada de B | No existe helper `fuente_visible()`. La FK a `fuentes_datos` no aplica RLS. Las policies de escritura no validan `fuente_id`. La lectura directa sí está protegida (P3a). |

---

## 8. Correcciones propuestas

**No aplicadas.** Deben prepararse en una copia de pruebas independiente; `SQL_PROPUESTO_FASE_1.sql` permanece intacto.

### 8.1 Helper común de fuentes

```sql
create or replace function public.fuente_visible(p_id uuid) returns boolean
language sql stable security definer
set search_path = public, auth, pg_temp
as $$
  select exists (
    select 1 from public.fuentes_datos f
    where f.id = p_id
      and (
        (f.usuario_id is null and f.activo)
        or f.usuario_id = auth.uid()
        or public.es_admin()
      )
  );
$$;
```

### 8.2 P1 — diario_entradas

```sql
drop policy if exists "diario: insertar" on public.diario_entradas;
create policy "diario: insertar" on public.diario_entradas
for insert to authenticated
with check (
  auth.uid() = usuario_id
  and (alimento_id    is null or public.alimento_visible(alimento_id))
  and (receta_id      is null or public.receta_visible(receta_id))
  and (suplemento_id  is null or public.alimento_visible(suplemento_id))
  and public.fuente_visible(fuente_id)
);

drop policy if exists "diario: editar" on public.diario_entradas;
create policy "diario: editar" on public.diario_entradas
for update to authenticated
using (auth.uid() = usuario_id)
with check (
  auth.uid() = usuario_id
  and (alimento_id    is null or public.alimento_visible(alimento_id))
  and (receta_id      is null or public.receta_visible(receta_id))
  and (suplemento_id  is null or public.alimento_visible(suplemento_id))
  and public.fuente_visible(fuente_id)
);
```

Las policies `diario: admin insertar` / `diario: admin editar` se dejan intactas; si se exige coherencia estricta también para admin, anteponer `public.es_admin() or` a cada condición de visibilidad.

### 8.3 P2 — receta_ingredientes

```sql
drop policy if exists "ingredientes receta: dueño" on public.receta_ingredientes;
create policy "ingredientes receta: dueño" on public.receta_ingredientes
for all to authenticated
using (
  public.receta_propia(receta_id)
  and (alimento_id is null or public.alimento_visible(alimento_id))
  and public.fuente_visible(fuente_id)
)
with check (
  public.receta_propia(receta_id)
  and (alimento_id is null or public.alimento_visible(alimento_id))
  and public.fuente_visible(fuente_id)
);
```

Si se quiere preservar históricos cuyo alimento dejó de ser visible, limitar la condición de alimento solo a `with check` y no a `using`.

### 8.4 P3 — validación global de `fuente_id`

Además de las policies anteriores, conviene un trigger centralizado para las 18 tablas y 1 vista con columna `fuente_id` detectadas en la base:

```sql
create or replace function public.validar_fuente_visible() returns trigger
language plpgsql security definer
set search_path = public, auth, pg_temp
as $$
begin
  if new.fuente_id is not null
     and not public.fuente_visible(new.fuente_id) then
    raise exception 'fuente_id no visible para el usuario actual'
      using errcode = '42501';
  end if;
  return new;
end $$;

-- Ejemplo en una tabla; repetir para cada tabla con fuente_id.
drop trigger if exists trg_validar_fuente on public.diario_entradas;
create trigger trg_validar_fuente
before insert or update of fuente_id on public.diario_entradas
for each row execute function public.validar_fuente_visible();
```

Tablas a cubrir: `alimento_alergenos`, `alimento_conversiones`, `alimento_identificadores`, `alimento_info_comercial`, `alimento_ingredientes`, `alimento_multimedia`, `alimento_nutrientes`, `alimento_versiones`, `alimentos`, `catalogo_versiones`, `consumo_suplemento_nutrientes`, `consumos_suplemento`, `diario_entrada_nutrientes`, `diario_entradas`, `perfil_nutricional_versiones`, `receta_ingredientes`, `recetas`, `usuario_alergias` y la vista `vw_consumo_diario` si se mantiene escribible.

---

## 9. Pruebas no ejecutadas

| Elemento | Estado | Motivo |
|---|---|---|
| Validación de la corrección propuesta | **NO EJECUTADA** | Requiere una copia de pruebas separada y una nueva ejecución; no se modificó el SQL original. |
| RPC transaccional de sincronización diseñada en Fase 1.4 | **NO EJECUTADA / NO IMPLEMENTADA** | Queda fuera del alcance de esta fase. |
| Migración real a Supabase | **NO EJECUTADA** | Prohibido expresamente. |
| Importaciones masivas, IA, cambios web y Fase 2 | **NO EJECUTADOS** | Prohibido expresamente. |
| `service_role` con JWT real | **NO EJECUTADO** | El rol simulado es `NOLOGIN`; solo se verificó su existencia y `BYPASSRLS`. |
| PostgREST, Storage, Realtime y Edge Functions de Supabase | **NO EJECUTADOS** | No forman parte de una instalación PostgreSQL nativa. |
| Borrado físico/cascadas completas y concurrencia | **NO EJECUTADOS** | Fuera de la primera prueba mínima. |
| **D-14** — texto literal del Bloque F truncado en «Hist…» | **PENDIENTE** | Sigue sin resolverse. No se reconstruyó el fragmento; hace falta que el propietario aporte el texto exacto. |

---

## 10. Limitaciones de la simulación de Supabase

- `auth.uid()` no lee un JWT: devuelve `current_setting('dantal.test_uid', true)::uuid`. Es un sustituto local, no una implementación de Supabase Auth.
- No existe `auth.jwt()`, ni claims, ni sesiones HTTP reales.
- Los roles `anon`, `authenticated` y `service_role` son `NOLOGIN`. El cambio de rol se hizo con `set_config('role', …, true)` dentro de bloques `DO`, no mediante `SET ROLE` de una sesión autenticada.
- El SQL se aplicó como `postgres` (superusuario). Fuera de los bloques donde se cambia el rol, RLS no se aplica al superusuario; las pruebas cambiaron el rol explícitamente antes de cada consulta/escritura.
- No hay capa PostgREST, Storage, Realtime ni Edge Functions; por tanto no se ha validado el comportamiento de la API de Supabase, solo el de PostgreSQL + RLS.
- `service_role` tiene `BYPASSRLS` como en Supabase, pero no se usó para operar.
- Los datos son ficticios y están confinados a `dantal_pruebas`.
- D-15 queda autorizado **solo para esta prueba local**; sigue sin autorización para producción.

---

## 11. Próximo paso recomendado

1. Partir del dump `backup_antes_sql_1_3.dump` o crear una base nueva `dantal_pruebas_correccion`.
2. Preparar una copia de trabajo del SQL, por ejemplo `DOCUMENTACION/SQL_PROPUESTO_FASE_1_CORREGIDO_PRUEBAS.sql`, incorporando solo las correcciones de §8, sin tocar la revisión 1.3.
3. Repetir T1-T9 y P1/P2/P3 sobre esa base. El criterio de aceptación es: 9/9 operaciones superadas y P1, P2, P3a y P3b superados.
4. Mantener bloqueado D-14 hasta recibir el fragmento literal del Bloque F.
5. Solo después de eso, y con autorización explícita separada, preparar —no ejecutar— el plan de migración a Supabase.

**No se ha iniciado la Fase 2. No se han hecho commits. No se ha modificado Supabase, el código funcional ni la revisión 1.3 del SQL.**
