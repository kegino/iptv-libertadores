import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";

const TITLE = "Termos de Uso — IPTV Libertadores";
const DESCRIPTION =
  "Termos de Uso da IPTV Libertadores: regras de contratação, vigência dos planos, suporte técnico e uso responsável das credenciais.";

export const Route = createFileRoute("/termos-de-uso")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/termos-de-uso" }),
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
              name: "Termos de Uso",
              item: `${SITE_URL}/termos-de-uso`,
            },
          ],
        }),
      },
    ],
  }),
  component: TermosPage,
});

function TermosPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Termos de Uso" }]} />
      </div>

      <article className="container-page mx-auto max-w-3xl pb-20">
        <h1 className="font-display text-4xl font-extrabold text-[#F8FAFC] sm:text-5xl">
          Termos de Uso
        </h1>
        <p className="mt-4 text-sm text-[#94A3B8]">Última atualização: 12 de dezembro de 2026</p>

        <div className="mt-8 space-y-6 leading-relaxed text-[#CBD5E1]">
          <section className="championship-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">1. Aceitação</h2>
            <p className="mt-2 text-sm sm:text-base">
              Ao solicitar um teste ou contratar qualquer plano da IPTV Libertadores, você declara
              ter lido e concordado com estes Termos de Uso e com a nossa Política de Privacidade.
            </p>
          </section>

          <section className="championship-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
              2. Objeto do serviço
            </h2>
            <p className="mt-2 text-sm sm:text-base">
              A IPTV Libertadores fornece listas de acesso compatíveis com players M3U, MAG, HLS,
              MPEGTS e RTMP durante o ciclo contratado (Mensal, Trimestral, Semestral ou Anual).
            </p>
          </section>

          <section className="championship-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">3. Uso individual</h2>
            <p className="mt-2 text-sm sm:text-base">
              As credenciais liberadas são pessoais e respeitam o limite de conexões simultâneas do
              plano escolhido. O usuário é responsável por manter seus dados de acesso protegidos e
              utilizar o serviço conforme a legislação vigente.
            </p>
          </section>

          <section className="championship-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
              4. Pagamento e renovação
            </h2>
            <p className="mt-2 text-sm sm:text-base">
              A ativação ocorre em minutos após a confirmação do pagamento no checkout oficial. Não
              existe renovação automática nem multa por cancelamento: ao término do período, você
              decide livremente se deseja renovar.
            </p>
          </section>

          <section className="championship-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">5. Suporte técnico</h2>
            <p className="mt-2 text-sm sm:text-base">
              O atendimento humano é oferecido diariamente via WhatsApp (+55 62 98265-8713), cobrindo
              orientação de players, configuração de lista e dúvidas sobre estabilidade da rede.
            </p>
          </section>

          <section className="championship-card rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">6. Atualizações</h2>
            <p className="mt-2 text-sm sm:text-base">
              Estes termos podem ser atualizados periodicamente para refletir melhorias operacionais
              ou requisitos legais, passando a vigorar a partir de sua publicação nesta página.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
