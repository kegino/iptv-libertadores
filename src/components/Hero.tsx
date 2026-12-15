import { Trophy, Radio, Globe2, Tv, Headphones, Star } from "lucide-react";
import heroBg from "@/assets/hero-bg.webp";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TELEMETRY = [
  { icon: Radio, value: "Transmissão 60fps", detail: "Fluidez total na bola rolando" },
  { icon: Globe2, value: "Rotas CDN Brasil", detail: "Baixa latência em noites de pico" },
  { icon: Tv, value: "35.000+ Canais & VOD", detail: "4K, Full HD, Filmes e Séries" },
  { icon: Headphones, value: "Suporte em Dia de Jogo", detail: "Atendimento humano no WhatsApp" },
];

export function Hero() {
  return (
    <section className="relative flex min-h-[96dvh] flex-col justify-between overflow-hidden pt-24 pb-0">
      {/* Full-bleed epic stadium background */}
      <div className="absolute inset-0 -z-20">
        <img
          src={heroBg}
          alt="Estádio iluminado à noite para jogos da Copa Libertadores transmitidos em 4K 60fps pela IPTV Libertadores"
          title="IPTV Libertadores — Jogos da Libertadores ao vivo em 4K 60fps"
          width={1920}
          height={1080}
          decoding="async"
          fetchPriority="high"
          className="h-full w-full object-cover object-center scale-[1.01]"
        />
      </div>

      {/* Midnight-navy & warm trophy gold theatrical vignette */}
      <div
        className="absolute inset-0 -z-10"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 24%, rgba(245, 158, 11, 0.16), transparent 62%), linear-gradient(180deg, rgba(7, 11, 25, 0.72) 0%, rgba(7, 11, 25, 0.56) 42%, rgba(7, 11, 25, 0.94) 84%, #070B19 100%)",
        }}
      />

      {/* Centered Championship Hero Copy */}
      <div className="container-page relative z-10 flex flex-1 flex-col items-center justify-center py-12 text-center sm:py-16">
        {/* Championship Crest Pill */}
        <div className="inline-flex items-center gap-2.5 rounded-full border border-[#F59E0B]/45 bg-[#10172E]/85 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#FDE68A] backdrop-blur-md shadow-[0_0_28px_rgba(245,158,11,0.22)] sm:text-sm">
          <Trophy className="size-4 text-[#F59E0B]" aria-hidden="true" />
          <span>Libertadores • Sul-Americana • Mata-Mata em 4K 60fps</span>
        </div>

        {/* Main AIDA H1 */}
        <h1 className="mt-7 max-w-4xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-[#F8FAFC] sm:text-6xl lg:text-7xl">
          <span className="gold-text">IPTV Libertadores</span> ao Vivo:{" "}
          <span className="block mt-1">
            Cada Lance da América em <span className="gradient-text">4K 60fps Sem Travar</span>
          </span>
        </h1>

        {/* Persuasive Sports Subheadline */}
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#CBD5E1] sm:text-xl">
          Viva a emoção da fase de grupos até a grande final da Copa Libertadores e da Sul-Americana
          com servidores H265 de alta performance, áudio de estádio e mais de{" "}
          <strong className="font-semibold text-[#F8FAFC]">35.000 canais, filmes e séries</strong>{" "}
          liberados em minutos na sua Smart TV, TV Box ou celular.
        </p>

        {/* Dual Action CTAs */}
        <div className="mt-9 flex w-full max-w-md flex-col items-center justify-center gap-3.5 sm:max-w-none sm:flex-row">
          <WhatsAppButton
            keyword="Teste Grátis IPTV Libertadores"
            label="Fazer Teste Grátis"
            variant="whatsapp"
            size="lg"
            className="w-full sm:w-auto"
          />
          <WhatsAppButton
            href={CHECKOUT_URL}
            keyword="Assinar IPTV Libertadores"
            label="Assinar Agora"
            variant="primary"
            size="lg"
            className="w-full sm:w-auto"
          />
        </div>

        {/* Championship Social Proof Badge */}
        <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-white/10 bg-[#070B19]/75 px-5 py-2.5 backdrop-blur-md">
          <div className="flex items-center gap-1 text-[#F59E0B]" role="img" aria-label="Avaliação 4,9 de 5 estrelas">
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star key={idx} className="size-4 fill-[#F59E0B] text-[#F59E0B]" aria-hidden="true" />
            ))}
          </div>
          <span className="font-display text-sm font-bold text-[#F8FAFC]">4,9/5</span>
          <span className="hidden h-4 w-px bg-[#F59E0B]/30 sm:inline-block" aria-hidden="true" />
          <span className="text-xs font-medium text-[#94A3B8] sm:text-sm">
            Mais de <strong className="text-[#F8FAFC]">9.400 torcedores</strong> acompanhando a América
          </span>
        </div>
      </div>

      {/* Bottom Championship Telemetry Bar */}
      <div className="relative z-10 border-y border-[#F59E0B]/25 bg-[#0A1024]/92 backdrop-blur-xl">
        <div className="container-page grid grid-cols-2 divide-y divide-[#F59E0B]/15 lg:grid-cols-4 lg:divide-y-0 lg:divide-x">
          {TELEMETRY.map(({ icon: Icon, value, detail }) => (
            <div key={value} className="flex items-center gap-3.5 px-3 py-4 sm:px-5 sm:py-5">
              <div className="grid size-10 shrink-0 place-items-center rounded-xl border border-[#F59E0B]/30 bg-[#10172E] text-[#F59E0B]">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <div className="min-w-0 text-left">
                <p className="font-display text-sm font-bold text-[#F8FAFC] sm:text-base">{value}</p>
                <p className="truncate text-xs text-[#94A3B8]">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
