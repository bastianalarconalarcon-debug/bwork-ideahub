// Configuración central de la marca. Cambia aquí el nombre, contactos y redes:
// todo el sitio lee de este archivo. Un valor vacío ("") oculta el botón o enlace.

export const SITE_NAME = "BWork";

export const site = {
  name: SITE_NAME,
  /** Cómo aparece el respaldo de Huawei junto al logo. */
  partnerBadge: "Partner autorizado Huawei",
  /** URL pública del sitio, sin barra final. Se usa en Open Graph, sitemap y schema. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  /** Sin dominio definido (vista previa) el sitio pide no ser indexado, para no publicar canónicos rotos. */
  indexable: Boolean(process.env.NEXT_PUBLIC_SITE_URL),
  defaultLocale: "es",
  locales: ["es"] as const, // agrega "en" y "pt" cuando existan src/i18n/en.ts y pt.ts
  country: "CL",

  contact: {
    // Correo provisorio (personal) mientras BWork no tenga uno propio.
    // TODO_VERIFICAR: teléfono, WhatsApp y agenda de demos.
    email: "bastian.alarcon.alarcon@gmail.com",
    phone: "",
    /** Número de WhatsApp en formato internacional, solo dígitos (ej. 56912345678). */
    whatsapp: "",
    /** Enlace de agenda para demos (Calendly, HubSpot Meetings, etc.). Vacío = va al formulario. */
    demoUrl: "",
  },

  social: {
    linkedin: "",
    instagram: "",
    youtube: "",
  },

  /** Muestra el logo oficial de Huawei en el sello de partner. */
  showHuaweiLogo: true,
} as const;

export type Locale = (typeof site.locales)[number];

export function whatsappHref(message: string) {
  if (!site.contact.whatsapp) return "";
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
