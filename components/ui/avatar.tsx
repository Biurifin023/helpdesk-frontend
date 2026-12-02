import { avatarSrc } from "@/lib/api/profile";

type AvatarProps = {
  initials: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  src?: string | null;
};

const sizes = {
  sm: "size-5",
  md: "size-8",
  lg: "size-10",
};

export function Avatar({
  initials,
  size = "md",
  className = "",
  src,
}: AvatarProps) {
  const imageUrl = avatarSrc(src);

  if (imageUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={imageUrl}
        alt={initials}
        className={`inline-flex shrink-0 rounded-full object-cover ${sizes[size]} ${className}`}
      />
    );
  }

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-blue-dark text-xxs font-bold text-white ${sizes[size]} ${className}`}
    >
      {initials}
    </span>
  );
}
