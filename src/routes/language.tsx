import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Logo } from "@/components/app/Logo";
import { primaryBtn } from "@/components/app/AuthShell";
import { useGuard } from "@/hooks/use-guard";
import { dict, type Lang } from "@/lib/i18n";
import { setState, useAppState } from "@/lib/store";

export const Route = createFileRoute("/language")({
  head: () => ({
    meta: [
      { title: "Choose language – Ungal Nanban AI" },
      { name: "description", content: "Choose Tamil or English for Ungal Nanban AI." },
      { property: "og:title", content: "Choose language – Ungal Nanban AI" },
      { property: "og:description", content: "தமிழ் or English." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LanguagePage,
});

const options: { id: Lang; label: string; sub: string; glyph: string }[] = [
  { id: "ta", label: "தமிழ்", sub: "Tamil", glyph: "அ" },
  { id: "en", label: "English", sub: "ஆங்கிலம்", glyph: "A" },
];

function LanguagePage() {
  const ready = useGuard(false);
  const current = useAppState((s) => s.lang);
  const [pick, setPick] = useState<Lang | null>(null);
  const chosen = pick ?? current;
  const navigate = useNavigate();
  const t = dict[chosen ?? "en"];
  if (!ready) return null;
  return (
    <main className="min-h-screen bg-gradient-soft px-4 py-12">
      <div className="mx-auto max-w-lg text-center">
        <div className="flex justify-center"><Logo size={64} /></div>
        <h1 className="mt-5 text-2xl font-bold">{t.chooseLanguage}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{t.chooseLanguageSub}</p>
        <div role="radiogroup" className="mt-8 grid gap-4 sm:grid-cols-2">
          {options.map((o, i) => {
            const on = chosen === o.id;
            return (
              <button key={o.id} role="radio" aria-checked={on} onClick={() => setPick(o.id)}
                className={`relative rounded-3xl p-6 text-left shadow-soft transition hover:-translate-y-0.5 ${i ? "bg-lavender-surface" : "bg-pink-surface"} ${on ? "ring-3 ring-primary" : ""}`}>
                <span className="grid size-14 place-items-center rounded-2xl bg-gradient-primary text-2xl font-bold text-primary-foreground">{o.glyph}</span>
                <span className="mt-4 block text-2xl font-semibold">{o.label}</span>
                <span className="text-sm text-muted-foreground">{o.sub}</span>
                {on && <Check className="absolute right-5 top-5 size-6 text-primary" />}
              </button>
            );
          })}
        </div>
        <button disabled={!chosen} onClick={() => { if (!chosen) return; setState((s) => ({ ...s, lang: chosen })); void navigate({ to: "/home" }); }} className={`${primaryBtn} mt-8 disabled:opacity-50`}>
          {t.continue}
        </button>
      </div>
    </main>
  );
}
