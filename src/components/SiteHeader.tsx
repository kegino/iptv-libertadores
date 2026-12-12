import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Início" },
  { to: "/planos", label: "Planos" },
  { to: "/beneficios", label: "Benefícios" },
  { to: "/como-funciona", label: "Como Funciona" },
  { to: "/teste", label: "Teste Grátis" },
  { to: "/faq", label: "FAQ" },
  { to: "/blog", label: "Blog" },
  { to: "/contato", label: "Contato" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[#070B19]/92 backdrop-blur-xl border-b border-[#F59E0B]/25 shadow-[0_12px_35px_-18px_rgba(0,0,0,0.9)]"
          : "bg-gradient-to-b from-[#070B19]/90 via-[#070B19]/55 to-transparent",
      )}
    >
      {/* Thin championship gold shimmer top bar */}
      <div className="h-[2px] w-full gold-shimmer" aria-hidden="true" />

      <div className="container-page flex h-[4.25rem] items-center justify-between gap-4">
        <Link
          to="/"
          className="group flex items-center gap-3 focus-visible:outline-none"
          aria-label="IPTV Libertadores — Página Inicial"
        >
          <img
            src="/logo.webp"
            alt="Emblema hexagonal dourado LB da IPTV Libertadores"
            title="IPTV Libertadores"
            width={40}
            height={40}
            decoding="async"
            className="size-10 transition-transform duration-200 group-hover:scale-105 drop-shadow-[0_0_14px_rgba(245,158,11,0.45)]"
          />
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg font-extrabold tracking-tight text-[#F8FAFC]">
              IPTV <span className="gold-text">LIBERTADORES</span>
            </span>
            <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#38BDF8]">
              Glória Eterna em 4K 60fps
            </span>
          </div>
        </Link>

        <nav
          aria-label="Navegação principal"
          className="hidden xl:flex items-center gap-1 rounded-full border border-[#F59E0B]/20 bg-[#10172E]/75 px-2 py-1 backdrop-blur-md"
        >
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-full px-3.5 py-1.5 text-sm font-medium text-[#94A3B8] transition-all hover:bg-[#F59E0B]/10 hover:text-[#F8FAFC]"
              activeProps={{
                className:
                  "rounded-full px-3.5 py-1.5 text-sm font-semibold text-[#070B19] bg-[#F59E0B] shadow-[0_0_18px_rgba(245,158,11,0.4)]",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5">
          <WhatsAppButton
            href={CHECKOUT_URL}
            keyword="Assinar IPTV Libertadores"
            label="Assinar Agora"
            variant="primary"
            size="sm"
          />
        </div>

        <button
          type="button"
          aria-label={open ? "Fechar menu de navegação" : "Abrir menu de navegação"}
          aria-expanded={open}
          className="xl:hidden inline-flex size-11 items-center justify-center rounded-xl border border-[#F59E0B]/30 bg-[#10172E]/85 text-[#F8FAFC] hover:border-[#F59E0B]"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5 text-[#F59E0B]" /> : <Menu className="size-5 text-[#F59E0B]" />}
        </button>
      </div>

      {open && (
        <div className="xl:hidden border-t border-[#F59E0B]/25 bg-[#070B19]/98 backdrop-blur-xl">
          <nav aria-label="Menu móvel" className="container-page py-5 flex flex-col gap-1.5">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-medium text-[#94A3B8] transition-colors hover:bg-[#10172E] hover:text-[#F8FAFC]"
                activeProps={{
                  className:
                    "rounded-xl px-4 py-3 text-base font-bold text-[#F59E0B] bg-[#10172E] border border-[#F59E0B]/30",
                }}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              <WhatsAppButton
                keyword="Teste Grátis IPTV Libertadores"
                label="Fazer Teste Grátis"
                variant="whatsapp"
                size="md"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Assinar IPTV Libertadores"
                label="Assinar Agora"
                variant="primary"
                size="md"
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
