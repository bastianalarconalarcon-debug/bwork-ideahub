import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { site } from "@/config/site";
import { OrderStatus } from "./OrderStatus";

export const metadata: Metadata = {
  title: "Tu pedido",
  description: "Estado de tu pago con Mercado Pago.",
  robots: { index: false, follow: false },
};

/** Página de retorno de Mercado Pago (back_urls del worker): ?estado=aprobado|pendiente|rechazado&pedido=BW-… */
export default function OrderPage() {
  return (
    <main className="container-page max-w-3xl py-20">
      <Link href="/" prefetch={false} className="text-2xl" aria-label={`${site.name}, inicio`}>
        <Logo tone="light" />
      </Link>
      <OrderStatus email={site.contact.email} />
    </main>
  );
}
