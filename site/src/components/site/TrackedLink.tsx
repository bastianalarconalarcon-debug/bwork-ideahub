"use client";

import type { ComponentProps } from "react";
import { track, type EventName } from "@/lib/tracking";

/** Enlace que registra un evento de marketing al hacer clic. */
export function TrackedLink({
  event,
  params,
  onClick,
  ...props
}: ComponentProps<"a"> & { event: EventName; params?: Record<string, string> }) {
  return (
    <a
      {...props}
      onClick={(e) => {
        track(event, params);
        onClick?.(e);
      }}
    />
  );
}
