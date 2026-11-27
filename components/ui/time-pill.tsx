type TimePillProps = {
  time: string;
  selected?: boolean;
  className?: string;
  onClick?: () => void;
};

export function TimePill({
  time,
  selected = true,
  className = "",
  onClick,
}: TimePillProps) {
  const classes = `inline-flex h-7 items-center rounded-full border px-3 text-xs font-bold ${
    selected
      ? "border-blue-base bg-blue-base text-white"
      : "border-gray-500 bg-gray-600 text-gray-400"
  } ${className}`;

  if (onClick) {
    return (
      <button type="button" onClick={onClick} aria-pressed={selected} className={classes}>
        {time}
      </button>
    );
  }

  return <span className={classes}>{time}</span>;
}
