import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AuthShell, Field, primaryBtn } from "@/components/app/AuthShell";
import { fieldErrors, registerSchema } from "@/lib/auth-validation";
import { useT, type TKey } from "@/lib/i18n";
import { setState } from "@/lib/store";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Create account – Ungal Nanban AI" },
      { name: "description", content: "Create your Ungal Nanban AI account." },
      { property: "og:title", content: "Create account – Ungal Nanban AI" },
      { property: "og:description", content: "Join Ungal Nanban AI to discover government schemes by voice." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Register,
});

function Register() {
  const t = useT();
  const navigate = useNavigate();
  const [f, setF] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState<Record<string, TKey>>({});
  const set = (k: keyof typeof f) => (v: string) => setF((p) => ({ ...p, [k]: v }));
  const err = (k: string) => { const e = errors[k]; return e && t(e); };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = registerSchema.safeParse(f);
    setErrors(fieldErrors(r));
    if (!r.success) return;
    setState((s) => ({ ...s, user: { name: r.data.name, email: r.data.email }, lang: null }));
    void navigate({ to: "/language" });
  };

  return (
    <AuthShell title={t("createAccountTitle")} sub={t("createAccountSub")}>
      <form onSubmit={submit} noValidate>
        <Field id="name" label={t("fullName")} type="text" autoComplete="name" value={f.name} onChange={set("name")} error={err("name")} />
        <Field id="email" label={t("email")} type="email" autoComplete="email" value={f.email} onChange={set("email")} error={err("email")} />
        <Field id="password" label={t("password")} type="password" autoComplete="new-password" value={f.password} onChange={set("password")} error={err("password")} />
        <Field id="confirm" label={t("confirmPassword")} type="password" autoComplete="new-password" value={f.confirm} onChange={set("confirm")} error={err("confirm")} />
        <button type="submit" className={primaryBtn}>{t("createAccount")}</button>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        {t("haveAccount")} <Link to="/" className="font-semibold text-primary">{t("signIn")}</Link>
      </p>
    </AuthShell>
  );
}
