"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Avatar } from "@/components/ui/avatar";
import { Logo } from "@/components/ui/logo";
import { NavIcon } from "@/components/layout/nav-icons";
import { clearSession, getStoredUser } from "@/lib/auth";
import { initialsFromName } from "@/lib/roles";
import {
  navByRole,
  profileByRole,
  userByRole,
  type SidebarRole,
} from "@/lib/nav";
import { useEffect, useState } from "react";

export type { SidebarRole };

type SidebarProps = {
  role?: SidebarRole;
  activeHref?: string;
};

export function Sidebar({ role = "ADMIN", activeHref }: SidebarProps) {
  const router = useRouter();
  const items = navByRole[role];
  const fallback = userByRole[role];
  const [user, setUser] = useState(fallback);

  useEffect(() => {
    const stored = getStoredUser();
    if (!stored) return;
    setUser({
      name: stored.name,
      email: stored.email,
      initials: initialsFromName(stored.name),
    });
  }, []);

  function handleLogout() {
    clearSession();
    router.replace("/login");
  }

  return (
    <aside className="hidden h-full w-50 shrink-0 flex-col bg-gray-100 text-gray-500 lg:flex">
      <div className="px-5 py-6">
        <Logo variant="light" role={role} />
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-3 py-4">
        {items.map((item) => {
          const active = item.href === activeHref;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`flex h-10 items-center gap-3 rounded-[5px] px-3 text-sm ${
                active
                  ? "bg-blue-base font-bold text-white"
                  : "text-gray-400 hover:bg-gray-200 hover:text-gray-500"
              }`}
            >
              <NavIcon name={item.icon} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-gray-200">
        <Link
          href={profileByRole[role]}
          className="flex items-center gap-3 px-4 py-4"
        >
          <Avatar initials={user.initials} size="md" />
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-xs font-bold text-white">{user.name}</span>
            <span className="truncate text-xxs text-gray-400">{user.email}</span>
          </div>
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full px-4 pb-5 text-left text-xs font-bold text-gray-400 hover:text-white"
        >
          Sair
        </button>
      </div>
    </aside>
  );
}
