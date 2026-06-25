import { Flag, ShieldCheck, Star, Users } from "lucide-react";
import { AnimatedReveal } from "../components/ui/AnimatedReveal";
import { GlassCard } from "../components/ui/GlassCard";
import { ImageSplitSection } from "../components/ui/ImageSplitSection";
import { PageHero } from "../components/ui/PageHero";
import { SectionHeading } from "../components/ui/SectionHeading";
import { SectionImage } from "../components/ui/SectionImage";
import { pageImages } from "../data/images";
import { coreValues, hospitalData } from "../data/hospitalData";

const about = pageImages.about;

const timeline = [
  {
    year: "1995",
    title: "Foundation",
    body: `${hospitalData.name} was founded on ${hospitalData.founded} by ${hospitalData.founders}.`,
    icon: Star,
    image: about.foundation,
  },
  {
    year: "Mission",
    title: "Purpose-Driven Care",
    body: hospitalData.mission,
    icon: Flag,
    image: about.mission,
  },
  {
    year: "Vision",
    title: "Future Focus",
    body: hospitalData.vision,
    icon: Users,
    image: about.vision,
  },
  {
    year: "Today",
    title: hospitalData.milestone,
    body: `${hospitalData.legalStatus}. Strategic partnerships: ${hospitalData.partnerships.join(" and ")}.`,
    icon: ShieldCheck,
    image: about.recognition,
  },
];

export function AboutPage() {
  return (
    <div className="section-wrap">
      <PageHero
        eyebrow="About The Hospital"
        title="A Legacy of Compassionate Healthcare Since 1995"
        description={`Founded by ${hospitalData.founders}, ${hospitalData.name} has grown into a trusted institution serving Ihiala with integrity, excellence, and accessible care.`}
        backgroundImage={about.hero.src}
        imageAlt={about.hero.alt}
      />

      <ImageSplitSection image={about.foundation}>
        <GlassCard>
          <SectionHeading
            eyebrow="Hospital History"
            title="Institutional Journey"
            description={`From ${hospitalData.founded} to ${hospitalData.milestone.toLowerCase()}, our story is rooted in serving even the least among us with quality, affordable healthcare.`}
          />
        </GlassCard>
      </ImageSplitSection>

      <section className="space-y-8">
        {timeline.map((item, index) => (
          <ImageSplitSection key={item.year} image={item.image} reverse={index % 2 === 1} imageAspect="portrait">
            <GlassCard>
              <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-trustBlue-700 text-white">
                <item.icon className="h-6 w-6" />
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emeraldSoft-600">{item.year}</p>
              <h3 className="mt-2 text-2xl font-bold text-trustBlue-900">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-700">{item.body}</p>
            </GlassCard>
          </ImageSplitSection>
        ))}
      </section>

      <AnimatedReveal>
        <div className="grid gap-6 lg:grid-cols-2">
          <SectionImage {...about.recognition} aspect="wide" />
          <GlassCard className="border-emeraldSoft-500/30 bg-emeraldSoft-500/5">
            <SectionHeading eyebrow="Government Recognition" title="Trusted Institutional Standing" />
            <p className="mt-4 text-base leading-7 text-slate-700">{hospitalData.legalStatus}</p>
          </GlassCard>
        </div>
      </AnimatedReveal>

      <AnimatedReveal>
        <SectionHeading eyebrow="Core Values" title="What We Stand For" />
      </AnimatedReveal>
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {coreValues.map((value) => (
          <GlassCard key={value.title}>
            <value.icon className="h-6 w-6 text-emeraldSoft-600" />
            <h3 className="mt-3 text-lg font-bold text-trustBlue-900">{value.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-700">{value.meaning}</p>
          </GlassCard>
        ))}
      </section>
    </div>
  );
}
