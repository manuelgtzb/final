import type { Language } from "../translations";

export type WorkId = "doom" | "decants" | "ohmydot" | "doonuts";

type VideosContent = {
  heroWorks: string;
  works: { title: string; goTo: string; pause: string; play: string; items: { id: WorkId; name: string; description: string; made: string[] }[] };
  compare: {
    title: string; description: string; quote: string; author: string; slider: string;
    real: string; model: string; realAlt: string; modelAlt: string;
    videoTitle: string; videoDescription: string; before: string; after: string; beforeAlt: string; afterAlt: string;
  };
  brands: string;
  services: { title: string; items: { name: string; description: string; link: string; href: string }[] };
  process: { title: string; steps: { name: string; description: string }[] };
  custom: { title: string; description: string; cta: string };
  faq: { title: string; items: { question: string; answer: string }[] };
};

export const videosContent: Record<Language, VideosContent> = {
  es: {
    heroWorks: "Ver trabajos",
    works: {
      title: "Trabajos", goTo: "Ver", pause: "Pausar video", play: "Reproducir video",
      items: [
        { id: "doom", name: "Palomera Doom", description: "Una palomera de colección en medio de una tormenta. El escenario, las palomitas y los rayos se crearon en 3D.", made: ["Escenario 3D", "Simulación de tela", "Clima y partículas"] },
        { id: "decants", name: "Decants Stock", description: "Cinco perfumes, cada uno en su propio mundo: piedra, cítricos, fondo del mar, arena y roca mojada.", made: ["Modelado de producto", "Agua y burbujas", "Iluminación de estudio"] },
        { id: "ohmydot", name: "Oh My Dot", description: "Un red velvet en vaso que se antoja desde el primer segundo, con chispas, color y textos que llevan el ritmo.", made: ["Producto 3D", "Motion graphics", "Ritmo para redes"] },
        { id: "doonuts", name: "Doonuts", description: "Donas, frappés y empaque presentados como una sola marca, sabor por sabor hasta llegar a la caja.", made: ["Comida en 3D", "Empaque", "Textos animados"] },
      ],
    },
    compare: {
      title: "No notarás la diferencia",
      description: "Modelamos, texturizamos e iluminamos el objeto para engañar al ojo humano, sin que se note la diferencia.",
      quote: "El mejor VFX es el que no se nota.", author: "RomaLabs", slider: "Comparar",
      real: "Gorra real", model: "Modelo 3D hecho en RomaLabs",
      realAlt: "Foto de la gorra ThirtyOne real, vista de frente", modelAlt: "Render del modelo 3D de la gorra ThirtyOne, vista de frente",
      videoTitle: "En video, tampoco",
      videoDescription: "La gorra de la estrella y el perfume son reales. La pared de madera y la gorra ThirtyOne no estaban ahí: las agregamos a una toma grabada con celular.",
      before: "Antes del VFX", after: "Con VFX",
      beforeAlt: "Toma original: una gorra y un perfume sobre una barra de cocina", afterAlt: "La misma toma con una pared de madera y una segunda gorra agregadas",
    },
    brands: "Marcas que ya confían en nosotros",
    services: {
      title: "Qué podemos hacer por tu marca",
      items: [
        { name: "Anuncio de producto en 3D", description: "Con unas cuantas fotos de referencia recreamos tu producto y lo llevamos a cualquier escenario. Te evitas sesiones fotográficas largas y costosas.", link: "Ver trabajos", href: "#works" },
        { name: "Efectos sobre video real", description: "Agregamos, quitamos o cambiamos cosas en una toma que ya grabaste, incluso con celular.", link: "Ver el antes y después", href: "#before-after" },
        { name: "Contenido mensual", description: "Videos nuevos cada mes para Reels, TikTok y anuncios, con la planeación incluida.", link: "Ver planes", href: "#prices" },
      ],
    },
    process: {
      title: "Cómo trabajamos",
      steps: [
        { name: "Nos cuentas tu idea", description: "Qué vendes, para quién y dónde vas a publicar el video." },
        { name: "Apruebas la propuesta", description: "Te enviamos el concepto, el precio y la fecha de entrega." },
        { name: "Producimos el video", description: "Modelado, animación, edición, música y textos." },
        { name: "Revisas y publicas", description: "Hacemos los cambios incluidos en tu plan y te lo enviamos listo para subir." },
      ],
    },
    custom: { title: "¿Buscas CGI o VFX?", description: "Los modelos 3D y los efectos sobre video se cotizan por proyecto, según la escena y la duración.", cta: "Cotizar mi proyecto" },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        { question: "¿Qué es CGI y qué es VFX?", answer: "CGI son imágenes creadas por computadora: modelamos tu producto en 3D y lo animamos sin grabarlo. VFX son efectos visuales sobre una toma real: agregamos, quitamos o cambiamos algo en un video ya grabado. Muchas veces se usan juntos, como en el video de las gorras de esta página." },
        { question: "¿Qué necesito enviarles?", answer: "Tu logo y fotos claras del producto desde varios ángulos. Si tienes medidas o el empaque en digital, mejor." },
        { question: "¿Tengo que grabar algo?", answer: "Para un anuncio en 3D, no: con fotos basta. Para agregar efectos a una toma real sí necesitamos el video, y te decimos cómo grabarlo." },
        { question: "¿Cuánto tarda?", answer: "Un video individual se entrega en 3 a 5 días. Los proyectos de CGI y VFX llevan más tiempo; la fecha va en tu cotización." },
        { question: "¿Cuántos cambios incluye?", answer: "El video individual incluye 1 ronda de cambios y el Plan Mensual, 2 rondas por video." },
        { question: "¿Los planes mensuales tienen plazo forzoso?", answer: "No. Puedes cancelar cuando quieras." },
        { question: "¿Cómo puedo pagar?", answer: "Con PayPal o por transferencia bancaria." },
      ],
    },
  },
  en: {
    heroWorks: "View our work",
    works: {
      title: "Our work", goTo: "View", pause: "Pause video", play: "Play video",
      items: [
        { id: "doom", name: "Doom Popcorn Bucket", description: "A collectible popcorn bucket in the middle of a storm. The set, the popcorn and the lightning were all created in 3D.", made: ["3D environment", "Cloth simulation", "Weather and particles"] },
        { id: "decants", name: "Decants Stock", description: "Five fragrances, each in its own world: stone, citrus, deep sea, sand and wet rock.", made: ["Product modeling", "Water and bubbles", "Studio lighting"] },
        { id: "ohmydot", name: "Oh My Dot", description: "A red velvet cup you crave from the first second, with sprinkles, color and type that carry the rhythm.", made: ["3D product", "Motion graphics", "Paced for social"] },
        { id: "doonuts", name: "Doonuts", description: "Donuts, frappés and packaging shown as one brand, flavor by flavor until the box closes the story.", made: ["3D food", "Packaging", "Animated type"] },
      ],
    },
    compare: {
      title: "You won't notice the difference",
      description: "We model, texture and light the object to fool the human eye, without anyone noticing the difference.",
      quote: "The best VFX is the one you don't notice.", author: "RomaLabs", slider: "Compare",
      real: "Real cap", model: "3D model made at RomaLabs",
      realAlt: "Photo of the real ThirtyOne cap, front view", modelAlt: "Render of the ThirtyOne cap 3D model, front view",
      videoTitle: "Not on video, either",
      videoDescription: "The cap with the star and the perfume are real. The wooden wall and the ThirtyOne cap were never there: we added them to a clip shot on a phone.",
      before: "Before VFX", after: "With VFX",
      beforeAlt: "Original clip: a cap and a perfume on a kitchen counter", afterAlt: "The same clip with a wooden wall and a second cap added",
    },
    brands: "Brands that already trust us",
    services: {
      title: "What we can do for your brand",
      items: [
        { name: "3D product ads", description: "With a few reference photos, we recreate your product and take it anywhere. You skip long, expensive photo shoots.", link: "View our work", href: "#works" },
        { name: "Effects on real footage", description: "We add, remove or change things in a clip you already shot, even on a phone.", link: "See the before and after", href: "#before-after" },
        { name: "Monthly content", description: "New videos every month for Reels, TikTok and ads, with planning included.", link: "View plans", href: "#prices" },
      ],
    },
    process: {
      title: "How we work",
      steps: [
        { name: "Tell us your idea", description: "What you sell, who it's for and where you'll post the video." },
        { name: "Approve the proposal", description: "We send you the concept, the price and the delivery date." },
        { name: "We produce the video", description: "Modeling, animation, editing, music and text." },
        { name: "Review and publish", description: "We make the changes included in your plan and send it ready to post." },
      ],
    },
    custom: { title: "Looking for CGI or VFX?", description: "3D models and effects on footage are quoted per project, based on the scene and the length.", cta: "Get a project quote" },
    faq: {
      title: "Frequently asked questions",
      items: [
        { question: "What are CGI and VFX?", answer: "CGI means computer-generated images: we model your product in 3D and animate it without filming it. VFX means visual effects on real footage: we add, remove or change something in a clip that was already shot. They are often used together, like in the cap video on this page." },
        { question: "What do I need to send you?", answer: "Your logo and clear photos of the product from several angles. Measurements or digital packaging files help too." },
        { question: "Do I have to film anything?", answer: "Not for a 3D ad: photos are enough. To add effects to real footage we do need the clip, and we'll tell you how to shoot it." },
        { question: "How long does it take?", answer: "A single video is delivered in 3 to 5 days. CGI and VFX projects take longer; the date is in your quote." },
        { question: "How many changes are included?", answer: "The single video includes 1 round of changes and the Monthly Plan includes 2 rounds per video." },
        { question: "Do monthly plans have a minimum term?", answer: "No. You can cancel anytime." },
        { question: "How can I pay?", answer: "With PayPal or by bank transfer." },
      ],
    },
  },
};
