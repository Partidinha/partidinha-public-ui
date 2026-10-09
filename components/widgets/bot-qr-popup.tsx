"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import posthog from "posthog-js";
import BotQr from "../../app/bot-qr.webp";

const SHOW_DELAY_MS = 2500;
// Only desktop: wide viewport with a precise pointer (excludes tablets/phones).
const DESKTOP_QUERY = "(min-width: 1024px) and (pointer: fine)";

/**
 * Card fixo no canto inferior direito, só no desktop, com o QR code que leva
 * a /bot-start — a pessoa aponta o celular e cai direto no bot do WhatsApp.
 */
export const BotQrPopup: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  // Fechar vale só para esta visita: no reload o card aparece de novo.
  const dismissedRef = useRef(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const mql = window.matchMedia(DESKTOP_QUERY);
    let timer: ReturnType<typeof setTimeout> | undefined;

    const sync = () => {
      clearTimeout(timer);
      if (dismissedRef.current) return;
      if (mql.matches) {
        timer = setTimeout(() => {
          setIsOpen(true);
          posthog.capture("bot_qr_popup_shown");
        }, SHOW_DELAY_MS);
      } else {
        setIsOpen(false);
      }
    };

    sync();
    mql.addEventListener("change", sync);
    return () => {
      clearTimeout(timer);
      mql.removeEventListener("change", sync);
    };
  }, []);

  const handleClose = () => {
    dismissedRef.current = true;
    setIsOpen(false);
    posthog.capture("bot_qr_popup_closed");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          aria-label="Fale com o bot do Partidinha pelo WhatsApp"
          className="fixed bottom-6 right-6 z-40 hidden lg:block w-[220px] origin-bottom-right"
          initial={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 140, scale: 0.92 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            shouldReduceMotion
              ? { opacity: 0 }
              : {
                  opacity: 0,
                  y: 120,
                  scale: 0.94,
                  transition: { duration: 0.22, ease: [0.4, 0, 1, 1] },
                }
          }
          transition={{ type: "spring", stiffness: 400, damping: 30, mass: 0.8 }}
        >
          <div className="focused-grid-card-light !bg-white p-4 shadow-2xl shadow-sky-950/40">
            <button
              type="button"
              onClick={handleClose}
              className="absolute top-3 right-3 z-20 w-7 h-7 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-white/80 transition"
              aria-label="Fechar"
            >
              <X aria-hidden="true" className="w-4 h-4" />
            </button>

            <div className="relative z-10 space-y-2.5">
              <div className="pr-6">
                <p className="text-[11px] font-mono uppercase tracking-wider text-sky-600 font-semibold flex items-center gap-1.5">
                  <span className="relative flex w-2 h-2">
                    <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75" />
                    <span className="relative w-2 h-2 rounded-full bg-emerald-500" />
                  </span>
                  Bot online
                </p>
                <h2 className="font-display text-slate-900 text-base leading-tight mt-1">
                  Fale com o bot no WhatsApp
                </h2>
              </div>

              <motion.div
                className="bg-white rounded-xl p-2 border border-sky-100 shadow-sm"
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.12, duration: 0.25, ease: "easeOut" }}
              >
                <Image
                  src={BotQr}
                  alt="QR code que abre a conversa com o bot do Partidinha no WhatsApp"
                  className="w-full h-auto"
                  sizes="190px"
                />
              </motion.div>

              <p className="text-[11px] text-slate-500 leading-snug text-center">
                Aponte a câmera do celular e comece a organizar sua pelada.
              </p>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
