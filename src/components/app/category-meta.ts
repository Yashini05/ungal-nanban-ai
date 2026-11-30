import { Briefcase, GraduationCap, HeartHandshake, PiggyBank, Sprout, type LucideIcon } from "lucide-react";
import type { CategoryId } from "@/lib/i18n";

export const categoryIcon: Record<CategoryId, LucideIcon> = {
  students: GraduationCap,
  investment: PiggyBank,
  business: Briefcase,
  singleParent: HeartHandshake,
  farmers: Sprout,
};
