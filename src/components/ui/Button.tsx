import { forwardRef } from "react";

type Variant = "primary" | "secondary" | "ghost" | "accent" | "white";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: "sm" | "md" | "lg";
}

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-white font-bold hover:bg-accent-dim shadow-lg shadow-orange-500/30 border border-orange-400/50",
  secondary:
    "glass-panel-strong text-sky-navy hover:bg-white border border-white/80",
  ghost:
    "bg-transparent text-muted hover:text-sky-navy hover:bg-white/30 border border-transparent",
  accent:
    "bg-orange-100 text-accent border border-orange-200 hover:bg-orange-200",
  white:
    "bg-white text-sky-navy font-bold hover:bg-white/90 shadow-md border border-white",
};

const sizes = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-8 py-3.5 text-base",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className = "", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold uppercase tracking-wider transition-all duration-200 disabled:opacity-40 disabled:pointer-events-none ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  },
);

Button.displayName = "Button";
