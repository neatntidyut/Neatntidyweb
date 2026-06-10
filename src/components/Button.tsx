import {
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";

type Variant = "primary" | "secondary" | "inverted" | "outlined";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  children: ReactNode;
  href?: string;
  as?: "button" | "a";
}

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-secondary font-semibold hover:bg-[#e6c200] shadow-sm",
  secondary:
    "bg-white text-primary border-2 border-primary hover:bg-neutral",
  inverted: "bg-secondary text-white hover:bg-[#151b6b]",
  outlined:
    "bg-transparent text-foreground border border-border hover:bg-neutral",
};

export function Button({
  variant = "primary",
  children,
  className = "",
  href,
  as,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-50 disabled:cursor-not-allowed";

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href || as === "a") {
    return (
      <a
        href={href}
        className={classes}
        onClick={props.onClick as AnchorHTMLAttributes<HTMLAnchorElement>["onClick"]}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
