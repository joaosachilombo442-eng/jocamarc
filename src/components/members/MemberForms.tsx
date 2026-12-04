import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useRef, useState, type ReactNode, type RefObject } from "react";
import { CheckCircle2, LoaderCircle, Send, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { submitApplication, subscribeNewsletter } from "@/lib/members.functions";
import { applicationSchema, newsletterSchema, type ApplicationFields, type NewsletterFields, type SubmissionResult } from "@/lib/members.schemas";

function Field({ id, label, error, children }: { id: string; label: string; error: string | undefined; children: ReactNode }) {
  return <div className="space-y-2"><Label htmlFor={id}>{label}</Label>{children}{error && <p id={`${id}-error`} role="alert" className="text-sm text-destructive">{error}</p>}</div>;
}
function Consent({ newsletter = false, children }: { newsletter?: boolean; children: ReactNode }) {
  return <div className="space-y-2"><label className="flex items-start gap-3 text-sm leading-relaxed">{children}<span>{newsletter ? "Aceito receber a newsletter mensal da AJOCAMARC por e-mail." : "Consinto no tratamento dos meus dados pela AJOCAMARC para analisar esta candidatura e entrar em contacto comigo."}</span></label><Link to="/privacidade" className="ml-7 inline-block text-sm font-medium text-primary underline underline-offset-4">Política de privacidade e finalidade da recolha</Link></div>;
}
function Honeypot({ id, inputRef }: { id: string; inputRef: RefObject<HTMLInputElement | null> }) {
  return <div hidden aria-hidden="true"><label htmlFor={id}>Website</label><input ref={inputRef} id={id} name="website" tabIndex={-1} autoComplete="off" /></div>;
}
function Confirmation({ newsletter, duplicate }: { newsletter: boolean; duplicate: boolean }) {
  return <div role="status" className="border-l-4 border-primary bg-primary-soft p-6"><CheckCircle2 className="mb-4 size-8 text-primary" /><h3 className="text-2xl font-bold">{duplicate ? (newsletter ? "Subscrição já registada" : "Candidatura já registada") : (newsletter ? "Subscrição registada!" : "Candidatura recebida!")}</h3><p className="mt-3 leading-relaxed text-muted-foreground">{duplicate ? "Este endereço de e-mail já tem um registo. Não foi criado um duplicado." : newsletter ? "O seu endereço foi guardado na lista da newsletter da AJOCAMARC." : "A sua candidatura foi recebida e será analisada pela AJOCAMARC. Entraremos em contacto através dos dados fornecidos."}</p>{!newsletter && !duplicate && <p className="mt-4 text-sm font-semibold text-primary-deep">Estado: Pendente</p>}</div>;
}

export function ApplicationForm() {
  const send = useServerFn(submitApplication);
  const requestId = useRef<string | null>(null);
  const website = useRef<HTMLInputElement | null>(null);
  const locked = useRef(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ApplicationFields>({ resolver: zodResolver(applicationSchema), defaultValues: { consent: false } });
  async function onSubmit(data: ApplicationFields) {
    if (locked.current) return;
    locked.current = true;
    requestId.current ??= crypto.randomUUID();
    setResult(null);
    try { setResult(await send({ data: { ...data, requestId: requestId.current, website: website.current?.value ?? "" } })); }
    catch { setResult({ ok: false, message: "Não foi possível enviar a candidatura. Os seus dados não foram confirmados; tente novamente." }); }
    finally { locked.current = false; }
  }
  if (result?.ok) return <Confirmation newsletter={false} duplicate={result.duplicate} />;
  return <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6" aria-label="Candidatura a membro">
    <Honeypot id="application-website" inputRef={website} />
    <div className="grid gap-5 sm:grid-cols-2">
      <Field id="member-name" label="Nome completo *" error={errors.fullName?.message}><Input id="member-name" autoComplete="name" maxLength={100} {...register("fullName")} aria-invalid={!!errors.fullName} aria-describedby={errors.fullName ? "member-name-error" : undefined} /></Field>
      <Field id="member-email" label="Endereço de e-mail *" error={errors.email?.message}><Input id="member-email" type="email" autoComplete="email" maxLength={255} {...register("email")} aria-invalid={!!errors.email} aria-describedby={errors.email ? "member-email-error" : undefined} /></Field>
      <Field id="member-phone" label="Número de telefone *" error={errors.phone?.message}><Input id="member-phone" type="tel" autoComplete="tel" placeholder="+244" maxLength={30} {...register("phone")} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "member-phone-error" : undefined} /></Field>
      <Field id="member-province" label="Província de residência *" error={errors.province?.message}><Input id="member-province" autoComplete="address-level1" maxLength={80} {...register("province")} aria-invalid={!!errors.province} aria-describedby={errors.province ? "member-province-error" : undefined} /></Field>
      <Field id="member-municipality" label="Município *" error={errors.municipality?.message}><Input id="member-municipality" autoComplete="address-level2" maxLength={100} {...register("municipality")} aria-invalid={!!errors.municipality} aria-describedby={errors.municipality ? "member-municipality-error" : undefined} /></Field>
    </div>
    <Field id="member-motivation" label="Motivação para fazer parte do movimento *" error={errors.motivation?.message}><Textarea id="member-motivation" rows={5} maxLength={2000} {...register("motivation")} aria-invalid={!!errors.motivation} aria-describedby={errors.motivation ? "member-motivation-error" : undefined} /></Field>
    <Consent><input type="checkbox" className="mt-1 size-4 shrink-0 accent-primary" {...register("consent")} aria-invalid={!!errors.consent} aria-describedby={errors.consent ? "member-consent-error" : undefined} /></Consent>
    {errors.consent && <p id="member-consent-error" role="alert" className="text-sm text-destructive">{errors.consent.message}</p>}
    {result && !result.ok && <p role="alert" className="text-sm text-destructive">{result.message}</p>}
    <Button type="submit" variant="cta" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">{isSubmitting ? <LoaderCircle className="motion-safe:animate-spin" /> : <Send />}{isSubmitting ? "A enviar…" : "ENVIAR CANDIDATURA"}</Button>
  </form>;
}

export function NewsletterForm() {
  const send = useServerFn(subscribeNewsletter);
  const requestId = useRef<string | null>(null);
  const website = useRef<HTMLInputElement | null>(null);
  const locked = useRef(false);
  const [result, setResult] = useState<SubmissionResult | null>(null);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<NewsletterFields>({ resolver: zodResolver(newsletterSchema), defaultValues: { consent: false } });
  async function onSubmit(data: NewsletterFields) {
    if (locked.current) return;
    locked.current = true;
    requestId.current ??= crypto.randomUUID();
    setResult(null);
    try { setResult(await send({ data: { ...data, requestId: requestId.current, website: website.current?.value ?? "" } })); }
    catch { setResult({ ok: false, message: "Não foi possível guardar a subscrição. Tente novamente." }); }
    finally { locked.current = false; }
  }
  if (result?.ok) return <Confirmation newsletter duplicate={result.duplicate} />;
  return <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5" aria-label="Subscrição da newsletter">
    <Honeypot id="newsletter-website" inputRef={website} />
    <Field id="newsletter-email" label="Endereço de e-mail *" error={errors.email?.message}><Input id="newsletter-email" type="email" maxLength={255} autoComplete="email" {...register("email")} aria-invalid={!!errors.email} aria-describedby={errors.email ? "newsletter-email-error" : undefined} /></Field>
    <Consent newsletter><input type="checkbox" className="mt-1 size-4 shrink-0 accent-primary" {...register("consent")} aria-invalid={!!errors.consent} aria-describedby={errors.consent ? "newsletter-consent-error" : undefined} /></Consent>
    {errors.consent && <p id="newsletter-consent-error" role="alert" className="text-sm text-destructive">{errors.consent.message}</p>}
    {result && !result.ok && <p role="alert" className="text-sm text-destructive">{result.message}</p>}
    <Button type="submit" variant="cta" size="lg" disabled={isSubmitting} className="w-full sm:w-auto">{isSubmitting ? <LoaderCircle className="motion-safe:animate-spin" /> : <Mail />}{isSubmitting ? "A guardar…" : "SUBSCREVER"}</Button>
  </form>;
}
