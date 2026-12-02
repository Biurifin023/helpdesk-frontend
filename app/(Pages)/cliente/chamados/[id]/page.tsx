"use client";

import { use } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { TicketDetailLoader } from "@/components/tickets/ticket-detail-loader";

export default function ClienteChamadoDetalhePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  return (
    <AppShell role="CLIENTE" activeHref="/cliente/chamados">
      <TicketDetailLoader id={id} role="cliente" />
    </AppShell>
  );
}
