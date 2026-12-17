import { Link } from "@tanstack/react-router";
import { ShieldCheck, Trophy } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-[#F59E0B]/25 bg-[#050814]">
      <div className="h-[2px] w-full gold-shimmer opacity-70" aria-hidden="true" />
      <div className="container-page py-16 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <img
              src="/logo.webp"
              alt="Logo hexagonal LB da IPTV Libertadores"
              title="IPTV Libertadores"
              width={40}
              height={40}
              loading="lazy"
              decoding="async"
              className="size-10"
            />
            <div>
              <p className="font-display text-lg font-extrabold tracking-tight text-[#F8FAFC]">
                IPTV <span className="gold-text">LIBERTADORES</span>
              </p>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#38BDF8]">
                Futebol Sul-Americano em 4K 60fps
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#94A3B8]">
            Acompanhe cada noite de Copa Libertadores, Sul-Americana, Recopa e mais de 35.000 canais,
            filmes e séries em 4K com servidores H265, rotas CDN no Brasil e suporte humano em dia de jogo.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <WhatsAppButton
              keyword="Atendimento IPTV Libertadores"
              label="Falar no WhatsApp"
              variant="whatsapp"
              size="sm"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinar IPTV Libertadores"
              label="Assinar Agora"
              variant="secondary"
              size="sm"
            />
          </div>
        </div>

        <div className="md:col-span-3">
          <h2 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#F59E0B]">
            Navegação
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
            <li><Link to="/planos" className="hover:text-[#F8FAFC] transition-colors">Planos IPTV Libertadores</Link></li>
            <li><Link to="/beneficios" className="hover:text-[#F8FAFC] transition-colors">Benefícios em 4K 60fps</Link></li>
            <li><Link to="/como-funciona" className="hover:text-[#F8FAFC] transition-colors">Como Funciona</Link></li>
            <li><Link to="/teste" className="hover:text-[#F8FAFC] transition-colors">Teste Grátis antes do jogo</Link></li>
            <li><Link to="/blog" className="hover:text-[#F8FAFC] transition-colors">Blog Libertadores &amp; IPTV</Link></li>
            <li><Link to="/faq" className="hover:text-[#F8FAFC] transition-colors">Perguntas Frequentes</Link></li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h2 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#F59E0B]">
            Institucional &amp; Confiança
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
            <li><Link to="/contato" className="hover:text-[#F8FAFC] transition-colors">Suporte em Dia de Jogo</Link></li>
            <li><Link to="/politica-de-privacidade" className="hover:text-[#F8FAFC] transition-colors">Política de Privacidade</Link></li>
            <li><Link to="/termos-de-uso" className="hover:text-[#F8FAFC] transition-colors">Termos de Uso</Link></li>
          </ul>
          <div className="mt-6 rounded-xl border border-[#F59E0B]/20 bg-[#10172E]/70 p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[#F59E0B]">
              <Trophy className="size-4" aria-hidden="true" />
              <span>Avaliação 4,7/5 em 9.175 avaliações de torcedores</span>
            </div>
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#94A3B8]">
              <ShieldCheck className="size-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
              Ativação rápida e compatível com M3U, MAG, HLS, MPEGTS e RTMP.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-6 text-center text-xs text-[#94A3B8] sm:flex-row">
          <p>© {year} IPTV Libertadores. Todos os direitos reservados.</p>
          <p className="text-[#94A3B8]">
            iptvlibertadores.site • Transmissões em 4K 60fps com rotas CDN Brasil
          </p>
        </div>
      </div>
    </footer>
  );
}
