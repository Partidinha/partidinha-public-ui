import { resolveLang } from "../lang.mjs";
import { ptDictionary } from "./pt.mjs";
import { enDictionary } from "./en.mjs";

export function getDictionary(lang = "pt") {
  const resolved = resolveLang(lang);
  return resolved === "en" ? enDictionary : ptDictionary;
}

export { ptDictionary, enDictionary };
