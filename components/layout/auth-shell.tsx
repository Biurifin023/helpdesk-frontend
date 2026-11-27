import type { ReactNode } from "react";
import { Logo } from "@/components/ui/logo";

export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <div
      className="flex min-h-screen flex-col bg-gray-100 bg-cover bg-center bg-no-repeat lg:flex-row lg:justify-end"
      style={{ backgroundImage: "url('/assets/login-bg.png')" }}
    >
      <section className="mt-8 flex w-full flex-1 flex-col items-center gap-8 rounded-t-[20px] bg-gray-600 px-6 py-8 sm:px-10 lg:mt-3 lg:ml-auto lg:w-[680px] lg:flex-none lg:rounded-tl-[20px] lg:rounded-tr-none lg:px-[140px] lg:py-12">
        <Logo variant="dark" />
        {children}
      </section>
    </div>
  );
}
