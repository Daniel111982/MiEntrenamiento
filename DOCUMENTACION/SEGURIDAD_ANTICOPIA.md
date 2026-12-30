# Seguridad y anti-copia gratuita — bloque 5 (preparado en local, 2026-12-30)

Sin gasto y sin tocar cuentas de Daniel. Lo de pago queda a futuro, solo
si hay usuarios e ingresos y con autorización expresa ese día.

## Hecho en local (sin publicar)

- `AVISO_DERECHOS.md`: © 2026 DanTal, todos los derechos reservados;
  que el repo sea accesible no concede permiso de copia, modificación,
  redistribución ni explotación. Terceros conservan licencias/créditos.
- Aviso equivalente en `README.md` y tarjeta «Derechos de DanTal» solo
  en Perfil → Cómo funciona (atribuciones en un único sitio).
- `DOCUMENTACION/CONDICIONES_USO_BORRADOR.md`: borrador enlazado con la
  política de privacidad vigente. **No mostrar ni pedir aceptación**
  hasta completar titular/contacto legal y revisión profesional.

## Lista de doble factor (para que Daniel la active él, cuenta a cuenta)

No activado por Papanatas: cambiar la seguridad de una cuenta es
decisión y paso de Daniel en cada servicio.

- [ ] GitHub (Daniel111982): 2FA con app autenticadora + códigos de recuperación guardados fuera del móvil.
- [ ] Google (correo y Cloud «DanTal Health»): verificación en 2 pasos + llaves de acceso si le encajan.
- [ ] Supabase (proyecto Mientrenamiento): 2FA de la cuenta/organización.
- [ ] Cloudflare (dantal-app.pages.dev): 2FA.
- [ ] Muse / correo de administración de DanTal: 2FA donde exista.
- Guardar códigos de recuperación en sitio seguro distinto del móvil;
  revisar sesiones activas tras activar cada uno.

## Pruebas por ejecutar solo con autorización aparte

1. **Acceso entre cuentas (RLS):** con dos cuentas de prueba creadas
   para esto, comprobar que A no lee ni escribe datos de B (perfil,
   sincronización, conflictos, incidencias, ciencia admin) y que una
   cuenta normal no entra en bandejas de administración. No usar
   cuentas reales de usuarios.
2. **Copia restaurada:** restaurar una copia en entorno aislado (nunca
   sobre producción), abrir DanTal contra ese entorno y verificar
   datos, conflictos e incidencias; borrar el entorno al terminar.

## A futuro solo con usuarios/ingresos (disparador + autorización)

- Repositorio privado al primer cobro, tienda o registro abierto
  (plan ya preparado; publicación desde Cloudflare).
- Revisión legal profesional de condiciones y titular; registro de
  marca si el nombre empieza a valer dinero.
- Ofuscación, licencias de pago o servicios anti-copia: solo si el
  ingreso lo justifica; hoy no compensan.
