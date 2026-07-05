import { cn } from "@/lib/cn";
import { HTMLAttributes, forwardRef } from "react";

const variantStyles = {
  easy: "border-mist bg-paper text-stone",
  medium: "border-stone/20 bg-stone/10 text-ink",
  hard: "border-signal/30 bg-signal/10 text-signal",
  domain: "border-mist bg-slate text-stone",
} as const;

export type BadgeVariant = keyof typeof variantStyles;

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = "domain", children, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center rounded-sm border px-2 py-0.5 font-body text-caption font-medium uppercase tracking-wide",
          variantStyles[variant],
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = "Badge";
