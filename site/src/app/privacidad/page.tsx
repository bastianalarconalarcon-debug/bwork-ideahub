import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Cómo usamos tus datos",
  description: "Qué datos recibe BWork al cotizar pantallas Huawei IdeaHub, con quién se comparten y cómo pedir que los corrijan o eliminen.",
  alternates: { canonical: "/privacidad/" },
};

// TODO_VERIFICAR: texto base. Debe revisarlo el área legal antes de publicar.
export default function Privacy() {
  return (
    <main className="container-page max-w-3xl py-20">
      <Link href="/" prefetch={false} className="text-2xl" aria-label={`${site.name}, inicio`}>
        <Logo tone="light" />
      </Link>
      <h1 className="mt-14 text-headline">Cómo usamos tus datos.</h1>
      <div className="mt-10 flex flex-col gap-6 text-lead text-text/80">
        <p>
          Cuando envías el formulario de cotización, {site.name} recibe tu nombre, empresa, cargo, correo, teléfono,
          ubicación y lo que nos cuentas de tus salas. Los usamos para responder tu cotización y los compartimos solo
          con el partner Huawei asignado a tu ciudad, que es quien te contactará.
        </p>
        <p>
          Si compras, también recibimos la dirección de despacho y tu teléfono para coordinar la entrega. Los pagos con
          tarjeta los procesa Mercado Pago: {site.name} no ve ni guarda los datos de tu tarjeta. Mercado Pago nos informa
          el estado del pago, el monto y las cuotas.
        </p>
        <p>
          Guardamos también desde qué campaña llegaste (parámetros UTM) para saber qué anuncios funcionan. Esa
          información viaja junto a tu cotización.
        </p>
        <p>
          Las cookies de medición y publicidad (Google, Meta, LinkedIn, TikTok) solo se activan si las aceptas en el
          aviso de cookies. Si eliges &quot;Solo necesarias&quot;, no se cargan.
        </p>
        <p>
          Para pedir acceso, corrección o eliminación de tus datos, escríbenos
          {site.contact.email ? (
            <>
              {" "}a <a href={`mailto:${site.contact.email}`} className="text-bronze underline underline-offset-4">{site.contact.email}</a>.
            </>
          ) : (
            " por los canales de contacto del sitio."
          )}
        </p>
      </div>
    </main>
  );
}
