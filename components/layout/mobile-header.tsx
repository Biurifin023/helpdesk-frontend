"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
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

type MobileHeaderProps = {
  role: SidebarRole;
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

export function MobileHeader({ role, activeHref }: MobileHeaderProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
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

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function handleLogout() {
    clearSession();
    setOpen(false);
    router.replace("/login");
  }

  return (
    <>
      <header className="flex h-23 items-center justify-between gap-3 bg-gray-100 px-6 lg:hidden">
        <button
          type="button"
          aria-label="Abrir menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
          className="flex size-10 items-center justify-center rounded-[5px] bg-gray-200 text-white"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M4 7h16M4 12h16M4 17h16"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <Logo variant="light" role={role} />

        <Link href={profileByRole[role]} aria-label={user.name}>
          <Avatar initials={user.initials} size="lg" src={user.avatarUrl} />
        </Link>
      </header>

      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Fechar menu"
            className="absolute inset-0 bg-black/50"
            onClick={() => setOpen(false)}
          />
          <aside className="relative flex h-full w-[min(280px,85vw)] flex-col bg-gray-100 text-gray-500 shadow-xl">
            <div className="flex items-center justify-between px-5 py-6">
              <Logo variant="light" role={role} />
              <button
                type="button"
                aria-label="Fechar menu"
                onClick={() => setOpen(false)}
                className="flex size-10 items-center justify-center rounded-[5px] bg-gray-200 text-white"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M6 6l12 12M18 6L6 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <nav className="flex flex-1 flex-col gap-1 px-3 py-2">
              {items.map((item) => {
                const active = item.href === activeHref;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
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
                onClick={() => setOpen(false)}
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
        </div>
      ) : null}
    </>
  );
}
