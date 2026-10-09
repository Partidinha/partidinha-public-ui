"use client";

import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import posthog from "posthog-js";
import {
  extractTrackingParams,
  getWhatsAppRedirectUrl,
} from "@/lib/bot-redirect";

type BotRedirectClientProps = {
  /** URL de destino no WhatsApp; padrão é o link do bot. */
  targetUrl?: string;
  /** Identifica a página de origem no evento do PostHog. */
  source?: string;
};

export function BotRedirectClient({
  targetUrl = getWhatsAppRedirectUrl(),
  source = "bot-start",
}: BotRedirectClientProps) {
  const searchParams = useSearchParams();
  const redirectedRef = useRef(false);

  useEffect(() => {
    if (redirectedRef.current) return;
    redirectedRef.current = true;

    const trackingParams = extractTrackingParams(searchParams);

    // Dispara o evento de rastreamento no PostHog com sendBeacon para garantir entrega antes do unload
    try {
      posthog.capture(
        "bot_redirect_started",
        {
          destination: "whatsapp",
          target_url: targetUrl,
          source,
          ...trackingParams,
        },
        {
          send_instantly: true,
          transport: "sendBeacon",
        }
      );
    } catch {
      // Ignora erro de analytics para nunca bloquear o usuário
    }

    // Redireciona imediatamente substituindo o histórico
    const timer = setTimeout(() => {
      window.location.replace(targetUrl);
    }, 50);

    return () => clearTimeout(timer);
  }, [searchParams, targetUrl, source]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-50 bg-[#07131D] flex items-center justify-center select-none cursor-default"
    />
  );
}
