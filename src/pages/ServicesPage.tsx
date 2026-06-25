import { AnimatedReveal } from "../components/ui/AnimatedReveal";
import { BentoTile } from "../components/ui/BentoTile";
import { ImageSplitSection } from "../components/ui/ImageSplitSection";
import { PageHero } from "../components/ui/PageHero";
import { SectionHeading } from "../components/ui/SectionHeading";
import { SectionImage } from "../components/ui/SectionImage";
import { GlassCard } from "../components/ui/GlassCard";
import { pageImages, serviceImages } from "../data/images";
import { services } from "../data/hospitalData";

const svc = pageImages.services;

const bentoLayouts = [
  "md:col-span-2 md:row-span-2",
  "",
  "",
  "lg:col-span-2",
  "",
  "",
  "md:col-span-2",
  "",
  "lg:col-span-3",
];

export function ServicesPage() {
  return (
    <div className="section-wrap">
      <PageHero
        eyebrow="Services"
        title="Comprehensive Clinical Services"
        description="Nine core services delivered with compassion, safety, and the cost-effective accessibility that defines our mission."
        backgroundImage={svc.hero.src}
        imageAlt={svc.hero.alt}
      />

      <ImageSplitSection image={svc.maternity}>
        <GlassCard>
          <SectionHeading
            title="Every Service, Delivered With Excellence"
            description="Each clinical area reflects our commitment to patient care, wellness, and education across Ihiala."
          />
        </GlassCard>
      </ImageSplitSection>

      <section className="grid gap-4 md:grid-cols-3">
        <SectionImage {...svc.paediatrics} aspect="portrait" />
        <SectionImage {...svc.laboratory} aspect="portrait" />
        <SectionImage {...svc.physiotherapy} aspect="portrait" />
      </section>

      <section className="grid auto-rows-fr gap-4 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service, index) => (
          <AnimatedReveal key={service.title} className={bentoLayouts[index] ?? ""}>
            <BentoTile
              title={service.title}
              description={service.description}
              icon={service.icon}
              image={serviceImages[service.title]}
              className="h-full"
            />
          </AnimatedReveal>
        ))}
      </section>
    </div>
  );
}
