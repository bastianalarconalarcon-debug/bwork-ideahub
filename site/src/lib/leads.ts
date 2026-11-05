// Envío de cotizaciones. El sitio es estático, así que el envío se hace desde el navegador
// a un endpoint configurable. Todo lo NEXT_PUBLIC_ queda visible en el código del sitio:
// usa un webhook que solo acepte leads (Zapier, Make, HubSpot Forms, Apps Script), nunca
// una API key con permisos de lectura.
//
//   NEXT_PUBLIC_LEAD_ADAPTER = webhook | hubspot | sheets   (por defecto: webhook)
//   NEXT_PUBLIC_LEAD_WEBHOOK_URL = https://hooks.zapier.com/... (webhook y sheets)
//   NEXT_PUBLIC_HUBSPOT_PORTAL_ID / NEXT_PUBLIC_HUBSPOT_FORM_ID (hubspot)
//
// Si no hay endpoint, se abre el correo del partner con la cotización escrita.

import { site } from "@/config/site";
import { assignPartner, type Partner } from "@/lib/data";
import type { CartItem } from "@/lib/commerce";
import { getAttribution, type Attribution } from "@/lib/utm";
import { clp } from "@/lib/money";

export type LeadForm = {
  name: string;
  company: string;
  role: string;
  email: string;
  phone: string;
  address: string;
  payment: string;
  country: string;
  city: string;
  model: string;
  rooms: string;
  message: string;
  consent: boolean;
  marketing: boolean;
};

export type LeadPayload = LeadForm & {
  items: CartItem[];
  partner: { slug: string; name: string; email: string };
  attribution: Attribution;
  page: string;
  campaign: string;
  submitted_at: string;
};

export type SubmitResult =
  | { status: "sent"; partner: Partner }
  | { status: "mailto"; partner: Partner; href: string }
  | { status: "error"; partner: Partner };

const adapter = process.env.NEXT_PUBLIC_LEAD_ADAPTER ?? "webhook";
const webhookUrl = process.env.NEXT_PUBLIC_LEAD_WEBHOOK_URL ?? "";
const hubspotPortal = process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID ?? "";
const hubspotForm = process.env.NEXT_PUBLIC_HUBSPOT_FORM_ID ?? "";

// ---- Adaptadores ----

async function sendWebhook(url: string, lead: LeadPayload) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead),
  });
  return res.ok;
}

/** Google Apps Script no acepta preflight CORS: se envía como texto plano y sin leer la respuesta. */
async function sendSheets(url: string, lead: LeadPayload) {
  await fetch(url, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(lead) });
  return true;
}

/** HubSpot Forms API (pública). Los nombres de campo deben existir en tu formulario de HubSpot. */
async function sendHubspot(lead: LeadPayload) {
  const [firstname, ...rest] = lead.name.trim().split(/\s+/);
  const fields: Record<string, string> = {
    firstname,
    lastname: rest.join(" "),
    email: lead.email,
    phone: lead.phone,
    company: lead.company,
    jobtitle: lead.role,
    country: lead.country,
    city: lead.city,
    message: summary(lead),
    utm_source: lead.attribution.last?.utm_source ?? lead.attribution.first?.utm_source ?? "",
    utm_campaign: lead.attribution.last?.utm_campaign ?? lead.attribution.first?.utm_campaign ?? "",
    partner_asignado: lead.partner.slug,
  };
  const res = await fetch(
    `https://api.hsforms.com/submissions/v3/integration/submit/${hubspotPortal}/${hubspotForm}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fields: Object.entries(fields).map(([name, value]) => ({ name, value })),
        context: { pageUri: window.location.href, pageName: document.title },
        legalConsentOptions: {
          consent: { consentToProcess: lead.consent, text: "Consentimiento de datos para cotización" },
        },
      }),
    },
  );
  return res.ok;
}

// ---- Envío ----

function summary(lead: LeadPayload) {
  const items = lead.items.length
    ? lead.items
        .map((i) => {
          const mount = i.mount === "wall" ? ", soporte de muro" : i.mount === "stand" ? ", pedestal con ruedas" : "";
          const price = i.price ? ` · ${clp(i.price.transfer * i.quantity)} por transferencia / ${clp(i.price.card * i.quantity)} con tarjeta` : "";
          return `- ${i.quantity} × ${i.name} ${i.inches}" (${i.model}${mount})${price}`;
        })
        .join("\n")
    : `- ${lead.model || "Modelo por definir"}`;
  const utm = lead.attribution.last ?? lead.attribution.first;
  return [
    `Cotización ${site.name} · Huawei IdeaHub`,
    "",
    `Nombre: ${lead.name}`,
    ...(lead.company ? [`Empresa: ${lead.company}`] : []),
    ...(lead.role ? [`Cargo: ${lead.role}`] : []),
    `Correo: ${lead.email}`,
    `Teléfono: ${lead.phone}`,
    ...(lead.address ? [`Despacho: ${lead.address}`] : []),
    `Ubicación: ${lead.city}, ${lead.country}`,
    ...(lead.payment ? [`Pago: ${lead.payment}`] : []),
    "",
    "Equipos:",
    items,
    "",
    `Mensaje: ${lead.message}`,
    "",
    `Campaña: ${lead.campaign || utm?.utm_campaign || "directo"} · Fuente: ${utm?.utm_source ?? "-"}`,
  ].join("\n");
}

export async function submitLead(
  form: LeadForm,
  items: CartItem[],
  context: { forcedPartner?: string; campaign?: string } = {},
): Promise<SubmitResult> {
  const partner = assignPartner(form.country, form.city, context.forcedPartner);
  const lead: LeadPayload = {
    ...form,
    items,
    partner: { slug: partner.slug, name: partner.name, email: partner.email },
    attribution: getAttribution(),
    page: window.location.href,
    campaign: context.campaign ?? "",
    submitted_at: new Date().toISOString(),
  };

  // Un partner puede tener su propio webhook (por ejemplo, su CRM).
  const url = partner.webhookUrl || webhookUrl;
  try {
    let ok = false;
    if (adapter === "hubspot" && hubspotPortal && hubspotForm) ok = await sendHubspot(lead);
    else if (url && adapter === "sheets") ok = await sendSheets(url, lead);
    else if (url) ok = await sendWebhook(url, lead);
    else {
      const to = partner.email || site.contact.email;
      const subject = `Visita IdeaHub · ${lead.company || lead.name}`;
      return {
        status: "mailto",
        partner,
        href: `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary(lead))}`,
      };
    }
    return ok ? { status: "sent", partner } : { status: "error", partner };
  } catch {
    return { status: "error", partner };
  }
}
