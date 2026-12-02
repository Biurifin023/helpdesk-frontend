"use client";

import { use } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { TicketDetailLoader } from "@/components/tickets/ticket-detail-loader";

export default function AdminChamadoDetalhePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  return (
    <AppShell role="ADMIN" activeHref="/admin/chamados">
      <TicketDetailLoader id={id} role="admin" />
    </AppShell>
  );
}
