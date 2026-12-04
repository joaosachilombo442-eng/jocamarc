import { z } from "zod";

export const APPLICATION_INITIAL_STATUS = "pendente" as const;
export const APPLICATION_STATUSES = ["pendente", "em_analise", "aprovada", "rejeitada"] as const;
export const PRIVACY_NOTICE_VERSION = "2026-12-04";
const email = z.string().trim().max(255, "Máximo de 255 caracteres").email("Indique um endereço de e-mail válido").transform((value) => value.toLowerCase());
const consent = z.boolean().refine((value) => value, "É necessário dar o seu consentimento");
export const applicationSchema = z.object({
  fullName: z.string().trim().min(2, "Indique o seu nome completo").max(100, "Máximo de 100 caracteres"),
  email,
  phone: z.string().trim().max(30).transform((value) => {
    const normalized = value.replace(/[\s()-]/g, "");
    if (/^9\d{8}$/.test(normalized)) return `+244${normalized}`;
    if (/^2449\d{8}$/.test(normalized)) return `+${normalized}`;
    return normalized;
  }).pipe(z.string().regex(/^\+2449\d{8}$/, "Indique um telemóvel angolano válido (9 dígitos, com ou sem +244)")),
  province: z.string().trim().min(2, "Indique a sua província").max(80, "Máximo de 80 caracteres"),
  municipality: z.string().trim().min(2, "Indique o seu município").max(100, "Máximo de 100 caracteres"),
  motivation: z.string().trim().min(10, "Escreva pelo menos 10 caracteres").max(2000, "Máximo de 2000 caracteres"),
  consent,
});
export const newsletterSchema = z.object({ email, consent });
const submissionFields = { requestId: z.string().uuid(), website: z.string().max(0, "Envio inválido").default("") };
export const applicationSubmissionSchema = applicationSchema.extend(submissionFields);
export const newsletterSubmissionSchema = newsletterSchema.extend(submissionFields);
export type ApplicationFields = z.input<typeof applicationSchema>;
export type NewsletterFields = z.input<typeof newsletterSchema>;
export type SubmissionResult = { ok: true; duplicate: boolean } | { ok: false; message: string };
