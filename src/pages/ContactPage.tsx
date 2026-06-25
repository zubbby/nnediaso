import { Mail, MapPin, Phone } from "lucide-react";
import { type FormEvent, useState } from "react";
import { AnimatedReveal } from "../components/ui/AnimatedReveal";
import { GlassCard } from "../components/ui/GlassCard";
import { ImageSplitSection } from "../components/ui/ImageSplitSection";
import { PageHero } from "../components/ui/PageHero";
import { HealthcareImage } from "../components/ui/HealthcareImage";
import { PrimaryButton } from "../components/ui/Buttons";
import { SectionHeading } from "../components/ui/SectionHeading";
import { SectionImage } from "../components/ui/SectionImage";
import { pageImages } from "../data/images";
import { hospitalData } from "../data/hospitalData";

const contact = pageImages.contact;

export function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [notice, setNotice] = useState("");

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!form.name || !form.phone || !form.message) {
      setNotice("Please complete all fields.");
      return;
    }
    setNotice("Your message has been prepared for our team.");
  };

  return (
    <div className="section-wrap">
      <PageHero
        eyebrow="Contact Us"
        title="Reach Nnediaso Hospital and Maternity"
        description="We are here to help with consultation guidance, appointment intake, and pharmacy communication."
        backgroundImage={contact.hero.src}
        imageAlt={contact.hero.alt}
      />

      <section className="grid gap-4 md:grid-cols-2">
        <SectionImage {...contact.reception} aspect="wide" />
        <SectionImage {...contact.location} aspect="wide" />
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <AnimatedReveal>
          <GlassCard>
            <SectionHeading title="Contact Form" />
            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              <input
                className="h-12 w-full rounded-xl border border-slate-300 px-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trustBlue-700"
                placeholder="Full Name"
                value={form.name}
                onChange={(e) => setForm((v) => ({ ...v, name: e.target.value }))}
                aria-label="Full Name"
              />
              <input
                className="h-12 w-full rounded-xl border border-slate-300 px-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trustBlue-700"
                placeholder="Phone Number"
                value={form.phone}
                onChange={(e) => setForm((v) => ({ ...v, phone: e.target.value }))}
                aria-label="Phone Number"
              />
              <textarea
                className="w-full rounded-xl border border-slate-300 px-4 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-trustBlue-700"
                rows={5}
                placeholder="Message"
                value={form.message}
                onChange={(e) => setForm((v) => ({ ...v, message: e.target.value }))}
                aria-label="Message"
              />
              <PrimaryButton type="submit">Send Message</PrimaryButton>
            </form>
            <p className="mt-4 text-sm text-trustBlue-900" aria-live="polite">
              {notice}
            </p>
          </GlassCard>
        </AnimatedReveal>

        <AnimatedReveal>
          <div className="space-y-4">
            <GlassCard className="flex items-start gap-3">
              <Phone className="mt-1 h-5 w-5 text-emeraldSoft-600" />
              <div>
                <p className="font-semibold text-trustBlue-900">Phone</p>
                <a href={`tel:${hospitalData.phone.replace(/\s/g, "")}`} className="text-sm text-slate-700 hover:text-trustBlue-700">
                  {hospitalData.phone}
                </a>
              </div>
            </GlassCard>
            <GlassCard className="flex items-start gap-3">
              <Mail className="mt-1 h-5 w-5 text-emeraldSoft-600" />
              <div>
                <p className="font-semibold text-trustBlue-900">Email</p>
                <a href={`mailto:${hospitalData.email}`} className="text-sm text-slate-700 hover:text-trustBlue-700">
                  {hospitalData.email}
                </a>
              </div>
            </GlassCard>
            <GlassCard className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 text-emeraldSoft-600" />
              <div>
                <p className="font-semibold text-trustBlue-900">Address</p>
                <p className="text-sm text-slate-700">{hospitalData.address}</p>
                <p className="mt-2 text-sm text-slate-600">Landmark: {hospitalData.landmark}</p>
              </div>
            </GlassCard>
          </div>
        </AnimatedReveal>
      </section>

      <ImageSplitSection image={contact.careTeam} reverse>
        <GlassCard>
          <SectionHeading title="Our Care Team" description="Reach our team for consultation guidance, appointment intake, and pharmacy communication." />
          <p className="mt-4 text-sm text-slate-700">{hospitalData.phone}</p>
        </GlassCard>
      </ImageSplitSection>

      <AnimatedReveal>
        <div className="relative overflow-hidden rounded-2xl border border-slate-200 shadow-soft">
          <HealthcareImage src={contact.community.src} alt={contact.community.alt} className="aspect-[21/9] w-full object-cover" />
          <div className="absolute inset-0 bg-trustBlue-950/70" />
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center text-white">
            <MapPin className="h-8 w-8 text-emeraldSoft-300" />
            <p className="mt-4 text-sm font-semibold">Interactive Map Placeholder</p>
            <p className="mt-2 text-xs text-slate-200">{hospitalData.landmark}</p>
          </div>
        </div>
      </AnimatedReveal>
    </div>
  );
}
