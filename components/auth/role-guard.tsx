"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import {
  getStoredUser,
  getToken,
  homeByRole,
  roleAllowed,
  saveSession,
  type AuthUser,
} from "@/lib/auth";
import { apiUrl } from "@/lib/api";

type RoleGuardProps = {
  allow: AuthUser["role"][];
  children: ReactNode;
};

function readCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${name}=`));
  if (!match) return null;
  return decodeURIComponent(match.split("=").slice(1).join("="));
}

export function RoleGuard({ allow, children }: RoleGuardProps) {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const allowKey = allow.join(",");

  useEffect(() => {
    let cancelled = false;

    async function ensureSession() {
      let token = getToken() ?? readCookie("helpdesk_token");
      let user = getStoredUser();

      // Cookie existe, mas localStorage sumiu → rehidrata via /auth/me
      if (token && !user) {
        try {
          const res = await fetch(apiUrl("/auth/me"), {
            headers: { Authorization: `Bearer ${token}` },
          });
          if (res.ok) {
            const data = (await res.json()) as { user: AuthUser };
            saveSession(token, data.user);
            user = data.user;
          } else {
            token = null;
          }
        } catch {
          token = null;
        }
      }

      if (cancelled) return;

      if (!token || !user) {
        router.replace("/login");
        return;
      }

      if (!roleAllowed(user.role, allow)) {
        router.replace(homeByRole(user.role));
        return;
      }

      setReady(true);
    }

    void ensureSession();

    return () => {
      cancelled = true;
    };
  }, [allow, allowKey, router]);

  if (!ready) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-gray-100 text-sm text-gray-400">
        Verificando acesso...
      </div>
    );
  }

  return <>{children}</>;
}
