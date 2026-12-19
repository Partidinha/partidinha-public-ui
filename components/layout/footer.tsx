"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import posthog from "posthog-js";
import {
  COMPANY_EMAIL,
  COMPANY_INSTAGRAM_URL,
  withLang,
  type Lang,
} from "@/lib/lang";
import { getDictionary } from "@/lib/i18n";
import Logo from "../../app/logo-icon.png";

export interface FooterProps {
  lang?: Lang;
  currentPath?: string;
}

export const Footer: React.FC<FooterProps> = ({
  lang = "pt",
  currentPath = "/",
}) => {
  const dict = getDictionary(lang).footer;
  const aboutHref = withLang("/sobre", lang);
  const privacyHref = withLang("/politica-de-privacidade", lang);
  const termsHref = withLang("/termos-de-uso", lang);
  const ptHref = withLang(currentPath, "pt");
  const enHref = withLang(currentPath, "en");

  return (
    <footer className="bg-[#0B1926] text-slate-400 border-t border-sky-950/80 py-10 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Row: Brand + Navigation + Instagram Pill + Language Toggle */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-5">
          <Link
            href={withLang("/", lang)}
            aria-label={dict.homeAriaLabel}
            className="flex items-center gap-3 group shrink-0"
          >
            <Image src={Logo} alt="" className="w-9 h-9 shrink-0" />
            <span
              className="font-bold text-xl text-white font-display whitespace-nowrap"
              style={{ letterSpacing: "0.03em" }}
            >
              Partidinha
            </span>
          </Link>

          <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-5 gap-y-3">
            <nav aria-label={dict.navAriaLabel}>
              <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-slate-300">
                <li>
                  <Link
                    href={aboutHref}
                    className="hover:text-sky-300 transition font-medium whitespace-nowrap"
                    onClick={() =>
                      posthog.capture("footer_link_clicked", {
                        link_label: dict.links.about,
                        link_href: aboutHref,
                        lang,
                      })
                    }
                  >
                    {dict.links.about}
                  </Link>
                </li>
                <li>
                  <Link
                    href={privacyHref}
                    className="hover:text-white transition whitespace-nowrap"
                    onClick={() =>
                      posthog.capture("footer_link_clicked", {
                        link_label: dict.links.privacy,
                        link_href: privacyHref,
                        lang,
                      })
                    }
                  >
                    {dict.links.privacy}
                  </Link>
                </li>
                <li>
                  <Link
                    href={termsHref}
                    className="hover:text-white transition whitespace-nowrap"
                    onClick={() =>
                      posthog.capture("footer_link_clicked", {
                        link_label: dict.links.terms,
                        link_href: termsHref,
                        lang,
                      })
                    }
                  >
                    {dict.links.terms}
                  </Link>
                </li>
                <li>
                  <a
                    href={`mailto:${COMPANY_EMAIL}`}
                    className="hover:text-white transition whitespace-nowrap"
                    onClick={() =>
                      posthog.capture("footer_link_clicked", {
                        link_label: dict.links.contact,
                        link_href: `mailto:${COMPANY_EMAIL}`,
                        lang,
                      })
                    }
                  >
                    {dict.links.contact}
                  </a>
                </li>
              </ul>
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <a
                href={COMPANY_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={dict.links.instagramAria}
                className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full bg-slate-900 border border-sky-400/25 px-3 py-1.5 text-sky-300 hover:text-white hover:border-sky-300/50 transition font-medium leading-none"
                onClick={() =>
                  posthog.capture("footer_link_clicked", {
                    link_label: "Instagram",
                    link_href: COMPANY_INSTAGRAM_URL,
                    lang,
                  })
                }
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-3.5 h-3.5 shrink-0 block"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
                <span className="leading-none">{dict.links.instagramLabel}</span>
              </a>

              <div className="inline-flex items-center shrink-0 rounded-full bg-slate-900 border border-sky-400/20 p-0.5 text-[11px] font-mono font-bold">
                <Link
                  href={ptHref}
                  hrefLang="pt-BR"
                  aria-current={lang === "pt" ? "true" : undefined}
                  className={`px-2.5 py-1 rounded-full transition leading-none ${
                    lang === "pt"
                      ? "bg-sky-600 text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  PT
                </Link>
                <Link
                  href={enHref}
                  hrefLang="en"
                  aria-current={lang === "en" ? "true" : undefined}
                  className={`px-2.5 py-1 rounded-full transition leading-none ${
                    lang === "en"
                      ? "bg-sky-600 text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  EN
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: Copyright + Legal Entity & CNPJ */}
        <div className="pt-5 border-t border-slate-800/80 flex flex-col lg:flex-row items-center justify-between gap-2 text-center lg:text-left">
          <p className="text-slate-400 font-normal font-sans text-xs">
            {dict.tagline}
          </p>
          <p className="text-slate-300/90 font-mono text-[11px] tracking-wide">
            {dict.legalLine}
          </p>
        </div>
      </div>
    </footer>
  );
};
