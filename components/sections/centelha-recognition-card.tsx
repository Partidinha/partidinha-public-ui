"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Award } from "lucide-react";
import posthog from "posthog-js";
import { withLang, type Lang } from "@/lib/lang";
import { getDictionary } from "@/lib/i18n";

export interface CentelhaRecognitionCardProps {
  lang?: Lang;
  variant?: "full" | "strip";
}

function OfficialLogosBento({
  eyebrow,
  logos,
  tone = "on-dark",
}: {
  eyebrow: string;
  logos: {
    centelhaAlt: string;
    faptGovToAlt: string;
    finepAlt: string;
    mctiGovBrAlt: string;
  };
  tone?: "on-dark" | "on-light";
}) {
  return (
    <div
      className={`rounded-2xl p-4 sm:p-5 ${
        tone === "on-dark"
          ? "text-slate-900 border border-sky-200/90 shadow-xl"
          : "text-slate-900 border border-sky-200/90 shadow-sm"
      }`}
    >
      <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-white text-center mb-3.5">
        {eyebrow}
      </p>

      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
        {/* Program: Centelha */}
        <div className="rounded-xl bg-slate-50/90 border border-slate-200/80 px-3 py-3 flex items-center justify-center min-h-[64px]">
          <Image
            src="/images/centelha/logo-centelha.png"
            alt={logos.centelhaAlt}
            width={645}
            height={258}
            className="h-8 sm:h-10 w-auto max-w-full object-contain"
          />
        </div>

        {/* Federal Innovation Agency: Finep */}
        <div className="rounded-xl bg-slate-50/90 border border-slate-200/80 px-3 py-3 flex items-center justify-center min-h-[64px]">
          <Image
            src="/images/centelha/logo-finep.png"
            alt={logos.finepAlt}
            width={488}
            height={225}
            className="h-8 sm:h-9 w-auto max-w-full object-contain"
          />
        </div>

        {/* State Execution: FAPT + Governo do Tocantins */}
        <div className="col-span-2 rounded-xl bg-slate-50/90 border border-slate-200/80 px-4 py-3 flex items-center justify-center min-h-[64px]">
          <Image
            src="/images/centelha/logos-fapt-govto.png"
            alt={logos.faptGovToAlt}
            width={2050}
            height={360}
            className="h-9 sm:h-11 w-auto max-w-full object-contain"
          />
        </div>

        {/* Federal Ministry & Government: MCTI + Governo do Brasil */}
        <div className="col-span-2 rounded-xl bg-slate-50/90 border border-slate-200/80 px-4 py-3 flex items-center justify-center min-h-[64px]">
          <Image
            src="/images/centelha/logo-mcti-govbr.png"
            alt={logos.mctiGovBrAlt}
            width={1200}
            height={298}
            className="h-9 sm:h-11 w-auto max-w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}

export const CentelhaRecognitionCard: React.FC<CentelhaRecognitionCardProps> = ({
  lang = "pt",
  variant = "full",
}) => {
  const dict = getDictionary(lang);

  if (variant === "strip") {
    const strip = dict.centelhaStrip;
    const aboutHref = withLang("/sobre#reconhecimento", lang);

    return (
      <section
        aria-labelledby="home-centelha-title"
        className="py-12 sm:py-16 bg-[#F8FAFC] bg-grid-pattern-light border-b border-sky-100 relative"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="focused-grid-card-light p-6 sm:p-8 lg:p-9 gsap-reveal">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              <div className="lg:col-span-7 space-y-3.5 text-left">
                <div className="inline-flex items-center gap-2 rounded-full bg-sky-100 border border-sky-200 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-800">
                  <Award aria-hidden="true" className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                  <span>{strip.badge}</span>
                </div>

                <h2
                  id="home-centelha-title"
                  className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight leading-tight"
                >
                  {strip.title}
                </h2>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                  {strip.description}
                </p>

                <div className="pt-1">
                  <Link
                    href={aboutHref}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-sky-700 hover:text-sky-600 transition group"
                    onClick={() =>
                      posthog.capture("centelha_strip_about_clicked", {
                        cta_label: strip.ctaLabel,
                        cta_href: aboutHref,
                        lang,
                      })
                    }
                  >
                    <span>{strip.ctaLabel}</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <OfficialLogosBento
                  eyebrow={strip.logosLabel}
                  logos={strip.logos}
                  tone="on-light"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const centelha = dict.about.centelha;

  return (
    <div
      id="reconhecimento"
      className="rounded-3xl bg-gradient-to-br from-[#1E4A6B]/55 via-[#0F2538]/90 to-[#0B1926] border border-sky-400/35 p-6 sm:p-8 lg:p-9 shadow-2xl gsap-reveal"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
        {/* Left: Passabot-inspired credibility block (icon + direct headline + bold institutions) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-sky-500/15 border border-sky-400/35 text-sky-300 flex items-center justify-center shrink-0 shadow-inner">
              <Award aria-hidden="true" className="w-5 h-5" />
            </div>
            <span className="inline-flex items-center rounded-full bg-sky-500/15 border border-sky-400/30 px-3.5 py-1 text-xs font-mono font-bold uppercase tracking-wider text-sky-300">
              {centelha.badge}
            </span>
          </div>

          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight leading-snug">
            {centelha.title}
          </h3>

          <div className="space-y-3 text-sm sm:text-base text-slate-200/95 leading-relaxed">
            <p>{centelha.paragraph1}</p>
            <p>{centelha.paragraph2}</p>
          </div>

          <div className="pt-1">
            <a
              href={centelha.officialLinkHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-sky-300 hover:text-white underline underline-offset-4 transition"
              onClick={() =>
                posthog.capture("about_centelha_official_clicked", {
                  href: centelha.officialLinkHref,
                  lang,
                })
              }
            >
              <span>{centelha.officialLinkLabel}</span>
              <ArrowUpRight aria-hidden="true" className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>

        {/* Right: Crisp white card showcasing the official program & government agency logos */}
        <div className="lg:col-span-5">
          <OfficialLogosBento
            eyebrow={centelha.cardEyebrow}
            logos={centelha.logos}
            tone="on-dark"
          />
        </div>
      </div>
    </div>
  );
};
