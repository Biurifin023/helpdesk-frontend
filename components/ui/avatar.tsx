type AvatarProps = {
  initials: string;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const sizes = {
  sm: "size-5",
  md: "size-8",
  lg: "size-10",
};

export function Avatar({ initials, size = "md", className = "" }: AvatarProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-blue-dark text-xxs font-bold text-white ${sizes[size]} ${className}`}
    >
      {initials}
    </span>
  );
}
