"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import Button from "@/components/Button";
import ServiceMarquee from "@/components/ServiceMarquee";
import PromoSection from "@/components/PromoSection";
import StatsCounter from "@/components/StatsCounter";
import { GIFT_CARD_URL } from "@/lib/links";

const BOOKING_URL =
  "https://www.tebra.com/care/provider/casey-meeks-np-c-1013300045";

const services = [
  {
    title: "Hormone Replacement",
    slug: "hormone-replacement",
    description:
      "Restore balance and vitality with bioidentical hormone replacement therapy customized to your needs.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
      </svg>
    ),
  },
  {
    title: "Peptide Therapy",
    slug: "peptide-therapy",
    description:
      "Targeted peptide protocols to support healing, recovery, weight management, and longevity from the cellular level up.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
  {
    title: "Weight Loss",
    slug: "weight-loss",
    description:
      "Achieve lasting results with medically supervised weight management programs tailored to your body and goals.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
      </svg>
    ),
  },
  {
    title: "IV Therapy & Injectables",
    slug: "iv-therapy",
    description:
      "IV infusions plus B12, lipotropic, and immune injectable boosts — for energy, recovery, and wellness.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
      </svg>
    ),
  },
  {
    title: "Aesthetics",
    slug: "aesthetics",
    description:
      "Wrinkle-relaxing neurotoxin injections for natural-looking, refreshed results — administered by Casey, FNP-BC.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
      </svg>
    ),
  },
  {
    title: "Sports Physicals",
    slug: "sports-physicals",
    description:
      "Quick, thorough pre-participation physical exams for student athletes — forms signed same day.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
      </svg>
    ),
  },
];

const steps = [
  {
    number: "01",
    title: "Book Your Consultation",
    description:
      "Schedule your initial visit online or by phone. We'll discuss your health goals and concerns.",
    href: BOOKING_URL,
    external: true,
  },
  {
    number: "02",
    title: "Personalized Assessment",
    description:
      "Casey will conduct a comprehensive evaluation to understand your unique health needs.",
  },
  {
    number: "03",
    title: "Your Custom Plan",
    description:
      "Receive a personalized treatment plan focused on prevention, nutrition, and long-term wellness.",
  },
];

export default function Home() {
  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MedicalBusiness",
            name: "Outreach Wellness",
            description:
              "Boutique wellness practice offering functional health, IV therapy, injectables, weight loss, and hormone replacement therapy in Murfreesboro, TN.",
            url: "https://www.outreachwellness.com",
            telephone: "+1-615-417-7050",
            email: "Casey@outreachwellness.com",
            address: {
              "@type": "PostalAddress",
              streetAddress: "2348 New Salem Hwy",
              addressLocality: "Murfreesboro",
              addressRegion: "TN",
              postalCode: "37128",
              addressCountry: "US",
            },
            founder: {
              "@type": "Person",
              name: "Casey Meeks",
              jobTitle: "Family Nurse Practitioner, Board Certified",
            },
            medicalSpecialty: [
              "Hormone Replacement Therapy",
              "Peptide Therapy",
              "Weight Loss",
              "IV Therapy",
              "Aesthetic Medicine",
              "Sports Physicals",
            ],
            priceRange: "$$",
            paymentAccepted: "Cash, Credit Card, Debit Card",
            currenciesAccepted: "USD",
            image: "https://www.outreachwellness.com/images/logo.png",
            hasMap: "https://www.google.com/maps/search/?api=1&query=2348+New+Salem+Hwy+Murfreesboro+TN+37128",
            sameAs: [],
            areaServed: {
              "@type": "City",
              name: "Murfreesboro",
              containedInPlace: {
                "@type": "State",
                name: "Tennessee",
              },
            },
          }),
        }}
      />

      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark-bg via-dark-bg to-dark-bg">
          {/* Hero glow — kept extremely soft (alpha 0.03) and shifted to a
              warmer amber so it doesn't mix with the cool charcoal into an
              olive/green wash. */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,168,46,0.03)_0%,transparent_60%)]" />
        </div>

        {/* Floating gold orbs — slow drift, low opacity. Adds depth/motion
            without competing with the headline. pointer-events-none keeps them
            out of the way of clicks. */}
        {[
          { left: "8%", top: "22%", size: 320, x: [-25, 25], y: [-15, 15], duration: 14, delay: 0 },
          { left: "70%", top: "18%", size: 260, x: [20, -20], y: [25, -25], duration: 17, delay: 1.5 },
          { left: "55%", top: "72%", size: 360, x: [-30, 30], y: [-10, 10], duration: 20, delay: 3 },
          { left: "18%", top: "78%", size: 220, x: [15, -15], y: [-20, 20], duration: 16, delay: 2 },
        ].map((orb, i) => (
          <motion.div
            key={i}
            className="absolute pointer-events-none rounded-full hidden sm:block"
            style={{
              left: orb.left,
              top: orb.top,
              width: orb.size,
              height: orb.size,
              background:
                "radial-gradient(circle, rgba(212,168,46,0.10) 0%, rgba(212,168,46,0.03) 40%, transparent 70%)",
              filter: "blur(20px)",
            }}
            animate={{ x: orb.x, y: orb.y }}
            transition={{
              duration: orb.duration,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
              delay: orb.delay,
            }}
          />
        ))}

        {/* Decorative gold rings — very subtle, only show in larger viewports */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] md:w-[700px] md:h-[700px] rounded-full border border-gold/5 opacity-20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] md:w-[600px] md:h-[600px] rounded-full border border-gold/5 opacity-15" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-6">
              Murfreesboro, Tennessee
            </p>
            <h1 className="font-display text-3xl sm:text-4xl md:text-6xl lg:text-7xl text-off-white leading-tight mb-6">
              Wellness{" "}
              <span className="italic text-gold-metallic">Redefined</span>
            </h1>
            <p className="text-gray-text text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
              A boutique wellness practice focused on prevention, nutrition, and
              education. Personalized care from Casey Meeks, FNP-BC — with over
              20 years of experience helping you feel your best.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book Appointment
              </Button>
              <Button href="/services" variant="secondary">
                View Services
              </Button>
            </div>

            {/* Quick contact under hero buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm">
              <a
                href="tel:6154177050"
                className="flex items-center gap-2 text-gray-text hover:text-gold transition-colors"
                aria-label="Call Outreach Wellness"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                (615) 417-7050
              </a>
              <a
                href="mailto:Casey@outreachwellness.com"
                className="flex items-center gap-2 text-gray-text hover:text-gold transition-colors"
                aria-label="Email Outreach Wellness"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
                Casey@outreachwellness.com
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-bg to-transparent" />
      </section>

      {/* Service Marquee — gentle scrolling band of italic service names */}
      <ServiceMarquee />

      {/* Current promo flyer; removes itself at PROMO.endsAt */}
      <PromoSection />

      {/* Services Overview */}
      <SectionWrapper>
        <div className="text-center mb-12">
          <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">
            What We Offer
          </p>
          <h2 className="font-display text-2xl md:text-4xl text-off-white">
            Comprehensive Wellness Services
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <Link
              key={service.title}
              href={`/services/${service.slug}`}
              className="block"
              aria-label={`Learn more about ${service.title}`}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-dark-card border border-dark-border rounded-sm p-8 hover:border-gold/30 transition-all duration-300 group h-full cursor-pointer"
              >
                <div className="text-gold mb-4 group-hover:text-gold-light transition-colors">
                  {service.icon}
                </div>
                <h3 className="font-display text-lg text-off-white mb-2 group-hover:text-gold transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-text text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
                <span className="text-gold text-xs tracking-wider uppercase flex items-center gap-1 group-hover:gap-2 transition-all">
                  Learn more
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </span>
              </motion.div>
            </Link>
          ))}
        </div>
      </SectionWrapper>

      {/* Stats — animated count-up trust signals */}
      <StatsCounter />

      {/* How It Works */}
      <SectionWrapper>
        <div className="text-center mb-12">
          <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3">
            How It Works
          </p>
          <h2 className="font-display text-2xl md:text-4xl text-off-white">
            Your Path to Better Health
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="text-center"
            >
              <span className="font-display text-5xl text-gold/20 block mb-4">
                {step.number}
              </span>
              <h3 className="font-display text-lg text-off-white mb-2">
                {step.title}
              </h3>
              <p className="text-gray-text text-sm leading-relaxed mb-3">
                {step.description}
              </p>
              {step.href && (
                <a
                  href={step.href}
                  target={step.external ? "_blank" : undefined}
                  rel={step.external ? "noopener noreferrer" : undefined}
                  className="text-gold text-xs tracking-wider uppercase hover:text-gold-light transition-colors inline-flex items-center gap-1"
                >
                  Book now
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* Gift cards */}
      <SectionWrapper id="gift-cards">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-y border-gold/30 py-10 text-center md:text-left">
          <div>
            <h2 className="font-display text-2xl md:text-3xl text-off-white mb-2">
              Give the Gift of{" "}
              <span className="italic text-gold-metallic">Wellness</span>
            </h2>
            <p className="text-gray-text leading-relaxed">
              Send an Outreach Wellness eGift card to someone you care about.
            </p>
          </div>
          <Button
            href={GIFT_CARD_URL}
            target="_blank"
            variant="secondary"
            className="whitespace-nowrap"
          >
            Buy a Gift Card
          </Button>
        </div>
      </SectionWrapper>

      {/* CTA Section */}
      <SectionWrapper>
        <div className="bg-dark-card border border-dark-border rounded-sm p-10 md:p-16 text-center">
          <h2 className="font-display text-2xl md:text-4xl text-off-white mb-4">
            Ready to Take Control of{" "}
            <span className="italic text-gold-metallic">Your Health</span>?
          </h2>
          <p className="text-gray-text max-w-xl mx-auto mb-8 leading-relaxed">
            Schedule your consultation today and discover a personalized
            approach to wellness that puts prevention first.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book Your Consultation
            </Button>
            <a
              href="tel:6154177050"
              className="text-gold text-sm tracking-wider uppercase hover:text-gold-light transition-colors inline-flex items-center gap-2"
              aria-label="Call Outreach Wellness"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              Or call (615) 417-7050
            </a>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
