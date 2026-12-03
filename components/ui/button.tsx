import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary: "bg-gray-200 text-gray-600 hover:bg-gray-300",
  secondary: "bg-gray-500 text-gray-100 hover:bg-gray-400/40",
  ghost: "bg-transparent text-gray-300 hover:bg-gray-500",
};

const base =
  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-[5px] px-4 text-sm font-bold transition-colors disabled:cursor-not-allowed";

type CommonProps = {
  variant?: Variant;
  className?: string;
  children?: ReactNode;
};

type ButtonProps = CommonProps & { href?: undefined } & Omit<ComponentProps<"button">, "className" | "children">;
type LinkButtonProps = CommonProps & { href: string } & Omit<ComponentProps<typeof Link>, "className" | "children" | "href">;

export function Button(props: ButtonProps | LinkButtonProps) {
  const { variant = "primary", className = "", children, ...rest } = props;
  const classes = `${base} ${variants[variant]} ${className}`;

  if ("href" in rest && rest.href) {
    const { href, ...linkRest } = rest as { href: string };
    return (
      <Link href={href} className={classes} {...(linkRest as object)}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...(rest as ComponentProps<"button">)}>
      {children}
    </button>
  );
}
