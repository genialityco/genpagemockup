export const sitio = {
  nombre: 'Geniality',
  razonSocial: 'Geniality S.A.S.',
  correo: 'contacto@geniality.com.co',
  whatsapp: '+57 322 438 7523',
  whatsappHref: 'https://wa.me/573224387523?text=Hola%2C%20quiero%20conversar%20con%20Geniality',
  redes: [
    { nombre: 'YouTube', href: 'https://www.youtube.com/@genialitylab' },
    { nombre: 'Instagram', href: 'https://www.instagram.com/geniality_experiencias/' },
  ],
};

/** Los otros tres sitios de la familia. */
export const familia = {
  genhealth: 'https://genhealth.geniality.com.co/',
  magnetic: 'https://magneticevents.co/',
  kinemo: 'https://kinemo.co/',
};

/** En la portada el menú recorre sus secciones. `fuera`: a dónde lleva desde las demás páginas. */
export const menu: { nombre: string; href: string; fuera?: string }[] = [
  { nombre: 'Soluciones', href: '/#soluciones' },
  { nombre: 'Productos', href: '/#productos' },
  { nombre: 'Casos', href: '/#casos', fuera: '/casos/' },
  { nombre: 'Nosotros', href: '/#nosotros' },
];

export interface Producto { id: string; nombre: string; que: string; href?: string }

export const productos: Producto[] = [
  { id: 'gen-on', nombre: 'Gen.On', href: '/gen-on/', que: 'Acompaña a las personas para que terminen lo que empezaron: un tratamiento, un curso o un hábito.' },
  { id: 'gen-oma', nombre: 'Gen.oma', href: '/gen-oma/', que: 'Responde las preguntas de su equipo con el conocimiento de su organización, y muestra la fuente.' },
  { id: 'gen-live', nombre: 'Gen.Live', href: '/gen-live/', que: 'Eventos en vivo para reunir a personas que están en distintas ciudades.' },
  { id: 'gen-campus', nombre: 'Gen.Campus', href: '/gen-campus/', que: 'Cursos en línea con el nombre y la imagen de su organización.' },
  { id: 'gen-posters', nombre: 'Gen.Pósters', href: '/gen-posters/', que: 'Pósters digitales para que más personas conozcan cada investigación.' },
  { id: 'magnetic', nombre: 'Magnetic', que: 'Encuentros de negocios entre personas que pueden trabajar juntas.', href: familia.magnetic },
  { id: 'kinemo', nombre: 'KINEMO', que: 'Juegos y experiencias interactivas para eventos y marcas.', href: familia.kinemo },
  { id: 'gen-lab', nombre: 'Gen.Lab', href: '/gen-lab/', que: 'Le ayuda a lograr un evento al que las personas quieran asistir y que los patrocinadores quieran apoyar.' },
  { id: 'comunicacion', nombre: 'Comunicación', href: '/comunicacion/', que: 'Para que más personas conozcan y valoren el trabajo de su organización, en redes, web y prensa.' },
  { id: 'asambleas', nombre: 'Asambleas', href: '/asambleas/', que: 'Para que su gente llegue sabiendo qué se va a decidir.' },
];

export const soluciones = [
  { id: 'salud', nombre: 'Salud', frase: 'En una consulta hay poco tiempo para todo lo que quisiera explicar. Le ayudamos a acompañar a sus pacientes después de la cita y a compartir lo que sabe con otros colegas.', destino: 'Gen.Health', href: familia.genhealth },
  { id: 'gremios', nombre: 'Gremios y cámaras', frase: 'Sus afiliados esperan formarse, conocer a otras personas y estar al tanto de lo que pasa en su sector. Podemos ayudarle con los cursos, los eventos, los encuentros de negocios y la comunicación.', destino: 'los servicios para gremios', href: '/gremios/' },
  { id: 'eventos', nombre: 'Organizadores de eventos', frase: 'Organizar un evento toma meses y muchas decisiones. Podemos acompañarlo en la idea, la convocatoria y los patrocinadores, para que el resultado se parezca a lo que imaginó.', destino: 'Gen.Lab', href: '/gen-lab/' },
  { id: 'empresas', nombre: 'Empresas', frase: 'Si quiere que las personas se acerquen a su marca, podemos crear con usted un juego o una experiencia que disfruten en su stand o en su evento.', destino: 'KINEMO', href: familia.kinemo },
  { id: 'agencias', nombre: 'Agencias', frase: 'A su cliente le gustó la idea y ahora hay que producirla. Trabajamos con su equipo para resolver la tecnología y hacerla realidad.', destino: 'KINEMO', href: familia.kinemo },
];
