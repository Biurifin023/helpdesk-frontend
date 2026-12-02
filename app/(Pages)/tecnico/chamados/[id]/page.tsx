"use client";

import { use } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { TicketDetailLoader } from "@/components/tickets/ticket-detail-loader";

export default function TecnicoChamadoDetalhePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  return (
    <AppShell role="TÉCNICO" activeHref="/tecnico/chamados">
      <TicketDetailLoader id={id} role="tecnico" />
    </AppShell>
  );
}
