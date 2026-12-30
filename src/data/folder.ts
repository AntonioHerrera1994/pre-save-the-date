// Contenido del folder del home. Las fotos se nombran como su archivo (sin extensión)
// y pueden estar en src/assets/folder/ o en src/assets/img/.

export const tituloFolder = 'Todo lo que podemos crear juntos';

export interface Ficha {
  id: string;
  nombre: string;
  texto: string;
  portada: string;
  fotos: [archivo: string, descripcion: string][];
  lista?: string[];
  url?: string;
  enlace?: string;
  /** true: las fotos son referencias del estilo, no trabajos propios. */
  referencias?: boolean;
}

// Pestaña 1. Los tres primeros van en cuadros grandes; los demás, en la línea "También hacemos".
export const servicios: Ficha[] = [
  {
    id: 'direccion-creativa', nombre: 'Dirección creativa', portada: 'servicio-direccion',
    texto: 'Conceptualizamos la estética de tu evento desde el primer detalle hasta el último. Todo lleva plan de trabajo, agenda de entrega, manual de identidad y pruebas de impresión.',
    fotos: [['servicio-direccion', 'Papelería de boda con sobre, fotografía y papel vegetal'], ['papeleria-boda', 'Menús, tarjetas y fotografías sobre la mesa']],
    url: '/paquetes/', enlace: 'Ver paquetes de diseño',
  },
  {
    id: 'invitacion-digital', nombre: 'Invitación digital', portada: 'servicio-invitacion',
    texto: 'Piezas interactivas y elegantes que sorprenden a tus invitados desde el primer clic. Puedes sumar confirmación de asistencia, mesas y recordatorios por WhatsApp.',
    fotos: [['servicio-invitacion', 'Invitación digital de boda en un celular'], ['invitaciones-digitales-celulares', 'Invitaciones digitales en varios celulares']],
    url: '/invitaciones-digitales/', enlace: 'Ver planes y precios',
  },
  {
    id: 'branding-de-autor', nombre: 'Branding de autor', portada: 'moodboard',
    texto: 'Una identidad visual única que convierte tu evento en una marca que se recuerda: logotipo, monograma, paleta y todas sus aplicaciones.',
    fotos: [['moodboard', 'Moodboard de boda con paleta, tipografía y papelería'], ['servilleta-ilustrada', 'Servilleta con ilustración personalizada']],
    url: '/paquetes/', enlace: 'Ver paquetes de diseño',
  },
  {
    id: 'estilismo-visual', nombre: 'Estilismo visual', portada: 'servicio-estilismo',
    texto: 'Curamos cada elemento visual para que tu evento cuente una historia coherente y bella.',
    fotos: [['servicio-estilismo', 'Moodboard con fotografías, telas y paleta de color'], ['letrero-bienvenida', 'Letrero de bienvenida de boda']],
    url: '/paquetes/', enlace: 'Ver paquetes de diseño',
  },
  {
    id: 'website', nombre: 'Website', portada: 'servicio-website',
    texto: 'Tu propio sitio web: comparte detalles, RSVP y recuerdos en un solo lugar editorial.',
    fotos: [['servicio-website', 'Sitio web de boda en pantalla'], ['sitio-web-boda', 'Diseño de sitio web de boda con historia y ubicación']],
    url: '/paquetes/', enlace: 'Ver paquetes con sitio web',
  },
  {
    id: 'reels', nombre: 'Reels', portada: 'servicio-reels',
    texto: 'Piezas audiovisuales con ritmo y estilo para anunciar tu evento y emocionarte al verlos.',
    fotos: [['servicio-reels', 'Celular grabando a una pareja de novios']],
    url: '/paquetes/#contenido-evento', enlace: 'Ver contenido para el evento',
  },
];

// Pestaña 2. La portada es la ilustración.
export const eventos: (Ficha & { resumen: string })[] = [
  {
    id: 'bodas', nombre: 'Bodas', resumen: 'Desde la pedida hasta el postboda', portada: 'ilustra-bodas',
    texto: 'Acompañamos cada momento de su historia con la misma identidad, del “sí” al último brindis.',
    lista: ['Pedida de mano', 'Fiesta de compromiso', 'Despedida de soltera', 'Boda civil', 'Boda religiosa', 'Boda', 'Postboda'],
    fotos: [['evento-boda', 'Novios abrazados bajo el velo'], ['evento-pedida', 'Pedida de mano al atardecer'], ['evento-despedida', 'Accesorios de despedida de soltera']],
  },
  {
    id: 'eventos-familiares', nombre: 'Eventos familiares', resumen: 'Celebraciones memorables', portada: 'ilustra-familiares',
    texto: 'Celebraciones para la gente que más quieres, con diseño a la medida de cada edad y cada ocasión.',
    lista: ['Cumpleaños', 'Infantiles', 'Mascotas', 'Baby shower', 'Gender reveal', 'Bautizos', 'XV años'],
    fotos: [['evento-xv', 'Pastel de XV años con flores'], ['evento-cumpleanos', 'Pastel de cumpleaños con velas al atardecer'], ['evento-revelacion', 'Detalles rosas y azules de una revelación de género'], ['evento-baby-shower', 'Regalos de baby shower']],
  },
  {
    id: 'otros-eventos', nombre: 'Otros eventos', resumen: 'Corporativos y ocasiones especiales', portada: 'ilustra-otros',
    texto: 'Si reúne personas y merece recordarse, también lo diseñamos.',
    lista: ['Eventos corporativos', 'Posadas', 'Divorce party', 'Funeral'],
    fotos: [['evento-conferencia', 'Público en una conferencia'], ['evento-concierto', 'Fiesta con confeti frente al escenario']],
  },
];

// Pestaña 3.
export const estilos: Ficha[] = [
  {
    id: 'estilo-editorial', nombre: 'Editorial', portada: 'postal-save-the-date',
    texto: 'Una boda que se siente como una portada de revista. Líneas limpias, tipografía sofisticada y una narrativa visual que convierte cada detalle en una pieza de arte contemporáneo. Para parejas que quieren elegancia con carácter.',
    fotos: [['postal-save-the-date', 'Postal save the date en blanco y negro'], ['editorial-beso', 'Novios besándose entre invitados en movimiento'], ['invitaciones-digitales-celulares', 'Invitaciones digitales en varios celulares'], ['papeleria-boda', 'Papelería sobre la mesa de boda'], ['editorial-copa', 'Copa de champaña en blanco y negro'], ['sitio-web-boda', 'Sitio web de boda en blanco y negro']],
  },
  {
    id: 'estilo-soft-romance', nombre: 'Soft Romance', portada: 'romance-0', referencias: true,
    texto: 'Delicada, cálida y profundamente emocional. Texturas suaves, tonos neutros y detalles que parecen susurrar amor. Una estética que envuelve la historia de la pareja en un aura íntima y atemporal.',
    fotos: [['romance-0', 'Invitación en tonos crema con sobre floral'], ['romance-1', 'Invitación con rosas, anillos y moños'], ['romance-2', 'Papel y copas bajo luz natural'], ['romance-4', 'Anillo en caja con flores blancas'], ['romance-5', 'Tarjeta sobre satén blanco'], ['romance-7', 'Mano con anillo sobre velo de encaje']],
  },
  {
    id: 'estilo-minimal', nombre: 'Minimal', portada: 'minimal-4', referencias: true,
    texto: 'Menos, pero mejor. Espacios en blanco, composición precisa y una belleza silenciosa que habla por sí sola. Ideal para quienes encuentran lujo en la simplicidad.',
    fotos: [['minimal-4', 'Save the date blanco con caligrafía fina'], ['minimal-0', 'Letrero de bienvenida blanco con velas'], ['minimal-1', 'Novios abrazados contra el cielo azul'], ['minimal-3', 'Letrero de boda en blanco y negro']],
  },
  {
    id: 'estilo-special', nombre: 'Special', portada: 'special-0', referencias: true,
    texto: 'Bodas que no siguen reglas. Momentos únicos, historias que no se repiten y una producción visual diseñada a la medida de lo extraordinario. Para parejas que celebran diferente.',
    fotos: [['special-0', 'Invitación con retratos de gatos y moños'], ['special-gatos', 'Novios con máscaras de gato'], ['letrero-bienvenida', 'Letrero de bienvenida con el perro de los novios'], ['special-1', 'Cajas de cerillos ilustradas con perros'], ['special-huella', 'Manos de los novios con la pata de su perro'], ['servilleta-ilustrada', 'Servilleta ilustrada con dos mascotas'], ['special-7', 'Menú de bebidas con mascotas ilustradas'], ['special-coctel', 'Barra de bebidas con menú ilustrado'], ['special-3', 'Novia acompañada de su perro']],
  },
  {
    id: 'estilo-beach', nombre: 'Beach', portada: 'beach-3', referencias: true,
    texto: 'Luz natural, brisa marina y una paleta que celebra la libertad. Una colección que captura la magia de casarse frente al mar: desenfadada, luminosa y eternamente romántica.',
    fotos: [['beach-3', 'Invitación con conchas y perlas en tonos arena'], ['beach-1', 'Conchas con nombres en caligrafía'], ['beach-2', 'Papelería azul sobre la arena'], ['beach-4', 'Tabla de surf como menú de boda'], ['beach-5', 'Lugar de mesa con estrella de mar'], ['beach-6', 'Invitación, anillos y conchas']],
  },
  {
    id: 'estilo-boho', nombre: 'Boho', portada: 'boho-4', referencias: true,
    texto: 'Flores silvestres, texturas naturales y un espíritu libre que lo impregna todo. La colección Boho celebra la autenticidad y la belleza sin artificio, donde cada elemento cuenta una historia propia.',
    fotos: [['boho-4', 'Invitación en papel kraft con sello de cera'], ['boho-1', 'Novios en el desierto'], ['boho-2', 'Novia con corona de flores bajo un arco'], ['boho-6', 'Invitación en tonos terracota'], ['boho-3', 'Novia con ramo silvestre'], ['boho-5', 'Mesa de boda con velas y encaje']],
  },
  {
    id: 'estilo-colorful', nombre: 'Colorful', portada: 'colorful-3', referencias: true,
    texto: 'Atrevida, vibrante y llena de vida. Una paleta que no teme al color y celebra la alegría en cada detalle. Para parejas que quieren que su boda sea tan única y luminosa como su amor.',
    fotos: [['colorful-3', 'Papelería colorida rodeada de peonías'], ['colorful-7', 'Letrero de bebidas entre flores naranjas'], ['colorful-4', 'Invitación en rojo, azul y verde'], ['colorful-0', 'Menú de bar con flores de colores'], ['colorful-6', 'Invitaciones rosas con tipografía roja'], ['colorful-1', 'Zapatos, ramo y papelería sobre el pasto'], ['colorful-5', 'Barra de bebidas con flores vibrantes']],
  },
];
