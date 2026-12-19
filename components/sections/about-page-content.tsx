"use client";

import React from "react";
import Image from "next/image";
import {
  AlertCircle,
  ArrowUpRight,
  Building2,
  Layers,
  Mail,
  Users,
} from "lucide-react";
import posthog from "posthog-js";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HtmlLangSync } from "@/components/layout/html-lang-sync";
import { ScrollAnimations } from "@/components/animations/scroll-animations";
import NoiseDarkBlueGradientWithSquares from "@/components/ui/noise-dark-blue-gradient-with-squares";
import { FloatingDotsCtaLink } from "@/components/ui/floating-dots-cta";
import { CentelhaRecognitionCard } from "@/components/sections/centelha-recognition-card";
import {
  COMPANY_EMAIL,
  COMPANY_INSTAGRAM_URL,
  type Lang,
} from "@/lib/lang";
import { getDictionary } from "@/lib/i18n";

import FoundersPhoto from "@/app/founders-team.jpg";

const BUSINESS_ICONS = [AlertCircle, Users, Layers];

function LinkedInIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
    </svg>
  );
}

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export const AboutPageContent: React.FC<{ lang?: Lang }> = ({
  lang = "pt",
}) => {
  const dict = getDictionary(lang);
  const about = dict.about;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <HtmlLangSync htmlLang={dict.htmlLang} />
      <ScrollAnimations />

      <main className="flex-1">
        {/* 1. HERO & CORPORATE IDENTITY */}
        <section
          aria-labelledby="about-hero-title"
          className="relative pt-4 pb-14 lg:pt-6 lg:pb-20 overflow-hidden bg-[#0B1926] text-white border-b border-sky-950"
        >
          <NoiseDarkBlueGradientWithSquares className="absolute inset-0 z-0 bg-transparent" />
          <div
            aria-hidden="true"
            className="hero-light-ray-navy relative z-10 pointer-events-none"
          />

          <Navbar lang={lang} currentPath="/sobre" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-8 lg:pt-12 space-y-10">
            <div className="max-w-3xl space-y-5">
              <div className="billow-glass-pill-navy inline-flex items-center gap-2 px-4 py-1.5 text-sky-300 text-xs font-semibold tracking-wide shadow-xs">
                <Building2 aria-hidden="true" className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span>{about.hero.badge}</span>
              </div>

              <h1
                id="about-hero-title"
                className="font-display text-3xl sm:text-5xl font-semibold text-white tracking-tight leading-[1.08]"
              >
                {about.hero.title}
              </h1>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                {about.hero.subtitle}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                <FloatingDotsCtaLink
                  href={about.hero.primaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-sky-500 via-sky-600 to-cyan-600 hover:brightness-110 text-white font-extrabold px-7 py-3.5 rounded-full shadow-cta-glow transition hover:-translate-y-0.5 active:scale-95 text-center inline-flex items-center justify-center gap-2 text-sm sm:text-base whitespace-nowrap"
                  onClick={() =>
                    posthog.capture("about_cta_clicked", {
                      cta_label: about.hero.primaryCta,
                      cta_href: about.hero.primaryHref,
                      location: "about_hero",
                      lang,
                    })
                  }
                >
                  {about.hero.primaryCta}
                </FloatingDotsCtaLink>

                <a
                  href={about.hero.secondaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="billow-glass-pill-navy cta-secondary font-semibold px-7 py-3.5 rounded-full transition hover:-translate-y-0.5 active:scale-95 text-center inline-flex items-center justify-center gap-2 text-sm sm:text-base whitespace-nowrap"
                  onClick={() =>
                    posthog.capture("about_cta_clicked", {
                      cta_label: about.hero.secondaryCta,
                      cta_href: about.hero.secondaryHref,
                      location: "about_hero",
                      lang,
                    })
                  }
                >
                  <span>{about.hero.secondaryCta}</span>
                  <ArrowUpRight aria-hidden="true" className="w-4 h-4 opacity-80 shrink-0" />
                </a>
              </div>
            </div>

            {/* Corporate & Legal Identification Card */}
            <div className="rounded-3xl bg-gradient-to-br from-[#1E4A6B]/45 to-[#0B1926]/90 border border-sky-400/30 backdrop-blur-xl p-5 sm:p-7 shadow-2xl">
              <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-sky-300 mb-4">
                {about.hero.factsTitle}
              </h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {about.hero.facts.map((fact, idx) => {
                  const isInstagram =
                    "href" in fact && fact.href === COMPANY_INSTAGRAM_URL;
                  return (
                    <div
                      key={idx}
                      className="rounded-2xl bg-slate-950/55 border border-sky-400/15 px-4 py-3"
                    >
                      <dt className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                        {fact.label}
                      </dt>
                      <dd className="mt-1.5 text-sm font-semibold text-white">
                        {"href" in fact && fact.href ? (
                          <a
                            href={fact.href}
                            target={
                              fact.href.startsWith("http") ? "_blank" : undefined
                            }
                            rel={
                              fact.href.startsWith("http")
                                ? "noopener noreferrer"
                                : undefined
                            }
                            className="inline-flex items-center gap-1.5 whitespace-nowrap text-sky-300 hover:text-sky-200 transition"
                          >
                            {isInstagram ? (
                              <InstagramIcon className="w-4 h-4 shrink-0 block" />
                            ) : null}
                            <span className="leading-none underline underline-offset-4">
                              {fact.value}
                            </span>
                          </a>
                        ) : (
                          fact.value
                        )}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          </div>
        </section>

        {/* 2. BUSINESS DESCRIPTION */}
        <section
          id="business"
          aria-labelledby="about-business-title"
          className="py-14 sm:py-20 bg-white bg-grid-pattern-light border-b border-sky-100 relative"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-3 mb-10 gsap-reveal">
              <span className="inline-flex items-center rounded-full bg-sky-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-700 border border-sky-200">
                {about.business.badge}
              </span>
              <h2
                id="about-business-title"
                className="font-display text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight"
              >
                {about.business.title}
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                {about.business.lead}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {about.business.cards.map((card, idx) => {
                const Icon = BUSINESS_ICONS[idx] || Layers;
                return (
                  <article
                    key={idx}
                    className="billow-glass-card-light p-6 sm:p-7 flex flex-col justify-between gsap-reveal"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-700 bg-sky-100/90 px-3 py-1 rounded-full border border-sky-200">
                          {card.eyebrow}
                        </span>
                        <div className="w-9 h-9 rounded-xl bg-sky-50 border border-sky-200/80 text-sky-600 flex items-center justify-center shrink-0">
                          <Icon aria-hidden="true" className="w-4 h-4" />
                        </div>
                      </div>
                      <h3 className="font-display text-xl font-bold text-slate-900 tracking-tight">
                        {card.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. STAGE & INSTITUTIONAL RECOGNITION (CENTELHA 3) */}
        <section
          id="product"
          aria-labelledby="about-product-title"
          className="py-14 sm:py-20 bg-[#0B1926] text-white border-b border-sky-950 relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] bg-sky-500/15 blur-[130px] rounded-full pointer-events-none"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-7">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3 gsap-reveal">
                <span className="bg-sky-500/20 text-sky-300 border border-sky-400/30 px-4 py-1 text-xs font-bold uppercase tracking-wider inline-block rounded-full">
                  {about.product.badge}
                </span>
                <h2
                  id="about-product-title"
                  className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight"
                >
                  {about.product.title}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={about.product.liveLinks.botHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs sm:text-sm px-5 py-2.5 transition shadow-cta-glow"
                  onClick={() =>
                    posthog.capture("about_cta_clicked", {
                      cta_label: about.product.liveLinks.botLabel,
                      cta_href: about.product.liveLinks.botHref,
                      location: "about_stage",
                      lang,
                    })
                  }
                >
                  <span>{about.product.liveLinks.botLabel}</span>
                  <ArrowUpRight aria-hidden="true" className="w-4 h-4 shrink-0" />
                </a>
                <a
                  href={about.product.liveLinks.appHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-slate-900 hover:bg-slate-800 text-sky-300 border border-sky-400/35 font-semibold text-xs sm:text-sm px-5 py-2.5 transition"
                  onClick={() =>
                    posthog.capture("about_cta_clicked", {
                      cta_label: about.product.liveLinks.appLabel,
                      cta_href: about.product.liveLinks.appHref,
                      location: "about_stage",
                      lang,
                    })
                  }
                >
                  <span>{about.product.liveLinks.appLabel}</span>
                  <ArrowUpRight aria-hidden="true" className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </div>

            {/* Development Stage Callout */}
            <div className="rounded-3xl bg-gradient-to-r from-emerald-950/60 via-[#1E4A6B]/45 to-[#0B1926]/90 border border-emerald-400/35 p-5 sm:p-7 shadow-xl gsap-reveal">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 border border-emerald-400/35 px-3.5 py-1 text-xs font-mono font-bold text-emerald-300 mb-2.5">
                <span className="relative flex w-2 h-2 shrink-0">
                  <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75" />
                  <span className="relative w-2 h-2 rounded-full bg-emerald-400" />
                </span>
                <span>{about.product.stageBadge}</span>
              </div>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-3xl">
                {about.product.stageDescription}
              </p>
            </div>

            {/* Institutional Recognition: Centelha 3 Tocantins + Official Partner Logos */}
            <CentelhaRecognitionCard lang={lang} variant="full" />
          </div>
        </section>

        {/* 4. TEAM INFORMATION (FOUNDERS) */}
        <section
          id="team"
          aria-labelledby="about-team-title"
          className="py-14 sm:py-20 bg-[#F8FAFC] bg-grid-pattern-light border-b border-sky-100 relative"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-3 gsap-reveal">
              <span className="inline-flex items-center rounded-full bg-sky-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-700 border border-sky-200">
                {about.team.badge}
              </span>
              <h2
                id="about-team-title"
                className="font-display text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight"
              >
                {about.team.title}
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                {about.team.subtitle}
              </p>
            </div>

            {/* Jersey Presentation Portrait of the 3 Co-Founders */}
            <figure className="max-w-5xl mx-auto focused-grid-card-light p-3 sm:p-4 overflow-hidden gsap-reveal">
              <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-[#0B1926] border border-sky-400/30 shadow-xl">
                <Image
                  src={FoundersPhoto}
                  alt={about.team.photoAlt}
                  fill
                  sizes="(min-width: 1024px) 960px, 100vw"
                  className="object-cover object-center"
                  quality={100}
                />
              </div>
              <figcaption className="pt-3 pb-0.5 text-center text-xs sm:text-sm font-medium text-slate-600">
                {about.team.photoCaption}
              </figcaption>
            </figure>

            {/* 3 Founder Cards (Left -> Center -> Right matching photo) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-6xl mx-auto">
              {about.team.founders.map((founder) => (
                <article
                  key={founder.name}
                  className="billow-glass-card-light p-6 flex flex-col justify-between space-y-5 gsap-reveal"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full whitespace-nowrap ${
                          founder.roleBadge === "Founder"
                            ? "bg-gradient-to-r from-sky-600 to-cyan-600 text-white shadow-xs"
                            : "bg-[#0B1926] text-sky-300"
                        }`}
                      >
                        {founder.roleBadge}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider bg-sky-100 text-sky-800 border border-sky-200 px-2.5 py-1 rounded-full whitespace-nowrap">
                        {founder.focus}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-slate-900 pt-0.5">
                      {founder.name}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {founder.bio}
                    </p>
                  </div>

                  <div className="pt-3.5 border-t border-sky-100">
                    <a
                      href={founder.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs font-bold text-sky-700 hover:text-sky-600 transition"
                      onClick={() =>
                        posthog.capture("founder_linkedin_clicked", {
                          founder_name: founder.name,
                          linkedin_url: founder.linkedin,
                          lang,
                        })
                      }
                    >
                      <LinkedInIcon className="w-4 h-4 shrink-0 block" />
                      <span className="leading-none">{about.team.linkedinCta}</span>
                      <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. INSTITUTIONAL CONTACT */}
        <section
          aria-labelledby="about-contact-title"
          className="py-14 sm:py-16 bg-[#0B1926] text-white relative overflow-hidden"
        >
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5 relative z-10">
            <span className="bg-sky-500/20 text-sky-300 border border-sky-400/30 px-4 py-1 text-xs font-bold uppercase tracking-wider inline-block rounded-full">
              {about.contact.badge}
            </span>
            <h2
              id="about-contact-title"
              className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight"
            >
              {about.contact.title}
            </h2>
            <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
              {about.contact.subtitle}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-1">
              <a
                href={`mailto:${COMPANY_EMAIL}`}
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm px-6 py-3 transition shadow-cta-glow leading-none"
              >
                <Mail aria-hidden="true" className="w-4 h-4 shrink-0 block" />
                <span className="leading-none">{about.contact.emailCta}</span>
              </a>
              <a
                href={COMPANY_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-full bg-slate-900 hover:bg-slate-800 text-sky-300 border border-sky-400/35 font-semibold text-sm px-6 py-3 transition leading-none"
              >
                <InstagramIcon className="w-4 h-4 shrink-0 block" />
                <span className="leading-none">{about.contact.instagramCta}</span>
                <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5 shrink-0 block" />
              </a>
            </div>

            <p className="pt-3 text-xs font-mono text-slate-400">
              {about.contact.legalSummary}
            </p>
          </div>
        </section>
      </main>

      <Footer lang={lang} currentPath="/sobre" />
    </div>
  );
};
