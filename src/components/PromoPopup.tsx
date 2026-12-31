"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { PROMO } from "@/lib/promo";
import { usePromoActive } from "@/lib/usePromoActive";

const BOOKING_URL =
  "https://www.tebra.com/care/provider/casey-meeks-np-c-1013300045";
const DISMISS_KEY = `promo-dismissed-${PROMO.id}`;

/** Promo flyer popup, shown once per browser session until PROMO.endsAt. */
export default function PromoPopup() {
  const active = usePromoActive();
  const [isOpen, setIsOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!active) return;
    try {
      if (sessionStorage.getItem(DISMISS_KEY)) return;
    } catch {
      /* storage unavailable: still show it */
    }
    const timer = setTimeout(() => setIsOpen(true), 1200);
    return () => clearTimeout(timer);
  }, [active]);

  const close = useCallback(() => {
    setIsOpen(false);
    try {
      sessionStorage.setItem(DISMISS_KEY, "true");
    } catch {
      /* ignore */
    }
  }, []);

  const visible = active && isOpen;

  useEffect(() => {
    if (!visible) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [visible, close]);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="New Year Reset offer"
    >
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={close}
      />

      <div className="relative bg-dark-bg border border-gold/40 rounded-sm shadow-2xl animate-fade-in">
        <button
          ref={closeRef}
          onClick={close}
          className="absolute -top-3 -right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-dark-bg border border-gold/50 text-off-white hover:text-gold transition-colors"
          aria-label="Close offer"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <Image
          src={PROMO.image}
          alt={PROMO.alt}
          width={PROMO.width}
          height={PROMO.height}
          sizes="(max-width: 640px) 92vw, 560px"
          className="block w-auto h-auto max-w-[min(100%,560px)] max-h-[calc(100dvh-8rem)] mx-auto rounded-t-sm"
        />
        <div className="p-3">
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-full px-7 py-3 rounded-sm text-sm font-medium tracking-wider uppercase bg-gold-metallic text-dark-bg"
          >
            Book Your Consultation
          </a>
        </div>
      </div>
    </div>
  );
}
