import type { LegalSection } from "../components/LegalDocument";
import { CONTACT_EMAIL } from "../pricing";
import type { Language } from "../translations";

export const privacyContent: Record<Language, { title: string; intro: string; updated: string; sections: LegalSection[] }> = {
  es: {
    title: "Aviso de privacidad",
    intro: "Qué datos te pedimos, para qué los usamos y cómo puedes pedirnos que los corrijamos o eliminemos.",
    updated: "Última actualización: 23 de diciembre de 2026",
    sections: [
      { title: "Quién es responsable de tus datos", text: [`RomaLabs es responsable de los datos que nos compartes. Para cualquier tema de privacidad escríbenos a ${CONTACT_EMAIL}.`] },
      { title: "Qué datos pedimos", text: ["Solo los que tú nos das:", ["En el formulario de contacto: nombre, correo o teléfono, descripción del proyecto y presupuesto.", "Al aceptar los términos: tu nombre y tu correo, además de la fecha y la hora del envío.", "Por WhatsApp o correo: lo que decidas contarnos sobre tu proyecto."], "No pedimos datos sensibles ni datos de tarjetas. Los pagos se hacen en PayPal o en tu banco."] },
      { title: "Para qué los usamos", text: [["Responderte y preparar tu cotización.", "Realizar tu proyecto y enviarte el enlace con los archivos finales.", "Guardar constancia de los acuerdos.", "Cumplir con la ley."], "No vendemos tus datos ni los usamos para enviarte publicidad de otras empresas."] },
      { title: "Dónde se guardan y quién los ve", text: ["RomaLabs guarda tus datos y acuerdos de forma local, y solo la persona al mando tiene acceso a ellos. Los acuerdos en papel se guardan con el mismo cuidado."] },
      { title: "Proveedores que intervienen", text: ["Para que el sitio funcione, tus datos pasan por servicios que los procesan solo para eso:", ["Vercel y Render: hospedaje del sitio y del sistema de envío.", "Resend y nuestro servicio de correo: entrega de los mensajes.", "Google Drive: entrega de los archivos finales de tu proyecto.", "Cloudflare: verificación de que eres una persona.", "WhatsApp: si decides escribirnos por ahí."], "Algunos de estos servicios operan fuera de México. También podemos compartir datos si una autoridad los pide conforme a la ley."] },
      { title: "Tus derechos", text: ["Puedes pedirnos ver tus datos, corregirlos, eliminarlos u oponerte a su uso, y retirar tu consentimiento cuando quieras. Escríbenos por correo con tu nombre y lo que necesitas; te responderemos en un máximo de 20 días hábiles.", "Podemos conservar los datos que la ley nos obligue a guardar o que sean necesarios para un acuerdo vigente."] },
      { title: "Almacenamiento en tu navegador", text: ["El sitio recuerda el idioma que elegiste y si ya viste la ventana de bienvenida mientras tengas abierta la pestaña. No usamos cookies de publicidad. Cloudflare puede usar información técnica para distinguir personas de programas automáticos."] },
      { title: "Cambios a este aviso", text: ["Si cambiamos este aviso, publicaremos la nueva versión en esta página con su fecha."] },
    ],
  },
  en: {
    title: "Privacy notice",
    intro: "What data we ask for, what we use it for and how you can ask us to correct or delete it.",
    updated: "Last updated: December 23, 2026",
    sections: [
      { title: "Who is responsible for your data", text: [`RomaLabs is responsible for the data you share with us. For any privacy matter, write to ${CONTACT_EMAIL}.`] },
      { title: "What data we ask for", text: ["Only what you give us:", ["In the contact form: name, email or phone, project description and budget.", "When accepting the terms: your name and email, plus the date and time it was sent.", "By WhatsApp or email: whatever you choose to tell us about your project."], "We don't ask for sensitive data or card details. Payments are made through PayPal or your bank."] },
      { title: "What we use it for", text: [["To reply to you and prepare your quote.", "To carry out your project and send you the link to the final files.", "To keep a record of our agreements.", "To comply with the law."], "We don't sell your data or use it to send you other companies' advertising."] },
      { title: "Where it is stored and who sees it", text: ["RomaLabs stores your data and agreements locally, and only the person in charge has access to them. Agreements on paper are kept with the same care."] },
      { title: "Providers involved", text: ["For the site to work, your data passes through services that process it only for that purpose:", ["Vercel and Render: hosting for the site and the sending system.", "Resend and our email service: message delivery.", "Google Drive: delivery of your project's final files.", "Cloudflare: verifying that you are a person.", "WhatsApp: if you choose to write to us there."], "Some of these services operate outside Mexico. We may also share data if an authority requests it in accordance with the law."] },
      { title: "Your rights", text: ["You can ask us to see, correct or delete your data, object to its use, and withdraw your consent at any time. Email us your name and what you need; we will reply within 20 business days.", "We may keep data that the law requires us to keep or that is needed for an agreement in force."] },
      { title: "Storage in your browser", text: ["The site remembers the language you chose and whether you have seen the welcome window while the tab is open. We don't use advertising cookies. Cloudflare may use technical information to tell people from automated programs."] },
      { title: "Changes to this notice", text: ["If we change this notice, we will publish the new version on this page with its date. If the Spanish and English versions differ, the Spanish version applies."] },
    ],
  },
};
