import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Clock, ArrowLeft, Trophy } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { getPost, POSTS } from "@/content/posts";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Artigo não encontrado — IPTV Libertadores" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const path = `/blog/${params.slug}`;
    return {
      ...pageMeta({
        title: `${loaderData.title} — Blog IPTV Libertadores`,
        description: loaderData.description,
        path,
        image: loaderData.image,
        ogType: "article",
      }),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: loaderData.title,
            description: loaderData.description,
            image: loaderData.image.startsWith("http")
              ? loaderData.image
              : `${SITE_URL}${loaderData.image}`,
            datePublished: loaderData.date,
            dateModified: loaderData.date,
            author: { "@type": "Organization", name: loaderData.author, url: SITE_URL },
            publisher: {
              "@type": "Organization",
              name: "IPTV Libertadores",
              logo: { "@type": "ImageObject", url: `${SITE_URL}/favicon-512x512.png` },
            },
            mainEntityOfPage: `${SITE_URL}${path}`,
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
              {
                "@type": "ListItem",
                position: 3,
                name: loaderData.title,
                item: `${SITE_URL}${path}`,
              },
            ],
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: loaderData.faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        },
      ],
    };
  },
  component: PostPage,
  notFoundComponent: PostNotFound,
});

function PostNotFound() {
  return (
    <div className="container-page pt-28 pb-20 text-center">
      <h1 className="font-display text-4xl font-extrabold text-[#F8FAFC]">Artigo não encontrado</h1>
      <p className="mt-3 text-[#94A3B8]">
        Continue explorando os guias oficiais do blog IPTV Libertadores.
      </p>
      <Link to="/blog" className="mt-6 inline-flex items-center gap-2 font-bold text-[#F59E0B] hover:underline">
        <ArrowLeft className="size-4" /> Voltar ao blog
      </Link>
    </div>
  );
}

function PostPage() {
  const post = Route.useLoaderData();
  const related = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article className="pt-24">
      <div className="container-page py-8">
        <Breadcrumb
          items={[
            { label: "Início", to: "/" },
            { label: "Blog", to: "/blog" },
            { label: post.title },
          ]}
        />
      </div>

      <header className="container-page">
        <div className="mx-auto max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F59E0B]/35 bg-[#10172E] px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-[#F59E0B]">
            {post.category}
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-[#F8FAFC] sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#94A3B8]">{post.description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-[#94A3B8]">
            <span className="font-medium text-[#F8FAFC]">{post.author}</span>
            <span aria-hidden="true">•</span>
            <span>{new Date(post.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}</span>
            <span aria-hidden="true">•</span>
            <span className="flex items-center gap-1 text-[#38BDF8]">
              <Clock className="size-3.5" aria-hidden="true" /> {post.readTime}
            </span>
          </div>
        </div>
      </header>

      <figure className="container-page mt-10">
        <div className="mx-auto max-w-4xl aspect-[16/9] overflow-hidden rounded-2xl border border-[#F59E0B]/30 bg-[#10172E]">
          <img
            src={post.image}
            alt={post.imageAlt}
            title={post.title}
            width={1200}
            height={675}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      </figure>

      <div className="container-page mt-10 pb-16">
        <div className="mx-auto max-w-3xl space-y-5 text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
          {post.body.map((paragraph: string, i: number) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        {/* Mid-article Conversion Card */}
        <div className="mx-auto mt-14 max-w-3xl championship-card relative overflow-hidden rounded-3xl p-8 text-center sm:p-10">
          <div className="absolute inset-x-0 top-0 h-[2px] gold-shimmer" aria-hidden="true" />
          <Trophy className="mx-auto size-8 text-[#F59E0B]" aria-hidden="true" />
          <h2 className="mt-3 font-display text-2xl font-extrabold text-[#F8FAFC] sm:text-3xl">
            Pronto para testar a IPTV Libertadores em 4K 60fps?
          </h2>
          <p className="mt-2 text-[#94A3B8]">
            Teste grátis antes do apito inicial, sem cartão de crédito, com liberação em minutos pelo
            WhatsApp.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword={`Teste IPTV Libertadores via ${post.slug}`}
              label="Fazer Teste Grátis"
              variant="whatsapp"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword={`Assinar IPTV Libertadores via ${post.slug}`}
              label="Assinar Agora"
              variant="primary"
            />
          </div>
        </div>

        {/* Article FAQ */}
        <div className="mx-auto mt-14 max-w-3xl">
          <h2 className="font-display text-2xl font-extrabold text-[#F8FAFC] sm:text-3xl">
            Perguntas frequentes deste guia
          </h2>
          <div className="mt-6">
            <FaqAccordion items={post.faq} />
          </div>
        </div>

        {/* Related Articles */}
        <div className="mx-auto mt-16 max-w-5xl">
          <h2 className="font-display text-2xl font-extrabold text-[#F8FAFC] sm:text-3xl">
            Continue lendo no Blog IPTV Libertadores
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {related.map((p) => (
              <Link
                key={p.slug}
                to="/blog/$slug"
                params={{ slug: p.slug }}
                className="group championship-card overflow-hidden rounded-2xl transition-all hover:-translate-y-1 hover:border-[#F59E0B]/60"
              >
                <div className="aspect-[16/9] overflow-hidden bg-[#070B19]">
                  <img
                    src={p.image}
                    alt={p.imageAlt}
                    title={p.title}
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={675}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#F59E0B]">
                    {p.category}
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#F8FAFC] transition-colors group-hover:text-[#F59E0B]">
                    {p.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
