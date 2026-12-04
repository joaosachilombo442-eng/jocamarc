import { beforeEach, describe, expect, it, vi } from "vitest";
import { webcrypto } from "node:crypto";
const mocks = vi.hoisted(() => ({ rpc: vi.fn(), insert: vi.fn(), from: vi.fn() }));
vi.mock("@tanstack/react-start/server", () => ({ getRequestHeader: () => undefined }));
vi.mock("@/integrations/supabase/client.server", () => ({ supabaseAdmin: mocks }));
import { saveApplication, saveNewsletterSubscription } from "@/lib/members.server";
const candidate = { requestId: "00000000-0000-4000-8000-000000000001", fullName: "Pessoa de teste", email: "teste@example.org", phone: "929624857", province: "Luanda", municipality: "Viana", motivation: "Quero contribuir para o movimento.", consent: true, website: "" };
beforeEach(() => { vi.resetAllMocks(); vi.stubGlobal("crypto", webcrypto); mocks.rpc.mockResolvedValue({ data: true, error: null }); mocks.insert.mockResolvedValue({ error: null }); mocks.from.mockReturnValue({ insert: mocks.insert }); });
describe("Server persistence", () => {
  it("saves applications with initial pending state", async () => { expect(await saveApplication(candidate)).toEqual({ ok: true, duplicate: false }); expect(mocks.from).toHaveBeenCalledWith("member_applications"); expect(mocks.insert).toHaveBeenCalledWith(expect.objectContaining({ status: "pendente", consent: true, phone: "+244929624857" })); });
  it("never confirms a failed save", async () => { mocks.insert.mockResolvedValue({ error: { code: "500" } }); expect((await saveApplication(candidate)).ok).toBe(false); });
  it("reports database duplicates without creating another record", async () => { mocks.insert.mockResolvedValue({ error: { code: "23505" } }); expect(await saveApplication(candidate)).toEqual({ ok: true, duplicate: true }); });
  it("rejects invalid input before any database call", async () => { await expect(saveApplication({ ...candidate, consent: false })).rejects.toThrow(); expect(mocks.from).not.toHaveBeenCalled(); });
  it("saves newsletter independently without confirming the email", async () => { expect((await saveNewsletterSubscription({ email: candidate.email, consent: true, requestId: candidate.requestId })).ok).toBe(true); expect(mocks.from).toHaveBeenCalledWith("newsletter_subscriptions"); expect(mocks.insert).toHaveBeenCalledWith(expect.not.objectContaining({ email_confirmed_at: expect.anything() })); });
  it("blocks excessive submissions before saving", async () => { mocks.rpc.mockResolvedValue({ data: false, error: null }); expect((await saveApplication(candidate)).ok).toBe(false); expect(mocks.from).not.toHaveBeenCalled(); });
  it("never confirms a newsletter save failure", async () => { mocks.insert.mockResolvedValue({ error: { code: "500" } }); expect((await saveNewsletterSubscription({ email: candidate.email, consent: true, requestId: candidate.requestId })).ok).toBe(false); });
});
