
import type { CategoryId, Lang } from "./i18n";
import guidance from "@/data/scheme-guidance.json";
import type { Deadline, Verification } from "./scheme-trust";

type L = { en: string; ta: string };
type LL = { en: string[]; ta: string[] };

export type Scheme = {
  id: string;
  category: CategoryId;
  name: L;
  purpose: L;
  benefits: LL;
  limitations: LL;
  eligibility: LL;
  documents: DocKey[];
  documentChecklist: LL;
  steps: LL;
  department: L;
  url: string;
  keywords: string;
  overview: L;
  whoShouldApply: L;
  online: L;
  offline: L;
  applicationLanguage: L;
  status: L;
  contact: L;
  precautions: L;
  financial: L;
  deadline: Deadline;
  verification: Verification;
  sourceExcerpt: string;
};

type Doc = { en: string; ta: string };

export const docs: Record<string, Doc> = {
  aadhaar: { en: "Aadhaar card", ta: "ஆதார் அட்டை" },
  income: { en: "Income certificate", ta: "வருமானச் சான்றிதழ்" },
  community: { en: "Community certificate (if applicable)", ta: "சமூகச் சான்றிதழ் (பொருந்தினால்)" },
  bank: { en: "Bank passbook", ta: "வங்கிக் கணக்குப் புத்தகம்" },
  photo: { en: "Passport-size photo", ta: "கடவுச்சீட்டு அளவு புகைப்படம்" },
  marks: { en: "Mark sheets and bonafide certificate", ta: "மதிப்பெண் சான்றிதழ்கள் மற்றும் கல்வி நிறுவனச் சான்றிதழ்" },
  land: { en: "Land records (patta / chitta)", ta: "நில ஆவணங்கள் (பட்டா / சிட்டா)" },
  address: { en: "Address proof", ta: "முகவரிச் சான்று" },
  pan: { en: "PAN card", ta: "பான் அட்டை" },
  project: { en: "Project report / business plan", ta: "திட்ட அறிக்கை / தொழில் திட்டம்" },
  birth: { en: "Child's birth certificate", ta: "குழந்தையின் பிறப்புச் சான்றிதழ்" },
  death: { en: "Spouse's death certificate (if widowed)", ta: "துணையின் இறப்புச் சான்றிதழ் (பொருந்தினால்)" },
  age: { en: "Age proof", ta: "வயதுச் சான்று" },
};

export type DocKey = keyof typeof docs;

export const schemes: Scheme[] = guidance.map((entry) => {
  if (!["students", "investment", "business", "singleParent", "farmers"].includes(entry.category)) {
    throw new Error("Invalid category");
  }
  return entry as Scheme;
});

export const getScheme = (id: string) => schemes.find((x) => x.id === id);

function normalize(value: string): string {
  return value
    .toLocaleLowerCase()
    .normalize("NFKC")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Returns schemes ranked by textual relevance.
 * A keyword match is only a discovery hint, never proof of eligibility.
 */
export function searchSchemes(q: string, category?: CategoryId): Scheme[] {
  const query = normalize(q);
  if (!query) return [];

  const tokens = query.split(" ").filter((token) => token.length >= 2);

  return schemes
    .filter((scheme) => !category || scheme.category === category)
    .map((scheme) => {
      const name = normalize(`${scheme.name.en} ${scheme.name.ta}`);
      const purpose = normalize(`${scheme.purpose.en} ${scheme.purpose.ta}`);
      const keywords = normalize(scheme.keywords);
      const eligibility = normalize(scheme.eligibility.en + " " + scheme.eligibility.ta);
      const haystack = `${name} ${purpose} ${keywords} ${eligibility}`;

      let score = 0;

      for (const token of tokens) {
        if (name.includes(token)) score += 5;
        if (keywords.includes(token)) score += 4;
        if (purpose.includes(token)) score += 3;
        if (eligibility.includes(token)) score += 1;
      }

      if (query.length > 3 && name.includes(query)) score += 8;

      return { scheme, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.scheme);
}

export const loc = (v: L, lang: Lang) => v[lang];
