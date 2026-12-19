"use client";

import React from "react";
import { MessageSquare, ShieldCheck, Video } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { Lang } from "@/lib/lang";
import { getDictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import {
  GameDayVideosStage,
  PaymentsControlStage,
  WhatsAppListStage,
} from "@/components/sections/features-mockups";

const PILLAR_ICONS = [MessageSquare, ShieldCheck, Video] as const;

export const FeaturesSection: React.FC<{ lang?: Lang }> = ({ lang = "pt" }) => {
  const shouldReduceMotion = useReducedMotion();
  const copy = getDictionary(lang).features;

  const stages = [
    <WhatsAppListStage key="wa" copy={copy.mockups.whatsapp} />,
    <PaymentsControlStage key="pay" copy={copy.mockups.payments} />,
    <GameDayVideosStage key="game" copy={copy.mockups.gameday} />,
  ];

  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="relative py-20 sm:py-28 lg:py-32 bg-white border-b border-sky-100/80 overflow-hidden"
    >
      {/* Subtle top editorial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[340px] bg-radial from-sky-200/35 via-sky-100/10 to-transparent blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header — lean & direct (no filler subtitle) */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24 space-y-4 gsap-reveal">
          <span className="billow-glass-pill-light inline-flex items-center gap-2 px-4 py-1.5 text-xs font-bold uppercase tracking-wider">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-sky-500"
            />
            {copy.subtitle}
          </span>
          <h2
            id="features-title"
            className="headline-title text-3xl sm:text-5xl font-display text-slate-900 tracking-tight leading-[1.1]"
            dangerouslySetInnerHTML={{ __html: copy.titleHtml }}
          />
        </div>

        {/* 3 Alternating Editorial Pillars */}
        <div className="space-y-20 sm:space-y-28 lg:space-y-32">
          {copy.pillars.map((pillar, index) => {
            const Icon = PILLAR_ICONS[index] ?? MessageSquare;
            const isReversed = index % 2 === 1;
            const headingId = `feature-pillar-${index + 1}`;

            const content = (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
                {/* Editorial Copy Column */}
                <div
                  className={cn(
                    "lg:col-span-5 space-y-4",
                    isReversed ? "lg:order-2" : "lg:order-1"
                  )}
                >
                  <div className="inline-flex items-center gap-2 rounded-full bg-sky-50 border border-sky-200/80 px-3.5 py-1 text-xs font-bold tracking-wide text-sky-700 shadow-2xs">
                    <Icon aria-hidden="true" className="w-3.5 h-3.5" />
                    <span>{pillar.eyebrow}</span>
                  </div>

                  <h3
                    id={headingId}
                    className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] text-slate-900 tracking-tight leading-[1.15]"
                  >
                    {pillar.title}
                  </h3>

                  <p className="text-slate-600 text-base sm:text-[17px] leading-relaxed max-w-md">
                    {pillar.description}
                  </p>
                </div>

                {/* Product Focal Stage Column */}
                <div
                  className={cn(
                    "lg:col-span-7",
                    isReversed ? "lg:order-1" : "lg:order-2"
                  )}
                >
                  {stages[index]}
                </div>
              </div>
            );

            if (shouldReduceMotion) {
              return (
                <article key={index} aria-labelledby={headingId}>
                  {content}
                </article>
              );
            }

            return (
              <motion.article
                key={index}
                aria-labelledby={headingId}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{
                  once: true,
                  amount: "some",
                  margin: "0px 0px -40px 0px",
                }}
                transition={{
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {content}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
