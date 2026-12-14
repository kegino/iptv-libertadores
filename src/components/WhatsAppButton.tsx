import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappUrl } from "@/lib/whatsapp";
import { rewriteAttendantUrl, useAttendant } from "@/lib/attendant";
import { cn } from "@/lib/utils";

interface Props {
  href?: string;
  keyword?: string;
  label: string;
  variant?: "primary" | "secondary" | "whatsapp" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  ariaLabel?: string;
}

const base =
  "inline-flex items-center justify-center gap-2.5 font-display font-bold tracking-tight rounded-full transition-all duration-200 will-change-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const variants = {
  primary:
    "bg-gradient-to-r from-[#F59E0B] via-[#FBBF24] to-[#F59E0B] text-[#070B19] shadow-glow hover:brightness-110",
  secondary:
    "bg-[#10172E] text-[#F8FAFC] border border-[#F59E0B]/40 hover:border-[#F59E0B] hover:bg-[#162040]",
  whatsapp:
    "bg-[#22C55E] text-[#041E0E] shadow-[0_14px_38px_-12px_rgba(34,197,94,0.5)] hover:brightness-110",
  ghost:
    "text-[#F8FAFC] border border-white/10 hover:border-[#F59E0B]/40 hover:bg-[#10172E]/80",
};

const sizes = {
  sm: "px-4 py-2 text-xs sm:text-sm",
  md: "px-5 py-2.5 text-sm sm:text-base",
  lg: "px-7 py-3.5 text-base sm:text-lg",
};

export function WhatsAppButton({
  href,
  keyword = "IPTV Libertadores",
  label,
  variant = "primary",
  size = "md",
  className,
  ariaLabel,
}: Props) {
  const attendant = useAttendant();
  const resolvedHref = rewriteAttendantUrl(href ?? whatsappUrl(keyword), attendant, undefined, keyword);
  return (
    <a
      href={resolvedHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ?? `${label} via WhatsApp`}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      <WhatsAppIcon className="size-5 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
