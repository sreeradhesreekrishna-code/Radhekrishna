import React, { useState } from "react";
import { buildWhatsAppUrl } from "@/utils/whatsapp";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { CheckCircle2, Flower2, MessageCircle, Send } from "lucide-react";

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProgram?: string;
}

export function ConsultationModal({ isOpen, onClose, defaultProgram }: ConsultationModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    program: defaultProgram || "Spiritual Consultation",
    message: "",
  });

  const getWhatsAppMessageUrl = () => {
    const text = `Hello! My name is ${formData.name || "Seeker"}. I would like to inquire regarding: *${formData.program || "Spiritual Consultation"}* at Radhe Krishna Tapovan.\nPhone: ${formData.phone || "N/A"}\nEmail: ${formData.email || "N/A"}\nMessage: ${formData.message || "Please share guidance and available slots."}`;
    return buildWhatsAppUrl(text);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleReset()}>
      <DialogContent className="max-w-md border-[#A9691C]/20 bg-[#FFFFFF] text-[#2B1208] shadow-2xl">
        <DialogHeader>
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#4B301B] font-medium">
            <Flower2 className="h-4 w-4 text-[#D49D44]" />
            <span>Radhe Krishna Spiritual Sanctuary</span>
          </div>
          <DialogTitle className="font-display text-2xl font-normal text-[#7A1717]">
            {submitted ? "Blessings & Gratitude" : "Book a Consultation / Join a Program"}
          </DialogTitle>
          <DialogDescription className="text-[#4B301B] font-sans text-xs sm:text-sm">
            {submitted
              ? "Your request has been received. You can also connect instantly on WhatsApp below."
              : "Begin your journey towards inner peace, devotion, and Krishna Consciousness."}
          </DialogDescription>
        </DialogHeader>

        {submitted ? (
          <div className="py-6 text-center space-y-4">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF8E8] text-[#4B301B] border border-[#D49D44]/40">
              <CheckCircle2 className="h-10 w-10 text-[#138808]" />
            </div>
            <h3 className="font-display text-lg text-[#2B1208]">Hari Om! Request Initiated</h3>
            <p className="text-xs sm:text-sm font-sans text-[#4B301B]">
              Thank you, <span className="text-[#2B1208] font-semibold">{formData.name || "Seeker"}</span>. We are ready to assist you with: <span className="font-semibold text-[#7A1717]">{formData.program}</span>.
            </p>

            <div className="pt-2 space-y-2.5">
              <a
                href={getWhatsAppMessageUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#138808] hover:bg-[#0f6b06] text-white font-bold py-3.5 px-6 text-xs uppercase tracking-[0.18em] transition duration-300 rounded-md shadow-md"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Continue to WhatsApp (Instant Reply)</span>
              </a>

              <button
                type="button"
                onClick={handleReset}
                className="w-full bg-[#FFF8E8] border border-[#D49D44]/40 hover:bg-[#D49D44] text-[#2B1208] font-bold py-2.5 px-6 text-xs uppercase tracking-[0.18em] transition duration-300 rounded-md cursor-pointer"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 pt-2">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#4B301B] mb-1 font-semibold">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Your full name"
                className="w-full rounded-md border border-[#A9691C]/20 bg-[#FFFDF8] px-4 py-2.5 text-sm text-[#2B1208] placeholder-[#957C62] focus:border-[#D49D44] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#4B301B] mb-1 font-semibold">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your.email@example.com"
                  className="w-full rounded-md border border-[#A9691C]/20 bg-[#FFFDF8] px-4 py-2.5 text-sm text-[#2B1208] placeholder-[#957C62] focus:border-[#D49D44] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#4B301B] mb-1 font-semibold">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 99 95 96 95 29"
                  className="w-full rounded-md border border-[#A9691C]/20 bg-[#FFFDF8] px-4 py-2.5 text-sm text-[#2B1208] placeholder-[#957C62] focus:border-[#D49D44] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#4B301B] mb-1 font-semibold">
                Select Program or Offering
              </label>
              <select
                value={formData.program}
                onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                className="w-full rounded-md border border-[#A9691C]/20 bg-[#FFFDF8] px-4 py-2.5 text-sm text-[#2B1208] focus:border-[#D49D44] focus:outline-none"
              >
                <option value="Spiritual Consultation">Personal Spiritual Consultation</option>
                <option value="One Day with Krishna">One Day with Krishna</option>
                <option value="7 Days Ashram Immersion">7 Days Ashram Immersion</option>
                <option value="Pradakshina & Kirtan">Pradakshina & Kirtan</option>
                <option value="Vedic Astrology Diploma">Vedic Astrology Diploma</option>
                <option value="Sound Healing Diploma">Sound Healing Diploma</option>
                <option value="Vedic Vastu Shastra Diploma">Vedic Vastu Shastra Diploma</option>
                <option value="Vedic Numerology Diploma">Vedic Numerology Diploma</option>
                <option value="Kapalabhati Shastra Diploma">Kapalabhati Shastra Diploma</option>
                <option value="Reiki Healing Diploma">Reiki Healing Diploma</option>
                <option value="Pranic Healing Diploma">Pranic Healing Diploma</option>
                <option value="Crystal Healing Diploma">Crystal Healing Diploma</option>
                <option value="Sacred Store Inquiry">Sacred Store Item Inquiry</option>
                <option value="Community Seva & Annadanam">Community Seva & Annadanam</option>
                <option value="Tridevana Project Inquiry">Tridevana Project Inquiry</option>
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#4B301B] mb-1 font-semibold">
                Message / Specific Goal
              </label>
              <textarea
                rows={2}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Share your questions or preferred schedule..."
                className="w-full rounded-md border border-[#A9691C]/20 bg-[#FFFDF8] px-4 py-2 text-sm text-[#2B1208] placeholder-[#957C62] focus:border-[#D49D44] focus:outline-none"
              />
            </div>

            <div className="pt-1 space-y-2">
              <button
                type="submit"
                className="w-full btn-red-luxury inline-flex items-center justify-center gap-2 py-3 px-6 text-xs uppercase tracking-[0.2em] transition duration-300 rounded-md cursor-pointer shadow-sm"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Submit Booking Request</span>
              </button>

              <a
                href={getWhatsAppMessageUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#FFF8E8] border border-[#D49D44]/50 hover:bg-[#D49D44] hover:text-[#2B1208] text-[#7A1717] font-bold py-2.5 px-6 text-xs uppercase tracking-[0.16em] transition duration-300 rounded-md"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Or Chat Directly on WhatsApp</span>
              </a>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
