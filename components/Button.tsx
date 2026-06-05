import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "dark" | "outline" | "whatsapp" | "link";
type Size = "sm" | "md";

type SharedProps = {
  variant?: Variant;
  size?: Size;
  /** Show a trailing arrow that nudges right on hover (always on for `link`). */
  showArrow?: boolean;
  /** Optional leading icon. */
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
};

type Props =
  | (SharedProps & { href: string } & Omit<
        AnchorHTMLAttributes<HTMLAnchorElement>,
        keyof SharedProps | "href"
      >)
  | (SharedProps & { href?: undefined } & Omit<
        ButtonHTMLAttributes<HTMLButtonElement>,
        keyof SharedProps
      >);

const VARIANT: Record<Variant, string> = {
  primary: "bg-accent text-bg hover:bg-accent-hover",
  // Preserves the brand ink → terracotta moment on hover.
  dark: "bg-ink text-bg hover:bg-accent",
  outline: "border border-ink-line text-ink hover:text-bg",
  whatsapp: "bg-[#25D366] text-white hover:bg-[#1fb858]",
  link: "text-ink",
};

/**
 * Shared button for the whole site. Refined-minimal interactions:
 * filled variants get a subtle glint sweep, `outline` fills from the left
 * (text flips to the background colour), `link` reveals an underline — all
 * with an arrow nudge. Flat/sharp corners; token-based so it flips with the
 * theme automatically.
 */
export default function Button(props: Props) {
  const {
    variant = "primary",
    size = "md",
    showArrow = false,
    icon,
    className,
    children,
    ...rest
  } = props;

  const isLink = variant === "link";
  const filled = variant === "primary" || variant === "dark" || variant === "whatsapp";

  const base = isLink
    ? "group relative inline-flex items-center font-body font-normal text-sm tracking-wide hover:text-accent transition-colors duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
    : cn(
        "group relative inline-flex items-center justify-center overflow-hidden rounded-none font-body font-normal tracking-wide transition-colors duration-300 cursor-pointer select-none",
        "focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2",
        "disabled:opacity-50 disabled:pointer-events-none",
        size === "sm" ? "min-h-[44px] px-6 py-3 text-sm" : "min-h-[48px] px-8 py-4 text-sm"
      );

  const inner = (
    <>
      {/* Filled: a soft glint sweeps across on hover. */}
      {filled && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-full"
        />
      )}
      {/* Outline: ink fills in from the left; the label flips to bg via hover:text-bg. */}
      {variant === "outline" && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-[101%] bg-ink transition-transform duration-300 ease-out group-hover:translate-x-0"
        />
      )}

      <span
        className={cn(
          "relative z-10 inline-flex items-center",
          isLink ? "gap-1.5" : "gap-3"
        )}
      >
        {icon}
        {children}
        {(showArrow || isLink) && (
          <ArrowRight
            size={isLink ? 14 : 16}
            strokeWidth={1.75}
            className="transition-transform duration-300 ease-out group-hover:translate-x-1"
          />
        )}
      </span>

      {/* Link: underline reveal from the left. */}
      {isLink && (
        <span
          aria-hidden="true"
          className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 ease-out group-hover:scale-x-100"
        />
      )}
    </>
  );

  const cls = cn(base, VARIANT[variant], className);

  if (props.href !== undefined) {
    return (
      <a className={cls} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)} href={props.href}>
        {inner}
      </a>
    );
  }
  return (
    <button className={cls} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {inner}
    </button>
  );
}
