import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FULL_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "FAQ IPTV Libertadores — Perguntas Frequentes sobre 4K 60fps e Jogos";
const DESCRIPTION =
  "Tire todas as dúvidas sobre a IPTV Libertadores: estabilidade em mata-mata, jogos simultâneos da Libertadores e Sul-Americana, aparelhos compatíveis, 60fps e teste grátis.";

export const Route = createFileRoute("/faq")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/faq" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FULL_FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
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
            { "@type": "ListItem", position: 2, name: "FAQ", item: `${SITE_URL}/faq` },
          ],
        }),
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "FAQ" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Central de Dúvidas"
          title={
            <>
              Perguntas frequentes sobre{" "}
              <span className="gold-text">IPTV Libertadores</span>
            </>
          }
          description="Tudo sobre transmissões em 60fps, jogos simultâneos da Libertadores e Sul-Americana, velocidade de internet, instalação e suporte em dia de jogo."
        />

        <div className="mt-14">
          <FaqAccordion items={FULL_FAQ} />
        </div>

        <div className="mt-14 flex flex-col justify-center gap-3 sm:flex-row">
          <WhatsAppButton
            keyword="Dúvidas IPTV Libertadores"
            label="Tirar Dúvida no WhatsApp"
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
      </section>
    </div>
  );
}
