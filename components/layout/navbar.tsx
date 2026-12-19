"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import posthog from "posthog-js";
import { FloatingDotsCtaLink } from "@/components/ui/floating-dots-cta";
import { BOT_START_PATH, withLang, type Lang } from "@/lib/lang";
import { getDictionary } from "@/lib/i18n";
import Logo from "../../app/logo-icon.png";

const AnimatedNavLink: React.FC<{
  href: string;
  label: string;
  isActive?: boolean;
  isInternalRoute?: boolean;
  children: React.ReactNode;
}> = ({ href, label, isActive = false, isInternalRoute = false, children }) => {
  const inner = (
    <span className="flex flex-col transition-transform duration-300 ease-out group-hover:-translate-y-1/2">
      <span className={isActive ? "text-sky-300 font-bold" : "text-sky-200/80"}>
        {children}
      </span>
      <span className="text-white" aria-hidden="true">
        {children}
      </span>
    </span>
  );

  const handleClick = () =>
    posthog.capture("navbar_link_clicked", {
      link_label: label,
      link_href: href,
    });

  return (
    <li className="flex">
      {isInternalRoute ? (
        <Link
          href={href}
          aria-current={isActive ? "page" : undefined}
          className="group relative inline-block h-4 overflow-hidden"
          onClick={handleClick}
        >
          {inner}
        </Link>
      ) : (
        <a
          href={href}
          className="group relative inline-block h-4 overflow-hidden"
          onClick={handleClick}
        >
          {inner}
        </a>
      )}
    </li>
  );
};

export interface NavbarProps {
  lang?: Lang;
  currentPath?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang = "pt",
  currentPath = "/",
}) => {
  const dict = getDictionary(lang).navbar;
  const isHome = currentPath === "/";
  const anchorHref = (hash: string) =>
    isHome ? hash : withLang(`/${hash}`, lang);

  const ptHref = withLang(currentPath, "pt");
  const enHref = withLang(currentPath, "en");

  return (
    <header className="relative z-40 pt-4 px-4 sm:px-6 lg:px-8 mb-6">
      <div className="max-w-7xl mx-auto billow-glass-pill-navy px-4 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-3 shadow-cta-glow transition-colors duration-300 hover:border-sky-300/40">
        {/* Logo */}
        <Link
          href={withLang("/", lang)}
          aria-label={dict.homeAriaLabel}
          className="flex items-center gap-2 sm:gap-3 group min-w-0 shrink-0"
        >
          <Image src={Logo} alt="" className="w-9 h-9 sm:w-10 sm:h-10 shrink-0" />
          <span
            className="hidden min-[420px]:inline font-bold text-lg sm:text-xl text-white font-display whitespace-nowrap"
            style={{ letterSpacing: "0.03em" }}
          >
            Partidinha
          </span>
        </Link>

        {/* Desktop Links */}
        <nav
          aria-label={dict.navAriaLabel}
          className="hidden lg:block text-xs font-semibold uppercase tracking-wider"
        >
          <ul className="flex items-center gap-7">
            <AnimatedNavLink
              href={anchorHref("#como-funciona")}
              label={dict.links.howItWorks}
              isInternalRoute={!isHome}
            >
              {dict.links.howItWorks}
            </AnimatedNavLink>
            <AnimatedNavLink
              href={anchorHref("#features")}
              label={dict.links.features}
              isInternalRoute={!isHome}
            >
              {dict.links.features}
            </AnimatedNavLink>
            <AnimatedNavLink
              href={anchorHref("#depoimentos")}
              label={dict.links.testimonials}
              isInternalRoute={!isHome}
            >
              {dict.links.testimonials}
            </AnimatedNavLink>
            <AnimatedNavLink
              href={anchorHref("#planos")}
              label={dict.links.pricing}
              isInternalRoute={!isHome}
            >
              {dict.links.pricing}
            </AnimatedNavLink>
            <AnimatedNavLink
              href={anchorHref("#faq")}
              label={dict.links.faq}
              isInternalRoute={!isHome}
            >
              {dict.links.faq}
            </AnimatedNavLink>
          </ul>
        </nav>

        {/* Right Controls: Language Toggle + Primary CTA */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label={dict.langSwitcherAriaLabel}
            className="inline-flex items-center rounded-full bg-slate-900/70 border border-sky-400/25 p-0.5 text-[11px] font-mono font-bold"
          >
            <Link
              href={ptHref}
              hrefLang="pt-BR"
              aria-current={lang === "pt" ? "true" : undefined}
              className={`px-2 py-1 rounded-full transition ${
                lang === "pt"
                  ? "bg-sky-500 text-white shadow-xs"
                  : "text-slate-300 hover:text-white"
              }`}
              onClick={() =>
                posthog.capture("language_switched", {
                  from_lang: lang,
                  to_lang: "pt",
                  location: "navbar",
                })
              }
            >
              PT
            </Link>
            <Link
              href={enHref}
              hrefLang="en"
              aria-current={lang === "en" ? "true" : undefined}
              className={`px-2 py-1 rounded-full transition ${
                lang === "en"
                  ? "bg-sky-500 text-white shadow-xs"
                  : "text-slate-300 hover:text-white"
              }`}
              onClick={() =>
                posthog.capture("language_switched", {
                  from_lang: lang,
                  to_lang: "en",
                  location: "navbar",
                })
              }
            >
              EN
            </Link>
          </div>

          <FloatingDotsCtaLink
            href={BOT_START_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-sky-500 via-sky-600 to-cyan-600 hover:brightness-110 text-white font-bold text-xs px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full transition shadow-cta-glow hover:-translate-y-0.5 active:scale-95 flex items-center gap-1.5 whitespace-nowrap"
            onClick={() =>
              posthog.capture("navbar_cta_clicked", {
                cta_label: dict.cta,
                cta_href: BOT_START_PATH,
                cta_location: "navbar",
                destination: "whatsapp",
                lang,
              })
            }
          >
            {dict.cta}
          </FloatingDotsCtaLink>
        </div>
      </div>
    </header>
  );
};
