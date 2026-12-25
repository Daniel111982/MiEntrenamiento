// Verificación de medios del catálogo (fase A, 2026-12-25).
// Registro en código, por id, de los medios claramente contradictorios
// detectados en la auditoría del catálogo. Vive fuera del objeto ejercicio
// para que se aplique siempre, también cuando un global de Supabase con el
// mismo id reemplaza al ejercicio base. Ocultar aquí NO deja la ficha sin
// demostración: la app sustituye el medio por la animación e imágenes
// inicio/fin propias de DanTal (js/tecnica.js), correctas para ese ejercicio.
// Reversible y auditable: cada entrada lleva el motivo. Los dudosos no
// están aquí; quedan para la revisión de la fase D.
export const GIF_OCULTOS = {
  'sentadilla-peso': 'Salto con caída, no sentadilla controlada sin peso',
  'bulgara': 'Salto con barra, no búlgara con empeine en banco',
  'zancada-atras': 'Zancada con barra, no zancada atrás sin material',
  'remo-maquina': 'Remo a un brazo en Smith, no remo en máquina con pecho apoyado',
  'superman': 'Hiperextensión en banco romano, no superman en el suelo',
  'sentadilla-pared': 'Sentadilla dinámica Frankenstein, no isométrica en pared',
  'curl-femoral-fitball': 'Curl diagonal a una pierna con fitball, no deslizante bilateral',
  'curl-toalla': 'Curl concentrado con banda, no isométrico con toalla',
  'press-frances': 'Extensión tumbado, no mancuerna sobre la cabeza con ambas manos',
  'prensa-horizontal': 'Prensa a una pierna, no prensa horizontal bilateral',
  'hip-thrust-maquina': 'Extensión de cadera de pie, no hip thrust en máquina',
  'patada-gluteo': 'Hiperextensión inversa bilateral, no patada en máquina',
  'pec-deck': 'Press de pecho en máquina, no aperturas pec deck',
  'pullover-maquina': 'Pullover tumbado con barra, no pullover en máquina',
  'remo-alto-maquina': 'Remo vertical agarre inverso, no remo al cuello en máquina',
  'curl-biceps-maquina': 'Curl en Smith, no máquina con codos en almohadilla',
  'extension-triceps-maquina': 'Extensión inclinada en Smith, no máquina dedicada',
};
export const REPDB_OCULTOS = {
  'sentadilla-barra': 'RepDB: sentadilla overhead con barra sobre la cabeza',
  'remo-maquina': 'RepDB: ergómetro de remo, no remo en máquina con pecho apoyado',
  'patada-gluteo': 'RepDB: patada a cuatro patas, no en máquina',
  'hip-thrust-maquina': 'RepDB: hip thrust en Smith, no máquina dedicada',
  'press-inclinado-maquina': 'RepDB: press inclinado en Smith, no máquina dedicada',
  'sentadilla-pared': 'RepDB: sentadilla isométrica libre sin pared',
  'pajaro': 'RepDB: bird-dog, no pájaros con mancuernas',
  'laterales-bandas': 'RepDB: caminata lateral con banda, no elevación lateral',
  'remo-alto-maquina': 'RepDB: jalón tras nuca, no remo al cuello en máquina',
  'triceps-bandas': 'RepDB: extensión TRX, no extensión con banda anclada en alto',
  'pullover-maquina': 'RepDB: pullover con disco tumbado, no pullover en máquina',
};
export const medioOculto = (id, medio) =>
  Boolean(id && (medio === 'gif' ? GIF_OCULTOS[id] : medio === 'repdb' ? REPDB_OCULTOS[id] : false));
