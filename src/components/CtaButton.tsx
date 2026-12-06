import { ArrowRight } from "lucide-react";

interface CtaButtonProps {
  label: string;
  href?: string;
  external?: boolean;
  fullWidth?: boolean;
  size?: "md" | "lg";
}

export function CtaButton({
  label,
  href = "#angebot",
  external = false,
  fullWidth = false,
  size = "lg",
}: CtaButtonProps) {
  const sizeClasses =
    size === "lg"
      ? "min-h-[56px] px-7 py-3.5 text-base sm:text-[17px]"
      : "min-h-[48px] px-6 py-3 text-sm sm:text-base";

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`cta-sheen group relative inline-flex cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-action via-emerald-bright to-emerald-action font-display font-extrabold tracking-tight text-white shadow-lg shadow-emerald-action/30 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-emerald-action/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-action active:translate-y-0 ${sizeClasses} ${
        fullWidth ? "w-full" : "w-full sm:w-auto"
      }`}
    >
      <span className="relative z-10 text-center leading-snug">{label}</span>
      <ArrowRight
        className="relative z-10 size-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
        aria-hidden="true"
      />
    </a>
  );
}
