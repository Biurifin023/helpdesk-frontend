export type Status = "open" | "progress" | "done";

const config: Record<Status, { label: string; classes: string }> = {
  open: { label: "Aberto", classes: "bg-[#cc3d6a1a] text-feedback-open" },
  progress: { label: "Em atendimento", classes: "bg-[#355ec51a] text-feedback-progress" },
  done: { label: "Encerrado", classes: "bg-[#508b261a] text-feedback-done" },
}

function Icon({ status }: { status: Status }) {
  const props = {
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

  if (status === "open") {
    return (
      <svg {...props}>
        <circle cx="12" cy="12" r="10" />
        <path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3" />
        <path d="M12 17h.01" />
      </svg>
    );
  }
  if (status === "progress") {
    return (
      <svg {...props}>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    );
  }
  return (
    <svg {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="m8 12 3 3 5-6" />
    </svg>
  );
}

export function StatusBadge({
  status,
  iconOnly = false,
  className = "",
}: {
  status: Status;
  iconOnly?: boolean;
  className?: string;
}) {
  const { label, classes } = config[status];
  if (iconOnly) {
    return (
      <span
        title={label}
        aria-label={label}
        className={`inline-flex size-6 items-center justify-center rounded-full ${classes} ${className}`}
      >
        <Icon status={status} />
      </span>
    );
  }
  return (
    <span
      className={`inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 text-xs font-bold ${classes} ${className}`}
    >
      <Icon status={status} />
      {label}
    </span>
  );
}
