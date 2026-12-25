"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Building2,
  ChevronLeft,
  ChevronRight,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";

import { withBasePath } from "@/lib/paths";

interface HeroCarouselProps {
  publishedCount: number;
  employerCount: number;
  candidateCount: number;
}

const SLIDES = [
  {
    id: "mission",
    badge: "Insertion & Emploi",
    title: "Un pont direct entre employeurs engagés et chercheurs d'emploi.",
    subtitle:
      "CDI, CDD, Intérim, Alternance, Stage ou Contrats d'insertion : trouvez une opportunité vérifiée et adaptée à votre parcours.",
    ctaLabel: "Explorer les offres",
    ctaHref: "/offres",
    secondaryLabel: "Créer mon profil",
    secondaryHref: "/inscription",
    image: "/images/slide-1.jpg",
    overlayClass:
      "bg-gradient-to-r from-[#090F36]/90 via-[#0B1340]/75 to-[#090F36]/55",
    accentBar: "bg-[#60A5FA]",
    icon: Users,
  },
  {
    id: "employers",
    badge: "Espace Employeur",
    title: "Recrutez des talents motivés et valorisez votre engagement.",
    subtitle:
      "Déposez vos offres en quelques clics. Notre équipe vérifie chaque annonce avant publication et vous accompagne dans le suivi des candidatures.",
    ctaLabel: "Soumettre une offre",
    ctaHref: "/employeur",
    secondaryLabel: "Se connecter",
    secondaryHref: "/connexion",
    image: "/images/slide-2.jpg",
    overlayClass:
      "bg-gradient-to-r from-[#0B1340]/92 via-[#090F36]/78 to-[#2563EB]/50",
    accentBar: "bg-[#60A5FA]",
    icon: Building2,
  },
  {
    id: "quality",
    badge: "Accompagnement & Confiance",
    title: "Des offres contrôlées, un suivi humain à chaque étape.",
    subtitle:
      "Chaque annonce est relue et validée par nos conseillers d'insertion pour garantir des conditions claires, accessibles et inclusives.",
    ctaLabel: "Voir toutes les offres",
    ctaHref: "/offres",
    secondaryLabel: "Accéder à mon espace",
    secondaryHref: "/connexion",
    image: "/images/slide-3.jpg",
    overlayClass:
      "bg-gradient-to-r from-[#090F36]/88 via-[#0F172A]/70 to-[#3B82F6]/45",
    accentBar: "bg-[#60A5FA]",
    icon: ShieldCheck,
  },
];

export function HeroCarousel({
  publishedCount,
  employerCount,
  candidateCount,
}: HeroCarouselProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused]);

  const slide = SLIDES[active];
  const Icon = slide.icon;

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden bg-[#090F36] text-white h-[560px] sm:h-[520px] lg:h-[500px] flex flex-col justify-center"
    >
      {/* Images d'arrière-plan avec fondu */}
      {SLIDES.map((s, idx) => (
        <div
          key={s.id}
          aria-hidden={idx !== active}
          className={`absolute inset-0 transition-opacity duration-700 ${
            idx === active ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <Image
            src={withBasePath(s.image)}
            alt={s.title}
            fill
            priority={idx === 0}
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className={`absolute inset-0 ${s.overlayClass}`} />
        </div>
      ))}

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10 flex flex-col justify-between h-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center my-auto">
          {/* Texte slide */}
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-wider bg-white/15 text-white border border-white/25 backdrop-blur-xs">
              <span className={`h-2 w-2 rounded-full ${slide.accentBar}`} />
              {slide.badge}
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-tight drop-shadow-xs line-clamp-3 lg:min-h-[104px]">
              {slide.title}
            </h1>

            <p className="text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl text-indigo-50 line-clamp-3 lg:min-h-[56px]">
              {slide.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={slide.ctaHref}
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] hover:bg-[#090F36] text-white font-bold text-sm px-5 py-3 transition-colors shadow-sm"
              >
                {slide.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={slide.secondaryHref}
                className="inline-flex items-center gap-2 rounded-lg font-bold text-sm px-5 py-3 transition-colors border border-white/40 bg-white/10 text-white hover:bg-white/20 backdrop-blur-xs"
              >
                {slide.secondaryLabel}
              </Link>
            </div>
          </div>

          {/* Carte statistiques + icône (desktop) */}
          <div className="hidden lg:block lg:col-span-4">
            <div className="rounded-2xl p-6 space-y-4 bg-[#090F36]/55 border border-white/20 backdrop-blur-md shadow-lg">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-xl flex items-center justify-center bg-white text-[#090F36]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-white">
                    Chiffres en direct
                  </p>
                  <p className="text-xs text-indigo-100">
                    Plateforme mise à jour en continu
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2">
                <div className="rounded-xl p-3 text-center bg-white/10 border border-white/10">
                  <p className="text-xl font-extrabold">{publishedCount}</p>
                  <p className="text-[11px] text-indigo-100">Offres</p>
                </div>
                <div className="rounded-xl p-3 text-center bg-white/10 border border-white/10">
                  <p className="text-xl font-extrabold">{employerCount}</p>
                  <p className="text-[11px] text-indigo-100">Employeurs</p>
                </div>
                <div className="rounded-xl p-3 text-center bg-white/10 border border-white/10">
                  <p className="text-xl font-extrabold">{candidateCount}</p>
                  <p className="text-[11px] text-indigo-100">Candidats</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Barre de recherche rapide + contrôles carrousel */}
        <div className="mt-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <form
            action="/offres"
            method="GET"
            className="flex-1 max-w-2xl bg-white rounded-xl p-2 shadow-lg flex flex-col sm:flex-row gap-2 text-slate-900 border border-white/40"
          >
            <div className="relative flex-1 flex items-center">
              <Search className="h-4 w-4 text-slate-400 absolute left-3" />
              <input
                type="text"
                name="q"
                placeholder="Rechercher un métier, une compétence..."
                className="w-full rounded-lg bg-slate-50 pl-9 pr-3 py-2 text-sm focus:bg-white focus:outline-none"
              />
            </div>
            <input
              type="text"
              name="location"
              placeholder="Ville..."
              className="sm:w-40 rounded-lg bg-slate-50 px-3 py-2 text-sm focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-lg bg-[#090F36] hover:bg-[#1E3A8A] text-white font-bold text-sm px-4 py-2 transition-colors cursor-pointer"
            >
              Chercher
            </button>
          </form>

          {/* Contrôles carrousel */}
          <div className="flex items-center justify-end gap-3">
            <div className="flex items-center gap-1.5">
              {SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`Aller à la diapositive ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    idx === active
                      ? "w-7 bg-[#2563EB]"
                      : "w-2.5 bg-white/45 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setActive((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)
                }
                aria-label="Diapositive précédente"
                className="h-9 w-9 rounded-lg flex items-center justify-center border border-white/30 bg-white/15 text-white hover:bg-white/25 cursor-pointer transition-colors backdrop-blur-xs"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setActive((prev) => (prev + 1) % SLIDES.length)}
                aria-label="Diapositive suivante"
                className="h-9 w-9 rounded-lg flex items-center justify-center border border-white/30 bg-white/15 text-white hover:bg-white/25 cursor-pointer transition-colors backdrop-blur-xs"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
