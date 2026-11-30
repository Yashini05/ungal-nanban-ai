import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Globe, LogOut, Shield, UserRound, Bookmark } from "lucide-react";
import { toast } from "sonner";
import { useGuard } from "@/hooks/use-guard";
import { useLang, useT, type Lang } from "@/lib/i18n";
import { getScheme } from "@/lib/schemes";
import { setState, useAppState } from "@/lib/store";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile & settings – Ungal Nanban AI" },
      { name: "description", content: "Your profile, language and privacy settings." },
      { property: "og:title", content: "Profile – Ungal Nanban AI" },
      { property: "og:description", content: "Manage language and settings." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Profile,
});

function Profile() {
  const ready = useGuard();
  const t = useT();
  const lang = useLang();
  const user = useAppState((s) => s.user);
  const saved = useAppState((s) => s.saved);
  const autoSpeak = useAppState((s) => s.autoSpeak);
  const [name, setName] = useState<string | null>(null);
  const navigate = useNavigate();
  if (!ready || !user) return null;
  const card = "rounded-3xl bg-card p-5 shadow-soft";
  const head = (Icon: typeof Globe, label: string) => <h2 className="mb-3 flex items-center gap-2 font-semibold"><Icon className="size-5 text-primary" />{label}</h2>;
  const setLang = (l: Lang) => setState((s) => ({ ...s, lang: l }));

  return (
    <div className="min-h-screen bg-gradient-soft">
      <main className="mx-auto grid max-w-2xl gap-4 px-4 py-6">
        <Link to="/home" className="flex w-fit items-center gap-2 text-sm font-medium text-primary"><ArrowLeft className="size-4" />{t("home")}</Link>
        <h1 className="text-2xl font-bold">{t("profile")}</h1>
        <section className={`${card} flex items-center gap-4`}>
          <span className="grid size-16 shrink-0 place-items-center rounded-full bg-gradient-primary text-2xl font-bold text-primary-foreground">{(user.name[0] ?? "U").toUpperCase()}</span>
          <div className="min-w-0"><p className="truncate text-lg font-semibold">{user.name}</p><p className="truncate text-sm text-muted-foreground">{user.email}</p></div>
        </section>
        <section className={card}>
          {head(Globe, t("changeLanguage"))}
          <p className="mb-3 text-sm text-muted-foreground">{t("selectedLanguage")}: {lang === "ta" ? "தமிழ்" : "English"}</p>
          <div className="grid grid-cols-2 gap-3">
            {(["ta", "en"] as const).map((l) => (
              <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`h-12 rounded-2xl font-semibold ${lang === l ? "bg-gradient-primary text-primary-foreground" : "bg-secondary"}`}>{l === "ta" ? "தமிழ்" : "English"}</button>
            ))}
          </div>
        </section>
        <section className={card}>
          {head(UserRound, t("accountSettings"))}
          <label htmlFor="dn" className="mb-1 block text-sm">{t("displayName")}</label>
          <div className="flex gap-2">
            <input id="dn" value={name ?? user.name} onChange={(e) => setName(e.target.value)} maxLength={60} className="h-11 min-w-0 flex-1 rounded-2xl border border-input px-4" />
            <button onClick={() => { const n = (name ?? user.name).trim(); if (n.length < 2) { toast.error(t("errName")); return; } setState((s) => ({ ...s, user: s.user && { ...s.user, name: n } })); toast.success(t("saved")); }} className="rounded-2xl bg-gradient-primary px-5 font-semibold text-primary-foreground">{t("save")}</button>
          </div>
          <label className="mt-4 flex items-center gap-3 text-sm">
            <input type="checkbox" checked={autoSpeak} onChange={(e) => setState((s) => ({ ...s, autoSpeak: e.target.checked }))} className="size-5 accent-primary" />{t("autoSpeak")}
          </label>
        </section>
        <section className={card}>
          {head(Bookmark, t("savedSchemes"))}
          {saved.length === 0 ? <p className="text-sm text-muted-foreground">{t("noSaved")}</p> : (
            <ul className="grid gap-2">{saved.map((id) => { const s = getScheme(id); return s && <li key={id}><Link to="/scheme/$id" params={{ id }} className="block rounded-2xl bg-pink-surface p-3 text-sm font-medium">{s.name[lang]}</Link></li>; })}</ul>
          )}
        </section>
        <section className={card}>
          {head(Shield, t("privacy"))}
          <p className="mb-3 text-sm text-muted-foreground">{t("privacyDesc")}</p>
          <button onClick={() => { setState((s) => ({ ...s, conversations: [] })); toast.success(t("historyCleared")); }} className="rounded-2xl bg-secondary px-4 py-2.5 text-sm font-medium">{t("clearHistory")}</button>
        </section>
        <button onClick={() => { setState((s) => ({ ...s, user: null })); void navigate({ to: "/" }); }} className="flex h-12 items-center justify-center gap-2 rounded-full bg-card font-semibold text-destructive shadow-soft"><LogOut className="size-5" />{t("signOut")}</button>
      </main>
    </div>
  );
}
