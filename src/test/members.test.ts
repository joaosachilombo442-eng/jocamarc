import { describe, expect, it } from "vitest";
import { APPLICATION_INITIAL_STATUS, APPLICATION_STATUSES, applicationSchema, applicationSubmissionSchema, newsletterSchema } from "@/lib/members.schemas";
const candidate = { fullName: "Pessoa de teste", email: "teste@example.org", phone: "+244 929 624 857", province: "Luanda", municipality: "Viana", motivation: "Quero contribuir para o movimento.", consent: true };
describe("Membership rules", () => {
  it("starts as pending, never approved", () => { expect(APPLICATION_INITIAL_STATUS).toBe("pendente"); });
  it("supports the four requested review states", () => { expect(APPLICATION_STATUSES).toEqual(["pendente", "em_analise", "aprovada", "rejeitada"]); });
  it("requires every candidature field", () => { for (const key of Object.keys(candidate)) { const input = { ...candidate, [key]: key === "consent" ? false : "" }; expect(applicationSchema.safeParse(input).success, key).toBe(false); } });
  it("rejects invalid email", () => { expect(applicationSchema.safeParse({ ...candidate, email: "not-an-email" }).success).toBe(false); });
  it("validates and normalizes Angolan phones", () => { expect(applicationSchema.parse(candidate).phone).toBe("+244929624857"); expect(applicationSchema.parse({ ...candidate, phone: "929624857" }).phone).toBe("+244929624857"); expect(applicationSchema.safeParse({ ...candidate, phone: "12345" }).success).toBe(false); });
  it("requires separate newsletter consent", () => { expect(newsletterSchema.safeParse({ email: candidate.email, consent: false }).success).toBe(false); });
  it("allows newsletter without a candidature", () => { expect(newsletterSchema.parse({ email: " TESTE@example.org ", consent: true })).toEqual({ email: "teste@example.org", consent: true }); });
  it("does not add newsletter consent to a candidature", () => { expect(applicationSchema.parse(candidate)).not.toHaveProperty("newsletterConsent"); });
  it("rejects honeypot submissions and invalid request identifiers", () => { expect(applicationSubmissionSchema.safeParse({ ...candidate, requestId: "00000000-0000-4000-8000-000000000001", website: "spam" }).success).toBe(false); expect(applicationSubmissionSchema.safeParse({ ...candidate, requestId: "bad" }).success).toBe(false); });
  it("bounds personal data length", () => { expect(applicationSchema.safeParse({ ...candidate, motivation: "a".repeat(2001) }).success).toBe(false); });
});
