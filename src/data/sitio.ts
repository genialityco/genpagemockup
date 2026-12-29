export const sitio = {
  nombre: 'Geniality',
  razonSocial: 'Geniality S.A.S.',
  correo: 'contacto@geniality.com.co',
  whatsapp: '+57 322 438 7523',
  whatsappHref: 'https://wa.me/573224387523?text=Hola%2C%20quiero%20conversar%20con%20Geniality',
  redes: [
    { nombre: 'YouTube', href: 'https://www.youtube.com/@genialitylab' },
    { nombre: 'Instagram', href: 'https://www.instagram.com/geniality_sas/' },
  ],
};

/** Los otros tres sitios de la familia. */
export const familia = {
  genhealth: 'https://genhealth.geniality.com.co/',
  magnetic: 'https://magneticevents.co/',
  kinemo: 'https://kinemo.co/',
};

export const menu = [
  { nombre: 'Soluciones', href: '/#soluciones' },
  { nombre: 'Productos', href: '/#productos' },
  { nombre: 'Casos', href: '/#casos' },
  { nombre: 'Nosotros', href: '/#nosotros' },
];

export interface Producto { id: string; nombre: string; que: string; href?: string }

/**
 * Los que aún no tienen página van sin `href`, para no enlazar a algo que no existe.
 * Al crear la página, se agrega aquí su dirección y se quita la regla 302 de public/_redirects.
 */
export const productos: Producto[] = [
  { id: 'gen-on', nombre: 'Gen.On', que: 'Acompaña a quien empezó algo y está a punto de dejarlo.' },
  { id: 'gen-oma', nombre: 'Gen.oma', que: 'Reúne lo que su equipo ha aprendido y responde contándole de dónde lo sacó.' },
  { id: 'gen-live', nombre: 'Gen.Live', que: 'Para vivir juntos un evento, aunque cada quien esté en su ciudad.' },
  { id: 'gen-campus', nombre: 'Gen.Campus', que: 'Cursos en línea que llevan el nombre de su organización.' },
  { id: 'gen-posters', nombre: 'Gen.Pósters', que: 'Para que una investigación encuentre quién la lea, en pósters digitales.' },
  { id: 'magnetic', nombre: 'Magnetic', que: 'Sienta a la misma mesa a personas que tenían que conocerse.', href: familia.magnetic },
  { id: 'kinemo', nombre: 'KINEMO', que: 'Juegos y experiencias que la gente cuenta cuando llega a la casa.', href: familia.kinemo },
  { id: 'gen-lab', nombre: 'Gen.Lab', que: 'Congresos y eventos pensados desde quien los va a vivir.' },
  { id: 'comunicacion', nombre: 'Comunicación', que: 'Redes, web, diseño y prensa para asociaciones y gremios que tienen mucho por contar.' },
];

export const soluciones = [
  { id: 'salud', nombre: 'Salud', frase: 'Usted sabe cuánto cabe en una consulta de pocos minutos. Queremos que eso que explicó acompañe al paciente hasta la casa, y que le llegue a tiempo al colega que lo necesita.', destino: 'Gen.Health', href: familia.genhealth },
  { id: 'gremios', nombre: 'Gremios y cámaras', frase: 'Sus afiliados se saludan en cada evento y a veces no saben cuánto podrían hacer juntos. Ya se tienen confianza. Falta sentarlos a conversar.', destino: 'Magnetic', href: familia.magnetic },
  { id: 'eventos', nombre: 'Organizadores de eventos', frase: 'Lleva meses imaginando ese día y hay noches en que se despierta pensando en un detalle. Nos encantaría ayudarle a que se parezca a lo que soñó.', destino: 'Gen.Lab', href: '/#gen-lab' },
  { id: 'empresas', nombre: 'Empresas', frase: 'Piense en la última marca que le sacó una sonrisa. Así quisiéramos que se acordaran de la suya: por haber jugado, participado y pasado un buen rato.', destino: 'KINEMO', href: familia.kinemo },
  { id: 'agencias', nombre: 'Agencias', frase: 'Le contó la idea a su cliente y se le iluminaron los ojos. Ahora hay que hacerla realidad, y para eso cuenta con nosotros.', destino: 'KINEMO', href: familia.kinemo },
];
