import { getRequestHeader } from "@tanstack/react-start/server";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { APPLICATION_INITIAL_STATUS, PRIVACY_NOTICE_VERSION, applicationSubmissionSchema, newsletterSubmissionSchema, type SubmissionResult } from "./members.schemas";

async function allowSubmission(email: string, kind: string): Promise<boolean> {
  // Only Cloudflare's trusted header is used; never trust caller-supplied X-Forwarded-For.
  const address = getRequestHeader("cf-connecting-ip");
  for (const value of [email, ...(address ? [address] : [])]) {
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${kind}:${value}`));
    const key = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
    const { data, error } = await supabaseAdmin.rpc("consume_member_form_limit", { p_key: key });
    if (error) throw new Error("Rate limit unavailable");
    if (!data) return false;
  }
  return true;
}

const failed: SubmissionResult = { ok: false, message: "Não foi possível guardar os dados. Tente novamente mais tarde." };
export async function saveApplication(input: unknown): Promise<SubmissionResult> {
  const data = applicationSubmissionSchema.parse(input);
  try {
    if (!await allowSubmission(data.email, "application")) return { ok: false, message: "Demasiadas tentativas. Tente novamente dentro de uma hora." };
    const { error } = await supabaseAdmin.from("member_applications").insert({
      request_id: data.requestId, full_name: data.fullName, email: data.email, phone: data.phone,
      province: data.province, municipality: data.municipality, motivation: data.motivation,
      consent: data.consent, privacy_notice_version: PRIVACY_NOTICE_VERSION, status: APPLICATION_INITIAL_STATUS,
    });
    if (error) return error.code === "23505" ? { ok: true, duplicate: true } : failed;
    return { ok: true, duplicate: false };
  } catch {
    return failed;
  }
}

export async function saveNewsletterSubscription(input: unknown): Promise<SubmissionResult> {
  const data = newsletterSubmissionSchema.parse(input);
  try {
    if (!await allowSubmission(data.email, "newsletter")) return { ok: false, message: "Demasiadas tentativas. Tente novamente dentro de uma hora." };
    const { error } = await supabaseAdmin.from("newsletter_subscriptions").insert({
      request_id: data.requestId, email: data.email, consent: data.consent,
      privacy_notice_version: PRIVACY_NOTICE_VERSION,
    });
    if (error) return error.code === "23505" ? { ok: true, duplicate: true } : failed;
    return { ok: true, duplicate: false };
  } catch {
    return failed;
  }
}
