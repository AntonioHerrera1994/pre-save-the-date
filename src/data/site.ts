// Datos únicos del negocio. Cambia aquí precios, textos repetidos y contacto.
export const SITE = 'https://pre-savethedate.com';
export const PUBLICO = process.env.SITIO_PUBLICO === 'true';

export const negocio = {
  nombre: 'Pre Save The Date',
  telefono: '+52 664 314 2433',
  whatsapp: '526643142433',
  correo: 'info@pre-savethedate.com',
  estudio: 'Define Creative Studio',
  estudioUrl: 'https://define-studio.mx/',
  instagram: 'https://www.instagram.com/presavethedate',
  tiktok: 'https://www.tiktok.com/@presave.the.date',
  facebook: 'https://www.facebook.com/profile.php?id=61580495926584',
  ga4: 'G-MLBPFY1FFG',
  metaPixel: '1630025231586095',
  // Pendiente: razón social y domicilio completo para el aviso de privacidad.
  razonSocial: '',
  domicilio: '',
};

export const wa = (texto = '¡Hola! Quiero información para mi evento.') =>
  `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(texto)}`;

export const mxn = (n: number) => `$${n.toLocaleString('en-US')}`;

export const menu = [
  { texto: 'Inicio', url: '/' },
  { texto: 'Invitaciones digitales', url: '/invitaciones-digitales/' },
  { texto: 'Paquetes', url: '/paquetes/' },
  { texto: 'Portafolio', url: '/portafolio/' },
  { texto: 'Wedding planners', url: '/wedding-planners/' },
  { texto: 'Nosotros', url: '/nosotros/' },
  { texto: 'Contacto', url: '/contacto/' },
];

export const menuPie = [
  ...menu.slice(1),
  { texto: 'Aliados', url: '/aliados/' },
  { texto: 'Preguntas frecuentes', url: '/preguntas-frecuentes/' },
];

export const planes = {
  invitacion: { nombre: 'Solo la invitación', precio: 850, antes: 1700, texto: 'Una pieza digital elegante para abrir y guardar. No incluye RSVP.' },
  rsvp: { nombre: 'Invitación + RSVP', precio: 1750, antes: 3500, texto: 'La experiencia completa: invitación, confirmaciones, mesas y recordatorios.' },
  miniBrand: { nombre: 'Mini Brand', precio: 1750, texto: 'Logotipo, monograma y paleta ampliada para tu evento.' },
};

export const paquetes = [
  {
    id: 'prelude', nombre: 'Prelude', lema: 'El inicio de todo', precio: 12500,
    texto: 'El primer acercamiento a su universo visual, donde todo empieza a tomar forma.',
    incluye: ['Fotografía Save The Date', 'Identidad visual', 'Invitación digital', 'Comunicación pre-evento', 'Asesoría'],
    boton: 'Quiero el plan Prelude',
  },
  {
    id: 'signature', nombre: 'Signature', lema: 'Experiencia única', precio: 23500, destacado: true,
    texto: 'La materialización de su esencia en cada detalle, con una identidad única y reconocible.',
    incluye: ['Fotografía Save The Date', 'Web y digital', 'Diseño y papelería', 'Audiovisual', 'Recuerdo digital', 'Acompañamiento'],
    boton: 'Quiero el plan Signature',
  },
  {
    id: 'universe', nombre: 'Our Universe Collection', lema: 'El evento del año', precio: 32500,
    texto: 'Un universo visual inmersivo y editorial, para bodas que quieren sentirse como una marca.',
    incluye: ['Fotografía Save The Date', 'Web y experiencia digital', 'Diseño y universo visual', 'Audiovisual', 'Experiencias extra', 'Dirección creativa'],
    boton: 'Quiero la experiencia completa',
  },
];

export const faqs = [
  { tema: 'Invitaciones digitales', p: '¿Cuánto cuesta una invitación digital para boda?', r: 'La invitación digital cuesta $850 MXN. Con confirmación de asistencia, mesas y recordatorios cuesta $1,750 MXN. Puedes sumar Mini Brand, con logotipo, monograma y paleta ampliada, por $1,750 MXN.' },
  { tema: 'Invitaciones digitales', p: '¿En cuánto tiempo está lista mi invitación?', r: 'La entrega promedio es de 48 horas, contadas desde que tenemos la información completa: fecha, lugar, nombres, paleta, fotos, música y lista de invitados.' },
  { tema: 'Invitaciones digitales', p: '¿Cuántos cambios incluye?', r: 'Incluye dos rondas de ajustes sin costo. Revisas un link de prueba en celular y computadora antes de compartirla.' },
  { tema: 'Invitaciones digitales', p: '¿Cómo confirman mis invitados?', r: 'Cada invitado abre el link y confirma desde su celular. La respuesta aparece en tu panel, donde ves confirmados, pendientes y mesas.' },
  { tema: 'Invitaciones digitales', p: '¿Puedo enviar recordatorios por WhatsApp?', r: 'Sí. Con el plan Invitación + RSVP envías recordatorios por WhatsApp o Telegram desde el mismo panel en el que administras tu lista.' },
  { tema: 'Invitaciones digitales', p: '¿Qué necesito para empezar?', r: 'Fecha, lugar, nombres, paleta de color, fotos, música y tu lista de invitados en Excel. Si todavía no tienes todo, escríbenos y definimos juntos por dónde empezar.' },
  { tema: 'Paquetes', p: '¿Cuánto cuestan los paquetes de diseño para boda?', r: 'Prelude cuesta $12,500, Signature $23,500 y Our Universe Collection $32,500 MXN, más IVA. Los tres incluyen fotografía Save The Date.' },
  { tema: 'Paquetes', p: '¿Puedo agregar servicios a mi paquete?', r: 'Sí. Al contratar un paquete puedes sumar sesiones de fotos, piezas de diseño, contenido audiovisual o papelería a precio preferencial.' },
  { tema: 'Paquetes', p: '¿Hay descuento para otro evento?', r: 'Sí. Con cualquier paquete tienes 10% de descuento en tu próximo evento, como una boda civil, un aniversario o un baby shower.' },
  { tema: 'Eventos', p: '¿Trabajan eventos que no son bodas?', r: 'Sí. También diseñamos para XV años, baby showers, cumpleaños, aniversarios y eventos corporativos.' },
  { tema: 'Eventos', p: '¿Tienen un plan para wedding planners?', r: 'Sí. El Plan Planner reúne varios eventos en una sola solución, con tu marca y tarifa por volumen. El precio depende del número de eventos.' },
];

export const aliados = [
  { nombre: 'Casa Floré', giro: 'Diseño floral', detalle: 'by Lorena Vázquez', logo: 'casa-flore', texto: 'Arreglos florales de autor que mezclan elegancia, sensibilidad y detalle artístico para crear atmósferas únicas.' },
  { nombre: 'Punto Picnic MX', giro: 'Ambientación', detalle: 'Johana Hdez', logo: 'punto-picnic', texto: 'Decoración y ambientación cálida y personalizada para que cada espacio se sienta íntimo.' },
  { nombre: 'Eduardo Heredia', giro: 'Fotografía', detalle: 'Documental y editorial', logo: 'eduardo-heredia', texto: 'Fotografía documental, editorial y social enfocada en emociones reales, detalles y momentos auténticos.' },
  { nombre: 'Maggio', giro: 'Gastronomía', detalle: 'Charcutería y mesas de quesos', logo: 'maggio', texto: 'Mesas de quesos, frutos y charcutería que cuidan por igual la presentación y el sabor.' },
  { nombre: 'Princess TeaParty Glamour', giro: 'Repostería', detalle: 'Restaurante y repostería especializada', logo: 'princess-teaparty', texto: 'Postres, mesas temáticas y detalles delicados para tu celebración.' },
];
