import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Trophy } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Planos IPTV Libertadores — A partir de R$35/mês em 4K 60fps";
const DESCRIPTION =
  "Confira os planos da IPTV Libertadores: Mensal R$35, Trimestral R$100, Semestral R$170 e Anual R$300. 35.000+ canais, Libertadores, Sul-Americana, filmes e séries em 4K.";

export const Route = createFileRoute("/planos")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/planos" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "OfferCatalog",
          name: "Planos IPTV Libertadores",
          url: `${SITE_URL}/planos`,
          itemListElement: PLANS.map((p, i) => ({
            "@type": "Offer",
            position: i + 1,
            name: `IPTV Libertadores ${p.name}`,
            price: p.price.replace(/[^\d]/g, ""),
            priceCurrency: "BRL",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/planos`,
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Planos", item: `${SITE_URL}/planos` },
          ],
        }),
      },
    ],
  }),
  component: PlanosPage,
});

function PlanosPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Planos" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Planos IPTV Libertadores"
          title={
            <>
              Garanta todos os jogos da Copa{" "}
              <span className="gold-text">com o melhor valor</span>
            </>
          }
          description="O catálogo de 35.000+ canais, 4K 60fps, Libertadores, Sul-Americana, filmes e séries é completo em todos os planos. Escolha apenas o período ideal para sua temporada."
        />

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>

        <div className="mt-16 championship-card relative overflow-hidden rounded-3xl p-8 text-center sm:p-12">
          <div className="absolute inset-x-0 top-0 h-[2px] gold-shimmer" aria-hidden="true" />
          <Trophy className="mx-auto size-9 text-[#F59E0B]" aria-hidden="true" />
          <h2 className="mt-4 font-display text-2xl font-extrabold text-[#F8FAFC] sm:text-3xl">
            Quer validar a qualidade 60fps antes de assinar?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#94A3B8] sm:text-base">
            Peça um teste grátis agora pelo WhatsApp ou conclua direto no checkout oficial com Pix,
            cartão ou boleto e receba seus dados em minutos.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword="Teste Grátis Planos IPTV Libertadores"
              label="Fazer Teste Grátis"
              variant="whatsapp"
              size="lg"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinar Plano IPTV Libertadores"
              label="Assinar Agora"
              variant="primary"
              size="lg"
            />
          </div>
          <p className="mt-5 inline-flex items-center justify-center gap-2 text-xs text-[#94A3B8]">
            <ShieldCheck className="size-4 text-[#38BDF8]" aria-hidden="true" />
            Pagamento protegido • Sem contrato de fidelidade • Suporte em dia de jogo
          </p>
        </div>
      </section>
    </div>
  );
}
