import type { ComponentProps } from "react";

type SelectProps = Omit<ComponentProps<"select">, "className"> & {
  label: string;
  error?: string;
  className?: string;
};

export function Select({ label, error, className = "", id, children, ...props }: SelectProps) {
  const selectId = id ?? props.name ?? label.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className={`flex w-full flex-col gap-2 ${className}`}>
      <label
        htmlFor={selectId}
        className="text-xxs font-bold uppercase tracking-[0.6px] text-gray-300"
      >
        {label}
      </label>
      <div className="relative">
        <select
          id={selectId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${selectId}-error` : undefined}
          className={`w-full appearance-none border-b bg-transparent pb-2 pr-6 text-md text-gray-200 outline-none focus:border-blue-base ${
            error ? "border-feedback-danger" : "border-gray-500"
          }`}
          {...props}
        >
          {children}
        </select>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
          className="pointer-events-none absolute right-0 top-1 text-gray-400"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
      {error ? (
        <p id={`${selectId}-error`} className="text-xs text-feedback-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
