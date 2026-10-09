import type { Metadata } from "next";
import { SITE_TITLE } from "@/lib/site";
import { Suspense } from "react";
import { BotRedirectClient } from "../bot-start/bot-redirect-client";
import {
  EVENTO_ADMINS_FLA_PATH,
  WHATSAPP_EVENTO_ADMINS_FLA_URL,
} from "@/lib/bot-redirect";

export const metadata: Metadata = {
  // Keeps the full brand title (no template suffix) for link previews.
  title: { absolute: SITE_TITLE },
  description:
    "Inscrição na Pelada dos Administradores: abrindo a conversa com o Partidinha no WhatsApp.",
  alternates: {
    canonical: EVENTO_ADMINS_FLA_PATH,
  },
  // openGraph intentionally inherited from the root layout so shared
  // links preview like the home page.
  robots: {
    index: false,
    follow: false,
  },
};

export default function EventoAdminsFlaPage() {
  return (
    <>
      <noscript>
        <meta
          httpEquiv="refresh"
          content={`0;url=${WHATSAPP_EVENTO_ADMINS_FLA_URL}`}
        />
      </noscript>
      <Suspense
        fallback={
          <div
            aria-hidden="true"
            className="fixed inset-0 z-50 bg-[#07131D]"
          />
        }
      >
        <BotRedirectClient
          targetUrl={WHATSAPP_EVENTO_ADMINS_FLA_URL}
          source="evento-admins-fla"
        />
      </Suspense>
    </>
  );
}
