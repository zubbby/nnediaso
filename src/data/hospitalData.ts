import {
  Activity,
  Baby,
  Building2,
  CalendarDays,
  Ear,
  Eye,
  FlaskConical,
  HandHeart,
  HeartHandshake,
  HeartPulse,
  Home,
  Microscope,
  Phone,
  ShieldCheck,
  Stethoscope,
  Syringe,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const hospitalData = {
  name: "Nnediaso Hospital and Maternity",
  logo: "/assets/logo.png",
  founded: "12th March 1995",
  milestone: "31 Years of Excellence",
  founders: "Engr. Fabian Ozigbo and his wife",
  legalStatus: "Government-recognized private hospital",
  partnerships: ["Marie Stopes", "BlueStar Healthcare Network"] as const,
  phone: "+234 803 587 6396",
  email: "Nnediasohm@gmail.com",
  address: "No. 6 Umudimogo Rd, Ihiala",
  landmark: "Beside Fidelity Bank, Umudimogo Rd, Ihiala along Orlu Road",
  vision:
    "To be a leading healthcare institution that delivers compassionate, innovative, and high-quality medical services, transforming the health and well-being of our community while ensuring that effective healthcare is accessible to everyone.",
  mission:
    "Our mission is to provide exceptional health services that prioritize patient care, wellness, and education. Founded by Engr. Fabian Ozigbo and his wife Mrs Henrietta Ozoigbo (staff nurse/ midwife) and inspired by a commitment to cost-effective healthcare, Nnediaso Hospital aims to serve even the least among us, ensuring that quality care is affordable and accessible.",
  whatsappUrl: "https://wa.me/2348035876396",
};

export type ServiceTitle =
  | "Maternity Services"
  | "Safe Motherhood"
  | "Paediatrics"
  | "Surgery"
  | "Eye Clinic"
  | "ENT"
  | "Physiotherapy"
  | "Laboratory"
  | "Immunisation";

export type CoreValueTitle =
  | "Compassion"
  | "Integrity"
  | "Excellence"
  | "Community"
  | "Collaboration"
  | "Respect"
  | "Accessibility";

export type Service = {
  title: ServiceTitle;
  icon: LucideIcon;
  description: string;
};

export type CoreValue = {
  title: CoreValueTitle;
  icon: LucideIcon;
  meaning: string;
};

export const siteRoutes = [
  { label: "Home", path: "/", icon: Home },
  { label: "About", path: "/about", icon: Users },
  { label: "Services", path: "/services", icon: Stethoscope },
  { label: "Departments", path: "/departments", icon: Building2 },
  { label: "Appointment", path: "/appointment", icon: CalendarDays },
  { label: "Contacts", path: "/contact", icon: Phone },
] as const;

export const services: Service[] = [
  {
    title: "Maternity Services",
    icon: Baby,
    description:
      "Compassionate maternity care focused on patient safety, wellness, and family support throughout the maternal care journey.",
  },
  {
    title: "Safe Motherhood",
    icon: HandHeart,
    description:
      "Safe motherhood support that prioritizes education, wellness, and accessible care for mothers in our community.",
  },
  {
    title: "Paediatrics",
    icon: HeartPulse,
    description:
      "Paediatric care delivered with empathy and high standards of medical proficiency for children and families.",
  },
  {
    title: "Surgery",
    icon: ShieldCheck,
    description:
      "Surgical services guided by safety, integrity, and excellence in clinical practice and patient-centered care.",
  },
  {
    title: "Eye Clinic",
    icon: Eye,
    description:
      "Eye clinic services focused on quality assessment and compassionate care for visual health needs.",
  },
  {
    title: "ENT",
    icon: Ear,
    description:
      "ENT care for ear, nose, and throat health with respectful, prompt, and cost-effective service delivery.",
  },
  {
    title: "Physiotherapy",
    icon: Activity,
    description:
      "Physiotherapy support that helps patients restore movement, strength, and confidence through guided rehabilitation.",
  },
  {
    title: "Laboratory",
    icon: FlaskConical,
    description:
      "Laboratory services that support accurate diagnosis and informed treatment through dependable diagnostic processes.",
  },
  {
    title: "Immunisation",
    icon: Syringe,
    description:
      "Immunisation services that strengthen community health protection through accessible preventive care.",
  },
];

export const coreValues: CoreValue[] = [
  {
    title: "Compassion",
    icon: HandHeart,
    meaning: "Love-driven, empathetic care for every patient who walks through our doors.",
  },
  {
    title: "Integrity",
    icon: ShieldCheck,
    meaning: "Transparent clinical and administrative practices rooted in absolute trust.",
  },
  {
    title: "Excellence",
    icon: HeartPulse,
    meaning: "Maintaining high standards of safety and medical proficiency.",
  },
  {
    title: "Community",
    icon: Users,
    meaning: "Deep commitment to improving local public health across Ihiala.",
  },
  {
    title: "Collaboration",
    icon: HeartHandshake,
    meaning: "Seamless teamwork between administrative, clinical, and ancillary wings.",
  },
  {
    title: "Respect",
    icon: Stethoscope,
    meaning: "Total honor and dignity extended to patients, families, and staff alike.",
  },
  {
    title: "Accessibility",
    icon: Microscope,
    meaning: "Ensuring cost-effective, prompt healthcare delivery for all social strata.",
  },
];

export const adminWing = [
  { title: "Management Board", description: "Provides governance and strategic direction for institutional excellence." },
  { title: "Chief Medical Director", description: "Leads clinical quality, safety standards, and medical service coordination." },
  { title: "HR", description: "Supports workforce coordination across administrative and clinical operations." },
  { title: "Medical Records", description: "Maintains accurate patient records and continuity of care documentation." },
];

export const clinicalWing = [
  { title: "Doctors Unit", description: "Delivers clinical assessment, treatment planning, and patient follow-up guidance." },
  { title: "Nursing Department", description: "Provides bedside care, observations, and compassionate patient support." },
  { title: "Pharmacy Team", description: "Supports medication guidance, safe dispensing, and refill coordination." },
  { title: "Diagnostic Lab", description: "Provides diagnostic support for informed and timely treatment decisions." },
  { title: "Support Staff", description: "Enables smooth hospital operations and patient-facing service delivery." },
];

export const newsStories = [
  {
    title: "Community Health Programs",
    body: "Community-centered health support initiatives focused on improving wellness outcomes across Ihiala.",
  },
  {
    title: "Public Health Workshops",
    body: "Educational outreach sessions that strengthen awareness around patient care, wellness, and prevention.",
  },
  {
    title: "Local Screening Programs",
    body: "Screening-focused outreach supporting early identification and timely access to care pathways.",
  },
  {
    title: "Marie Stopes Collaboration",
    body: "Strategic activity aligned with Marie Stopes to reinforce compassionate and accessible healthcare delivery.",
  },
  {
    title: "BlueStar Healthcare Network Activities",
    body: "Partnership activities with BlueStar Healthcare Network supporting coordinated healthcare impact.",
  },
] as const;

export const trustBadges = [
  { label: "Established 1995", detail: "Founded 12th March 1995" },
  { label: "31 Years of Excellence", detail: hospitalData.milestone },
  { label: "Government Recognized", detail: hospitalData.legalStatus },
  { label: "BlueStar Healthcare Network", detail: "Strategic healthcare partnership" },
] as const;
