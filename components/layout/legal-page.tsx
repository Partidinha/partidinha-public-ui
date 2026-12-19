import React from "react";
import Link from "next/link";
import Image from "next/image";
import Logo from "../../app/logo-icon.png";
import { Footer } from "@/components/layout/footer";
import { HtmlLangSync } from "@/components/layout/html-lang-sync";
import { withLang, type Lang } from "@/lib/lang";
import { getDictionary } from "@/lib/i18n";

interface LegalPageProps {
  title: string;
  updatedAt: string;
  updatedAtIso?: string;
  legalNotice?: string;
  lang?: Lang;
  currentPath?: string;
  children: React.ReactNode;
}

export const LegalPage: React.FC<LegalPageProps> = ({
  title,
  updatedAt,
  updatedAtIso = "2026-12-18",
  legalNotice,
  lang = "pt",
  currentPath = "/",
  children,
}) => {
  const dict = getDictionary(lang);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <HtmlLangSync htmlLang={dict.htmlLang} />
      <main className="flex-1 flex flex-col">
        <article aria-labelledby="legal-title" className="flex-1 flex flex-col">
          <header className="relative bg-[#0B1926] bg-grid-pattern-dark overflow-hidden">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-14">
              <div className="flex items-center justify-between gap-4 mb-10">
                <Link
                  href={withLang("/", lang)}
                  aria-label={dict.navbar.homeAriaLabel}
                  className="inline-flex items-center gap-3 group"
                >
                  <Image src={Logo} alt="" className="w-9 h-9" />
                  <span
                    className="font-bold text-lg text-white font-display"
                    style={{ letterSpacing: "0.03em" }}
                  >
                    Partidinha
                  </span>
                </Link>

                <div className="inline-flex items-center rounded-full bg-slate-900/80 border border-sky-400/25 p-0.5 text-[11px] font-mono font-bold">
                  <Link
                    href={withLang(currentPath, "pt")}
                    hrefLang="pt-BR"
                    aria-current={lang === "pt" ? "true" : undefined}
                    className={`px-2.5 py-1 rounded-full transition ${
                      lang === "pt"
                        ? "bg-sky-600 text-white"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    PT
                  </Link>
                  <Link
                    href={withLang(currentPath, "en")}
                    hrefLang="en"
                    aria-current={lang === "en" ? "true" : undefined}
                    className={`px-2.5 py-1 rounded-full transition ${
                      lang === "en"
                        ? "bg-sky-600 text-white"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    EN
                  </Link>
                </div>
              </div>

              <h1
                id="legal-title"
                className="font-display text-3xl sm:text-4xl font-bold text-white"
              >
                {title}
              </h1>
              <p className="mt-3 text-sm text-slate-400">
                {dict.legal.updatedLabel}{" "}
                <time dateTime={updatedAtIso}>{updatedAt}</time>
              </p>
            </div>
          </header>

          <div className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            {legalNotice ? (
              <div className="mb-8 rounded-2xl bg-sky-50 border border-sky-200 px-4 py-3 text-xs sm:text-sm text-sky-900">
                {legalNotice}
              </div>
            ) : null}

            <div
              className="
                text-slate-700 leading-relaxed space-y-6
                [&_h2]:font-display [&_h2]:text-xl [&_h2]:sm:text-2xl [&_h2]:font-bold [&_h2]:text-slate-900 [&_h2]:pt-6
                [&_h3]:text-base [&_h3]:font-bold [&_h3]:text-slate-900 [&_h3]:pt-2
                [&_p]:text-sm [&_p]:sm:text-base
                [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_ul]:text-sm [&_ul]:sm:text-base
                [&_a]:text-sky-600 [&_a]:font-semibold [&_a]:hover:underline
                [&_strong]:text-slate-900
              "
            >
              {children}
            </div>

            <div className="mt-14 pt-8 border-t border-slate-200">
              <Link
                href={withLang("/", lang)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 hover:text-sky-700 transition"
              >
                {dict.legal.backToSite}
              </Link>
            </div>
          </div>
        </article>
      </main>

      <Footer lang={lang} currentPath={currentPath} />
    </div>
  );
};
