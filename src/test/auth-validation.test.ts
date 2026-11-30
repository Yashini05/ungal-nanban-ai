import { describe, expect, it } from "vitest";
import { fieldErrors, registerSchema, signInSchema } from "@/lib/auth-validation";

describe("auth validation", () => {
  it("rejects a bad email and short password", () => {
    const e = fieldErrors(signInSchema.safeParse({ email: "abc", password: "123" }));
    expect(e["email"]).toBe("errEmail");
    expect(e["password"]).toBe("errPassword");
  });
  it("requires matching passwords on register", () => {
    const e = fieldErrors(registerSchema.safeParse({ name: "Yashini", email: "y@x.in", password: "12345678", confirm: "87654321" }));
    expect(e["confirm"]).toBe("errMatch");
  });
});
