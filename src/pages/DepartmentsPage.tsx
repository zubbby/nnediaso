import { Building2, Stethoscope } from "lucide-react";
import { AnimatedReveal } from "../components/ui/AnimatedReveal";
import { GlassCard } from "../components/ui/GlassCard";
import { ImageSplitSection } from "../components/ui/ImageSplitSection";
import { HealthcareImage } from "../components/ui/HealthcareImage";
import { PageHero } from "../components/ui/PageHero";
import { SectionHeading } from "../components/ui/SectionHeading";
import { SectionImage } from "../components/ui/SectionImage";
import { pageImages } from "../data/images";
import { adminWing, clinicalWing } from "../data/hospitalData";

const dept = pageImages.departments;

export function DepartmentsPage() {
  return (
    <div className="section-wrap">
      <PageHero
        eyebrow="Departments"
        title="Organizational Structure"
        description="Professional alignment between administration, clinical, and ancillary service units."
        backgroundImage={dept.hero.src}
        imageAlt={dept.hero.alt}
      />

      <section className="grid gap-4 md:grid-cols-2">
        <SectionImage {...dept.administration} aspect="wide" />
        <SectionImage {...dept.clinical} aspect="wide" />
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <AnimatedReveal>
          <GlassCard>
            <div className="mb-4 overflow-hidden rounded-xl">
              <HealthcareImage src={dept.administration.src} alt={dept.administration.alt} className="aspect-video w-full object-cover" />
            </div>
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-trustBlue-700 text-white">
              <Building2 className="h-6 w-6" />
            </div>
            <SectionHeading title="Administration Wing" />
            <ul className="mt-6 space-y-4">
              {adminWing.map((unit) => (
                <li key={unit.title} className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                  <h3 className="font-bold text-trustBlue-900">{unit.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-700">{unit.description}</p>
                </li>
              ))}
            </ul>
          </GlassCard>
        </AnimatedReveal>

        <AnimatedReveal>
          <GlassCard>
            <div className="mb-4 overflow-hidden rounded-xl">
              <HealthcareImage src={dept.clinical.src} alt={dept.clinical.alt} className="aspect-video w-full object-cover" />
            </div>
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emeraldSoft-600 text-white">
              <Stethoscope className="h-6 w-6" />
            </div>
            <SectionHeading title="Clinical & Ancillary Units" />
            <ul className="mt-6 space-y-4">
              {clinicalWing.map((unit) => (
                <li key={unit.title} className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
                  <h3 className="font-bold text-trustBlue-900">{unit.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-700">{unit.description}</p>
                </li>
              ))}
            </ul>
          </GlassCard>
        </AnimatedReveal>
      </section>

      <ImageSplitSection image={dept.pharmacy} reverse>
        <GlassCard>
          <SectionHeading title="Pharmacy Team" description="Supports medication guidance, safe dispensing, and refill coordination across clinical care pathways." />
        </GlassCard>
      </ImageSplitSection>

      <ImageSplitSection image={dept.laboratory}>
        <GlassCard>
          <SectionHeading title="Diagnostic Lab" description="Provides diagnostic support for informed and timely treatment decisions across all clinical units." />
        </GlassCard>
      </ImageSplitSection>
    </div>
  );
}
