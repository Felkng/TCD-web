import { useId, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export type TextFieldSize = "sm" | "md" | "lg";

const TEXT_FIELD_SIZE_CLASSES: Record<TextFieldSize, string> = {
  sm: "px-3 py-1.5 text-xs rounded-lg",
  md: "px-3.5 py-2 text-sm rounded-lg",
  lg: "px-4 py-2.5 text-base rounded-xl",
};

export type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "size"> & {
  label: string;
  size?: TextFieldSize;
  helperText?: string;
  error?: string;
};

export function TextField({
  label,
  size = "md",
  helperText,
  error,
  id,
  className,
  ...props
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helperId = `${inputId}-helper`;
  const errorId = `${inputId}-error`;
  const describedBy = error ? errorId : helperText ? helperId : undefined;

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={inputId}
        className="block text-xs font-semibold text-ink-secondary"
      >
        {label}
      </label>

      <input
        id={inputId}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy}
        className={cn(
          "w-full bg-surface text-ink-primary placeholder:text-ink-subtle border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:opacity-50 disabled:cursor-not-allowed",
          error ? "border-alert" : "border-line-strong hover:border-primary",
          TEXT_FIELD_SIZE_CLASSES[size],
          className
        )}
        {...props}
      />

      {error ? (
        <p id={errorId} role="alert" className="text-xs font-medium text-alert-text">
          {error}
        </p>
      ) : helperText ? (
        <p id={helperId} className="text-xs text-ink-muted">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
