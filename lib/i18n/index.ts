import type { Lang } from "@/lib/lang";
import { ptDictionary } from "./pt.mjs";
import { getDictionary as getDictionaryJs } from "./dictionary.mjs";

export type SiteDictionary = typeof ptDictionary;

export function getDictionary(lang: Lang = "pt"): SiteDictionary {
  return getDictionaryJs(lang) as SiteDictionary;
}
