import Image from "next/image";

type LogoProps = {
  variant?: "dark" | "light";
  role?: "ADMIN" | "TÉCNICO" | "CLIENTE";
  className?: string;
};

export function Logo({ variant = "dark", role, className = "" }: LogoProps) {
  const isLight = variant === "light";

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <Image
        src="/assets/logo-icon.svg"
        alt=""
        width={40}
        height={40}
        className="size-10 shrink-0"
        priority
      />
      <div className="flex min-w-0 flex-col leading-tight">
        <span
          className={`text-lg font-bold lg:text-xl ${isLight ? "text-white" : "text-blue-dark"}`}
        >
          HelpDesk
        </span>
        {isLight && role ? (
          <span className="text-xxs font-bold uppercase tracking-[0.6px] text-blue-light">
            {role}
          </span>
        ) : null}
      </div>
    </div>
  );
}
