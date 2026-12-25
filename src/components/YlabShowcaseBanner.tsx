"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  Briefcase,
  Building2,
  CheckCircle2,
  Compass,
  HeartHandshake,
  Layers,
  ShieldCheck,
  UserCheck,
  Zap,
} from "lucide-react";
import { withBasePath } from "@/lib/paths";

const TALENT_PATHS = [
  {
    title: "Tous Contrats",
    text: "CDI, CDD, Intérim, Alternance, Stage & Insertion.",
    icon: Layers,
  },
  {
    title: "Sans Barrière",
    text: "Des opportunités ouvertes même sans diplôme.",
    icon: CheckCircle2,
  },
  {
    title: "Suivi Humain",
    text: "Un accompagnement attentif jusqu'à l'embauche.",
    icon: HeartHandshake,
  },
];

const EMPLOYER_PATHS = [
  {
    title: "Recrutement Ciblé",
    text: "Rencontrez des profils motivés et préparés.",
    icon: Briefcase,
  },
  {
    title: "100% Vérifiées",
    text: "Chaque annonce est contrôlée avant publication.",
    icon: ShieldCheck,
  },
  {
    title: "Réactivité",
    text: "Suivi fluide et transparent des candidatures.",
    icon: Zap,
  },
];

export function YlabShowcaseBanner() {
  const sectionRef = useRef<HTMLElement>(null);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  }

  function handleMouseLeave() {
    setSpotlight((prev) => ({ ...prev, active: false }));
  }

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#F4F6FB] to-white border-b border-indigo-100 py-14 sm:py-16"
    >
      {/* Spotlight interactif au passage de la souris */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(540px circle at ${spotlight.x}% ${spotlight.y}%, rgba(37, 99, 235, 0.11), rgba(9, 15, 54, 0.03) 45%, transparent 75%)`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête Carrefour */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#EEF2FF] border border-[#C7D2FE] px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#090F36] mb-3">
            <Compass className="h-3.5 w-3.5 text-[#2563EB]" />
            Le Carrefour de l&apos;Emploi CapTalent
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#090F36] tracking-tight">
            Là où les <span className="text-[#2563EB]">Talents</span> et les{" "}
            <span className="text-[#2563EB]">Employeurs</span> se rencontrent
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Deux univers qui convergent au cœur d&apos;une même plateforme pour
            bâtir des parcours durables.
          </p>
        </div>

        {/* Schéma Carrefour : Talents (gauche) -> Noyau Ylab (centre) <- Employeurs (droite) */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Lignes de flux animées convergentes vers le centre (Desktop) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 320"
            preserveAspectRatio="none"
            className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full z-0"
          >
            {/* Flux Gauche (Talents) -> Centre */}
            <path
              d="M 350 55 C 460 55, 490 160, 560 160"
              fill="none"
              stroke="#C7D2FE"
              strokeWidth="2.5"
            />
            <path
              d="M 350 55 C 460 55, 490 160, 560 160"
              fill="none"
              stroke="#2563EB"
              strokeWidth="2.5"
              strokeDasharray="10 14"
              className="animate-ylab-flow"
            />

            <path
              d="M 350 160 L 560 160"
              fill="none"
              stroke="#C7D2FE"
              strokeWidth="2.5"
            />
            <path
              d="M 350 160 L 560 160"
              fill="none"
              stroke="#090F36"
              strokeWidth="2.5"
              strokeDasharray="10 14"
              className="animate-ylab-flow"
            />

            <path
              d="M 350 265 C 460 265, 490 160, 560 160"
              fill="none"
              stroke="#C7D2FE"
              strokeWidth="2.5"
            />
            <path
              d="M 350 265 C 460 265, 490 160, 560 160"
              fill="none"
              stroke="#2563EB"
              strokeWidth="2.5"
              strokeDasharray="10 14"
              className="animate-ylab-flow"
            />

            {/* Flux Droite (Employeurs) -> Centre */}
            <path
              d="M 850 55 C 740 55, 710 160, 640 160"
              fill="none"
              stroke="#C7D2FE"
              strokeWidth="2.5"
            />
            <path
              d="M 850 55 C 740 55, 710 160, 640 160"
              fill="none"
              stroke="#090F36"
              strokeWidth="2.5"
              strokeDasharray="10 14"
              className="animate-ylab-flow"
            />

            <path
              d="M 850 160 L 640 160"
              fill="none"
              stroke="#C7D2FE"
              strokeWidth="2.5"
            />
            <path
              d="M 850 160 L 640 160"
              fill="none"
              stroke="#2563EB"
              strokeWidth="2.5"
              strokeDasharray="10 14"
              className="animate-ylab-flow"
            />

            <path
              d="M 850 265 C 740 265, 710 160, 640 160"
              fill="none"
              stroke="#C7D2FE"
              strokeWidth="2.5"
            />
            <path
              d="M 850 265 C 740 265, 710 160, 640 160"
              fill="none"
              stroke="#090F36"
              strokeWidth="2.5"
              strokeDasharray="10 14"
              className="animate-ylab-flow"
            />
          </svg>

          {/* Colonne Gauche : Pôle Talents */}
          <div className="lg:col-span-4 relative z-10 space-y-3.5">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#2563EB] px-1">
              <UserCheck className="h-4 w-4" />
              Côté Chercheurs d&apos;emploi
            </div>
            {TALENT_PATHS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-[#C7D2FE] bg-white p-4 shadow-[0_8px_22px_-6px_rgba(9,15,54,0.12)] transition-all duration-300 hover:translate-x-1.5 hover:border-[#2563EB] select-none cursor-default"
                >
                  <div className="flex items-start gap-3">
                    <div className="h-10 w-10 rounded-xl bg-[#EEF2FF] text-[#2563EB] flex items-center justify-center shrink-0 group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-extrabold text-[#090F36]">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-0.5 leading-snug">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Centre : Noyau Carrefour Ylab */}
          <div className="lg:col-span-4 relative z-10 flex flex-col items-center justify-center py-4">
            <div className="relative flex items-center justify-center w-60 h-60 sm:w-64 sm:h-64">
              {/* Onde de rencontre */}
              <div className="absolute inset-0 rounded-full border-2 border-[#2563EB]/20 animate-ylab-pulse-ring" />

              {/* Cercle orbital extérieur */}
              <svg
                viewBox="0 0 200 200"
                className="absolute inset-2 w-[calc(100%-1rem)] h-[calc(100%-1rem)] animate-ylab-orbit"
              >
                <circle
                  cx="100"
                  cy="100"
                  r="90"
                  fill="none"
                  stroke="#090F36"
                  strokeWidth="2"
                  strokeDasharray="44 18 16 20"
                  strokeLinecap="round"
                />
              </svg>

              {/* Cercle orbital intérieur */}
              <svg
                viewBox="0 0 200 200"
                className="absolute inset-6 w-[calc(100%-3rem)] h-[calc(100%-3rem)] animate-ylab-orbit-reverse"
              >
                <circle
                  cx="100"
                  cy="100"
                  r="86"
                  fill="none"
                  stroke="#2563EB"
                  strokeWidth="2"
                  strokeDasharray="30 20 12 18"
                  strokeLinecap="round"
                />
              </svg>

              {/* Cœur du carrefour avec logo Ylab */}
              <div className="relative z-10 h-36 w-36 rounded-full bg-white border-2 border-[#C7D2FE] shadow-[0_14px_32px_-8px_rgba(9,15,54,0.22)] flex flex-col items-center justify-center text-center p-4">
                <Image
                  src={withBasePath("/images/ylab.svg")}
                  alt="Carrefour CapTalent"
                  width={56}
                  height={60}
                  className="h-14 w-auto"
                />
                <span className="mt-1 text-[10px] font-extrabold uppercase tracking-wider text-[#2563EB]">
                  Rencontre
                </span>
              </div>
            </div>
            <p className="mt-2 text-xs font-bold text-[#090F36] text-center max-w-[240px]">
              Un point de convergence unique pour un recrutement humain et
              durable
            </p>
          </div>

          {/* Colonne Droite : Pôle Employeurs */}
          <div className="lg:col-span-4 relative z-10 space-y-3.5">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#090F36] px-1 lg:justify-end lg:w-full">
              <Building2 className="h-4 w-4 text-[#2563EB]" />
              Côté Employeurs Engagés
            </div>
            {EMPLOYER_PATHS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-[#090F36]/15 bg-[#090F36] text-white p-4 shadow-[0_8px_22px_-6px_rgba(9,15,54,0.22)] transition-all duration-300 hover:-translate-x-1.5 hover:border-[#2563EB] select-none cursor-default"
                >
                  <div className="flex items-start gap-3">
                    <div className="h-10 w-10 rounded-xl bg-white/15 text-[#93C5FD] flex items-center justify-center shrink-0 group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-extrabold text-white">
                        {item.title}
                      </h3>
                      <p className="text-xs text-indigo-100 mt-0.5 leading-snug">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
