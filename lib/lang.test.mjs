import test from "node:test";
import assert from "node:assert/strict";
import {
  COMPANY_LEGAL_NAME,
  COMPANY_CNPJ,
  COMPANY_INSTAGRAM_URL,
  COMPANY_INSTAGRAM_HANDLE,
  COMPANY_EMAIL,
  FOUNDERS_METADATA,
  resolveLang,
  withLang,
  buildOrganizationJsonLd,
} from "./lang.mjs";

test("resolveLang defaults to pt and accepts en case-insensitively or from array", () => {
  assert.equal(resolveLang(undefined), "pt");
  assert.equal(resolveLang(null), "pt");
  assert.equal(resolveLang(""), "pt");
  assert.equal(resolveLang("pt"), "pt");
  assert.equal(resolveLang("pt-BR"), "pt");
  assert.equal(resolveLang("fr"), "pt");
  assert.equal(resolveLang("en"), "en");
  assert.equal(resolveLang("EN"), "en");
  assert.equal(resolveLang("en-US"), "en");
  assert.equal(resolveLang(["en", "pt"]), "en");
  assert.equal(resolveLang(["pt", "en"]), "pt");
});

test("withLang keeps clean URLs for pt by default and appends explicit ?lang=pt when requested", () => {
  assert.equal(withLang("/", "pt"), "/");
  assert.equal(withLang("/sobre", "pt"), "/sobre");
  assert.equal(withLang("/#planos", "pt"), "/#planos");
  assert.equal(withLang("/sobre?lang=en", "pt"), "/sobre");
  assert.equal(withLang("/?lang=en#planos", "pt"), "/#planos");
  assert.equal(withLang("/sobre", "pt", true), "/sobre?lang=pt");
  assert.equal(withLang("/#planos", "pt", true), "/?lang=pt#planos");
});

test("withLang injects ?lang=en before hash and preserves existing query parameters", () => {
  assert.equal(withLang("/", "en"), "/?lang=en");
  assert.equal(withLang("/sobre", "en"), "/sobre?lang=en");
  assert.equal(withLang("#planos", "en"), "#planos");
  assert.equal(withLang("/#planos", "en"), "/?lang=en#planos");
  assert.equal(withLang("/?lang=pt#faq", "en"), "/?lang=en#faq");
  assert.equal(
    withLang("/bot-start?utm_source=lp", "en"),
    "/bot-start?utm_source=lp&lang=en"
  );
});

test("withLang leaves external, mailto, and tel links untouched", () => {
  assert.equal(
    withLang("https://app.partidinha.com/", "en"),
    "https://app.partidinha.com/"
  );
  assert.equal(
    withLang("mailto:contato@partidinha.com", "en"),
    "mailto:contato@partidinha.com"
  );
  assert.equal(
    withLang("https://www.instagram.com/partidinhaapp", "en"),
    "https://www.instagram.com/partidinhaapp"
  );
});

test("company constants and buildOrganizationJsonLd expose legal identity, CNPJ, Instagram, and 3 two-word founder names", () => {
  assert.equal(COMPANY_LEGAL_NAME, "PARTIDINHA INOVA SIMPLES (I.S.)");
  assert.equal(COMPANY_CNPJ, "70.510.144/0001-73");
  assert.equal(COMPANY_INSTAGRAM_URL, "https://www.instagram.com/partidinhaapp");
  assert.equal(COMPANY_INSTAGRAM_HANDLE, "@partidinhaapp");
  assert.equal(COMPANY_EMAIL, "contato@partidinha.com");
  assert.equal(FOUNDERS_METADATA.length, 3);
  assert.deepEqual(
    FOUNDERS_METADATA.map((f) => f.name),
    ["Kennedy Santos", "Alexandre Kavalerski", "Alexandre Moraes"]
  );
  assert.deepEqual(
    FOUNDERS_METADATA.map((f) => f.linkedin),
    [
      "https://www.linkedin.com/in/qnedy",
      "https://www.linkedin.com/in/alexandrekavalerski",
      "https://www.linkedin.com/in/alexandremt",
    ]
  );
  assert.match(FOUNDERS_METADATA[0].jobTitlePt, /^Co-founder\b/);
  assert.match(FOUNDERS_METADATA[1].jobTitlePt, /^Founder\b/);
  assert.match(FOUNDERS_METADATA[2].jobTitlePt, /^Co-founder\b/);
  assert.match(FOUNDERS_METADATA[0].jobTitleEn, /^Co-founder\b/);
  assert.match(FOUNDERS_METADATA[1].jobTitleEn, /^Founder\b/);
  assert.match(FOUNDERS_METADATA[2].jobTitleEn, /^Co-founder\b/);

  const jsonLdPt = JSON.stringify(buildOrganizationJsonLd("pt"));
  assert.doesNotMatch(jsonLdPt, /\b(a|da|na|pela)\s+Partidinha(?!\s+INOVA)/i);
  assert.doesNotMatch(jsonLdPt, /\bweb\b/i);
  assert.match(jsonLdPt, /Centelha 3/);

  const jsonLdEn = buildOrganizationJsonLd("en");
  const serialized = JSON.stringify(jsonLdEn);
  assert.match(serialized, /PARTIDINHA INOVA SIMPLES \(I\.S\.\)/);
  assert.match(serialized, /70\.510\.144\/0001-73/);
  assert.match(serialized, /https:\/\/www\.instagram\.com\/partidinhaapp/);
  assert.match(serialized, /SoftwareApplication/);
  assert.match(serialized, /Kennedy Santos/);
  assert.match(serialized, /Alexandre Moraes/);
  assert.match(serialized, /Centelha 3/);
  assert.doesNotMatch(serialized, /\bweb\b/i);
  assert.doesNotMatch(serialized, /Torres|Matos/);
});
