import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Trophy,
  Globe2,
  Zap,
  Volume2,
  Smartphone,
  Film,
  CheckCircle2,
  ArrowRight,
  Radio,
  ShieldCheck,
  Clock
        } from "lucide-react";
import { canonicalUrl, pageMeta, SITE_URL } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HOME_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { POSTS } from "@/content/posts";
import heroBg from "@/assets/hero-bg.webp";

const TITLE = "IPTV Libertadores — Jogos da Libertadores ao Vivo em 4K 60fps Sem Travar";
const DESCRIPTION =
  "Assista todos os jogos da Copa Libertadores, Sul-Americana e Recopa em 4K 60fps sem travamentos. 35.000+ canais, filmes e séries com rotas CDN Brasil. Teste grátis pelo WhatsApp.";

const ADVANTAGES = [
  {
    icon: Trophy,
    title: "Fase de Grupos até a Final",
    desc: "Cobertura integral da pré-Libertadores, rodadas simultâneas de grupos, mata-mata, semifinais e a grande decisão continental."
        },
  {
    icon: Globe2,
    title: "Sul-Americana & Recopa",
    desc: "Todos os duelos da Copa Sul-Americana, Recopa e ligas sul-americanas em pastas organizadas para encontrar seu jogo em segundos."
        },
  {
    icon: Zap,
    title: "Estabilidade em Noite de Mata-Mata",
    desc: "Servidores H265 com rotas CDN no Brasil preparados para os picos de terça, quarta e quinta às 21h30, sem buffering na hora do gol."
        },
  {
    icon: Volume2,
    title: "Áudio Estádio & Narração",
    desc: "Sinal limpo em 60fps com narração em português, opções alternativas de áudio e imersão de arquibancada na sua TV."
        },
  {
    icon: Smartphone,
    title: "Multi-dispositivos",
    desc: "Rode em Smart TV Samsung, LG, Android TV, Roku, Fire Stick, TV Box, celular Android, iPhone, computador e receptor MAG."
        },
  {
    icon: Film,
    title: "Filmes e Séries completos",
    desc: "Além de todo o futebol, curta mais de 35.000 canais ao vivo, lançamentos de cinema, séries dubladas e legendadas, kids e adulto (+18)."
        },
];

const CONTINENTAL_HIGHLIGHTS = [
  "Jogos simultâneos da Libertadores e Sul-Americana com canais backup 60fps",
  "Qualidade selecionável em 4K, Full HD 60fps, HD e SD para qualquer internet",
  "Brasileirão, Copa do Brasil, Champions, UFC, F1 e NBA inclusos sem PPV extra",
  "Compatível com listas M3U e protocolos HLS, MPEGTS, RTMP e MAG",
];

const PRE_MATCH_STEPS = [
  {
    n: "01",
    tag: "Antes da bola rolar",
    title: "Teste antes do apito inicial",
    desc: "Chame no WhatsApp, peça seu teste grátis sem cartão e valide a imagem 4K 60fps nos canais esportivos antes do jogo começar."
        },
  {
    n: "02",
    tag: "Instalação guiada",
    title: "Configure em minutos na TV ou celular",
    desc: "Nosso time indica o melhor player para sua Smart TV, TV Box ou smartphone e acompanha a ativação da sua lista M3U passo a passo."
        },
  {
    n: "03",
    tag: "Glória Eterna ao vivo",
    title: "Viva cada noite de Libertadores sem travar",
    desc: "Escolha seu plano a partir de R$35 e acompanhe da fase de grupos até a final continental com suporte humano em dia de jogo."
        },
];

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      image: "/og-image.webp"
        }),
    links: [
      { rel: "canonical", href: canonicalUrl("/") },
      { rel: "preload", as: "image", href: heroBg, fetchpriority: "high" } as any,
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: "IPTV Libertadores — Assinatura 4K 60fps",
          category: "Streaming IPTV Esportivo",
          brand: { "@type": "Brand", name: "IPTV Libertadores" },
          description: DESCRIPTION,
          image: `${SITE_URL}/og-image.webp`,
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.7",
            reviewCount: "9175",
            bestRating: "5",
            worstRating: "1",
          },
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "BRL",
            lowPrice: "35",
            highPrice: "300",
            offerCount: PLANS.length,
            url: `${SITE_URL}/planos`,
            availability: "https://schema.org/InStock",
            offers: PLANS.map((p) => ({
              "@type": "Offer",
              name: `IPTV Libertadores ${p.name}`,
              price: p.price.replace(/[^\d]/g, ""),
              priceCurrency: "BRL",
              url: `${SITE_URL}/planos`,
              availability: "https://schema.org/InStock"
        }))
        }
        })
        },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a }
        }))
        })
        },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Artigos e Guias do Blog IPTV Libertadores",
          itemListElement: POSTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title
        }))
        })
        },
    ]
        }),
  component: Index
        });

function Index() {
  return (
    <>
      <Hero />

      {/* 2-Column Continental Coverage Highlight + 6 Gold-Trimmed Advantage Cards */}
      <section className="py-20 sm:py-28">
        <div className="container-page">
          {/* 2-Column Continental Coverage Highlight */}
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-px w-6 bg-[#F59E0B]" aria-hidden="true" />
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#F59E0B]">
                  Cobertura Continental Completa
                </p>
              </div>
              <h2 className="mt-3.5 font-display text-3xl font-extrabold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
                A arquibancada oficial da{" "}
                <span className="gold-text">América do Sul</span> na sua tela
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
                Esqueça pagar quatro streamings diferentes ou perder tempo caçando links que caem no
                segundo tempo. Com a <strong className="text-[#F8FAFC]">IPTV Libertadores</strong>,
                você reúne todos os jogos da Copa Libertadores, Sul-Americana e Recopa com estabilidade
                de servidor dedicado e fluidez real em 60fps.
              </p>

              <ul className="mt-6 space-y-3">
                {CONTINENTAL_HIGHLIGHTS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#CBD5E1] sm:text-base">
                    <CheckCircle2
                      className="mt-0.5 size-5 shrink-0 text-[#F59E0B]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-3">
                <WhatsAppButton
                  keyword="Teste IPTV Libertadores Ao Vivo"
                  label="Testar Canais de Futebol"
                  variant="whatsapp"
                  size="md"
                />
                <Link
                  to="/beneficios"
                  className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/35 bg-[#10172E] px-5 py-2.5 text-sm font-bold text-[#F8FAFC] transition-colors hover:border-[#F59E0B]"
                >
                  Explorar todos os benefícios
                  <ArrowRight className="size-4 text-[#F59E0B]" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Matchday Broadcast Telemetry Card */}
            <aside className="lg:col-span-5">
              <div className="championship-card relative overflow-hidden rounded-3xl p-7 sm:p-8">
                <div className="absolute inset-x-0 top-0 h-[2px] gold-shimmer" aria-hidden="true" />
                <div className="flex items-center justify-between gap-2 border-b border-[#F59E0B]/20 pb-4">
                  <div className="flex items-center gap-2">
                    <Radio className="size-4 text-[#22C55E]" aria-hidden="true" />
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#FDE68A]">
                      Painel Noite de Copa
                    </span>
                  </div>
                  <span className="rounded-full bg-[#38BDF8]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#38BDF8]">
                    H265 • 60FPS
                  </span>
                </div>

                <div className="mt-5 space-y-3.5">
                  {[
                    {
                      league: "Copa Libertadores",
                      status: "4K / Full HD 60fps",
                      detail: "Pré-Libertadores, Grupos, Oitavas, Quartas, Semi e Final"
        },
                    {
                      league: "Copa Sul-Americana & Recopa",
                      status: "Grade Integral",
                      detail: "Todos os jogos simultâneos com canais principais e backup"
        },
                    {
                      league: "Futebol Nacional & Europeu",
                      status: "Sem PPV Extra",
                      detail: "Brasileirão, Copa do Brasil, Champions, Premier e mais"
        },
                    {
                      league: "Cinema & Entretenimento",
                      status: "35.000+ Canais & VOD",
                      detail: "Filmes em lançamento, séries completas, Kids e Adulto (+18)"
        },
                  ].map((row) => (
                    <div
                      key={row.league}
                      className="rounded-2xl border border-[#F59E0B]/15 bg-[#070B19]/70 p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-sm font-bold text-[#F8FAFC]">
                          {row.league}
                        </h3>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#F59E0B]">
                          {row.status}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">{row.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>

          {/* 6 Gold-Trimmed Advantage Cards */}
          <div className="mt-20">
            <SectionHeading
              eyebrow="Por que escolher a IPTV Libertadores"
              title={
                <>
                  Seis pilares para assistir à Copa{" "}
                  <span className="gradient-text">sem nenhum susto</span>
                </>
              }
              description="Infraestrutura calibrada para jogos decisivos, catálogo completo de entretenimento e atendimento rápido quando a bola vai rolar."
            />

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {ADVANTAGES.map(({ icon: Icon, title, desc }) => (
                <article
                  key={title}
                  className="championship-card group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#F59E0B]/65"
                >
                  <div
                    className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#F59E0B]/60 to-transparent opacity-60 transition-opacity group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <div className="grid size-12 place-items-center rounded-xl border border-[#F59E0B]/35 bg-[#070B19] text-[#F59E0B] shadow-[0_0_24px_rgba(245,158,11,0.16)]">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-[#F8FAFC]">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{desc}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Plans Section — Royal-Midnight Pricing Deck */}
      <section
        id="planos"
        className="border-t border-[#F59E0B]/20 bg-gradient-to-b from-[#0A1025] via-[#070B19] to-[#070B19] py-20 sm:py-28"
      >
        <div className="container-page">
          <SectionHeading
            eyebrow="Planos IPTV Libertadores"
            title={
              <>
                Escolha seu plano e garanta a{" "}
                <span className="gold-text">temporada inteira</span>
              </>
            }
            description="Todos os planos liberam os mesmos 35.000+ canais, 4K 60fps, Libertadores, Sul-Americana, filmes e séries. Quanto maior o ciclo, maior a economia."
          />

          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((plan) => (
              <PlanCard key={plan.id} plan={plan} />
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-[#94A3B8]">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="size-4 text-[#F59E0B]" aria-hidden="true" />
              Sem fidelidade ou cobrança automática
            </span>
            <Link
              to="/planos"
              className="inline-flex items-center gap-1.5 font-bold text-[#F59E0B] hover:underline"
            >
              Comparar detalhes dos planos <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3-Step Pre-Match Activation Strip */}
      <section className="border-t border-[#F59E0B]/15 py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Ativação Pré-Jogo"
            title={
              <>
                Pronto para o apito inicial em{" "}
                <span className="gradient-text">3 passos diretos</span>
              </>
            }
            description="Processo enxuto, sem burocracia e com suporte humano pelo WhatsApp do começo ao fim."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {PRE_MATCH_STEPS.map((step) => (
              <article
                key={step.n}
                className="championship-card relative flex flex-col rounded-2xl p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-4xl font-extrabold gold-text">{step.n}</span>
                  <span className="rounded-full border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#38BDF8]">
                    {step.tag}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-[#F8FAFC]">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">{step.desc}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/como-funciona"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#38BDF8] hover:underline"
            >
              Ver guia completo de instalação por aparelho{" "}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Trophy Gold & Midnight Navy CTA Banner */}
      <section className="py-10 sm:py-16">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl border-2 border-[#F59E0B]/55 bg-gradient-to-br from-[#141E3F] via-[#0B1126] to-[#070B19] p-9 text-center shadow-[0_24px_70px_-24px_rgba(245,158,11,0.45)] sm:p-16">
            <div className="absolute inset-x-0 top-0 h-[3px] gold-shimmer" aria-hidden="true" />
            <div
              className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[#F59E0B]/15 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-[#38BDF8]/12 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative mx-auto max-w-2xl">
              <div className="mx-auto grid size-14 place-items-center rounded-2xl border border-[#F59E0B]/50 bg-[#070B19] text-[#F59E0B] shadow-glow">
                <Trophy className="size-7" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-display text-3xl font-extrabold text-[#F8FAFC] sm:text-5xl">
                Não perca o próximo jogo da{" "}
                <span className="gold-text">Libertadores</span> por travamento
              </h2>
              <p className="mt-4 text-base text-[#CBD5E1] sm:text-lg">
                Ative agora seu teste grátis pelo WhatsApp ou garanta o plano anual de{" "}
                <strong className="text-[#F8FAFC]">R$300</strong> para curtir a temporada
                continental inteira em 4K 60fps.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
                <WhatsAppButton
                  keyword="Teste Grátis IPTV Libertadores"
                  label="Fazer Teste Grátis"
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
          </div>
        </div>
      </section>

      {/* Featured Libertadores Guides (Blog Preview) */}
      <section className="py-16 sm:py-24">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Guias do Torcedor"
              title={
                <>
                  Conteúdos para extrair o máximo em{" "}
                  <span className="gradient-text">4K 60fps</span>
                </>
              }
              center={false}
            />
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#F59E0B] hover:underline"
            >
              Ver todos os artigos <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="group championship-card flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[#F59E0B]/60"
              >
                <div className="aspect-[16/9] overflow-hidden bg-[#070B19]">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    title={post.title}
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={675}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F59E0B]">
                    {post.category}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#F8FAFC] transition-colors group-hover:text-[#F59E0B]">
                    {post.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-[#94A3B8] line-clamp-2">
                    {post.description}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-[#64748B]">
                    <Clock className="size-3.5 text-[#38BDF8]" aria-hidden="true" />
                    <span>{post.readTime} de leitura</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="border-t border-[#F59E0B]/20 py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Dúvidas de Dia de Jogo"
            title={
              <>
                Perguntas frequentes sobre{" "}
                <span className="gold-text">IPTV Libertadores</span>
              </>
            }
            description="Respostas diretas sobre transmissões em 60fps, jogos simultâneos da Libertadores e Sul-Americana, aparelhos compatíveis e teste grátis."
          />

          <div className="mt-14">
            <FaqAccordion items={HOME_FAQ} />
            <p className="mt-8 text-center text-sm text-[#94A3B8]">
              Ainda tem alguma dúvida antes do jogo?{" "}
              <Link to="/faq" className="font-semibold text-[#F59E0B] hover:underline">
                Acesse o FAQ completo
              </Link>{" "}
              ou{" "}
              <Link to="/contato" className="font-semibold text-[#38BDF8] hover:underline">
                fale com o suporte
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
