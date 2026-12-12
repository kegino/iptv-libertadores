import { createFileRoute } from "@tanstack/react-router";
import {
  Trophy,
  Zap,
  Tv,
  Film,
  Volume2,
  Globe2,
  Smartphone,
  ShieldCheck,
  Headphones,
  Radio,
} from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Benefícios IPTV Libertadores — 4K 60fps Sem Travar em Noites de Copa";
const DESCRIPTION =
  "Conheça os diferenciais da IPTV Libertadores: transmissões em 60fps, codec H265, rotas CDN Brasil, cobertura de Libertadores e Sul-Americana, 35.000+ canais e suporte humano.";

const BENEFITS = [
  {
    icon: Trophy,
    t: "Libertadores da Pré-Fase à Final",
    d: "Acompanhe todas as rodadas, grupos, oitavas, quartas, semifinais e decisão única com canais principais e opções de backup.",
  },
  {
    icon: Globe2,
    t: "Sul-Americana, Recopa e Ligas",
    d: "Cobertura completa da Copa Sul-Americana, Recopa, Brasileirão, Copa do Brasil, Champions League, Premier League, UFC, F1 e NBA.",
  },
  {
    icon: Radio,
    t: "Fluidez Real em 60fps",
    d: "O dobro de quadros por segundo comparado a streams comuns: bola nítida em lançamentos longos e replays cinematográficos.",
  },
  {
    icon: Zap,
    t: "Servidores H265 + CDN Brasil",
    d: "Rotas otimizadas para operadoras brasileiras sustentam o pico das 21h30 em noites de mata-mata sem buffering.",
  },
  {
    icon: Volume2,
    t: "Áudio de Estádio Limpo",
    d: "Som cristalino e sincronizado para sentir a vibração das arquibancadas da América do Sul na sala da sua casa.",
  },
  {
    icon: Tv,
    t: "35.000+ Canais em 4K, FHD, HD e SD",
    d: "Grade nacional e internacional atualizada diariamente, adaptável para fibra de alta velocidade ou internet móvel.",
  },
  {
    icon: Film,
    t: "Filmes, Séries, Kids e Adulto (+18)",
    d: "Catálogo sob demanda renovado toda semana com lançamentos dublados e legendados, desenhos infantis e área +18 protegida por senha.",
  },
  {
    icon: Smartphone,
    t: "M3U, MAG, HLS, MPEGTS e RTMP",
    d: "Compatibilidade total com Smart TV Samsung, LG, Android TV, Roku, Fire Stick, TV Box, celular Android, iPhone, PC e receptores MAG.",
  },
  {
    icon: Headphones,
    t: "Suporte em Dia de Jogo",
    d: "Atendimento humano pelo WhatsApp todos os dias, com plantão reforçado nas noites de rodada continental.",
  },
];

export const Route = createFileRoute("/beneficios")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/beneficios" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Benefícios", item: `${SITE_URL}/beneficios` },
          ],
        }),
      },
    ],
  }),
  component: BeneficiosPage,
});

function BeneficiosPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Benefícios" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Engenharia para Noites de Copa"
          title={
            <>
              Por que mais de 9.400 torcedores confiam na{" "}
              <span className="gold-text">IPTV Libertadores</span>
            </>
          }
          description="Construímos uma operação pensada para suportar o momento mais exigente do streaming esportivo: os 90 minutos decisivos das competições sul-americanas."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, t, d }) => (
            <article
              key={t}
              className="championship-card group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#F59E0B]/60"
            >
              <div
                className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#F59E0B]/65 to-transparent"
                aria-hidden="true"
              />
              <div className="grid size-12 place-items-center rounded-xl border border-[#F59E0B]/35 bg-[#070B19] text-[#F59E0B]">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-display text-lg font-bold text-[#F8FAFC]">{t}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{d}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 championship-card relative overflow-hidden rounded-3xl p-10 text-center">
          <div className="absolute inset-x-0 top-0 h-[2px] gold-shimmer" aria-hidden="true" />
          <ShieldCheck className="mx-auto size-9 text-[#38BDF8]" aria-hidden="true" />
          <h2 className="mt-4 font-display text-3xl font-extrabold text-[#F8FAFC]">
            Comprove o 4K 60fps na sua própria televisão
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[#94A3B8]">
            Solicite um teste grátis antes do próximo confronto continental e veja a diferença de
            estabilidade e nitidez na prática.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword="Teste Grátis Benefícios IPTV Libertadores"
              label="Solicitar Teste Grátis"
              variant="whatsapp"
              size="lg"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinar IPTV Libertadores"
              label="Assinar Agora"
              variant="primary"
              size="lg"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
