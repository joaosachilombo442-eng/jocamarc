import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/primitives";
import { PhoneLinks } from "@/components/site/CommunityButtons";
import { site } from "@/config/site";
export const Route = createFileRoute("/privacidade")({
  head: () => ({ meta: [
    { title: "Privacidade — Candidaturas e newsletter AJOCAMARC" },
    { name: "description", content: "Finalidades da recolha e tratamento de dados nas candidaturas e subscrições da newsletter da AJOCAMARC." },
    { property: "og:title", content: "Privacidade — AJOCAMARC" },
    { property: "og:description", content: "Informações sobre dados de candidaturas e newsletter; política oficial a confirmar." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ] }), component: PrivacyPage,
});
function PrivacyPage() {
  return <><PageHeader eyebrow="Dados pessoais" title="Privacidade" crumbs={[{ label: "Privacidade" }]} /><section className="container-site py-14 md:py-20"><div className="max-w-3xl space-y-8"><p className="border-l-4 border-accent bg-accent-soft p-5 leading-relaxed">A política de privacidade oficial está a confirmar pela AJOCAMARC. A informação abaixo descreve apenas a recolha efectuada nesta página; não substitui a política oficial.</p><div><h2 className="text-2xl font-bold">Candidaturas a membro</h2><p className="mt-3 leading-relaxed text-muted-foreground">A {site.fullName} recolhe nome, e-mail, telefone, província, município e motivação, com consentimento explícito, para analisar candidaturas e contactar os candidatos. As candidaturas começam como pendentes e não conferem aprovação automática.</p></div><div><h2 className="text-2xl font-bold">Newsletter</h2><p className="mt-3 leading-relaxed text-muted-foreground">O e-mail e o consentimento para receber comunicações são guardados separadamente da candidatura. Candidatar-se não subscreve a newsletter. O envio de comunicações e a confirmação do endereço por e-mail ainda não estão activos.</p></div><div><h2 className="text-2xl font-bold">Acesso aos dados</h2><p className="mt-3 leading-relaxed text-muted-foreground">Os registos são guardados de forma privada no Lovable Cloud, juntamente com a data do consentimento. Não estão disponíveis para consulta por visitantes ou contas comuns. O acesso de gestão está limitado às pessoas autorizadas a gerir o projecto.</p></div><div><h2 className="text-2xl font-bold">Pedidos sobre os seus dados</h2><p className="mt-3 mb-4 leading-relaxed text-muted-foreground">Para esclarecer o tratamento dos seus dados, solicitar correcção ou eliminação, ou retirar o consentimento da newsletter, contacte a AJOCAMARC pelos números confirmados.</p><PhoneLinks linkClassName="text-primary hover:underline" /></div></div></section></>;
}
