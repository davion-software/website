export const brand = {
  name: "Davion Software",
  lockupWordmark: "Davion",
  lockupCategory: "SOFTWARE",
} as const;

export const home = {
  heroLead: "De WhatsApp",
  heroTail: "a su sistema.",
  oneLiner:
    "Diseño sistemas para que su equipo registre pedidos, coordine entregas y revise las ventas sin copiar datos a Excel.",
  description:
    "Software a medida para pymes en Perú. Conecte WhatsApp con sus ventas e inventario. Pruebe una demo y coordine un diagnóstico gratuito con David Vargas.",
} as const;

export const founder = {
  name: "David Vargas Domínguez",
  role: "Ingeniero de software",
  links: {
    linkedin: "https://www.linkedin.com/in/thedavos/",
    github: "https://github.com/thedavos",
    website: "https://davosdo.dev",
  },
} as const;

export const capabilities = [
  {
    icon: "internal",
    name: "Sistemas internos",
    description:
      "Controle pedidos, inventario y cobros desde un mismo lugar. Cada persona ve lo que necesita para trabajar.",
  },
  {
    icon: "auto",
    name: "Automatización e IA",
    description:
      "Extraiga datos de facturas, revise los casos dudosos y envíe los registros aprobados a su sistema.",
  },
  {
    icon: "msg",
    name: "Páginas web y mensajería",
    description:
      "Convierta visitas en consultas. Un asistente responde las preguntas frecuentes y deriva las demás a su equipo.",
  },
  {
    icon: "product",
    name: "Productos digitales",
    description:
      "Pruebe su idea con una primera versión web o móvil que sus usuarios puedan usar de principio a fin.",
  },
  {
    icon: "upgrade",
    name: "Modernización de software",
    description:
      "Mejore por etapas el sistema que ya utiliza, empezando por la pantalla o el proceso que más demora a su equipo.",
  },
] as const;

export const process = [
  {
    title: "Diagnóstico",
    description:
      "En 30 minutos revisamos una tarea real y elegimos el primer cambio que vale la pena probar.",
  },
  {
    title: "Propuesta",
    description: "Recibe por escrito el alcance, el costo y los plazos. Usted decide si avanzamos.",
  },
  {
    title: "Desarrollo",
    description: "Cada semana prueba un avance con su equipo. Ajustamos juntos lo que haga falta.",
  },
  {
    title: "Puesta en marcha",
    description:
      "Acompaño a su equipo al empezar a usar el sistema y atiendo sus consultas directamente.",
  },
] as const;

export const faq = [
  {
    question: "¿Cuánto cuesta un sistema a medida?",
    answer:
      "El precio depende de las tareas, las integraciones y el número de perfiles que necesita. Después de la llamada, le envío una propuesta con el costo y los plazos para que pueda decidir antes de empezar.",
  },
  {
    question: "¿Qué necesito para la primera llamada?",
    answer:
      "Basta con un ejemplo de una tarea que le quite tiempo. Puede mostrar una hoja de cálculo sin datos sensibles o contarme cómo llega un pedido y qué hace su equipo después.",
  },
  {
    question: "¿Podemos seguir usando Excel o WhatsApp?",
    answer:
      "Sí. Primero revisamos qué herramientas conviene conservar y qué permiten sus integraciones. Si basta con conectar lo que ya usa, esa será mi primera recomendación.",
  },
  {
    question: "¿Cuándo podré probar el sistema?",
    answer:
      "Durante el desarrollo le mostraré avances funcionales cada semana. La fecha de la primera entrega y la puesta en marcha se acuerdan por escrito en la propuesta.",
  },
  {
    question: "¿Qué pasa después del lanzamiento?",
    answer:
      "Le acompaño durante la puesta en marcha. El alcance y la duración del soporte se detallan en la propuesta, junto con las condiciones para cambios posteriores.",
  },
] as const;

export const projectsHeading = "Proyectos";
export const testimonialsHeading = "Testimonios";

export const links = {
  github: "https://github.com/davion-software",
  whatsapp: `https://wa.me/51996004562?text=${encodeURIComponent(
    "Hola, quiero conversar sobre un proyecto.",
  )}`,
  whatsappDiagnostic: `https://wa.me/51996004562?text=${encodeURIComponent(
    "Hola, quiero agendar el diagnóstico gratuito de 30 minutos por videollamada.",
  )}`,
  phoneDisplay: "+51 996 004 562",
  emailAddress: "hola@davionsoftware.com",
  email: `mailto:hola@davionsoftware.com?subject=${encodeURIComponent(
    "Conversar sobre un proyecto",
  )}`,
} as const;

export interface Project {
  name: string;
  summary: string;
  href: string | null;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export interface NavItem {
  href: string;
  label: string;
}

export const projects: Project[] = [];

export const testimonials: Testimonial[] = [];

export const company = {
  country: "Perú",
  linkedin: null as string | null,
  ruc: null as string | null,
} as const;

export const nav: NavItem[] = [
  { href: "#estudio", label: "Estudio" },
  { href: "#ejemplos", label: "Demos" },
  { href: "#servicios", label: "Servicios" },
  ...(projects.length > 0 ? [{ href: "#proyectos", label: "Proyectos" }] : []),
  { href: "#proceso", label: "Proceso" },
  { href: "#contacto", label: "Contacto" },
];
