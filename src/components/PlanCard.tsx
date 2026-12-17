import { Check, Trophy } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export interface Plan {
  id: string;
  name: string;
  price: string;
  perMonth: string;
  period: string;
  keyword: string;
  featured?: boolean;
  badge?: string;
}

export const PLAN_FEATURES = [
  "35.000+ Canais ao vivo",
  "Libertadores, Sul-Americana e Futebol ao vivo",
  "Filmes e Séries atualizados toda semana",
  "Qualidade 4K 60fps, Full HD, HD e SD",
  "Esportes, PPV, Desenhos e Kids",
  "Categoria Adulto (+18) com bloqueio opcional",
  "Conteúdos Dublados e Legendados",
  "Servidores H265 sem travamentos",
  "Compatível M3U, MAG, HLS, MPEGTS e RTMP",
  "Suporte humano em dia de jogo no WhatsApp",
];

export const PLANS: Plan[] = [
  {
    id: "mensal",
    name: "Mensal",
    price: "R$35",
    perMonth: "R$35,00/mês",
    period: "1 mês de acesso completo",
    keyword: "Plano Mensal IPTV Libertadores",
  },
  {
    id: "trimestral",
    name: "Trimestral",
    price: "R$100",
    perMonth: "R$30,00/mês",
    period: "3 meses de acesso completo",
    keyword: "Plano Trimestral IPTV Libertadores",
  },
  {
    id: "semestral",
    name: "Semestral",
    price: "R$170",
    perMonth: "R$28,33/mês",
    period: "6 meses de acesso completo",
    keyword: "Plano Semestral IPTV Libertadores",
  },
  {
    id: "anual",
    name: "Anual",
    price: "R$300",
    perMonth: "R$25,00/mês",
    period: "12 meses — da pré-Libertadores à Final",
    keyword: "Plano Anual IPTV Libertadores",
    featured: true,
    badge: "Temporada Continental Completa",
  },
];

export function PlanCard({ plan }: { plan: Plan }) {
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5",
        plan.featured
          ? "bg-gradient-to-b from-[#1A2346] via-[#10172E] to-[#0B1124] border-2 border-[#F59E0B] shadow-[0_22px_60px_-18px_rgba(245,158,11,0.45)]"
          : "championship-card hover:border-[#F59E0B]/55",
      )}
    >
      {plan.featured && (
        <div
          className="pointer-events-none absolute inset-x-6 top-0 h-[2px] gold-shimmer"
          aria-hidden="true"
        />
      )}

      {plan.badge && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#F59E0B] via-[#FDE68A] to-[#F59E0B] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#070B19] shadow-glow">
          <Trophy className="size-3.5" aria-hidden="true" />
          {plan.badge}
        </span>
      )}

      <header className="pt-2 text-center border-b border-[#F59E0B]/15 pb-5">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#38BDF8]">
          Plano {plan.name}
        </p>
        <div className="mt-3 flex items-baseline justify-center gap-1">
          <span
            className={cn(
              "font-display text-5xl font-extrabold tracking-tight",
              plan.featured ? "gold-text" : "text-[#F8FAFC]",
            )}
          >
            {plan.price}
          </span>
        </div>
        <p className="mt-1.5 text-xs font-semibold text-[#F59E0B]">{plan.perMonth}</p>
        <p className="mt-1 text-xs text-[#94A3B8]">{plan.period}</p>
      </header>

      <ul className="mt-5 flex-1 space-y-2.5 text-sm">
        {PLAN_FEATURES.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <span
              className={cn(
                "mt-0.5 grid size-4 shrink-0 place-items-center rounded-full",
                plan.featured
                  ? "bg-[#F59E0B]/20 text-[#F59E0B]"
                  : "bg-[#38BDF8]/15 text-[#38BDF8]",
              )}
            >
              <Check className="size-3 stroke-[3]" aria-hidden="true" />
            </span>
            <span className="text-[#CBD5E1] leading-snug">{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-col gap-2.5">
        <WhatsAppButton
          href={CHECKOUT_URL}
          keyword={plan.keyword}
          label="Assinar Agora"
          variant={plan.featured ? "primary" : "whatsapp"}
          size="md"
        />
        <WhatsAppButton
          keyword={`Teste Grátis ${plan.name} IPTV Libertadores`}
          label="Fazer Teste Grátis"
          variant="ghost"
          size="sm"
        />
      </div>
    </article>
  );
}
