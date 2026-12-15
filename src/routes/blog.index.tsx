import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { POSTS } from "@/content/posts";

const TITLE = "Blog IPTV Libertadores — Guias de 4K 60fps, Smart TV e Futebol Continental";
const DESCRIPTION =
  "Artigos práticos da IPTV Libertadores sobre como assistir à Copa Libertadores e Sul-Americana ao vivo em 4K 60fps, eliminar travamentos e escolher o melhor player.";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/blog" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Artigos do Blog IPTV Libertadores",
          itemListElement: POSTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title,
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
            { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          ],
        }),
      },
    ],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <div className="pt-24">
      <div className="container-page py-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Blog" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Blog IPTV Libertadores"
          title={
            <>
              Guias de campo para assistir à Copa{" "}
              <span className="gold-text">sem travar</span>
            </>
          }
          description="Tutoriais de performance, comparativos de aplicativos, tecnologia 60fps/H265 e dicas para acompanhar Libertadores, Sul-Americana e Recopa em 4K."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((post) => (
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
              <div className="flex flex-1 flex-col p-6">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#F59E0B]">
                  {post.category}
                </span>
                <h2 className="mt-2 font-display text-lg font-bold leading-snug text-[#F8FAFC] transition-colors group-hover:text-[#F59E0B]">
                  {post.title}
                </h2>
                <p className="mt-2 flex-1 text-sm text-[#94A3B8] line-clamp-2">
                  {post.description}
                </p>
                <div className="mt-4 flex items-center gap-3 text-xs text-[#64748B]">
                  <span>{new Date(post.date).toLocaleDateString("pt-BR", { timeZone: "UTC" })}</span>
                  <span aria-hidden="true">•</span>
                  <span className="flex items-center gap-1 text-[#38BDF8]">
                    <Clock className="size-3.5" aria-hidden="true" /> {post.readTime}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
