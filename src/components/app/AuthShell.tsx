import type { ReactNode } from "react";
import { Info } from "lucide-react";
import { Logo } from "./Logo";
import { useT } from "@/lib/i18n";

export function AuthShell({ title, sub, children }: { title: string; sub: string; children: ReactNode }) {
  const t = useT();
  return (
    <main className="min-h-screen bg-gradient-soft px-4 py-10">
      <div className="mx-auto max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <Logo size={72} />
          <h1 className="mt-4 text-3xl font-bold tracking-tight">Ungal Nanban AI</h1>
          <p className="text-lg font-medium text-primary">உங்கள் நண்பன் AI</p>
          <p className="mt-1 text-sm text-muted-foreground">{t("tagline")}</p>
        </div>
        <div className="rounded-3xl bg-card p-6 shadow-soft sm:p-8">
          <h2 className="text-xl font-semibold">{title}</h2>
          <p className="mb-6 text-sm text-muted-foreground">{sub}</p>
          {children}
        </div>
        <p className="mt-4 flex gap-2 rounded-2xl bg-card/70 p-3 text-xs text-muted-foreground"><Info className="size-4 shrink-0 text-primary" />{t("demoAuthNotice")}</p>
      </div>
    </main>
  );
}

export function Field({ id, label, type, value, onChange, error, autoComplete }: { id: string; label: string; type: string; value: string; onChange: (v: string) => void; error: string | undefined; autoComplete: string }) {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="mb-1 block text-sm font-medium">{label}</label>
      <input id={id} type={type} value={value} autoComplete={autoComplete} onChange={(e) => onChange(e.target.value)} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined}
        className="h-12 w-full rounded-2xl border border-input bg-background px-4 outline-hidden focus:ring-3 focus:ring-ring/40 aria-invalid:border-destructive" />
      {error && <p id={`${id}-err`} className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}

export const primaryBtn = "h-12 w-full rounded-full bg-gradient-primary font-semibold text-primary-foreground shadow-soft transition hover:opacity-95";
