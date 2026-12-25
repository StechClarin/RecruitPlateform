import Link from "next/link";
import { connection } from "next/server";
import { ArrowRight, Building2, ShieldCheck, Users } from "lucide-react";
import { HeroCarousel } from "@/components/HeroCarousel";
import { JobCard } from "@/components/JobCard";
import { JobCardSkeleton } from "@/components/JobCardSkeleton";
import { YlabShowcaseBanner } from "@/components/YlabShowcaseBanner";
import { recordSiteVisit, serializeJob } from "@/lib/db";
import { prisma } from "@/lib/prisma";

export const instant = false;

export default async function HomePage() {
  await connection();
  await recordSiteVisit();

  const [publishedRaw, employerCount, candidateCount] = await Promise.all([
    prisma.jobOffer.findMany({
      where: { status: "PUBLISHED" },
      orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
    }),
    prisma.user.count({ where: { roles: { has: "EMPLOYER" } } }),
    prisma.user.count({ where: { roles: { has: "CANDIDATE" } } }),
  ]);

  const publishedJobs = publishedRaw.map(serializeJob);
  const homeJobs = publishedJobs.slice(0, 8);

  return (
    <div>
      {/* Carrousel automatique */}
      <HeroCarousel
        publishedCount={publishedJobs.length}
        employerCount={employerCount}
        candidateCount={candidateCount}
      />

      {/* Bannière Constellation Ylab avant le bloc des offres */}
      <YlabShowcaseBanner />

      {/* 8 offres d'emploi + bouton Voir plus */}
      <section className="relative bg-[#F4F6FB] border-b border-[#C7D2FE]/60 py-14 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-64 w-[760px] rounded-full bg-gradient-to-r from-[#2563EB]/10 via-[#60A5FA]/15 to-[#090F36]/10 blur-3xl"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 rounded-2xl border border-[#C7D2FE]/70 bg-white/85 backdrop-blur-sm px-6 py-5 shadow-[0_8px_24px_-10px_rgba(9,15,54,0.1)]">
            <div>
              <span className="inline-flex items-center rounded-full bg-[#EEF2FF] border border-[#C7D2FE] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                Opportunités récentes
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#090F36] mt-2">
                Dernières offres d&apos;emploi
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Des opportunités vérifiées et prêtes pour votre prochaine étape professionnelle.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="inline-flex items-center rounded-lg bg-[#EEF2FF] px-3 py-1.5 text-xs font-bold text-[#090F36]">
                {publishedJobs.length} offres actives
              </span>
              <Link
                href="/offres"
                className="text-sm font-bold text-[#2563EB] hover:text-[#090F36] hover:underline inline-flex items-center gap-1 transition-colors"
              >
                Tout voir
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {homeJobs.length === 0 ? (
            <div className="space-y-6">
              <div className="rounded-xl border border-[#C7D2FE]/80 bg-white/90 px-5 py-3.5 text-center text-xs sm:text-sm font-medium text-slate-600">
                Aucune offre publiée pour le moment — les prochaines opportunités apparaîtront ici dès leur validation.
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {Array.from({ length: 8 }).map((_, idx) => (
                  <JobCardSkeleton key={idx} />
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {homeJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          )}

          <div className="mt-10 text-center">
            <Link
              href="/offres"
              className="inline-flex items-center gap-2 rounded-xl bg-[#090F36] hover:bg-[#2563EB] text-white font-bold text-sm px-7 py-3.5 shadow-[0_10px_24px_-8px_rgba(9,15,54,0.35)] transition-colors"
            >
              Voir plus d&apos;offres d&apos;emploi
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Présentation des 3 espaces */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)]">
            <div className="h-10 w-10 rounded-lg bg-[#EEF2FF] text-[#090F36] flex items-center justify-center mb-4">
              <Users className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              Chercheur d&apos;emploi
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Consultez les offres de tout type, créez votre profil et suivez
              vos candidatures en temps réel.
            </p>
            <Link
              href="/candidat"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#090F36] hover:underline"
            >
              Mon espace candidat <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)]">
            <div className="h-10 w-10 rounded-lg bg-[#F5F7FF] text-[#2563EB] flex items-center justify-center mb-4">
              <Building2 className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              Espace Employeur
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Créez et soumettez vos annonces à notre équipe pour validation et
              suivez les profils intéressés.
            </p>
            <Link
              href="/employeur"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#2563EB] hover:underline"
            >
              Soumettre une annonce <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)]">
            <div className="h-10 w-10 rounded-lg bg-slate-100 text-[#090F36] flex items-center justify-center mb-4">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              Validation &amp; Accompagnement
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Notre équipe contrôle et publie chaque annonce soumise et assure
              un suivi d&apos;insertion humain et rigoureux.
            </p>
            <Link
              href="/offres"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#090F36] hover:underline"
            >
              Découvrir les offres vérifiées <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
