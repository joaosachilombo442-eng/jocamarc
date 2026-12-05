import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, UsersRound, Mail, ShieldCheck } from "lucide-react";
import { ApplicationForm, NewsletterForm } from "@/components/members/MemberForms";
import { CommunityButtons } from "@/components/site/CommunityButtons";
import { Reveal } from "@/components/site/primitives";
import { Button } from "@/components/ui/button";
import { photos } from "@/content/media";

export const Route = createFileRoute("/membros")({
  head: () => ({ meta: [
    { title: "Membros — Faça parte do movimento AJOCAMARC" },
    { name: "description", content: "Candidate-se a membro da AJOCAMARC, acompanhe a comunidade oficial e subscreva a newsletter mensal." },
    { property: "og:title", content: "Membros — AJOCAMARC" },
    { property: "og:description", content: "Faça parte do movimento: candidaturas, comunidade e newsletter da AJOCAMARC." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
    ...(photos.grupoRua.src.startsWith("https://") ? [
      { property: "og:image", content: photos.grupoRua.src },
      { name: "twitter:image", content: photos.grupoRua.src },
    ] : []),
  ] }),
  component: MembersPage,
});
function MembersPage() {
  return <>
    <section className="relative overflow-hidden bg-ink text-ink-foreground">
      <img src={photos.grupoRua.src} alt={photos.grupoRua.alt} width={photos.grupoRua.width} height={photos.grupoRua.height} className="absolute inset-0 h-full w-full object-cover object-center" />
      <div className="hero-scrim absolute inset-0" aria-hidden="true" />
      <div className="container-site relative py-12 md:py-16">
        <nav aria-label="Localização" className="mb-7 text-sm text-ink-muted"><Link to="/" className="hover:underline">Início</Link><span className="mx-3" aria-hidden="true">/</span><span aria-current="page">Membros</span></nav>
        <p className="mb-3 text-sm font-semibold text-accent">AJOCAMARC · Membros</p>
        <h1 className="max-w-2xl text-4xl font-extrabold leading-tight md:text-5xl">Faça parte do movimento</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-foreground">Siga-nos nas nossas diversas plataformas para ficar por dentro do nosso trabalho, acompanhar as nossas iniciativas e receber as últimas novidades. Assine também a nossa newsletter mensal.</p>
        <Button variant="cta" size="lg" className="mt-7" onClick={() => { const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches; document.getElementById("candidatura")?.scrollIntoView({ behavior: reduced ? "instant" : "smooth" }); document.getElementById("member-name")?.focus({ preventScroll: true }); }}>INSCREVA-SE AGORA<ArrowDown /></Button>
      </div>
    </section>
    <section id="candidatura" className="container-site grid scroll-mt-28 gap-10 py-14 md:py-20 lg:grid-cols-[1fr_1.6fr]">
      <Reveal><UsersRound className="mb-5 size-8 text-primary" /><p className="eyebrow mb-3">Candidatura</p><h2 className="text-3xl font-bold">Junte-se à AJOCAMARC</h2><p className="mt-5 leading-relaxed text-muted-foreground">Partilhe a sua motivação para fazer parte do movimento. A candidatura será analisada pela AJOCAMARC e não representa aprovação automática como membro.</p><div className="mt-7 flex items-start gap-3 border-t pt-6 text-sm text-muted-foreground"><ShieldCheck className="size-5 shrink-0 text-primary" /><p>Os dados são recolhidos para analisar a candidatura e permitir o contacto da associação. A subscrição da newsletter é uma escolha separada.</p></div></Reveal>
      <div className="min-w-0"><ApplicationForm /></div>
    </section>
    <section className="border-y bg-secondary"><div className="container-site py-12 md:py-16"><Reveal><p className="eyebrow mb-3">Comunidade oficial</p><h2 className="text-3xl font-bold">Acompanhe o movimento</h2><p className="mt-4 mb-7 max-w-2xl leading-relaxed text-muted-foreground">Siga as publicações no Facebook e junte-se ao grupo comunitário oficial no WhatsApp.</p><CommunityButtons /></Reveal></div></section>
    <section className="container-site grid gap-10 py-14 md:py-20 lg:grid-cols-[1fr_1.6fr]"><Reveal><Mail className="mb-5 size-8 text-accent" /><p className="eyebrow mb-3">Newsletter mensal</p><h2 className="max-w-md text-3xl font-bold">Acompanhe as novidades da AJOCAMARC</h2><p className="mt-5 leading-relaxed text-muted-foreground">Inscreva-se para receber novidades sobre o movimento e as suas actividades, independentemente de ser candidato a membro.</p><p className="mt-4 text-sm text-muted-foreground">As subscrições são guardadas. O envio da newsletter e a confirmação por e-mail ainda não estão activos.</p></Reveal><div className="min-w-0"><NewsletterForm /></div></section>
  </>;
}
