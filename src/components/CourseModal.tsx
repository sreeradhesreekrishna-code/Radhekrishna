import React from "react";
import { getCourseWhatsAppUrl } from "@/utils/whatsapp";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Clock,
  Globe,
  Award,
  CheckCircle2,
  BookOpen,
  ArrowRight,
  GraduationCap,
  MessageCircle,
} from "lucide-react";

export interface AcademyCourse {
  id: string;
  title: string;
  sanskritName?: string;
  tagline: string;
  duration: string;
  mode: string;
  fee?: string;
  accent: "gold" | "purple" | "red" | "green" | "amber" | "orange" | "parrotGreen" | "yellowGold" | string;
  badge: string;
  description: string;
  modules: string[];
  benefits?: string[];
  eligibility?: string;
  certification?: string;
}

interface CourseModalProps {
  course: AcademyCourse | null;
  isOpen: boolean;
  onClose: () => void;
  onEnroll: (courseTitle: string) => void;
}

export function CourseModal({ course, isOpen, onClose, onEnroll }: CourseModalProps) {
  if (!course) return null;

  const accentStyles = ({
    gold: {
      badge: "border-[#D49D44]/60 bg-[#FFF8E8] text-[#7A1717]",
      border: "border-[#D49D44]/50",
      pill: "bg-[#FFF8E8] text-[#7A1717] border-[#D49D44]/30",
      highlight: "text-[#7A1717]",
      headerBg: "bg-gradient-to-br from-[#FFFDF5] via-[#FFF8E8] to-[#FFF0C8]/60",
      bullet: "bg-[#D49D44]",
    },
    purple: {
      badge: "border-purple-300 bg-purple-100 text-purple-950",
      border: "border-purple-400/40",
      pill: "bg-purple-50/80 text-purple-900 border-purple-200",
      highlight: "text-purple-900",
      headerBg: "bg-gradient-to-br from-[#FAF5FF] via-[#F3E8FF] to-[#E9D5FF]/60",
      bullet: "bg-purple-600",
    },
    red: {
      badge: "border-red-300 bg-red-100 text-[#7A1717]",
      border: "border-red-400/40",
      pill: "bg-red-50/80 text-[#7A1717] border-red-200",
      highlight: "text-[#7A1717]",
      headerBg: "bg-gradient-to-br from-[#FFF1F2] via-[#FFE4E6] to-[#FECDD3]/60",
      bullet: "bg-[#7A1717]",
    },
    green: {
      badge: "border-emerald-300 bg-emerald-100 text-emerald-950",
      border: "border-emerald-400/40",
      pill: "bg-emerald-50/80 text-emerald-900 border-emerald-200",
      highlight: "text-emerald-900",
      headerBg: "bg-gradient-to-br from-[#F0FDF4] via-[#DCFCE7] to-[#BBF7D0]/60",
      bullet: "bg-emerald-600",
    },
    amber: {
      badge: "border-amber-300 bg-amber-100 text-amber-950",
      border: "border-amber-400/40",
      pill: "bg-amber-50/80 text-amber-900 border-amber-200",
      highlight: "text-amber-900",
      headerBg: "bg-gradient-to-br from-[#FFFBEB] via-[#FEF3C7] to-[#FDE68A]/60",
      bullet: "bg-amber-600",
    },
    orange: {
      badge: "border-orange-400 bg-orange-100 text-[#9A3412] font-bold",
      border: "border-orange-400/50",
      pill: "bg-orange-50 text-orange-900 border-orange-300",
      highlight: "text-orange-900",
      headerBg: "bg-gradient-to-br from-[#FFF7ED] via-[#FFEDD5] to-[#FED7AA]/70",
      bullet: "bg-[#EA580C]",
    },
    parrotGreen: {
      badge: "border-lime-400 bg-lime-100 text-[#365314] font-bold",
      border: "border-lime-400/50",
      pill: "bg-lime-50 text-lime-900 border-lime-300",
      highlight: "text-lime-900",
      headerBg: "bg-gradient-to-br from-[#F7FEE7] via-[#ECFCCB] to-[#D9F99D]/70",
      bullet: "bg-[#65A30D]",
    },
    yellowGold: {
      badge: "border-yellow-400 bg-yellow-100 text-[#713F12] font-bold",
      border: "border-yellow-400/50",
      pill: "bg-yellow-50 text-yellow-900 border-yellow-300",
      highlight: "text-yellow-900",
      headerBg: "bg-gradient-to-br from-[#FEFCE8] via-[#FEF08A] to-[#FDE047]/60",
      bullet: "bg-[#CA8A04]",
    },
  } as Record<string, { badge: string; border: string; pill: string; highlight: string; headerBg: string; bullet: string }>)[course.accent || "gold"] || {
    badge: "border-[#D49D44]/40 bg-[#FFF8E8] text-[#7A1717]",
    border: "border-[#D49D44]/50",
    pill: "bg-[#FFF8E8] text-[#7A1717] border-[#D49D44]/30",
    highlight: "text-[#7A1717]",
    headerBg: "bg-gradient-to-br from-[#FFFDF5] via-[#FFF8E8] to-[#FFF0C8]/60",
    bullet: "bg-[#D49D44]",
  };

  const whatsappUrl = getCourseWhatsAppUrl(course.id || course.title);

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl border border-[#A9691C]/30 bg-[#FFFDF8] text-[#2B1208] p-0 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Top Header Banner */}
        <div className={`relative p-6 sm:p-8 ${accentStyles.headerBg} border-b border-[#A9691C]/20 shrink-0`}>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2">
              <span className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider ${accentStyles.badge}`}>
                <GraduationCap className="h-3.5 w-3.5" />
                <span>{course.badge}</span>
              </span>
              {course.sanskritName && (
                <span className="font-serif italic text-xs text-[#4B301B]">
                  ({course.sanskritName})
                </span>
              )}
            </div>

            <span className="font-sans font-bold text-xs uppercase tracking-widest text-[#D49D44]">
              Diploma Program
            </span>
          </div>

          <DialogTitle className="font-display text-2xl sm:text-3xl text-[#2B1208] font-bold">
            {course.title}
          </DialogTitle>

          <p className="mt-2 font-serif italic text-sm sm:text-base text-[#7A1717] font-medium leading-relaxed">
            "{course.tagline}"
          </p>

          {/* Quick Key Facts Bar */}
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3 p-3.5 rounded-2xl border border-[#D49D44]/30 bg-[#FFFFFF] shadow-sm">
            <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#4B301B]/80 flex items-center gap-1">
                <Clock className="h-3 w-3 text-[#7A1717]" />
                <span>Duration</span>
              </span>
              <span className="font-display text-sm sm:text-base font-bold text-[#2B1208] mt-0.5">
                {course.duration}
              </span>
            </div>

            <div className="flex flex-col items-center sm:items-start text-center sm:text-left border-x border-[#A9691C]/15 px-2">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#4B301B]/80 flex items-center gap-1">
                <Globe className="h-3 w-3 text-[#7A1717]" />
                <span>Mode</span>
              </span>
              <span className="font-display text-sm sm:text-base font-bold text-[#2B1208] mt-0.5">
                {course.mode}
              </span>
            </div>

            <div className="col-span-2 sm:col-span-1 flex flex-col items-center sm:items-start text-center sm:text-left border-t sm:border-t-0 pt-2 sm:pt-0 border-[#A9691C]/15">
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#4B301B]/80 flex items-center gap-1">
                <Award className="h-3 w-3 text-[#7A1717]" />
                <span>Credential</span>
              </span>
              <span className="font-display text-xs sm:text-sm font-bold text-[#7A1717] mt-0.5">
                Professional Diploma
              </span>
            </div>
          </div>
        </div>

        {/* Scrollable Body Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-7 flex-1 font-sans text-xs sm:text-sm text-[#4B301B]">
          {/* Program Overview */}
          <div>
            <h4 className="font-display text-base text-[#2B1208] font-bold uppercase tracking-wider mb-2 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#7A1717]" />
              <span>Program Overview</span>
            </h4>
            <p className="leading-relaxed font-sans text-sm text-[#4B301B]">
              {course.description}
            </p>
          </div>

          {/* What You Will Learn */}
          <div>
            <h4 className="font-display text-base text-[#2B1208] font-bold uppercase tracking-wider mb-3 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#D49D44]" />
              <span>What You Will Learn</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {course.modules.map((mod, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-3 rounded-xl border border-[#A9691C]/15 bg-[#FFFFFF] shadow-sm hover:border-[#D49D44]/40 transition-colors"
                >
                  <span className="size-5 rounded-full bg-[#FFF8E8] border border-[#D49D44]/40 text-[#7A1717] font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="text-xs text-[#2B1208] font-medium leading-snug">
                    {mod}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Benefits */}
          {course.benefits && course.benefits.length > 0 && (
            <div>
              <h4 className="font-display text-base text-[#2B1208] font-bold uppercase tracking-wider mb-3 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#138808]" />
                <span>Key Highlights & Benefits</span>
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {course.benefits.map((b, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className={`size-1.5 rounded-full ${accentStyles.bullet} shrink-0 mt-1.5`} />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Eligibility & Certification */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-2xl border border-[#A9691C]/15 bg-[#FFF8E8]/60">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#7A1717] mb-1">
                Eligibility
              </div>
              <p className="text-xs text-[#4B301B] leading-relaxed">
                {course.eligibility || "Open to all sincere seekers, spiritual practitioners, and beginners. No prior prerequisites required."}
              </p>
            </div>

            <div className="p-4 rounded-2xl border border-[#A9691C]/15 bg-[#FFF8E8]/60">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#7A1717] mb-1">
                Certification
              </div>
              <p className="text-xs text-[#4B301B] leading-relaxed">
                {course.certification || "Professional Diploma accredited by Radhe Krishna Tapovan Academy upon completion of practical assessments."}
              </p>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-6 bg-[#FFFFFF] border-t border-[#A9691C]/20 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-[#A9691C]/25 bg-[#FFF8E8] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#4B301B] hover:bg-[#D49D44] hover:text-[#2B1208] transition cursor-pointer"
          >
            Close
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                onClose();
                onEnroll(course.title);
              }}
              className="rounded-md border border-[#D49D44]/50 bg-[#FFF8E8] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#7A1717] hover:bg-[#D49D44] hover:text-[#2B1208] transition cursor-pointer"
            >
              Request Callback
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-red-luxury inline-flex items-center gap-2 rounded-md px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] cursor-pointer shadow-md hover:scale-[1.02] transition-transform"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
