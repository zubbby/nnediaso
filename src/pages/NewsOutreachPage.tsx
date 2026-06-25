import { AnimatedReveal } from "../components/ui/AnimatedReveal";
import { GlassCard } from "../components/ui/GlassCard";
import { HealthcareImage } from "../components/ui/HealthcareImage";
import { PageHero } from "../components/ui/PageHero";
import { SectionHeading } from "../components/ui/SectionHeading";
import { pageImages } from "../data/images";
import { hospitalData, newsStories } from "../data/hospitalData";

const news = pageImages.news;

const storyImages = [
  news.community,
  news.workshops,
  news.screening,
  news.partnership,
  news.bluestar,
] as const;

export function NewsOutreachPage() {
  return (
    <div className="section-wrap">
      <PageHero
        eyebrow="News & Outreach"
        title="Community Engagement and Partnership Activities"
        description={`${hospitalData.name} continues to support public health through local outreach and strategic collaboration.`}
        backgroundImage={news.hero.src}
        imageAlt={news.hero.alt}
      />

      <section className="grid gap-4 md:grid-cols-2">
        {newsStories.map((story, index) => (
          <AnimatedReveal key={story.title}>
            <GlassCard className={`overflow-hidden p-0 ${index === 0 ? "md:col-span-2" : ""}`}>
              <div className={`relative overflow-hidden ${index === 0 ? "aspect-[21/9]" : "aspect-video"}`}>
                <HealthcareImage
                  src={storyImages[index].src}
                  alt={storyImages[index].alt}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-trustBlue-950/60 to-transparent" />
              </div>
              <div className="p-6">
                <SectionHeading title={story.title} />
                <p className="mt-3 text-sm leading-7 text-slate-700">{story.body}</p>
              </div>
            </GlassCard>
          </AnimatedReveal>
        ))}
      </section>
    </div>
  );
}
