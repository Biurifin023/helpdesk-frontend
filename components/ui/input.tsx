import type { ComponentProps } from "react";

type InputProps = Omit<ComponentProps<"input">, "className"> & {
  label: string;
  hint?: string;
  error?: string;
  className?: string;
};

export function Input({ label, hint, error, className = "", id, ...props }: InputProps) {
  const inputId = id ?? props.name ?? label.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className={`flex w-full flex-col gap-2 ${className}`}>
      <label
        htmlFor={inputId}
        className="text-xxs font-bold uppercase tracking-[0.6px] text-gray-300"
      >
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={`w-full border-b bg-transparent pb-2 text-md text-gray-200 outline-none placeholder:text-gray-400 focus:border-blue-base ${
          error ? "border-feedback-danger" : "border-gray-500"
        }`}
        {...props}
      />
      {error ? (
        <p id={`${inputId}-error`} className="text-xs text-feedback-danger">
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs italic text-gray-400">{hint}</p>
      ) : null}
    </div>
  );
}
