"use client";

import { useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { quoteList } from "@/lib/commerce/quote-list";
import { track } from "@/lib/tracking";

type Estado = "aprobado" | "pendiente" | "rechazado";

const COPY: Record<Estado, { title: string; body: string }> = {
  aprobado: {
    title: "Listo, tu pago está aprobado.",
    body: "Te escribiremos al correo que dejaste para coordinar el despacho. Mercado Pago también te envió el comprobante.",
  },
  pendiente: {
    title: "Tu pago está en revisión.",
    body: "Mercado Pago lo está procesando. Te avisaremos por correo apenas se confirme; no necesitas hacer nada más.",
  },
  rechazado: {
    title: "El pago no se completó.",
    body: "No se hizo ningún cargo. Puedes intentarlo de nuevo con otra tarjeta o pedir los datos para pagar por transferencia.",
  },
};

const noop = () => () => {};

export function OrderStatus({ email }: { email: string }) {
  // El estado viene en la URL de retorno. En el HTML estático (servidor) aún no existe: se lee al hidratar.
  const search = useSyncExternalStore(noop, () => window.location.search, () => null);
  const q = search === null ? null : new URLSearchParams(search);
  const e = q?.get("estado");
  const state = q ? { estado: (e === "aprobado" || e === "pendiente" ? e : "rechazado") as Estado, pedido: q.get("pedido") ?? "" } : null;

  useEffect(() => {
    if (state?.estado !== "aprobado") return;
    quoteList.clear();
    track("purchase", { transaction_id: state.pedido, currency: "CLP" });
  }, [state?.estado, state?.pedido]);

  if (!state) return <div className="mt-14 h-40" aria-busy="true" />;
  const c = COPY[state.estado];
  return (
    <div className="mt-14" role="status">
      <h1 className="text-headline">{c.title}</h1>
      <p className="mt-6 text-lead text-text/80">{c.body}</p>
      {state.pedido && <p className="mt-4 text-sm text-stone tabular-nums">Pedido {state.pedido}</p>}
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href={state.estado === "aprobado" ? "/" : "/#cotizar"} prefetch={false} className="btn btn-champagne h-12 px-6">
          {state.estado === "aprobado" ? "Volver al inicio" : "Volver a mi pedido"}
        </Link>
        {email && (
          <a href={`mailto:${email}?subject=${encodeURIComponent(`Pedido ${state.pedido}`)}`} className="btn btn-ghost-light h-12 px-6">
            Escribirnos
          </a>
        )}
      </div>
    </div>
  );
}
