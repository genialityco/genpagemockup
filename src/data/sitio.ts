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

export interface Producto { id: string; nombre: string; titulo: string; que: string; href?: string }

export const productos: Producto[] = [
  { id: 'gen-on', nombre: 'Gen.On', href: '/gen-on/', titulo: 'Plataforma de seguimiento que ayuda a las personas a continuar', que: 'Gen.On ayuda a las organizaciones a acompañar a las personas durante tratamientos, cursos y procesos de cambio de hábitos. Envía comunicaciones de seguimiento y propone pequeños pasos para facilitar la continuidad y la reactivación de quienes se han desconectado.' },
  { id: 'gen-oma', nombre: 'Gen.oma', href: '/gen-oma/', titulo: 'Asistente que responde con el conocimiento de su organización', que: 'Gen.oma permite consultar el conocimiento y la documentación de una organización mediante un asistente que responde preguntas y señala las fuentes utilizadas. Facilita encontrar información institucional y aprovechar el conocimiento que ya existe en los equipos.' },
  { id: 'gen-live', nombre: 'Gen.Live', href: '/gen-live/', titulo: 'Eventos virtuales y transmisiones en vivo para reunirse desde cualquier ciudad', que: 'Gen.Live facilita la transmisión de eventos en vivo para reunir audiencias que se encuentran en distintas ciudades. Permite ampliar el acceso a congresos, encuentros y actividades institucionales mediante experiencias digitales de participación.' },
  { id: 'gen-campus', nombre: 'Gen.Campus', href: '/gen-campus/', titulo: 'Formación virtual con la imagen de su organización', que: 'Gen.Campus permite ofrecer cursos y procesos de formación en línea con la identidad visual de cada organización. Es una solución para desarrollar programas educativos, capacitar comunidades y facilitar el acceso a contenidos de aprendizaje.' },
  { id: 'gen-posters', nombre: 'Gen.Pósters', href: '/gen-posters/', titulo: 'Pósteres científicos digitales para que más personas conozcan cada investigación', que: 'Gen.Pósters facilita la presentación y consulta de investigaciones mediante pósteres científicos digitales. Ayuda a congresos, universidades y sociedades científicas a divulgar trabajos académicos y ampliar las oportunidades de consulta e interacción.' },
  { id: 'magnetic', nombre: 'Magnetic', titulo: 'Ruedas de negocios y networking entre personas que pueden trabajar juntas', que: 'Magnetic conecta participantes, empresas y organizaciones en encuentros empresariales mediante reuniones alineadas con sus intereses y objetivos. Facilita la gestión de agendas, las ruedas de negocios y las conexiones con intención, antes, durante y después de los eventos.', href: familia.magnetic },
  { id: 'kinemo', nombre: 'KINEMO', titulo: 'Juegos y experiencias interactivas para marcas y eventos', que: 'KINEMO desarrolla juegos, dinámicas y experiencias interactivas para marcas, ferias, stands y eventos. Combina creatividad y tecnología para convertir la participación del público en una experiencia activa y memorable.', href: familia.kinemo },
  { id: 'gen-lab', nombre: 'Gen.Lab', href: '/gen-lab/', titulo: 'Diseño de eventos que convocan a asistentes y patrocinadores', que: 'Gen.Lab acompaña a organizaciones y productores en la conceptualización y desarrollo de eventos. Integra diseño de la experiencia, convocatoria, relacionamiento con patrocinadores y coordinación de componentes necesarios para hacer realidad el encuentro.' },
  { id: 'comunicacion', nombre: 'Comunicación', href: '/comunicacion/', titulo: 'Redes, web y prensa para que se conozca el trabajo de su gremio o asociación', que: 'Apoyamos a gremios y asociaciones en la planeación y ejecución de su comunicación institucional: estrategia de contenidos, gestión de redes sociales, desarrollo y actualización web, diseño gráfico y apoyo en prensa. Convertimos información especializada en contenidos claros, útiles y relevantes para sus públicos.' },
  { id: 'asambleas', nombre: 'Asambleas', href: '/asambleas/', titulo: 'Quórum, votaciones y memoria de la asamblea en un mismo servicio', que: 'Acompañamos a asociaciones, gremios, empresas y conjuntos residenciales antes, durante y después de su asamblea: registro de asistentes y poderes, control del quórum y los coeficientes, votación desde el celular o con controles electrónicos, grabación, transcripción y apoyo al acta.' },
];

export const soluciones = [
  { id: 'salud', nombre: 'Salud', titulo: 'Comunicación y tecnología para acompañar a pacientes y profesionales', frase: 'Ayudamos a instituciones, sociedades científicas y profesionales de la salud a fortalecer la educación de pacientes, el seguimiento de procesos, la formación médica y la divulgación de conocimiento. Creamos herramientas digitales y experiencias de comunicación que facilitan la continuidad del cuidado y el intercambio de conocimiento entre profesionales.', destino: 'Gen.Health', href: familia.genhealth },
  { id: 'gremios', nombre: 'Gremios y asociaciones', titulo: 'Formación, encuentros de negocios y comunicación para sus afiliados', frase: 'Ayudamos a gremios, cámaras de comercio y asociaciones a fortalecer la relación con sus afiliados mediante formación virtual, comunicación institucional, eventos y encuentros empresariales. Integramos plataformas y experiencias que facilitan la participación, la actualización y la conexión entre empresas y profesionales.', destino: 'los servicios para gremios', href: '/gremios/' },
  { id: 'eventos', nombre: 'Organizadores de eventos', titulo: 'Tecnología y producción para el evento que usted imagina', frase: 'Acompañamos a organizadores, productores y entidades en el diseño y desarrollo de eventos. Apoyamos la conceptualización, la convocatoria, la gestión de patrocinios, las experiencias interactivas y las soluciones tecnológicas para que cada evento cumpla sus objetivos y genere valor para sus asistentes.', destino: 'Gen.Lab', href: '/gen-lab/' },
  { id: 'empresas', nombre: 'Empresas', titulo: 'Experiencias interactivas que acercan las personas a su marca', frase: 'Creamos juegos, activaciones y experiencias interactivas para que las empresas acerquen sus marcas a las personas en ferias, congresos, eventos y espacios comerciales. Integramos diseño y tecnología para impulsar la participación y generar interacciones memorables.', destino: 'KINEMO', href: familia.kinemo },
  { id: 'agencias', nombre: 'Agencias', titulo: 'Un aliado en tecnología y producción para hacer realidad sus ideas', frase: 'Somos aliados de agencias creativas, BTL y de publicidad que necesitan llevar sus ideas a la realidad. Nos integramos a sus equipos para desarrollar la tecnología, los juegos, las experiencias interactivas y la producción técnica que hacen posible ejecutar propuestas para sus clientes.', destino: 'los servicios para agencias', href: '/agencias/' },
];
