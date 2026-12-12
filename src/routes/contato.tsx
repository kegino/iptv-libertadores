import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Clock, Shield, Trophy } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WHATSAPP_PHONE } from "@/lib/whatsapp";

const TITLE = "Contato IPTV Libertadores — Suporte Humano em Dia de Jogo";
const DESCRIPTION =
  "Fale com a equipe da IPTV Libertadores no WhatsApp. Atendimento humano todos os dias, com plantão reforçado nas noites de Libertadores para teste, assinatura e suporte.";

export const Route = createFileRoute("/contato")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/contato" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: `${SITE_URL}/contato`,
          mainEntity: {
            "@type": "Organization",
            name: "IPTV Libertadores",
            contactPoint: {
              "@type": "ContactPoint",
              telephone: `+${WHATSAPP_PHONE}`,
              contactType: "customer support",
              availableLanguage: ["Portuguese"],
              areaServed: "BR",
            },
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Contato", item: `${SITE_URL}/contato` },
          ],
        }),
      },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Contato" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Atendimento Oficial"
          title={
            <>
              Suporte humano da{" "}
              <span className="gold-text">IPTV Libertadores</span> no WhatsApp
            </>
          }
          description="Atendimento direto com especialistas todos os dias, incluindo noites de rodada continental e finais de semana. Escolha o canal abaixo."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: MessageCircle,
              t: "Teste Grátis & Assinatura",
              d: "Quer testar antes do jogo ou contratar seu plano Mensal, Trimestral, Semestral ou Anual? Liberamos em minutos.",
              k: "Teste e Assinatura IPTV Libertadores",
            },
            {
              icon: Clock,
              t: "Renovação Expressa",
              d: "Seu ciclo está chegando ao fim? Renove pelo WhatsApp sem perder sua lista de favoritos ou organização dos canais.",
              k: "Renovação IPTV Libertadores",
            },
            {
              icon: Shield,
              t: "Suporte Técnico em Dia de Jogo",
              d: "Precisa escolher o player ideal, ajustar o áudio ou configurar sua Smart TV? Nossa equipe acompanha em tempo real.",
              k: "Suporte Técnico IPTV Libertadores",
            },
          ].map(({ icon: Icon, t, d, k }) => (
            <article key={t} className="championship-card flex flex-col rounded-2xl p-7">
              <div className="grid size-12 place-items-center rounded-xl border border-[#F59E0B]/35 bg-[#070B19] text-[#F59E0B]">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-display text-lg font-bold text-[#F8FAFC]">{t}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#94A3B8]">{d}</p>
              <div className="mt-6">
                <WhatsAppButton keyword={k} label="Abrir WhatsApp" variant="whatsapp" size="sm" />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 championship-card relative overflow-hidden rounded-3xl p-10 text-center">
          <div className="absolute inset-x-0 top-0 h-[2px] gold-shimmer" aria-hidden="true" />
          <Trophy className="mx-auto size-8 text-[#F59E0B]" aria-hidden="true" />
          <p className="mt-3 text-sm font-medium text-[#94A3B8]">
            Plantão humano todos os dias • Especial em noites de Libertadores
          </p>
          <p className="mt-2 font-display text-2xl font-extrabold text-[#F8FAFC] sm:text-3xl">
            WhatsApp Oficial: +55 (62) 98265-8713
          </p>
        </div>
      </section>
    </div>
  );
}
