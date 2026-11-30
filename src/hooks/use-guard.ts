import { useEffect } from "react";
import { useHydrated, useNavigate } from "@tanstack/react-router";
import { useAppState } from "@/lib/store";

/** Sends visitors without a (demo) session to sign-in, and without a language to language selection. */
export function useGuard(needLang = true) {
  const hydrated = useHydrated();
  const user = useAppState((s) => s.user);
  const lang = useAppState((s) => s.lang);
  const navigate = useNavigate();
  useEffect(() => {
    if (!hydrated) return;
    if (!user) void navigate({ to: "/" });
    else if (needLang && !lang) void navigate({ to: "/language" });
  }, [hydrated, user, lang, needLang, navigate]);
  return hydrated && !!user && (!needLang || !!lang);
}
