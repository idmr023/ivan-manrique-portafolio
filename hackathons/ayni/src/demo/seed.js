// Datos ficticios de la demo. Parten de datos/semilla.json (el barrio de la demo del hackathon) y agregan
// lo que en la app real escriben los vecinos: cuentas, opiniones con estrellas, comentarios y puntos.
// Nada de esto es real: nombres inventados, celulares 900 000 0xx y sin DNI (solo una huella falsa).
import semilla from '../../datos/semilla.json'

const MIN = 60000, HORA = 60 * MIN, DIA = 24 * HORA
export const PIN_DEMO = '1234'

// Celda (~300 m) donde cae la ubicacion fija de la demo (Surquillo): ahi "viven" las cuentas demo
const CELDA_DEMO = { lat: -12.1122, lng: -77.0229 }

/** Cuentas para el login demo (botones "Entrar como ..." de Registro, sin contrasena). */
export const CUENTAS_DEMO = [
  { id: 'vec_demo', nombre: 'Rosa Quispe', telefono: '900000120', rol: 'vecina', detalle: 'Publica, opina, pide ayuda y canjea sus 44 puntos' },
  { id: 'vec_lucho', nombre: 'Lucho Paredes', telefono: '900000121', rol: 'dueño de negocio', detalle: 'Administra la Bodega Don Lucho en el mapa' },
]
export const dniHashDemo = (id) => `demo_${id}` // huella falsa: en la demo no existe ningun DNI

const VECINOS = [
  ['vec_01', 'Juan P.'], ['vec_02', 'María G.'], ['vec_03', 'Carlos M.'], ['vec_04', 'Ana T.'], ['vec_05', 'Luis R.'],
  ['vec_06', 'Elena S.'], ['vec_07', 'Pedro F.'], ['vec_08', 'Sofía B.'], ['vec_09', 'Jorge H.'], ['vec_10', 'Lucía C.'],
]
const nombreDe = Object.fromEntries([...VECINOS, ...CUENTAS_DEMO.map((c) => [c.id, c.nombre])])

const usuario = (id, nombre, telefono, extra = {}) => ({
  id, nombre, telefono, whatsappVisible: true, dniHash: dniHashDemo(id), verificacion: 'reniec', verificado: false,
  avales: [], puntosAyni: 0, zonaAprox: CELDA_DEMO, idioma: 'es', ...extra,
})

// Opinion con estrellas (a un negocio o a un vecino): misma forma que escriben Negocio.jsx y Vecino.jsx
const opinion = (de, para, estrellas, texto, hace, negocio) => ({
  id: `rec_${de}_${para}`, autorId: de, deId: de, deNombre: nombreDe[de], paraId: para,
  ...(negocio ? { paraTipo: 'negocio', paraNombre: negocio } : { paraNombre: nombreDe[para] }), estrellas, texto, hace,
})
// Movimiento del libro de puntos (lib/puntos.js): ayudaId es quien gana los puntos
const puntos = (id, tipo, ayudaId, recibeId, n, hace) => ({
  id, tipo, autorId: recibeId, ayudaId, ayudaNombre: nombreDe[ayudaId], recibeId, recibeNombre: nombreDe[recibeId], puntos: n, motivo: null, hace,
})

/** Todas las colecciones de la demo: { coleccion: [documentos] }, con `fecha` relativa al momento de sembrar. */
export function crearSemilla(ahora = Date.now()) {
  const negocio = (id) => semilla.negocios_oficios.find((n) => n.id === id).nombre
  const HACE_PUB = [25 * MIN, 2 * HORA, 5 * HORA, DIA, 2 * DIA, 3 * DIA]
  const data = {
    ...semilla,
    // La bodega tiene dueno en la demo, para mostrar "Mi negocio" con la cuenta de Lucho
    negocios_oficios: semilla.negocios_oficios.map((n) => (n.id === 'neg_01' ? { ...n, autorId: 'vec_lucho', autorNombre: 'Lucho Paredes', estado: 'activo' } : n)),
    publicaciones: [
      ...semilla.publicaciones.map((p, i) => ({ ...p, hace: HACE_PUB[i] ?? (i + 1) * DIA })),
      { id: 'pub_07', tipo: 'OFREZCO', categoria: 'Hogar', texto: 'Presto mi escalera de 2 metros, la recoges en mi casa', geo: CELDA_DEMO, autorId: 'vec_demo', autorNombre: 'Rosa Quispe', estado: 'activa', autorWhatsapp: '900000120', hace: 9 * HORA },
      { id: 'pub_08', tipo: 'RECOMIENDO', categoria: 'Alimentos', texto: 'El pan de La Espiga de Oro sale caliente a las 6 pm, vayan temprano', geo: CELDA_DEMO, autorId: 'vec_demo', autorNombre: 'Rosa Quispe', estado: 'activa', autorWhatsapp: '900000120', hace: 4 * DIA },
    ],
    // La vigencia siempre queda en el futuro, se abra la demo cuando se abra
    recompensas: semilla.recompensas.map((r) => ({ ...r, vigencia: `${new Date(ahora).getFullYear() + 1}-12-31` })),
    usuarios: [
      ...VECINOS.map(([id, nombre], i) => usuario(id, nombre, `9000001${id.slice(-2)}`, { verificado: i % 3 === 0 })),
      usuario('vec_demo', 'Rosa Quispe', '900000120', { verificado: true, avales: ['vec_02', 'vec_08'] }),
      usuario('vec_lucho', 'Lucho Paredes', '900000121'),
    ],
    recomendaciones: [
      opinion('vec_02', 'neg_01', 5, 'Don Lucho fía cuando falta para el pan. Abre hasta tarde.', 2 * DIA, negocio('neg_01')),
      opinion('vec_05', 'neg_01', 4, 'Buen surtido, a veces hay cola en la noche.', 6 * DIA, negocio('neg_01')),
      opinion('vec_04', 'neg_04', 5, 'Me arregló la fuga en 20 minutos y cobró lo justo.', 3 * DIA, negocio('neg_04')),
      opinion('vec_09', 'neg_09', 5, 'Las papas y la crema de ají, lo mejor del barrio.', DIA, negocio('neg_09')),
      opinion('vec_06', 'neg_06', 4, 'El menú alcanza y sobra. Llegar antes de la 1.', 5 * DIA, negocio('neg_06')),
      opinion('vec_08', 'neg_14', 5, 'Siempre me orientan con los genéricos.', 8 * DIA, negocio('neg_14')),
      opinion('vec_02', 'vec_demo', 5, 'Me prestó su escalera sin conocerme. Muy buena vecina.', 3 * DIA),
      opinion('vec_08', 'vec_demo', 5, 'Ayudó a repartir agua en el último corte.', 12 * DIA),
      opinion('vec_04', 'vec_03', 5, 'Dejó mi lavadora como nueva.', 7 * DIA),
      opinion('vec_demo', 'vec_03', 4, 'Puntual y explica lo que arregla.', 10 * DIA),
    ],
    comentarios: [
      { id: 'com_01', publicacionId: 'pub_02', autorId: 'vec_05', autorNombre: 'Luis R.', texto: 'Yo tengo uno, te lo llevo en la tarde.', hace: 90 * MIN },
      { id: 'com_02', publicacionId: 'pub_04', autorId: 'vec_09', autorNombre: 'Jorge H.', texto: '¿Para qué grados das clases?', hace: 20 * HORA },
      { id: 'com_03', publicacionId: 'pub_04', autorId: 'vec_08', autorNombre: 'Sofía B.', texto: 'De 1.º a 5.º de secundaria.', hace: 19 * HORA },
      { id: 'com_04', publicacionId: 'pub_07', autorId: 'vec_02', autorNombre: 'María G.', texto: 'Gracias, Rosa. Paso mañana a las 10.', hace: 7 * HORA },
      { id: 'com_05', negocioId: 'neg_01', autorId: 'vec_06', autorNombre: 'Elena S.', texto: '¿Tienen balón de gas?', hace: 2 * DIA },
      { id: 'com_06', negocioId: 'neg_01', autorId: 'vec_lucho', autorNombre: 'Lucho Paredes', texto: 'Sí, llega los martes y viernes.', hace: 2 * DIA - HORA },
    ],
    // Libro de puntos: Rosa empieza con 44 (dos ayudas en Minka y dos recomendaciones recibidas)
    ayudas_intercambios: [
      { ...puntos('ayuda_demo_01', 'MINKA', 'vec_demo', 'vec_07', 20, 40 * DIA), confirmadoPorReceptor: true },
      { ...puntos('ayuda_demo_02', 'MINKA', 'vec_demo', 'vec_10', 20, 45 * DIA), confirmadoPorReceptor: true },
      puntos('recpts_vec_02_vec_demo', 'RECOMENDACION', 'vec_demo', 'vec_02', 2, 3 * DIA),
      puntos('recpts_vec_08_vec_demo', 'RECOMENDACION', 'vec_demo', 'vec_08', 2, 12 * DIA),
      puntos('recpts_vec_04_vec_03', 'RECOMENDACION', 'vec_03', 'vec_04', 2, 7 * DIA),
      puntos('recpts_vec_demo_vec_03', 'RECOMENDACION', 'vec_03', 'vec_demo', 2, 10 * DIA),
    ],
  }
  // deSemilla + fecha en milisegundos (misma forma que el modo local de lib/db.js)
  return Object.fromEntries(Object.entries(data).map(([col, docs]) => [
    col, docs.map(({ hace, ...d }, i) => ({ ...d, deSemilla: true, fecha: ahora - (hace ?? i * MIN) })),
  ]))
}
