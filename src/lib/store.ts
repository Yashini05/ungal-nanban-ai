import { useSyncExternalStore } from "react";
import type { CategoryId, Lang } from "./i18n";

// Local demo state only. Replace with persistent storage (e.g. Lovable Cloud) later.
export type Msg = { id: string; role: "user" | "assistant"; text: string; showResults?: boolean };
export type Conversation = {
  id: string;
  category: CategoryId;
  createdAt: number;
  step: number;
  messages: Msg[];
};
export type AppState = {
  user: { name: string; email: string } | null;
  lang: Lang | null;
  conversations: Conversation[];
  saved: string[];
  autoSpeak: boolean;
};

const KEY = "ungal-nanban-state-v1";
const initial: AppState = { user: null, lang: null, conversations: [], saved: [], autoSpeak: true };
let state: AppState = initial;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) state = { ...initial, ...(JSON.parse(raw) as Partial<AppState>) };
  } catch {
    state = initial;
  }
}

export function getState(): AppState {
  load();
  return state;
}

export function setState(fn: (s: AppState) => AppState) {
  load();
  state = fn(state);
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage full or blocked */
  }
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function useAppState<T>(sel: (s: AppState) => T): T {
  return useSyncExternalStore(subscribe, () => sel(getState()), () => sel(initial));
}

export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

export function updateConversation(id: string, fn: (c: Conversation) => Conversation) {
  setState((s) => ({ ...s, conversations: s.conversations.map((c) => (c.id === id ? fn(c) : c)) }));
}
