export function TimePill({
  time,
  selected = true,
  className = "",
}: {
  time: string;
  selected?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex h-7 items-center rounded-full border px-3 text-xs font-bold ${
        selected
          ? "border-blue-base bg-blue-base text-white"
          : "border-gray-500 bg-gray-600 text-gray-400"
      } ${className}`}
    >
      {time}
    </span>
  );
}
