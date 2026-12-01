import type { ReactNode } from "react";
import { MobileHeader } from "@/components/layout/mobile-header";
import { Sidebar, type SidebarRole } from "@/components/layout/sidebar";

type AppShellProps = {
  children: ReactNode;
  role?: SidebarRole;
  activeHref?: string;
};

export function AppShell({ children, role = "ADMIN", activeHref }: AppShellProps) {
  return (
    <div className="flex min-h-dvh flex-col bg-gray-100 lg:h-dvh lg:flex-row lg:overflow-hidden">
      <MobileHeader role={role} activeHref={activeHref} />
      <Sidebar role={role} activeHref={activeHref} />
      <main className="min-h-0 min-w-0 flex-1 overflow-auto rounded-t-[20px] bg-gray-600 px-6 py-7 lg:mt-3 lg:rounded-tl-[20px] lg:rounded-tr-none lg:p-12">
        {children}
      </main>
    </div>
  );
}
