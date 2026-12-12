import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";

const TITLE = "Política de Privacidade — IPTV Libertadores";
const DESCRIPTION =
  "Política de Privacidade da IPTV Libertadores: transparência sobre coleta mínima de dados, cookies e direitos garantidos pela LGPD.";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/politica-de-privacidade" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            {
              "@type": "ListItem",
              position: 2,
              name: "Política de Privacidade",
              item: `${SITE_URL}/politica-de-privacidade`,
            },
          ],
        }),
      },
    ],
  }),
  component: PoliticaPage,
});

function PoliticaPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb
          items={[{ label: "Início", to: "/" }, { label: "Política de Privacidade" }]}
        />
      </div>

      <article className="container-page mx-auto max-w-3xl pb-20">
        <h1 className="font-display text-4xl font-extrabold text-[#F8FAFC] sm:text-5xl">
          Política de Privacidade
        </h1>
        <p className="mt-4 text-sm text-[#94A3B8]">Última atualização: 12 de dezembro de 2026</p>

        <div className="mt-8 space-y-6 leading-relaxed text-[#CBD5E1]">
          <section className="championship-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
              1. Informações coletadas
            </h2>
            <p className="mt-2 text-sm sm:text-base">
              A IPTV Libertadores coleta apenas os dados estritamente necessários para liberar e
              manter o seu acesso: nome, número de WhatsApp para atendimento, e-mail opcional e a
              confirmação de pagamento enviada pelo gateway oficial. Dados bancários ou de cartão
              nunca são armazenados em nossos servidores.
            </p>
          </section>

          <section className="championship-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
              2. Finalidade do tratamento
            </h2>
            <p className="mt-2 text-sm sm:text-base">
              Utilizamos suas informações exclusivamente para liberação de testes, ativação de
              planos, renovação solicitada pelo cliente, suporte técnico em dia de jogo e
              comunicados operacionais da IPTV Libertadores. Jamais vendemos ou compartilhamos dados
              com terceiros para fins publicitários.
            </p>
          </section>

          <section className="championship-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
              3. Cookies e métricas
            </h2>
            <p className="mt-2 text-sm sm:text-base">
              Empregamos cookies técnicos essenciais ao carregamento rápido das páginas e métricas
              agregadas de navegação para aprimorar a experiência em dispositivos móveis e desktops.
            </p>
          </section>

          <section className="championship-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
              4. Direitos do titular (LGPD)
            </h2>
            <p className="mt-2 text-sm sm:text-base">
              Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode
              solicitar confirmação, correção, portabilidade ou exclusão de seus registros a
              qualquer momento diretamente pelo nosso atendimento oficial.
            </p>
          </section>

          <section className="championship-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">5. Canal de contato</h2>
            <p className="mt-2 text-sm sm:text-base">
              Para qualquer dúvida relacionada à privacidade na IPTV Libertadores, entre em contato
              pelo WhatsApp oficial +55 (62) 98265-8713.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
