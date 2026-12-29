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
  { id: 'gen-on', nombre: 'Gen.On', que: 'Seguimiento que ayuda a las personas a continuar.' },
  { id: 'gen-oma', nombre: 'Gen.oma', que: 'El conocimiento de su organización, con IA.' },
  { id: 'gen-live', nombre: 'Gen.Live', que: 'Transmisiones en vivo con la marca de su organización.' },
  { id: 'gen-campus', nombre: 'Gen.Campus', que: 'Cursos en línea con la marca de su organización.' },
  { id: 'gen-posters', nombre: 'Gen.Pósters', que: 'Pósters digitales para congresos y universidades.' },
  { id: 'magnetic', nombre: 'Magnetic', que: 'Ruedas de negocios y encuentros empresariales.', href: familia.magnetic },
  { id: 'kinemo', nombre: 'KINEMO', que: 'Experiencias y juegos interactivos para eventos.', href: familia.kinemo },
  { id: 'gen-lab', nombre: 'Gen.Lab', que: 'Congresos y eventos que la gente quiere vivir.' },
  { id: 'comunicacion', nombre: 'Comunicación', que: 'Redes, web, diseño y prensa para asociaciones y gremios.' },
];

export const soluciones = [
  { nombre: 'Salud', frase: 'Que el conocimiento médico llegue a tiempo, al colega que lo necesita y al paciente que lo espera.', destino: 'Gen.Health', href: familia.genhealth },
  { nombre: 'Gremios y cámaras', frase: 'Que la confianza de sus afiliados se convierta en negocios entre ellos.', destino: 'Magnetic', href: familia.magnetic },
  { nombre: 'Organizadores de eventos', frase: 'Que el día que lleva meses imaginando se parezca a lo que soñó.', destino: 'Gen.Lab', href: '/#gen-lab' },
  { nombre: 'Empresas', frase: 'Que su público participe, se divierta y se acuerde de su marca.', destino: 'KINEMO', href: familia.kinemo },
  { nombre: 'Agencias', frase: 'Que la idea que le prometió a su cliente se haga realidad sin quitarle el sueño.', destino: 'KINEMO', href: familia.kinemo },
];
