"use client";

import React from "react";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import posthog from "posthog-js";
import { Navbar } from "@/components/layout/navbar";
import { FloatingDotsCtaLink } from "@/components/ui/floating-dots-cta";
import { BOT_START_PATH, WEB_APP_URL, type Lang } from "@/lib/lang";
import { getDictionary } from "@/lib/i18n";
import heroimg from "@/app/hero.webp";
import rankBlock from "@/app/rank-block.webp";
import checkinBlock from "@/app/checkin-block.webp";
import paymentsBlock from "@/app/payments-block.webp";
import { WhatsAppStatusBlock } from "@/components/widgets/whatsapp-status-block";
import NoiseDarkBlueGradientWithSquares from "@/components/ui/noise-dark-blue-gradient-with-squares";

export interface HeroSectionProps {
  selectedHeadlineKey: string;
  lang?: Lang;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  selectedHeadlineKey,
  lang = "pt",
}) => {
  const copy = getDictionary(lang).hero;
  const headlines = copy.headlines as Record<string, string>;
  const titleHtml = headlines[selectedHeadlineKey] || copy.headlines.A;

  return (
    <section
      aria-labelledby="hero-headline"
      className="relative pt-4 pb-12 lg:pt-6 lg:pb-16 overflow-hidden bg-[#0B1926] text-white border-b border-sky-950"
    >
      <NoiseDarkBlueGradientWithSquares className="absolute inset-0 z-0 bg-transparent" />
      <div
        id="hero-light-beam"
        aria-hidden="true"
        className="hero-light-ray-navy relative z-10 pointer-events-none"
      />

      <Navbar lang={lang} currentPath="/" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left hero-reveal-text pb-16 lg:pb-28 pt-20 lg:pt-24">
            <div className="billow-glass-pill-navy inline-flex items-center gap-2 px-4 py-1.5 text-sky-300 text-xs font-semibold tracking-wide shadow-xs">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-green-400 animate-ping"
              />
              <span>
                {"  "}
                {copy.badge}
              </span>
            </div>

            <h1
              id="hero-headline"
              className="headline-title text-4xl sm:text-6xl lg:text-7xl font-display text-white tracking-tight leading-[1.05]"
              dangerouslySetInnerHTML={{ __html: titleHtml }}
            />

            <p className="text-base sm:text-lg text-slate-200 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {copy.subtitle}
            </p>

            <div className="pt-2 space-y-3">
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <FloatingDotsCtaLink
                  href={BOT_START_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto bg-gradient-to-r from-sky-500 via-sky-600 to-cyan-600 hover:brightness-110 text-white font-extrabold px-9 py-4 rounded-full shadow-cta-glow transition hover:-translate-y-0.5 active:scale-95 text-center flex items-center justify-center gap-2 text-base"
                  onClick={() =>
                    posthog.capture("hero_primary_cta_clicked", {
                      cta_label: copy.primaryCta,
                      cta_href: BOT_START_PATH,
                      destination: "whatsapp",
                      lang,
                    })
                  }
                >
                  {copy.primaryCta}
                </FloatingDotsCtaLink>
                <a
                  href="#como-funciona"
                  className="w-full sm:w-auto billow-glass-pill-navy cta-secondary font-semibold px-7 py-4 rounded-full transition hover:-translate-y-0.5 active:scale-95 text-center flex items-center justify-center gap-2 text-base"
                  onClick={() =>
                    posthog.capture("hero_secondary_cta_clicked", {
                      cta_label: copy.secondaryCta,
                      cta_href: "#como-funciona",
                      lang,
                    })
                  }
                >
                  <span>{copy.secondaryCta}</span>
                  <ArrowDown aria-hidden="true" className="w-4 h-4 opacity-80" />
                </a>
              </div>
              <p className="text-xs text-slate-400 text-center lg:text-left">
                {copy.webAppPrompt}{" "}
                <a
                  href={WEB_APP_URL}
                  className="text-sky-300 hover:text-sky-200 underline underline-offset-4 font-medium transition"
                  onClick={() =>
                    posthog.capture("hero_webapp_cta_clicked", {
                      cta_label: copy.webAppCta,
                      cta_href: WEB_APP_URL,
                      destination: "web_app",
                      lang,
                    })
                  }
                >
                  {copy.webAppCta} <span aria-hidden="true">→</span>
                </a>
              </p>
            </div>
          </div>

          {/* Right Column: Hero Image Mockup */}
          <div className="lg:col-span-5 relative hero-reveal-card min-h-[450px] sm:min-h-[580px] lg:min-h-[680px] xl:min-h-[740px]">
            <div
              aria-hidden="true"
              className="absolute -bottom-10 -left-[200px] sm:-left-[330px] lg:-left-[395px] xl:-left-[415px] w-[770px] sm:w-[980px] lg:w-[1280px] xl:w-[1380px] max-w-none h-64 sm:h-80 bg-gradient-to-t from-sky-400/50 via-cyan-400/20 to-transparent blur-3xl z-10 pointer-events-none"
            />

            <Image
              src={heroimg}
              alt={copy.heroImageAlt}
              sizes="(min-width: 1280px) 1160px, (min-width: 1024px) 1080px, (min-width: 640px) 880px, 650px"
              className="absolute -bottom-14 lg:-bottom-[104px] -left-[155px] sm:-left-[270px] lg:-left-[305px] max-[1439px]:xl:-left-[395px] xl:-left-[315px] w-[650px] sm:w-[880px] lg:w-[1080px] xl:w-[1160px] max-w-none h-auto object-contain drop-shadow-2xl z-30 pointer-events-none"
              quality={100}
              priority
            />

            <div
              aria-hidden="true"
              className="absolute -bottom-10 -left-[200px] sm:-left-[330px] lg:-left-[395px] xl:-left-[415px] w-[770px] sm:w-[980px] lg:w-[1280px] xl:w-[1380px] max-w-none h-44 sm:h-56 bg-gradient-to-t from-sky-400/40 via-cyan-400/15 to-transparent blur-2xl z-40 pointer-events-none mix-blend-screen"
            />

            <div
              aria-hidden="true"
              className="hero-float-item absolute bottom-[5%] right-[4%] lg:right-[-8%] max-[1439px]:xl:-ml-[80px] z-50"
              style={
                {
                  animationDelay: "0s",
                  animationDuration: "6s",
                  "--float-rotate": "7deg",
                  "--reveal-delay": "0.75s",
                } as React.CSSProperties
              }
            >
              <div className="hero-float-glass-frame">
                <Image
                  src={rankBlock}
                  alt=""
                  className="w-[100px] sm:w-[229px] h-auto"
                  quality={100}
                />
              </div>
            </div>
            <div
              aria-hidden="true"
              className="hero-float-item absolute bottom-[28%] left-[58%] lg:left-[80%] max-[1439px]:xl:-ml-[80px] w-max z-50"
              style={
                {
                  animationDelay: "0.6s",
                  animationDuration: "5.5s",
                  "--float-rotate": "7deg",
                  "--reveal-delay": "0.9s",
                } as React.CSSProperties
              }
            >
              <div className="hero-float-glass-frame">
                <Image
                  src={checkinBlock}
                  alt=""
                  className="w-[100px] sm:w-[231px] h-auto"
                  quality={100}
                />
              </div>
            </div>
            <div
              aria-hidden="true"
              className="hero-float-item absolute top-[24%] right-[0%] lg:right-[-23%] max-[1439px]:xl:-ml-[80px] z-50"
              style={
                {
                  animationDelay: "1.8s",
                  animationDuration: "6.5s",
                  "--float-rotate": "7deg",
                  "--reveal-delay": "1.05s",
                } as React.CSSProperties
              }
            >
              <div className="hero-float-glass-frame w-[95px] sm:w-[228px]">
                <WhatsAppStatusBlock lang={lang} />
              </div>
            </div>
            <div
              aria-hidden="true"
              className="hero-float-item absolute top-[14%] left-[4%] lg:-left-[4%] max-[1439px]:xl:-ml-[70px] z-50"
              style={
                {
                  animationDelay: "0.9s",
                  animationDuration: "5s",
                  "--float-rotate": "7deg",
                  "--float-rotate-y": "-9deg",
                  "--float-rotate-x": "2deg",
                  "--reveal-delay": "1.2s",
                } as React.CSSProperties
              }
            >
              <div className="hero-float-glass-frame">
                <Image
                  src={paymentsBlock}
                  alt=""
                  className="w-[95px] sm:w-[226px] h-auto"
                  quality={100}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
