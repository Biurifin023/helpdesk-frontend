import Link from "next/link";
import type { ReactNode } from "react";

const base =
  "inline-flex size-7 items-center justify-center rounded bg-gray-500 text-gray-300 transition-colors hover:bg-gray-400/40";

const svgProps = {
  width: 14,
  height: 14,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

function IconLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <Link href={href} aria-label={label} className={base}>
      <svg {...svgProps}>{children}</svg>
    </Link>
  );
}

export function EditLink({ href, label = "Editar" }: { href: string; label?: string }) {
  return (
    <IconLink href={href} label={label}>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </IconLink>
  );
}

export function ViewLink({ href, label = "Visualizar" }: { href: string; label?: string }) {
  return (
    <IconLink href={href} label={label}>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </IconLink>
  );
}

export function TrashLink({ href, label = "Excluir" }: { href: string; label?: string }) {
  return (
    <IconLink href={href} label={label}>
      <path d="M3 6h18" />
      <path d="M8 6V4h8v2" />
      <path d="M19 6l-1 14H6L5 6" />
      <path d="M10 11v6M14 11v6" />
    </IconLink>
  );
}
