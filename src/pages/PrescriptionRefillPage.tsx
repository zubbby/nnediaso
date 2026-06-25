import { AnimatedReveal } from "../components/ui/AnimatedReveal";
import { GlassCard } from "../components/ui/GlassCard";
import { ImageSplitSection } from "../components/ui/ImageSplitSection";
import { HealthcareImage } from "../components/ui/HealthcareImage";
import { PageHero } from "../components/ui/PageHero";
import { SectionHeading } from "../components/ui/SectionHeading";
import { SectionImage } from "../components/ui/SectionImage";
import { pageImages } from "../data/images";
import { hospitalData } from "../data/hospitalData";

const refill = pageImages.refill;

export function PrescriptionRefillPage() {
  return (
    <div className="section-wrap">
      <PageHero
        eyebrow="Prescription Refill"
        title="Professional Pharmacy Information Hub"
        description="Guidance on prescription refills, medication management, and pharmacy communication."
        backgroundImage={refill.hero.src}
        imageAlt={refill.hero.alt}
      />

      <section className="grid gap-4 md:grid-cols-2">
        <SectionImage {...refill.process} aspect="wide" />
        <SectionImage {...refill.medication} aspect="wide" />
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <AnimatedReveal>
          <GlassCard className="overflow-hidden p-0">
            <HealthcareImage src={refill.process.src} alt={refill.process.alt} className="aspect-video w-full object-cover" />
            <div className="p-6">
              <SectionHeading title="Refill Process" />
              <p className="mt-3 text-sm leading-7 text-slate-700">
                Share your medication details and request guidance through our contact channels for refill direction.
              </p>
            </div>
          </GlassCard>
        </AnimatedReveal>
        <AnimatedReveal>
          <GlassCard className="overflow-hidden p-0">
            <HealthcareImage src={refill.medication.src} alt={refill.medication.alt} className="aspect-video w-full object-cover" />
            <div className="p-6">
              <SectionHeading title="Medication Management" />
              <p className="mt-3 text-sm leading-7 text-slate-700">
                Follow professional medication instructions, maintain continuity, and seek clarification when needed.
              </p>
            </div>
          </GlassCard>
        </AnimatedReveal>
        <AnimatedReveal>
          <GlassCard className="overflow-hidden p-0">
            <HealthcareImage src={refill.pharmacy.src} alt={refill.pharmacy.alt} className="aspect-video w-full object-cover" />
            <div className="p-6">
              <SectionHeading title="Pharmacy Communication" />
              <p className="mt-3 text-sm leading-7 text-slate-700">
                Phone: {hospitalData.phone}
                <br />
                Email: {hospitalData.email}
              </p>
            </div>
          </GlassCard>
        </AnimatedReveal>
      </section>

      <ImageSplitSection image={refill.dispensing} reverse>
        <GlassCard>
          <SectionHeading
            title="Pharmacy Team Support"
            description="Our pharmacy team supports medication guidance, safe dispensing, and refill coordination as part of our clinical and ancillary service units."
          />
        </GlassCard>
      </ImageSplitSection>
    </div>
  );
}
