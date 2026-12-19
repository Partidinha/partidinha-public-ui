import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getDictionary } from "./dictionary.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "../..");

function collectShape(obj, prefix = "") {
  if (Array.isArray(obj)) {
    return [
      `${prefix}[len=${obj.length}]`,
      ...obj.flatMap((item, idx) => collectShape(item, `${prefix}[${idx}]`)),
    ];
  }
  if (obj && typeof obj === "object") {
    return Object.keys(obj)
      .sort()
      .flatMap((key) => {
        const path = prefix ? `${prefix}.${key}` : key;
        return [path, ...collectShape(obj[key], path)];
      });
  }
  return [`${prefix}:${typeof obj}`];
}

test("pt and en dictionaries have identical structure and non-empty strings", () => {
  const pt = getDictionary("pt");
  const en = getDictionary("en");

  assert.deepEqual(collectShape(pt), collectShape(en));
  assert.notEqual(pt.hero.subtitle, en.hero.subtitle);
  assert.notEqual(pt.about.hero.title, en.about.hero.title);
});

test("features dictionary defines 3 editorial pillars with WhatsApp list, debtor reminders/blocking, and play video highlights without camera jargon", () => {
  for (const lang of ["pt", "en"]) {
    const features = getDictionary(lang).features;
    assert.equal(features.pillars.length, 3);
    assert.equal(features.mockups.gameday.playerClips.length, 3);
    assert.doesNotMatch(
      JSON.stringify(features),
      /c[âa]mera|camera|worker|ffmpeg|upload/i
    );
  }
  assert.match(
    getDictionary("pt").features.pillars[0].title,
    /Sua lista do jogo segue no WhatsApp/i
  );
});

test("about dictionary removes architecture section, uses concise copy, 2-word names, senior engineer titles, and no fullstack on Kavalerski", () => {
  for (const lang of ["pt", "en"]) {
    const dict = getDictionary(lang);

    // Architecture section and duplicate home feature screenshots completely removed
    assert.equal("architectureTitle" in dict.about.product, false);
    assert.equal("pillars" in dict.about.product, false);
    assert.equal("screenshots" in dict.about.product, false);

    // Centelha 3 recognition block present on About and Home strip
    assert.ok(dict.about.centelha, `missing about.centelha in ${lang}`);
    assert.match(dict.about.centelha.title, /Centelha 3/);
    assert.match(JSON.stringify(dict.about.centelha), /FAPT/);
    assert.match(JSON.stringify(dict.about.centelha), /Finep/);
    assert.match(JSON.stringify(dict.about.centelha), /MCTI/);
    assert.ok(dict.centelhaStrip, `missing centelhaStrip in ${lang}`);
    assert.match(JSON.stringify(dict.centelhaStrip), /Centelha 3/);

    // Preserved sections requested by founder
    if (lang === "pt") {
      assert.equal(
        dict.about.business.title,
        "O que fazemos e para quem construímos"
      );
      assert.equal(
        dict.about.product.stageBadge,
        "Estágio Atual: Em Produção · Beta Público Ativo"
      );
      assert.match(dict.about.hero.title, /rede social dos atletas de final de semana/i);
      assert.match(dict.about.hero.subtitle, /mobile/i);
    }

    // No "software próprio" in hero positioning and ZERO "web" in about, hero, or cta
    assert.doesNotMatch(JSON.stringify(dict.about.hero), /software pr[óo]prio|proprietary software|proprietary saas/i);
    assert.doesNotMatch(JSON.stringify(dict.about), /\bweb\b/i);
    assert.doesNotMatch(JSON.stringify(dict.meta.aboutDescription), /\bweb\b/i);
    assert.doesNotMatch(dict.hero.webAppPrompt, /\bweb\b/i);
    assert.doesNotMatch(dict.hero.webAppCta, /\bweb\b/i);
    assert.doesNotMatch(dict.cta.webAppCta, /\bweb\b/i);

    // Concise copy length guards
    assert.ok(
      dict.about.hero.subtitle.length <= 190,
      `hero.subtitle too verbose (${dict.about.hero.subtitle.length})`
    );
    assert.ok(
      dict.about.product.stageDescription.length <= 220,
      `stageDescription too verbose (${dict.about.product.stageDescription.length})`
    );
    for (const card of dict.about.business.cards) {
      assert.ok(
        card.description.length <= 200,
        `business card too verbose (${card.description.length}): ${card.title}`
      );
    }

    const founders = dict.about.team.founders;
    assert.equal(founders.length, 3);
    assert.deepEqual(
      founders.map((f) => f.name),
      ["Kennedy Santos", "Alexandre Kavalerski", "Alexandre Moraes"]
    );
    assert.deepEqual(
      founders.map((f) => f.roleBadge),
      ["Co-founder", "Founder", "Co-founder"]
    );
    assert.deepEqual(
      founders.map((f) => f.linkedin),
      [
        "https://www.linkedin.com/in/qnedy",
        "https://www.linkedin.com/in/alexandrekavalerski",
        "https://www.linkedin.com/in/alexandremt",
      ]
    );

    const seniorRegex =
      lang === "pt"
        ? /Engenheiro de Software Sênior/
        : /Senior Software Engineer/;

    for (const f of founders) {
      assert.ok(f.focus.length <= 28, `Founder focus too long: ${f.focus}`);
      assert.ok(f.bio.length <= 175, `Founder bio too verbose (${f.bio.length}): ${f.bio}`);
      assert.match(f.bio, seniorRegex);
    }

    // No "fullstack" for Alexandre Kavalerski
    assert.doesNotMatch(founders[1].bio, /full[\s-]?stack/i);

    const serializedAbout = JSON.stringify(dict.about);
    assert.doesNotMatch(serializedAbout, /Torres|Matos/);
    assert.match(serializedAbout, /PARTIDINHA INOVA SIMPLES \(I\.S\.\)/);
    assert.match(serializedAbout, /70\.510\.144\/0001-73/);
    assert.match(serializedAbout, /partidinhaapp/);
    assert.match(serializedAbout, /SaaS/);
  }
});

test("pt dictionary always uses masculine article ('o Partidinha', never 'a/da/na Partidinha')", () => {
  const serializedPt = JSON.stringify(getDictionary("pt"));
  assert.doesNotMatch(
    serializedPt,
    /\b(a|da|na|à|pela)\s+Partidinha(?!\s+INOVA)/i
  );
});

test("about dictionary contains ZERO real traction numbers, extra members, or personal PII", () => {
  const forbiddenPatterns = [
    /\b268\b/i,
    /\b12\s*(grupos|groups)\b/i,
    /143[.,]6/i,
    /239[.,]4/i,
    /47[.,]88/i,
    /500\s*(mil|k|,000)/i,
    /15\s*(milh|million)/i,
    /\bDeni\b/i,
    /\bSamuel\b/i,
    /014\.994/,
    /052\.761/,
    /053\.678/,
    /ARSO\s*151/i,
    /gmail\.com/i,
    /99939/,
    /98437/,
  ];

  for (const lang of ["pt", "en"]) {
    const serializedAbout = JSON.stringify(getDictionary(lang).about);
    for (const pattern of forbiddenPatterns) {
      assert.doesNotMatch(
        serializedAbout,
        pattern,
        `Forbidden pattern ${pattern} matched in ${lang} about dictionary`
      );
    }
  }
});

test("footer and legal dictionaries include legal name, CNPJ, and Instagram in both languages", () => {
  for (const lang of ["pt", "en"]) {
    const dict = getDictionary(lang);
    for (const section of [dict.footer, dict.legal.privacy, dict.legal.terms]) {
      const text = JSON.stringify(section);
      assert.match(text, /PARTIDINHA INOVA SIMPLES \(I\.S\.\)/);
      assert.match(text, /70\.510\.144\/0001-73/);
    }
  }
});

test("public/llms.txt and public/llms-full.txt use masculine 'o Partidinha', 2-word senior founder bios without fullstack, and zero forbidden numbers", () => {
  for (const relPath of ["public/llms.txt", "public/llms-full.txt"]) {
    const content = fs.readFileSync(path.join(repoRoot, relPath), "utf8");
    assert.match(content, /PARTIDINHA INOVA SIMPLES \(I\.S\.\)/);
    assert.match(content, /70\.510\.144\/0001-73/);
    assert.match(content, /https:\/\/www\.instagram\.com\/partidinhaapp/);
    assert.match(content, /https:\/\/partidinha\.com\/sobre\?lang=en/);
    assert.match(content, /Kennedy Santos\b/);
    assert.match(content, /Alexandre Kavalerski\b/);
    assert.match(content, /Alexandre Moraes\b/);
    assert.match(content, /Alexandre Kavalerski[^\n]*\bFounder\b/);
    assert.match(content, /Kennedy Santos[^\n]*\bCo-founder\b/);
    assert.match(content, /Alexandre Moraes[^\n]*\bCo-founder\b/);
    assert.match(content, /Centelha 3/);
    assert.match(content, /Finep/);
    assert.match(content, /FAPT/);
    assert.doesNotMatch(content, /\bweb\b/i);
    assert.doesNotMatch(content, /Torres|Matos/);
    assert.doesNotMatch(content, /full[\s-]?stack/i);
    assert.doesNotMatch(content, /\b(a|da|na|à|pela)\s+Partidinha(?!\s+INOVA)/i);
    assert.doesNotMatch(content, /\b268\b/);
    assert.doesNotMatch(content, /\b12\s*(grupos|groups)\b/i);
    assert.doesNotMatch(content, /\bDeni\b|\bSamuel\b/);
  }
});

test("public/docs.json and public/ai-index.json do not leak internal /superpowers/ specs or plans", () => {
  for (const relPath of ["public/docs.json", "public/ai-index.json"]) {
    const content = fs.readFileSync(path.join(repoRoot, relPath), "utf8");
    assert.doesNotMatch(content, /superpowers/i);
  }
});
