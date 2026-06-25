import { motion } from "framer-motion";
import { Building2, HeartHandshake, ShieldCheck, Sparkles, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { AnimatedReveal } from "../components/ui/AnimatedReveal";
import { PrimaryButton, SecondaryButton } from "../components/ui/Buttons";
import { GlassCard } from "../components/ui/GlassCard";
import { ImageSplitSection } from "../components/ui/ImageSplitSection";
import { MetricCard } from "../components/ui/MetricCard";
import { SectionHeading } from "../components/ui/SectionHeading";
import { SectionImage } from "../components/ui/SectionImage";
import { TrustBadge } from "../components/ui/TrustBadge";
import { BentoTile } from "../components/ui/BentoTile";
import { HealthcareImage } from "../components/ui/HealthcareImage";
import { pageImages, serviceImages } from "../data/images";
import { coreValues, hospitalData, services, trustBadges } from "../data/hospitalData";
import { fadeLeft, fadeRight, staggerContainer } from "../utils/motion";

const home = pageImages.home;

export function HomePage() {
  return (
    <div className="section-wrap">
      <section className="page-hero relative min-h-[88vh] overflow-hidden rounded-[2rem] border border-white/15 text-white shadow-premium">
        <HealthcareImage src={home.hero.src} alt={home.hero.alt} className="absolute inset-0 h-full w-full object-cover" loading="eager" />
        <div className="page-hero-overlay-image absolute inset-0" />
        <div className="page-hero-overlay absolute inset-0" />

        <div className="relative z-10 flex min-h-[88vh] items-center px-6 py-14 md:px-10 md:py-20">
          <div className="grid w-full items-center gap-10 lg:grid-cols-2">
            <motion.div initial="hidden" animate="visible" variants={fadeLeft}>
              <TrustBadge label={hospitalData.milestone} />
              <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight md:text-5xl lg:text-6xl">
                Affordable, High-Quality &amp; Compassionate Healthcare for Your Family
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-100 md:text-lg">{hospitalData.mission}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <PrimaryButton to="/contact">Get In Touch</PrimaryButton>
                <SecondaryButton to="/about">Learn More</SecondaryButton>
              </div>
            </motion.div>

            <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="relative grid gap-4 sm:grid-cols-2">
              {trustBadges.map((badge, index) => (
                <motion.div key={badge.label} variants={fadeRight} className={index % 2 === 0 ? "sm:translate-y-4" : ""}>
                  <GlassCard className="border-white/20 bg-white/10 text-white backdrop-blur-2xl">
                    <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
                      <Sparkles className="h-5 w-5 text-emeraldSoft-300" />
                    </div>
                    <p className="text-sm font-bold">{badge.label}</p>
                    <p className="mt-1 text-xs text-slate-200">{badge.detail}</p>
                  </GlassCard>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <ImageSplitSection image={home.mission}>
        <GlassCard className="h-full bg-gradient-to-br from-white to-trustBlue-50">
          <SectionHeading eyebrow="Our Mission" title="Exceptional Health Services for Everyone" />
          <p className="mt-4 text-base leading-8 text-slate-700">{hospitalData.mission}</p>
        </GlassCard>
      </ImageSplitSection>

      <AnimatedReveal>
        <div className="relative overflow-hidden rounded-2xl shadow-soft">
          <HealthcareImage src={home.facility.src} alt={home.facility.alt} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-trustBlue-950/75" />
          <div className="relative px-6 py-10 text-center text-white md:py-12">
            <p className="text-xl font-bold md:text-2xl">{hospitalData.milestone}</p>
            <p className="mt-2 text-sm text-slate-200">{hospitalData.legalStatus}</p>
          </div>
        </div>
      </AnimatedReveal>

      <AnimatedReveal>
        <SectionHeading
          eyebrow="Institutional Metrics"
          title="Built on Proven Consistency and Trusted Partnerships"
          description="A government-recognized institution serving Ihiala with compassion, integrity, and accessible care."
        />
      </AnimatedReveal>
      <section className="grid gap-4 md:grid-cols-3">
        <MetricCard label="Years of Excellence" icon={Star} value={31} suffix="+" />
        <MetricCard label="Government Recognition" icon={ShieldCheck} value={1} />
        <MetricCard label="Strategic Partnerships" icon={Building2} value={2} />
      </section>

      <AnimatedReveal>
        <SectionHeading
          eyebrow="Clinical Services"
          title="Comprehensive Care Across Nine Core Services"
          description="Every service is delivered with the compassion, safety, and accessibility that define our mission."
        />
      </AnimatedReveal>
      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <BentoTile
            key={service.title}
            title={service.title}
            description={service.description}
            icon={service.icon}
            image={serviceImages[service.title]}
            className={index === 0 ? "lg:col-span-2" : ""}
          />
        ))}
      </section>
      <AnimatedReveal>
        <div className="text-center">
          <Link to="/services" className="text-sm font-semibold text-trustBlue-700 hover:underline">
            View all services →
          </Link>
        </div>
      </AnimatedReveal>

      <ImageSplitSection image={home.community} reverse>
        <GlassCard>
          <SectionHeading eyebrow="Community Impact" title="Serving Ihiala With Purpose" />
          <p className="mt-4 text-sm leading-7 text-slate-700">{hospitalData.vision}</p>
          <p className="mt-4 text-sm leading-7 text-slate-700">
            Through community health engagement and strategic partnerships with {hospitalData.partnerships.join(" and ")}, we remain committed to accessible, cost-effective healthcare for all social strata.
          </p>
        </GlassCard>
      </ImageSplitSection>

      <AnimatedReveal>
        <SectionHeading eyebrow="Core Values" title="The Principles That Guide Every Patient Encounter" />
      </AnimatedReveal>
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <SectionImage {...home.services} aspect="portrait" className="sm:row-span-2" />
        {coreValues.slice(0, 3).map((value) => (
          <GlassCard key={value.title} className="transition hover:shadow-glow">
            <value.icon className="h-6 w-6 text-emeraldSoft-600" />
            <h3 className="mt-3 text-lg font-bold text-trustBlue-900">{value.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-700">{value.meaning}</p>
          </GlassCard>
        ))}
      </section>

      <AnimatedReveal>
        <div className="relative overflow-hidden rounded-2xl shadow-premium">
          <HealthcareImage src={home.facility.src} alt={home.facility.alt} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-trustBlue-950/90 to-trustBlue-900/70" />
          <div className="relative grid gap-6 p-8 text-white md:grid-cols-2 md:p-12">
            <div>
              <HeartHandshake className="h-8 w-8 text-emeraldSoft-300" />
              <h3 className="mt-4 text-2xl font-bold">Ready to Connect?</h3>
              <p className="mt-3 text-sm leading-7 text-slate-200">
                Reach our team by phone or email for consultation guidance, appointment intake, and pharmacy communication.
              </p>
            </div>
            <div className="flex flex-col justify-center">
              <div className="space-y-2 text-sm">
                <p>{hospitalData.phone}</p>
                <p>{hospitalData.email}</p>
                <p>{hospitalData.address}</p>
              </div>
              <div className="mt-6">
                <PrimaryButton to="/contact">Contact Us Today</PrimaryButton>
              </div>
            </div>
          </div>
        </div>
      </AnimatedReveal>
    </div>
  );
}
