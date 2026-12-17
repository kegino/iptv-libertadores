import { createFileRoute } from "@tanstack/react-router";
import { Tv, Smartphone, Monitor, Cpu } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Como Funciona a IPTV Libertadores — Instalação em Minutos";
const DESCRIPTION =
  "Veja o passo a passo para ativar a IPTV Libertadores na Smart TV, TV Box, Fire Stick ou celular e assistir aos jogos da Libertadores em 4K 60fps.";

const STEPS = [
  {
    n: "01",
    t: "Solicite o teste ou escolha seu plano",
    d: "Você pode testar gratuitamente antes do jogo ou escolher direto entre os planos Mensal (R$35), Trimestral (R$100), Semestral (R$170) ou Anual (R$300).",
  },
  {
    n: "02",
    t: "Informe qual aparelho vai usar",
    d: "No WhatsApp, diga se prefere assistir na Smart TV Samsung, LG, Android TV, Roku, Fire Stick, TV Box, celular Android, iPhone ou receptor MAG.",
  },
  {
    n: "03",
    t: "Instale o aplicativo recomendado",
    d: "Indicamos o player mais leve e estável para o seu dispositivo com suporte nativo a 60fps e compressão H265.",
  },
  {
    n: "04",
    t: "Receba seus dados de acesso",
    d: "Após a solicitação ou confirmação via Pix, cartão ou boleto, enviamos usuário, senha e link M3U/Xtream em poucos minutos.",
  },
  {
    n: "05",
    t: "Carregue a grade esportiva e VOD",
    d: "Em segundos aparecem as pastas organizadas de Libertadores, Sul-Americana, canais 4K 60fps e o catálogo completo de filmes e séries.",
  },
  {
    n: "06",
    t: "Curta o jogo com suporte em plantão",
    d: "Precisou trocar de player ou ajustar áudio antes do apito inicial? Nosso atendimento humano no WhatsApp acompanha você.",
  },
];

const DEVICES = [
  { icon: Tv, name: "Smart TVs", list: "Samsung Tizen, LG webOS, Android TV, Google TV, Roku TV" },
  { icon: Cpu, name: "Streaming & Box", list: "Fire TV Stick, Mi Box, Apple TV, TV Box Android, Receptores MAG" },
  { icon: Smartphone, name: "Mobile", list: "Smartphones Android, iPhone e iPad com Wi-Fi ou 4G/5G" },
  { icon: Monitor, name: "Computadores", list: "Windows, macOS e players compatíveis com M3U, HLS, MPEGTS e RTMP" },
];

export const Route = createFileRoute("/como-funciona")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/como-funciona" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "Como instalar e ativar a IPTV Libertadores",
          step: STEPS.map((s, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: s.t,
            text: s.d,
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
            {
              "@type": "ListItem",
              position: 2,
              name: "Como Funciona",
              item: `${SITE_URL}/como-funciona`,
            },
          ],
        }),
      },
    ],
  }),
  component: ComoFuncionaPage,
});

function ComoFuncionaPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Como Funciona" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Ativação Pré-Jogo"
          title={
            <>
              Da mensagem no WhatsApp até o{" "}
              <span className="gold-text">apito inicial em minutos</span>
            </>
          }
          description="Sem técnico em casa, sem cabos extras e sem configurações difíceis. Acompanhamos cada etapa da instalação com você."
        />

        <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s) => (
            <li key={s.n} className="championship-card rounded-2xl p-7">
              <span className="font-display text-4xl font-extrabold gold-text">{s.n}</span>
              <h2 className="mt-3 font-display text-xl font-bold text-[#F8FAFC]">{s.t}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{s.d}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16">
          <SectionHeading
            eyebrow="Compatibilidade Total"
            title="Assista na tela que preferir"
            description="Suporte nativo aos protocolos M3U, MAG, HLS, MPEGTS e RTMP."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DEVICES.map(({ icon: Icon, name, list }) => (
              <div key={name} className="championship-card rounded-2xl p-6">
                <div className="grid size-11 place-items-center rounded-xl border border-[#38BDF8]/35 bg-[#070B19] text-[#38BDF8]">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#F8FAFC]">{name}</h3>
                <p className="mt-1.5 text-sm text-[#94A3B8]">{list}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-center gap-3 sm:flex-row">
          <WhatsAppButton
            keyword="Ajuda para Instalar IPTV Libertadores"
            label="Fazer Teste Grátis Agora"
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
