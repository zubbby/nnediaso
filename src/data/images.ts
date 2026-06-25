export type ImageAsset = {
  src: string;
  alt: string;
};

function local(file: string, alt: string): ImageAsset {
  return {
    src: `/assets/images/${file}`,
    alt,
  };
}

export const pageImages = {
  home: {
    hero: local("hero-hospital.jpg", "Modern hospital corridor representing compassionate family healthcare"),
    mission: local("doctor-consultation.jpg", "Doctor providing attentive and compassionate patient care"),
    community: local("community-health.jpg", "Healthcare professional supporting community wellness"),
    services: local("nurse-care.jpg", "Nursing team delivering quality clinical care"),
    facility: local("facility.jpg", "Healthcare facility dedicated to accessible medical services"),
  },
  about: {
    hero: local("surgery.jpg", "Hospital environment reflecting decades of medical excellence"),
    foundation: local("partnership.jpg", "Founding commitment to compassionate community healthcare"),
    mission: local("stethoscope.jpg", "Medical professionalism rooted in patient-centered care"),
    vision: local("outreach.jpg", "Community health vision focused on accessible wellness"),
    recognition: local("administration.jpg", "Institutional governance and trusted healthcare leadership"),
  },
  services: {
    hero: local("paediatrics.jpg", "Comprehensive clinical services for families and patients"),
    maternity: local("maternity.jpg", "Maternity services supporting mothers and families"),
    paediatrics: local("paediatrics.jpg", "Paediatric care for children with empathy and safety"),
    surgery: local("surgery.jpg", "Surgical care delivered with clinical excellence"),
    laboratory: local("laboratory.jpg", "Laboratory diagnostics supporting accurate treatment"),
    physiotherapy: local("physiotherapy.jpg", "Physiotherapy rehabilitation and movement recovery"),
    eyeClinic: local("eye-clinic.jpg", "Eye clinic services for visual health assessment"),
    ent: local("ent-care.jpg", "ENT care for ear, nose, and throat health"),
    immunisation: local("immunisation.jpg", "Immunisation services for preventive community health"),
  },
  departments: {
    hero: local("hero-hospital.jpg", "Hospital departments working together for patient care"),
    administration: local("administration.jpg", "Administration wing coordinating hospital governance"),
    clinical: local("nurse-care.jpg", "Clinical and nursing units delivering bedside care"),
    pharmacy: local("pharmacy.jpg", "Pharmacy team supporting medication management"),
    laboratory: local("laboratory.jpg", "Diagnostic laboratory supporting clinical decisions"),
  },
  appointment: {
    hero: local("doctor-consultation.jpg", "Consultation and appointment guidance for patient visits"),
    consultation: local("doctor-consultation.jpg", "Doctor consultation and clinical intake review"),
    maternity: local("maternity.jpg", "Maternity support and pregnancy care planning"),
    accessibility: local("community-health.jpg", "Accessible healthcare for all social strata"),
    reception: local("reception.jpg", "Hospital reception supporting patient intake"),
  },
  refill: {
    hero: local("pharmacy.jpg", "Pharmacy services and prescription refill guidance"),
    process: local("stethoscope.jpg", "Professional prescription review and refill coordination"),
    medication: local("medication.jpg", "Medication management and safe dispensing support"),
    pharmacy: local("doctor-consultation.jpg", "Pharmacist communication for patient medication guidance"),
    dispensing: local("laboratory.jpg", "Pharmacy team ensuring continuity of care"),
  },
  news: {
    hero: local("outreach.jpg", "Community health programs and public outreach activities"),
    community: local("community-health.jpg", "Community health programs improving local wellness"),
    workshops: local("doctor-consultation.jpg", "Public health workshops on patient care and prevention"),
    screening: local("laboratory.jpg", "Local screening programs supporting early care access"),
    partnership: local("partnership.jpg", "Marie Stopes collaboration strengthening healthcare delivery"),
    bluestar: local("administration.jpg", "BlueStar Healthcare Network coordinated healthcare activities"),
  },
  contact: {
    hero: local("hospital-building.jpg", "Nnediaso Hospital and Maternity location in Ihiala"),
    reception: local("reception.jpg", "Hospital reception ready to assist patients and families"),
    location: local("hospital-building.jpg", "Hospital building near Umudimogo Road landmark"),
    careTeam: local("nurse-care.jpg", "Care team available for consultation and communication"),
    community: local("outreach.jpg", "Community-focused healthcare institution serving Ihiala"),
  },
} as const;

export const serviceImages: Record<string, ImageAsset> = {
  "Maternity Services": pageImages.services.maternity,
  "Safe Motherhood": pageImages.appointment.maternity,
  Paediatrics: pageImages.services.paediatrics,
  Surgery: pageImages.services.surgery,
  "Eye Clinic": pageImages.services.eyeClinic,
  ENT: pageImages.services.ent,
  Physiotherapy: pageImages.services.physiotherapy,
  Laboratory: pageImages.services.laboratory,
  Immunisation: pageImages.services.immunisation,
};

export const fallbackImage = local("hero-hospital.jpg", "Healthcare facility");
