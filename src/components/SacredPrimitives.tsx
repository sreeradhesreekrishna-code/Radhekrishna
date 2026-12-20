import React, { useEffect, useRef, useState } from "react";

/* -------- Reveal on Scroll Component -------- */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: keyof HTMLElementTagNameMap;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return React.createElement(
    Tag,
    {
      ref: ref as React.Ref<HTMLElement>,
      style: {
        opacity: shown ? 1 : 0,
        transform: shown ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.8s ${delay}ms cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s ${delay}ms cubic-bezier(0.16, 1, 0.3, 1)`,
      },
      className,
    },
    children
  );
}

/* -------- Traditional Temple Diya (Sacred Flame) Component -------- */
export function TempleDiya({ className = "size-4 text-[#7A1717]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={`inline-block shrink-0 ${className}`}
      aria-hidden="true"
    >
      <path
        d="M12 2C10.5 4.5 9 6.8 9 9.5C9 11.5 10.3 13 12 13C13.7 13 15 11.5 15 9.5C15 6.8 13.5 4.5 12 2Z"
        className="opacity-95"
      />
      <path
        d="M12 5.5C11.3 6.8 10.5 8 10.5 9.5C10.5 10.6 11.2 11.5 12 11.5C12.8 11.5 13.5 10.6 13.5 9.5C13.5 8 12.7 6.8 12 5.5Z"
        fill="currentColor"
        opacity="0.5"
      />
      <path d="M4 14C4.5 18 8 20 12 20C16 20 19.5 18 20 14C20 13.5 19.5 13 18.8 13H5.2C4.5 13 4 13.5 4 14Z" />
      <path
        d="M9 20.5H15C15.5 20.5 16 21 16 21.5C16 22 15.5 22.5 15 22.5H9C8.5 22.5 8 22 8 21.5C8 21 8.5 20.5 9 20.5Z"
        opacity="0.85"
      />
    </svg>
  );
}

/* -------- Section Header (Centered) -------- */
export function SectionHeaderCenter({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
      <div className="flex items-center justify-center gap-2.5 mb-2.5">
        <TempleDiya className="size-3.5 text-[#D49D44]" />
        <span className="h-px w-8 bg-[#D49D44]/40" />
        <TempleDiya className="size-4 text-[#7A1717]" />
        <span className="h-px w-8 bg-[#D49D44]/40" />
        <TempleDiya className="size-3.5 text-[#D49D44]" />
      </div>
      <h2 className="font-display text-3xl sm:text-4xl text-[#7A1717] font-normal tracking-tight">
        {title}
      </h2>
      <div className="gold-line mt-4 mx-auto w-28" />
      {subtitle && (
        <p className="mt-3 text-sm sm:text-base text-[#4B301B] font-sans leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* -------- Decorative Gold Lotus Separator -------- */
export function SacredDivider() {
  return (
    <div className="my-16 flex items-center justify-center gap-4 opacity-85">
      <span className="h-px w-16 sm:w-28 bg-gradient-to-r from-transparent to-[#D49D44]/60" />
      <TempleDiya className="size-4 text-[#D49D44]" />
      <span className="text-[#D49D44] text-xs uppercase tracking-[0.25em] font-serif font-bold">
        RADHE RADHE
      </span>
      <TempleDiya className="size-4 text-[#D49D44]" />
      <span className="h-px w-16 sm:w-28 bg-gradient-to-l from-transparent to-[#D49D44]/60" />
    </div>
  );
}
