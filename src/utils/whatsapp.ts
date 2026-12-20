import whatsappData from "@/data/whatsappMessages.json";

export const RADHE_KRISHNA_MAPS_URL = whatsappData.mapsUrl;
export const RADHE_KRISHNA_WHATSAPP_PHONE = whatsappData.whatsappPhone;
export const RADHE_KRISHNA_DISPLAY_PHONE = whatsappData.whatsappDisplayPhone;
export const RADHE_KRISHNA_SECONDARY_PHONE = whatsappData.secondaryPhone;
export const RADHE_KRISHNA_SECONDARY_DISPLAY_PHONE = whatsappData.secondaryDisplayPhone;
export const RADHE_KRISHNA_EMAIL = whatsappData.email;

/**
 * Builds a direct WhatsApp chat URL with encoded custom message
 */
export function buildWhatsAppUrl(message: string, phone: string = whatsappData.whatsappPhone): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

/**
 * Get WhatsApp URL for a specific Academy Course (matches by course ID or Title)
 */
export function getCourseWhatsAppUrl(courseIdOrTitle: string): string {
  const normalized = courseIdOrTitle.toLowerCase().replace(/[^a-z0-9]/g, "-").replace(/-+/g, "-");
  
  // Exact or partial key match in courses object
  for (const [key, msg] of Object.entries(whatsappData.courses)) {
    if (normalized.includes(key) || key.includes(normalized)) {
      return buildWhatsAppUrl(msg);
    }
  }

  // Fallback template
  const fallback = `Hello! I would like to inquire about the *${courseIdOrTitle}* Diploma program at Radhe Krishna Tapovan Academy. Please share syllabus, schedule and admission details.`;
  return buildWhatsAppUrl(fallback);
}

/**
 * Get WhatsApp URL for named sections (academyGeneral, store, consultation, experienceDay, tridevana, visit, etc.)
 */
export function getSectionWhatsAppUrl(sectionKey: keyof typeof whatsappData.sections | string): string {
  const msg = (whatsappData.sections as Record<string, string>)[sectionKey];
  if (msg) {
    return buildWhatsAppUrl(msg);
  }
  return buildWhatsAppUrl(whatsappData.sections.floatingChat);
}

/**
 * Dynamic helper used across components
 */
export function getWhatsAppUrl(topic: string, details?: string): string {
  // 1. Check Course Inquiries
  if (topic.startsWith("Academy Admission:") || topic.startsWith("Course:") || topic.startsWith("Academy:")) {
    const courseName = details || topic.replace(/^(Academy Admission:|Course:|Academy:)\s*/, "");
    return getCourseWhatsAppUrl(courseName);
  }

  // 2. Check Store Inquiries
  if (topic.startsWith("Store:") || topic === "Store" || topic === "Sacred Sanctuary Store") {
    return buildWhatsAppUrl(whatsappData.sections.store);
  }

  // 3. Check Consultation / Booking
  if (topic === "Consultation" || topic.startsWith("Consultation:") || topic === "Book a Consultation" || topic === "Contact Inquiries") {
    return buildWhatsAppUrl(whatsappData.sections.consultation);
  }

  // 4. Check Spiritual Journeys / Experience
  if (topic.includes("Experience a Day") || topic.includes("Experience a Day at the Tapovan")) {
    return buildWhatsAppUrl(whatsappData.sections.experienceDay);
  }

  if (topic.startsWith("Registration for:") || topic.startsWith("Journey:") || topic.startsWith("Program:")) {
    const prog = details || topic.replace(/^(Registration for:|Journey:|Program:)\s*/, "");
    const msg = whatsappData.templates.journeyRegistration.replace("{journeyName}", prog);
    return buildWhatsAppUrl(msg);
  }

  // 5. Check Seva / Sponsorships
  if (topic.startsWith("Sponsor:") || topic.startsWith("Seva:") || topic === "Seva" || topic.includes("Serve the Divine")) {
    const sevaName = details || topic.replace(/^(Sponsor:|Seva:)\s*/, "");
    const msg = whatsappData.templates.sevaSponsorship.replace("{itemName}", sevaName);
    return buildWhatsAppUrl(msg);
  }

  // 6. Check Tridevana
  if (topic === "Tridevana" || topic.includes("Tridevana")) {
    return buildWhatsAppUrl(whatsappData.sections.tridevana);
  }

  // 7. Check Visit / Directions
  if (topic === "Visit" || topic === "Directions" || topic.includes("Temple Office") || topic.includes("Tapovan Experience")) {
    return buildWhatsAppUrl(whatsappData.sections.visit);
  }

  // 8. General fallback
  const generalMsg = whatsappData.templates.generalInquiry.replace("{topic}", topic + (details ? ` (${details})` : ""));
  return buildWhatsAppUrl(generalMsg);
}

export default whatsappData;
