import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { Logo } from "@/components/ui/logo";
import { NavIcon } from "@/components/layout/nav-icons";
import {
  navByRole,
  profileByRole,
  userByRole,
  type SidebarRole,
} from "@/lib/nav";

export type { SidebarRole };

type SidebarProps = {
  role?: SidebarRole;
  activeHref?: string;
};

export function Sidebar({ role = "ADMIN", activeHref }: SidebarProps) {
  const items = navByRole[role];
  const user = userByRole[role];

  return (
    <aside className="hidden h-screen w-[200px] shrink-0 flex-col bg-gray-100 text-gray-500 lg:flex">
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

      <Link
        href={profileByRole[role]}
        className="mt-auto flex items-center gap-3 border-t border-gray-200 px-4 py-5"
      >
        <Avatar initials={user.initials} size="md" />
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-xs font-bold text-white">{user.name}</span>
          <span className="truncate text-xxs text-gray-400">{user.email}</span>
        </div>
      </Link>
    </aside>
  );
}
