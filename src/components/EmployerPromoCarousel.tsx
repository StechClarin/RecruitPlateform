"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Megaphone,
  Sparkles,
} from "lucide-react";
import { EmployerPromo } from "@/lib/types";

interface EmployerPromoCarouselProps {
  promos: EmployerPromo[];
  onActionAnchor?: (anchor: string) => void;
}

const TONE_STYLES: Record<
  EmployerPromo["tone"],
  {
    wrapper: string;
    badge: string;
    title: string;
    desc: string;
    cta: string;
    dotActive: string;
  }
> = {
  dark: {
    wrapper: "bg-gradient-to-r from-[#090F36] via-[#27272A] to-[#0F172A] text-white",
    badge: "bg-[#60A5FA] text-[#090F36]",
    title: "text-white",
    desc: "text-indigo-50/90",
    cta: "bg-[#60A5FA] hover:bg-[#eab308] text-[#090F36]",
    dotActive: "bg-[#60A5FA]",
  },
  amber: {
    wrapper: "bg-gradient-to-r from-[#090F36] via-[#2563EB] to-[#3B82F6] text-white",
    badge: "bg-white text-[#1E3A8A]",
    title: "text-white",
    desc: "text-indigo-50",
    cta: "bg-[#090F36] hover:bg-black text-white",
    dotActive: "bg-white",
  },
  gold: {
    wrapper: "bg-gradient-to-r from-[#EEF2FF] via-[#F5F7FF] to-[#C7D2FE] text-slate-900 border border-[#3B82F6]/40",
    badge: "bg-[#090F36] text-[#60A5FA]",
    title: "text-slate-900",
    desc: "text-slate-700",
    cta: "bg-[#090F36] hover:bg-[#1E3A8A] text-white",
    dotActive: "bg-[#090F36]",
  },
};

export function EmployerPromoCarousel({
  promos,
  onActionAnchor,
}: EmployerPromoCarouselProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const visiblePromos = promos.filter((p) => p.active);

  useEffect(() => {
    if (paused || visiblePromos.length <= 1) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % visiblePromos.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused, visiblePromos.length]);

  if (visiblePromos.length === 0) return null;

  const safeIndex = active % visiblePromos.length;
  const promo = visiblePromos[safeIndex];
  const tone = TONE_STYLES[promo.tone] || TONE_STYLES.dark;

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={`relative overflow-hidden rounded-2xl p-6 sm:p-8 shadow-sm transition-colors duration-500 ${tone.wrapper}`}
    >
      {/* Décor orbital Ylab discret */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 opacity-15"
      >
        <svg viewBox="0 0 120 130" className="w-48 h-48">
          <circle
            cx="60"
            cy="64"
            r="46"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeDasharray="36 16"
          />
          <path
            d="M 60 14 Q 63.5 48 64.5 52 Q 67 55 110 38 Q 72 64 70 67 Q 64 75 60 114 Q 56.5 80 54.5 76 Q 50 73 11 97 Q 48 65 50 61 Q 54 53 60 14 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2.5 max-w-2xl">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider ${tone.badge}`}
            >
              <Megaphone className="h-3 w-3" />
              {promo.badge}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold opacity-80">
              Espace Communication Employeur
            </span>
          </div>

          <h2 className={`text-xl sm:text-2xl font-extrabold leading-snug ${tone.title}`}>
            {promo.title}
          </h2>

          <p className={`text-sm leading-relaxed ${tone.desc}`}>
            {promo.description}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-4 shrink-0">
          {promo.ctaLabel && promo.ctaHref && (
            promo.ctaHref.startsWith("#") && onActionAnchor ? (
              <button
                type="button"
                onClick={() => onActionAnchor(promo.ctaHref!)}
                className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-colors cursor-pointer shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)] ${tone.cta}`}
              >
                {promo.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <Link
                href={promo.ctaHref}
                className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-colors shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)] ${tone.cta}`}
              >
                {promo.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            )
          )}

          {visiblePromos.length > 1 && (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                {visiblePromos.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActive(idx)}
                    aria-label={`Annonce ${idx + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === safeIndex
                        ? `w-6 ${tone.dotActive}`
                        : "w-2 bg-current opacity-35 hover:opacity-65"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() =>
                    setActive(
                      (prev) =>
                        (prev - 1 + visiblePromos.length) % visiblePromos.length
                    )
                  }
                  aria-label="Annonce précédente"
                  className="h-8 w-8 rounded-lg border border-current/25 flex items-center justify-center hover:bg-black/10 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActive((prev) => (prev + 1) % visiblePromos.length)
                  }
                  aria-label="Annonce suivante"
                  className="h-8 w-8 rounded-lg border border-current/25 flex items-center justify-center hover:bg-black/10 cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

