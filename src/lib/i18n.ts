import { DEFAULT_TEXTS, type Texts } from "./texts";

// The site is Bengali-only (user decision, 2026-12-22). English columns
// remain in the database but are never rendered.
export type Lang = "bn";
export type Dict = Texts;

export async function getLang(): Promise<Lang> {
  return "bn";
}

export const dict = { bn: DEFAULT_TEXTS } as const;

export function t(): Dict {
  return DEFAULT_TEXTS;
}

// Bengali value always wins; the English argument is kept only so existing
// call sites with DB *Bn/*En field pairs keep compiling.
export function pick(_lang: Lang, bn: string, _en?: string): string {
  return bn;
}

export function fmtDate(_lang: Lang, d: Date): string {
  return new Intl.DateTimeFormat("bn-BD", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}

export function fmtNum(_lang: Lang, n: number | string): string {
  return Number(n).toLocaleString("bn-BD");
}
