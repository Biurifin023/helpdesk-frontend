"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Avatar } from "@/components/ui/avatar";
import { Logo } from "@/components/ui/logo";
import { NavIcon } from "@/components/layout/nav-icons";
import { clearSession, getStoredUser, getToken, saveSession } from "@/lib/auth";
import { fetchOwnProfile } from "@/lib/api/profile";
import { initialsFromName } from "@/lib/roles";
import {
  navByRole,
  profileByRole,
  userByRole,
  type SidebarRole,
  type SidebarUser,
} from "@/lib/nav";
import { useEffect, useState } from "react";

export type { SidebarRole };

type SidebarProps = {
  role?: SidebarRole;
  activeHref?: string;
};

function toSidebarUser(user: {
  name: string;
  email: string;
  avatarUrl?: string | null;
}): SidebarUser {
  return {
    name: user.name,
    email: user.email,
    initials: initialsFromName(user.name),
    avatarUrl: user.avatarUrl ?? null,
  };
}

export function Sidebar({ role = "ADMIN", activeHref }: SidebarProps) {
  const router = useRouter();
  const items = navByRole[role];
  const fallback = userByRole[role];
  const [user, setUser] = useState<SidebarUser>(fallback);

  useEffect(() => {
    let cancelled = false;

    function syncFromStorage() {
      const stored = getStoredUser();
      if (!stored) return;
      setUser(toSidebarUser(stored));
    }

    async function syncFromApi() {
      syncFromStorage();
      try {
        const fresh = await fetchOwnProfile();
        if (cancelled) return;
        const token = getToken();
        if (token) saveSession(token, fresh);
        setUser(toSidebarUser(fresh));
      } catch {
        // Mantém o que já estiver no storage
      }
    }

    void syncFromApi();
    window.addEventListener("helpdesk:session", syncFromStorage);
    return () => {
      cancelled = true;
      window.removeEventListener("helpdesk:session", syncFromStorage);
    };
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
          <Avatar initials={user.initials} size="md" src={user.avatarUrl} />
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-xs font-bold text-white">{user.name}</span>
            <span className="truncate text-xxs text-gray-400">{user.email}</span>
          </div>
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="mb-5 ml-4 w-fit cursor-pointer text-left text-xs font-bold text-gray-400 hover:text-feedback-danger"
        >
          Sair
        </button>
      </div>
    </aside>
  );
}
