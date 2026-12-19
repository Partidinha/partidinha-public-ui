"use client";

import React, { useState } from "react";
import { HeroSection } from "@/components/sections/hero-section";
import { ProblemSection } from "@/components/sections/problem-section";
import { FeaturesSection } from "@/components/sections/features-section";
import { HowItWorksSection } from "@/components/sections/how-it-works-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { PricingSection } from "@/components/sections/pricing-section";
import { FaqSection } from "@/components/sections/faq-section";
import { CentelhaRecognitionCard } from "@/components/sections/centelha-recognition-card";
import { CtaSection } from "@/components/sections/cta-section";
import { Footer } from "@/components/layout/footer";
import { HtmlLangSync } from "@/components/layout/html-lang-sync";
import { TeamRaffleModal } from "@/components/widgets/team-raffle-modal";
import { BotQrPopup } from "@/components/widgets/bot-qr-popup";
import { ScrollAnimations } from "@/components/animations/scroll-animations";
import { ScrollDepthTracker } from "@/components/analytics/scroll-depth-tracker";
import type { Lang } from "@/lib/lang";
import { getDictionary } from "@/lib/i18n";

export const HomePageClient: React.FC<{ lang?: Lang }> = ({ lang = "pt" }) => {
  const [selectedHeadlineKey] = useState("A");
  const [viewportMode] = useState<"desktop" | "mobile">("desktop");
  const [isRaffleModalOpen, setIsRaffleModalOpen] = useState(false);
  const dict = getDictionary(lang);

  return (
    <div className="min-h-screen flex flex-col">
      <HtmlLangSync htmlLang={dict.htmlLang} />
      <ScrollAnimations />
      <ScrollDepthTracker />

      <div
        id="lp-container"
        className={`transition-all duration-300 min-h-screen relative overflow-x-clip ${
          viewportMode === "mobile" ? "view-mobile-frame my-6" : ""
        }`}
      >
        <main>
          <HeroSection selectedHeadlineKey={selectedHeadlineKey} lang={lang} />
          <ProblemSection lang={lang} />
          <FeaturesSection lang={lang} />
          <HowItWorksSection lang={lang} />
          <TestimonialsSection lang={lang} />
          <PricingSection lang={lang} />
          <FaqSection lang={lang} />
          <CentelhaRecognitionCard lang={lang} variant="strip" />
          <CtaSection lang={lang} />
        </main>
        <Footer lang={lang} currentPath="/" />
      </div>

      <BotQrPopup lang={lang} />

      <TeamRaffleModal
        isOpen={isRaffleModalOpen}
        onClose={() => setIsRaffleModalOpen(false)}
        lang={lang}
      />
    </div>
  );
};
