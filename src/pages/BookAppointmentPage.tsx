import { CalendarDays } from "lucide-react";
import { type FormEvent, useState } from "react";
import { AnimatedReveal } from "../components/ui/AnimatedReveal";
import { GlassCard } from "../components/ui/GlassCard";
import { ImageSplitSection } from "../components/ui/ImageSplitSection";
import { HealthcareImage } from "../components/ui/HealthcareImage";
import { PageHero } from "../components/ui/PageHero";
import { SectionHeading } from "../components/ui/SectionHeading";
import { SectionImage } from "../components/ui/SectionImage";
import { pageImages } from "../data/images";
import { hospitalData } from "../data/hospitalData";
import { calculateEstimatedDueDate } from "../utils/date";

const appt = pageImages.appointment;

export function BookAppointmentPage() {
  const [lmpDate, setLmpDate] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [notice, setNotice] = useState("Enter Last Menstrual Period to estimate due date.");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const edd = calculateEstimatedDueDate(lmpDate);
    if (!edd) {
      setResult(null);
      setNotice("Please select a valid date.");
      return;
    }
    setResult(edd);
    setNotice("Estimated Due Date is calculated as LMP + 280 Days.");
  };

  return (
    <div className="section-wrap">
      <PageHero
        eyebrow="Book Appointment"
        title="Consultation Guide and Intake Information"
        description="Connect with our team for visit guidance rooted in compassionate, accessible, and cost-effective healthcare."
        backgroundImage={appt.hero.src}
        imageAlt={appt.hero.alt}
      />

      <ImageSplitSection image={appt.consultation}>
        <GlassCard>
          <SectionHeading title="Consultation Guide" />
          <ol className="mt-5 space-y-4 text-sm leading-7 text-slate-700">
            <li className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-trustBlue-700 text-xs font-bold text-white">1</span>
              Contact the hospital through {hospitalData.phone} or {hospitalData.email}.
            </li>
            <li className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-trustBlue-700 text-xs font-bold text-white">2</span>
              Provide your basic intake information for visit guidance.
            </li>
            <li className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-trustBlue-700 text-xs font-bold text-white">3</span>
              Attend the scheduled consultation and clinical review.
            </li>
          </ol>
        </GlassCard>
      </ImageSplitSection>

      <section className="grid gap-6 lg:grid-cols-2">
        <AnimatedReveal>
          <GlassCard className="overflow-hidden p-0">
            <HealthcareImage src={appt.maternity.src} alt={appt.maternity.alt} className="aspect-[16/10] w-full object-cover" />
            <div className="p-6">
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-trustBlue-700 text-white">
                <CalendarDays className="h-6 w-6" />
              </div>
              <SectionHeading title="Pregnancy Due Date Calculator" />
              <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                <label className="block text-sm font-semibold text-slate-800" htmlFor="lmp">
                  Last Menstrual Period
                </label>
                <input
                  id="lmp"
                  type="date"
                  className="h-12 w-full rounded-xl border border-slate-300 bg-white px-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trustBlue-700"
                  value={lmpDate}
                  onChange={(event) => setLmpDate(event.target.value)}
                />
                <button type="submit" className="cta-primary w-full">
                  Calculate Estimated Due Date
                </button>
              </form>
              <p className="mt-4 text-sm text-slate-700" aria-live="polite">
                {notice}
              </p>
              {result ? (
                <p className="mt-3 rounded-xl bg-emeraldSoft-500/15 px-4 py-3 text-sm font-semibold text-trustBlue-900">
                  Estimated Due Date: {result}
                </p>
              ) : null}
            </div>
          </GlassCard>
        </AnimatedReveal>

        <div className="space-y-4">
          <SectionImage {...appt.accessibility} aspect="video" />
          <AnimatedReveal>
            <GlassCard className="bg-emeraldSoft-500/10">
              <h3 className="text-lg font-bold text-trustBlue-900">Cost Accessibility Message</h3>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                Our mission emphasizes cost-effective healthcare so quality care remains affordable and accessible to all social strata.
              </p>
            </GlassCard>
          </AnimatedReveal>
        </div>
      </section>

      <ImageSplitSection image={appt.reception} reverse>
        <GlassCard>
          <SectionHeading title="Intake Information" description="Our reception team supports patients with visit guidance, basic intake details, and connection to the appropriate clinical unit." />
        </GlassCard>
      </ImageSplitSection>
    </div>
  );
}
