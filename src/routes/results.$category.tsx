import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ShieldAlert } from "lucide-react";
import { SchemeCard } from "@/components/app/SchemeCard";
import { useGuard } from "@/hooks/use-guard";
import { categoryTitle, isCategory, useLang, useT } from "@/lib/i18n";
import { schemes } from "@/lib/schemes";

export const Route = createFileRoute("/results/$category")({
  beforeLoad: ({ params }) => {
    if (!isCategory(params.category)) throw notFound();
  },
  head: () => ({
    meta: [
      { title: "Possible schemes – Ungal Nanban AI" },
      { name: "description", content: "Government schemes that may suit you." },
      { property: "og:title", content: "Possible schemes – Ungal Nanban AI" },
      { property: "og:description", content: "Scheme results with eligibility and documents." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Results,
});

function Results() {
  const ready = useGuard();
  const t = useT();
  const lang = useLang();
  const { category } = Route.useParams();
  if (!ready || !isCategory(category)) return null;
  const list = schemes.filter((s) => s.category === category);
  return (
    <div className="min-h-screen bg-gradient-soft">
      <main className="mx-auto max-w-4xl px-4 py-6">
        <Link to="/home" className="flex w-fit items-center gap-2 text-sm font-medium text-primary"><ArrowLeft className="size-4" />{t("home")}</Link>
        <p className="mt-4 text-sm font-medium text-primary">{categoryTitle(category, lang)}</p>
        <h1 className="text-2xl font-bold">{t("results")}</h1>
        <p className="mt-3 flex gap-2 rounded-2xl bg-card p-4 text-sm shadow-soft"><ShieldAlert className="size-5 shrink-0 text-primary" />{t("resultsNote")}</p>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {list.length === 0 ? <p className="text-muted-foreground">{t("noResults")}</p> : list.map((s, i) => <SchemeCard key={s.id} scheme={s} index={i} />)}
        </div>
      </main>
    </div>
  );
}
