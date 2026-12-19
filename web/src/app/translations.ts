export type Language = "en" | "es";

export const translations = {
  en: {
    language: { switchLabel: "Cambiar idioma a español", switchTitle: "Ver sitio en español" },
    nav: { label: "Sections", webs: "Websites", videos: "Videos", home: "Home", contact: "Contact" },
    selector: { title: "What service are you looking for?", webs: "Websites", videos: "Promotional Videos", close: "Close" },
    videosPage: {
      tag: "PROMOTIONAL VIDEOS", title: "Videos that make", titleAccent: "your business stand out.",
      intro: "Short videos for Reels, TikTok and ads, made to show what you do and bring you customers. Full section coming soon.",
      cta: "Request your video",
    },
    hero: {
      lineOne: "A WEBSITE", lineTwo: "THAT WORKS", lineThree: "WHILE YOU SLEEP",
      subtitle: "Websites and promotional videos that move your business forward.", primaryAction: "Let's work together", secondaryAction: "View showcase",
      launch: "LAUNCH PRICES · UP TO 30% OFF",
    },
    services: {
      tag: "SERVICES", title: "Everything you need,", titleAccent: "all in one place.",
      intro: "Our vision: to be a key piece in the digital growth of businesses, combining websites that convert with promotional videos that get you noticed.",
      items: [
        { title: "Landing Pages", description: "High-converting landing pages that turn visitors into customers." },
        { title: "Custom Websites", description: "Fully customized websites built for performance, scalability and style." },
        { title: "Promotional Videos", description: "Short videos for Reels, TikTok and ads that show your business and attract customers." },
        { title: "Monthly Content", description: "A steady flow of videos every month so your brand never stops showing up." },
      ],
    },
    projects: {
      tag: "PROJECTS", title: "Real Demos.", titleAccent: "Real Expectations",
      description: "Your page could look like this, or even better, ready to attract potential clients.",
      titles: ["NORTAMA Landing Page", "PAMACEA", "Calendar"], openLabel: "Open project",
    },
    pricing: {
      tag: "PRICING", title: "Pick what you need,", titleAccent: "get exactly that.",
      intro: "Launch prices for a limited time. Final cost may vary depending on scope, integrations and content.",
      paymentLabel: "PAY SECURELY WITH", popular: "MOST POPULAR", bestValue: "BEST VALUE", or: "or", quote: "GET A QUOTE",
      launchBadge: "LAUNCH", regular: "Regular price", from: "From", perMonth: "/month", perVideo: "per video",
      promo: { tag: "LAUNCH DISCOUNT", plan: "Starter Landing", price: "$1,999 MXN", oldPrice: "$2,800 MXN", extra: "+ videos from $600 MXN", cta: "CLAIM OFFER" },
      webGroup: { tag: "WEBSITES", title: "Your business online,", titleAccent: "for less." },
      videoGroup: { tag: "PROMOTIONAL VIDEOS", title: "Content that sells,", titleAccent: "every month." },
      plans: [
        {
          name: "Starter Landing", description: "A clean single-page website to present your business and capture leads.",
          features: ["Built with Next.js and React", "WhatsApp contact button", "5 sections", "Responsive design", "Basic SEO setup", "Ready in 5-7 days"],
        },
        {
          name: "Landing Pro", description: "A premium landing page with stronger design, animations and conversion focus.",
          features: ["Premium custom design", "Advanced animations", "7 sections", "WhatsApp chat connection", "Contact form", "Basic SEO setup", "30 days of support"],
        },
        {
          name: "Business Website", description: "A complete multi-page website for businesses that need a professional presence.",
          features: ["Multiple pages", "Custom design system", "Advanced interactions", "Contact form and WhatsApp", "Basic analytics setup", "Basic SEO setup", "Ready in 14-21 days"],
        },
      ],
      videoPlans: [
        {
          name: "Single Video", description: "One promotional video for a product, service or special offer.",
          features: ["Up to 60 seconds", "Vertical format (Reels / TikTok)", "Editing, music and text", "1 round of changes", "Delivered in 3-5 days"],
        },
        {
          name: "Monthly Plan", description: "4 videos every month to keep your social media active and growing.",
          features: ["4 videos per month", "Only $500 MXN per video", "Monthly content planning", "Editing, music and text", "2 rounds of changes per video", "Cancel anytime"],
        },
        {
          name: "Monthly Plan Plus", description: "8 videos every month for brands that want to post constantly.",
          features: ["8 videos per month", "Only $450 MXN per video", "Monthly content planning", "Ad-ready versions", "Priority delivery", "Cancel anytime"],
        },
      ],
    },
    reviews: {
      tag: "WHAT CLIENTS SAY", title: "Your project is in", titleAccent: "good hands.",
      customerDescription: "More than satisfied customer", profileAlt: "Profile picture of",
      verifiedLabel: "Verified client", commentAlt: "Comment from",
      stats: ["Projects completed", "Customers return", "Success rate"],
    },
    contact: {
      tag: "START YOUR PROJECT", title: "Ready to build", titleAccent: "something?",
      intro: "Tell me what you need and I'll respond with a quote and timeline.", name: "NAME",
      namePlaceholder: "Your name", email: "EMAIL", phone: "PHONE NUMBER", project: "WHAT DO YOU NEED?",
      projectPlaceholder: "Describe your website or videos, goals and required features...", budget: "ESTIMATED BUDGET (USD)",
      hint: "Enter at least an email or phone number.", submit: "SEND THE BRIEF",
      success: "Valid form. The next step is to connect it to the API.",
    },
    footer: { copyright: "© 2026 Roma Digital. All rights reserved.", emailLabel: "Email" },
    mailButton: { label: "Email me for a quote", subject: "Quote request - Roma Labs", body: "Hi Roma Labs,\n\nI'd like a quote for a website / promotional videos.\n\nBusiness name:\nWhat I need:\nEstimated budget:\n\nThanks!" },
  },
  es: {
    language: { switchLabel: "Switch language to English", switchTitle: "View site in English" },
    nav: { label: "Secciones", webs: "Webs", videos: "Videos", home: "Inicio", contact: "Contacto" },
    selector: { title: "¿Qué servicio buscas?", webs: "Páginas web", videos: "Videos promocionales", close: "Cerrar" },
    videosPage: {
      tag: "VIDEOS PROMOCIONALES", title: "Videos que hacen", titleAccent: "destacar tu negocio.",
      intro: "Videos cortos para Reels, TikTok y anuncios, pensados para mostrar lo que haces y atraer clientes. Muy pronto, la sección completa.",
      cta: "Pide tu video",
    },
    hero: {
      lineOne: "UN SITIO WEB", lineTwo: "QUE TRABAJA", lineThree: "MIENTRAS DUERMES",
      subtitle: "Páginas web y videos promocionales que impulsan tu negocio.", primaryAction: "Trabajemos juntos", secondaryAction: "Ver proyectos",
      launch: "PRECIOS DE LANZAMIENTO · HASTA 30% DE DESCUENTO",
    },
    services: {
      tag: "SERVICIOS", title: "Todo lo que necesitas,", titleAccent: "en un solo lugar.",
      intro: "Nuestra visión: ser una pieza clave en el desarrollo digital de los negocios, combinando páginas web que convierten con videos promocionales que hacen que te vean.",
      items: [
        { title: "Landing Pages", description: "Landing pages de alta conversión que transforman visitantes en clientes." },
        { title: "Sitios web personalizados", description: "Sitios totalmente personalizados, creados para ofrecer rendimiento, escalabilidad y estilo." },
        { title: "Videos promocionales", description: "Videos cortos para Reels, TikTok y anuncios que muestran tu negocio y atraen clientes." },
        { title: "Contenido mensual", description: "Videos nuevos cada mes para que tu marca nunca deje de aparecer en redes." },
      ],
    },
    projects: {
      tag: "PROYECTOS", title: "Demos reales.", titleAccent: "Expectativas reales",
      description: "Tu página podría verse así, o incluso mejor, y estar lista para atraer clientes potenciales.",
      titles: ["Landing Page NORTAMA", "PAMACEA", "Calendario"], openLabel: "Abrir proyecto",
    },
    pricing: {
      tag: "PRECIOS", title: "Elige lo que necesitas,", titleAccent: "recibe exactamente eso.",
      intro: "Precios de lanzamiento por tiempo limitado. El costo final puede variar según el alcance, las integraciones y el contenido.",
      paymentLabel: "PAGA DE FORMA SEGURA CON", popular: "MÁS POPULAR", bestValue: "MEJOR VALOR", or: "o", quote: "SOLICITAR COTIZACIÓN",
      launchBadge: "LANZAMIENTO", regular: "Precio regular", from: "Desde", perMonth: "/mes", perVideo: "por video",
      promo: { tag: "DESCUENTO DE LANZAMIENTO", plan: "Landing Inicial", price: "$1,999 MXN", oldPrice: "$2,800 MXN", extra: "+ videos desde $600 MXN", cta: "APROVECHAR OFERTA" },
      webGroup: { tag: "PÁGINAS WEB", title: "Tu negocio en internet,", titleAccent: "por menos." },
      videoGroup: { tag: "VIDEOS PROMOCIONALES", title: "Contenido que vende,", titleAccent: "cada mes." },
      plans: [
        {
          name: "Landing Inicial", description: "Un sitio limpio de una sola página para presentar tu negocio y captar prospectos.",
          features: ["Creado con Next.js y React", "Botón de contacto de WhatsApp", "5 secciones", "Diseño responsivo", "Configuración SEO básica", "Listo en 5-7 días"],
        },
        {
          name: "Landing Pro", description: "Una landing page premium con mejor diseño, animaciones y enfoque en la conversión.",
          features: ["Diseño personalizado premium", "Animaciones avanzadas", "7 secciones", "Conexión con chat de WhatsApp", "Formulario de contacto", "Configuración SEO básica", "30 días de soporte"],
        },
        {
          name: "Sitio Web Empresarial", description: "Un sitio completo de varias páginas para negocios que necesitan una presencia profesional.",
          features: ["Varias páginas", "Sistema de diseño personalizado", "Interacciones avanzadas", "Formulario de contacto y WhatsApp", "Configuración de analítica básica", "Configuración SEO básica", "Listo en 14-21 días"],
        },
      ],
      videoPlans: [
        {
          name: "Video individual", description: "Un video promocional para un producto, servicio u oferta especial.",
          features: ["Hasta 60 segundos", "Formato vertical (Reels / TikTok)", "Edición, música y textos", "1 ronda de cambios", "Entrega en 3-5 días"],
        },
        {
          name: "Plan Mensual", description: "4 videos cada mes para mantener tus redes activas y creciendo.",
          features: ["4 videos al mes", "Solo $500 MXN por video", "Planeación de contenido mensual", "Edición, música y textos", "2 rondas de cambios por video", "Cancela cuando quieras"],
        },
        {
          name: "Plan Mensual Plus", description: "8 videos cada mes para marcas que quieren publicar constantemente.",
          features: ["8 videos al mes", "Solo $450 MXN por video", "Planeación de contenido mensual", "Versiones listas para anuncios", "Entrega prioritaria", "Cancela cuando quieras"],
        },
      ],
    },
    reviews: {
      tag: "LO QUE DICEN LOS CLIENTES", title: "Tu proyecto está en", titleAccent: "buenas manos.",
      customerDescription: "Cliente más que satisfecho", profileAlt: "Foto de perfil de",
      verifiedLabel: "Cliente verificado", commentAlt: "Comentario de",
      stats: ["Proyectos completados", "Clientes que regresan", "Tasa de éxito"],
    },
    contact: {
      tag: "INICIA TU PROYECTO", title: "¿Listo para crear", titleAccent: "algo?",
      intro: "Cuéntame qué necesitas y responderé con una cotización y un plazo estimado.", name: "NOMBRE",
      namePlaceholder: "Tu nombre", email: "CORREO ELECTRÓNICO", phone: "NÚMERO DE TELÉFONO", project: "¿QUÉ NECESITAS?",
      projectPlaceholder: "Describe tu sitio web o tus videos, tus objetivos y lo que necesitas...", budget: "PRESUPUESTO ESTIMADO (USD)",
      hint: "Ingresa al menos un correo electrónico o número de teléfono.", submit: "ENVIAR INFORMACIÓN",
      success: "Formulario válido. El siguiente paso es conectarlo con la API.",
    },
    footer: { copyright: "© 2026 Roma Digital. Todos los derechos reservados.", emailLabel: "Correo electrónico" },
    mailButton: { label: "Escríbeme para pedir una cotización", subject: "Solicitud de cotización - Roma Labs", body: "Hola Roma Labs,\n\nMe gustaría solicitar una cotización para una página web / videos promocionales.\n\nNombre del negocio:\nQué necesito:\nPresupuesto estimado:\n\n¡Gracias!" },
  },
} as const;
