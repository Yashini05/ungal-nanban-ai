import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AuthShell, Field, primaryBtn } from "@/components/app/AuthShell";
import { fieldErrors, signInSchema } from "@/lib/auth-validation";
import { useT, type TKey } from "@/lib/i18n";
import { getState, setState } from "@/lib/store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sign in – Ungal Nanban AI" },
      { name: "description", content: "Sign in to Ungal Nanban AI, your voice-first guide to Tamil Nadu government schemes." },
      { property: "og:title", content: "Ungal Nanban AI – உங்கள் நண்பன் AI" },
      { property: "og:description", content: "Voice-first helper for government schemes, scholarships, loans and savings." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SignIn,
});

function SignIn() {
  const t = useT();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Record<string, TKey>>({});
  const [showForgot, setShowForgot] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = signInSchema.safeParse({ email, password });
    setErrors(fieldErrors(r));
    if (!r.success) return;
    const existing = getState().user;
    setState((s) => ({ ...s, user: { name: existing?.email === r.data.email ? existing.name : r.data.email.split("@")[0] ?? "", email: r.data.email } }));
    void navigate({ to: "/language" });
  };

  return (
    <AuthShell title={t("signInTitle")} sub={t("signInSub")}>
      <form onSubmit={submit} noValidate>
        <Field id="email" label={t("email")} type="email" autoComplete="email" value={email} onChange={setEmail} error={errors["email"] && t(errors["email"])} />
        <Field id="password" label={t("password")} type="password" autoComplete="current-password" value={password} onChange={setPassword} error={errors["password"] && t(errors["password"])} />
        <button type="button" onClick={() => setShowForgot((v) => !v)} className="mb-4 text-sm font-medium text-primary">{t("forgotPassword")}</button>
        {showForgot && <p role="status" className="mb-4 rounded-2xl bg-lavender-surface p-3 text-sm">{t("forgotInfo")}</p>}
        <button type="submit" className={primaryBtn}>{t("signIn")}</button>
      </form>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        {t("noAccount")} <Link to="/register" className="font-semibold text-primary">{t("createAccount")}</Link>
      </p>
    </AuthShell>
  );
}
