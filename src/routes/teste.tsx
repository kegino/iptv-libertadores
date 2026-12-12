import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Trophy } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Teste Grátis IPTV Libertadores — Liberação Rápida no WhatsApp";
const DESCRIPTION =
  "Solicite seu teste grátis da IPTV Libertadores pelo WhatsApp. Avalie a transmissão em 4K 60fps, canais de futebol sul-americano e 35.000+ conteúdos antes de assinar.";

const INCLUDES = [
  "Liberação rápida direto pelo WhatsApp, sem informar cartão de crédito",
  "Acesso aos canais esportivos de Libertadores, Sul-Americana e Recopa em 60fps",
  "Mais de 35.000 canais ao vivo em 4K, Full HD, HD e SD",
  "Catálogo completo de filmes em lançamento, séries dubladas e legendadas",
  "Compatível com Smart TV Samsung, LG, Android TV, Roku, Fire Stick, TV Box e celular",
  "Orientação humana em tempo real para configurar o player antes do jogo",
];

export const Route = createFileRoute("/teste")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/teste" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Teste Grátis", item: `${SITE_URL}/teste` },
          ],
        }),
      },
    ],
  }),
  component: TestePage,
});

function TestePage() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Teste Grátis" }]} />
      </div>

      <section className="container-page pb-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Teste Pré-Jogo Grátis"
              title={
                <>
                  Teste a <span className="gold-text">IPTV Libertadores</span> antes do apito inicial
                </>
              }
              description="Comprove com os próprios olhos a nitidez em 4K 60fps, a rapidez na troca de canais e a estabilidade das nossas rotas CDN no Brasil sem pagar nada."
              center={false}
            />

            <ul className="mt-8 space-y-3.5">
              {INCLUDES.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#CBD5E1] sm:text-base">
                  <CheckCircle2
                    className="mt-0.5 size-5 shrink-0 text-[#F59E0B]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row">
              <WhatsAppButton
                keyword="Solicitar Teste Grátis IPTV Libertadores"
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

          <aside className="lg:col-span-5">
            <div className="championship-card relative overflow-hidden rounded-3xl p-8 sm:p-10">
              <div className="absolute inset-x-0 top-0 h-[2px] gold-shimmer" aria-hidden="true" />
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/35 bg-[#070B19] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#F59E0B]">
                <Trophy className="size-3.5" aria-hidden="true" />
                Ativação em 3 passos
              </div>
              <h2 className="mt-4 font-display text-2xl font-extrabold text-[#F8FAFC] sm:text-3xl">
                Pronto para assistir em poucos minutos
              </h2>
              <ol className="mt-6 space-y-5 text-sm leading-relaxed text-[#CBD5E1]">
                <li className="flex gap-3.5">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#F59E0B] font-display text-xs font-extrabold text-[#070B19]">
                    1
                  </span>
                  <span>
                    Clique em <strong className="text-[#F8FAFC]">Solicitar Teste Grátis</strong>{" "}
                    para abrir o WhatsApp com a mensagem contextual pronta.
                  </span>
                </li>
                <li className="flex gap-3.5">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#F59E0B] font-display text-xs font-extrabold text-[#070B19]">
                    2
                  </span>
                  <span>
                    Informe qual dispositivo você usa (Smart TV, TV Box, Fire Stick ou celular) e
                    receba as credenciais de teste.
                  </span>
                </li>
                <li className="flex gap-3.5">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#F59E0B] font-display text-xs font-extrabold text-[#070B19]">
                    3
                  </span>
                  <span>
                    Abra os canais de futebol em 4K 60fps e valide a fluidez na sua própria rede
                    antes de escolher seu plano.
                  </span>
                </li>
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
