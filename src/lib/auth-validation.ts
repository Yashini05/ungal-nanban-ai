import { z } from "zod";
import type { TKey } from "./i18n";

export const signInSchema = z.object({
  email: z.string().trim().email("errEmail").max(255, "errEmail"),
  password: z.string().min(8, "errPassword").max(128, "errPassword"),
});
export const registerSchema = z
  .object({
    name: z.string().trim().min(2, "errName").max(60, "errName"),
    email: z.string().trim().email("errEmail").max(255, "errEmail"),
    password: z.string().min(8, "errPassword").max(128, "errPassword"),
    confirm: z.string(),
  })
  .refine((d) => d.password === d.confirm, { message: "errMatch", path: ["confirm"] });

/** Returns field → translation key for the first error on each field. */
export function fieldErrors(r: { success: boolean; error?: z.ZodError }): Record<string, TKey> {
  const out: Record<string, TKey> = {};
  if (r.success || !r.error) return out;
  for (const i of r.error.issues) {
    const k = String(i.path[0] ?? "");
    if (!out[k]) out[k] = i.message as TKey;
  }
  return out;
}
