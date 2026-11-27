import type { ComponentProps } from "react";

type TextareaProps = Omit<ComponentProps<"textarea">, "className"> & {
  label: string;
  className?: string;
};

export function Textarea({ label, className = "", id, ...props }: TextareaProps) {
  const fieldId = id ?? props.name ?? label.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className={`flex w-full flex-col gap-2 ${className}`}>
      <label
        htmlFor={fieldId}
        className="text-xxs font-bold uppercase tracking-[0.6px] text-gray-300"
      >
        {label}
      </label>
      <textarea
        id={fieldId}
        rows={4}
        className="w-full resize-none border-b border-gray-500 bg-transparent pb-2 text-md text-gray-200 outline-none placeholder:text-gray-400 focus:border-blue-base"
        {...props}
      />
    </div>
  );
}
