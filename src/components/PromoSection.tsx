"use client";

import Image from "next/image";
import SectionWrapper from "@/components/SectionWrapper";
import Button from "@/components/Button";
import { PROMO } from "@/lib/promo";
import { usePromoActive } from "@/lib/usePromoActive";

const BOOKING_URL =
  "https://www.tebra.com/care/provider/casey-meeks-np-c-1013300045";

/** Homepage home for the promo flyer, for visitors who closed the popup. */
export default function PromoSection() {
  const active = usePromoActive();
  if (!active) return null;

  return (
    <SectionWrapper id="new-year-reset">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
        <a
          href={PROMO.image}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full max-w-md mx-auto rounded-sm overflow-hidden border border-gold/40 hover:border-gold transition-colors"
          aria-label="Open the New Year Reset flyer full size"
        >
          <Image
            src={PROMO.image}
            alt={PROMO.alt}
            width={PROMO.width}
            height={PROMO.height}
            sizes="(max-width: 768px) 90vw, 448px"
            className="block w-full h-auto"
          />
        </a>

        <div className="text-center md:text-left">
          <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">
            January 2027 · Medical Weight Loss
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-off-white mb-6">
            New Year <span className="italic text-gold-metallic">Reset</span>
          </h2>
          <p className="text-off-white text-lg leading-relaxed">
            New clients: $50 off your first month
          </p>
          <p className="text-gray-text text-sm mb-5">
            Book by January 31, 2027
          </p>
          <p className="text-off-white text-lg leading-relaxed">
            Already a client? A free B12 injection on us
          </p>
          <p className="text-gray-text text-sm mb-8">
            With any visit in January 2027. One per client.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button href={BOOKING_URL} target="_blank">
              Book Your Consultation
            </Button>
            <Button href="/services/weight-loss" variant="secondary">
              About the Program
            </Button>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
