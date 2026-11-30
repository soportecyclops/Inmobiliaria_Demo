import { crearTiempo } from './motor/tiempo.js';
import { crearTurnero } from './motor/turnero.js';

export const T = crearTiempo({
  paso: 60, abre: 540, cierra: 1080, abierto: (d) => d >= 1 && d <= 6,
  abreDia: (d) => (d === 6 ? 600 : 540), cierraDia: (d) => (d === 6 ? 780 : 1080),
  textoAbierto: 'Abierto ahora', verbo: 'cerramos',
  servicios: [
    { id: 'tasacion', n: 'Tasación de mi propiedad', p: 0, m: 60, d: '60 min' },
    { id: 'visita', n: 'Visita a una propiedad', p: 0, m: 60, d: '60 min' },
    { id: 'consulta', n: 'Consulta de venta o alquiler', p: 0, m: 60, d: '60 min' },
  ],
  equipo: [
    { id: 'carolina', n: 'Carolina Riera', corto: 'Carolina', rol: 'Ventas y tasaciones', esp: 'Compraventa en Caballito y Almagro. Acompaña desde la tasación hasta la escritura.', libres: [6], desde: 540, tono: '#B2703F' },
    { id: 'gustavo', n: 'Gustavo Lanza', corto: 'Gustavo', rol: 'Alquileres y administración', esp: 'Contratos, garantías y actualizaciones. Cobra al propietario, nunca al inquilino.', libres: [], desde: 600, tono: '#7E9CB8' },
    { id: 'julian', n: 'Julián Peralta', corto: 'Julián', rol: 'Tasador', esp: 'Mide, compara y firma el informe. Es quien va a tu propiedad.', libres: [4], desde: 540, tono: '#8FB59A' },
  ],
});
export const turnero = crearTurnero({
  T, WA: '5491166554433', negocio: 'Riera Propiedades', lugar: 'Av. Rivadavia\\, Caballito\\, CABA',
  equipo: { rotulo: 'Martillero', titulo: 'Elegí con quién hablar', recomendado: 'Recomendado para tu consulta', sin: 'El primer horario con lugar, con quien esté.' },
  tituloServicio: 'Elegí qué necesitás', prefijoNota: 'Datos',
  campos: [
    { id: 'tel', label: 'Teléfono (WhatsApp)', tipo: 'tel', auto: 'tel', req: true, err: 'Dejanos un teléfono para confirmarte la visita.' },
    { id: 'dir', label: 'Dirección o barrio de la propiedad', tipo: 'text', auto: 'street-address', req: false },
  ],
  etiquetaNota: 'Contanos un poco más', placeholderNota: 'Por ejemplo: "quiero vender y mudarme a un lugar más chico".',
  mensaje: (est, c) => 'Hola, soy ' + est.nombre + '. Quiero reservar «' + c.servicio.n + '»' + (c.pro ? ' con ' + c.pro.corto : '') + ' el ' + c.cuando + '. Mi teléfono: ' + (est.campos.tel || '-') + '.' + (est.campos.dir ? ' Propiedad: ' + est.campos.dir + '.' : '') + (est.nota ? ' ' + est.nota : ''),
  notaDemo: 'Demo: la visita no queda registrada hasta que la confirme la inmobiliaria. No lleva costo ni compromiso.',
});
