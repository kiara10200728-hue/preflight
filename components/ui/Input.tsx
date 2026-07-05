import { cn } from "@/lib/cn";
import { InputHTMLAttributes, forwardRef, useId } from "react";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id: idProp, disabled, ...props }, ref) => {
    const generatedId = useId();
    const id = idProp ?? generatedId;
    const errorId = error ? `${id}-error` : undefined;

    return (
      <div className="flex flex-col gap-2">
        {label && (
          <label
            htmlFor={id}
            className="font-body text-body-sm font-medium text-ink"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={id}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={errorId}
          className={cn(
            "h-10 w-full rounded-md border border-mist bg-slate px-3 font-body text-body text-ink",
            "placeholder:text-stone",
            "transition-colors",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal/40 focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
            "disabled:cursor-not-allowed disabled:opacity-40",
            error && "border-error focus-visible:ring-error/30",
            className
          )}
          {...props}
        />
        {error && (
          <p id={errorId} className="font-body text-caption text-error">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
