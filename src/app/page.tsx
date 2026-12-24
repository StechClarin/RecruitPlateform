import Link from "next/link";
import { connection } from "next/server";
import { ArrowRight, Building2, ShieldCheck, Users } from "lucide-react";
import { HeroCarousel } from "@/components/HeroCarousel";
import { HoneycombBanner } from "@/components/HoneycombBanner";
import { JobCard } from "@/components/JobCard";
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

      {/* Bannière en alvéoles avant le bloc des offres */}
      <HoneycombBanner />

      {/* 8 offres d'emploi + bouton Voir plus */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#D97706]">
              Opportunités récentes
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#B45309] mt-1">
              Dernières offres d&apos;emploi
            </h2>
          </div>
          <Link
            href="/offres"
            className="text-sm font-bold text-[#B45309] hover:underline inline-flex items-center gap-1"
          >
            Toutes les offres ({publishedJobs.length})
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {homeJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/offres"
            className="inline-flex items-center gap-2 rounded-xl bg-[#B45309] hover:bg-[#92400E] text-white font-bold text-sm px-7 py-3.5 shadow-sm transition-colors"
          >
            Voir plus d&apos;offres d&apos;emploi
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Présentation des 3 espaces */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)]">
            <div className="h-10 w-10 rounded-lg bg-[#FEF3C7] text-[#B45309] flex items-center justify-center mb-4">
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
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#B45309] hover:underline"
            >
              Mon espace candidat <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)]">
            <div className="h-10 w-10 rounded-lg bg-[#FFFBEB] text-[#D97706] flex items-center justify-center mb-4">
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
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#D97706] hover:underline"
            >
              Soumettre une annonce <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)]">
            <div className="h-10 w-10 rounded-lg bg-slate-100 text-[#B45309] flex items-center justify-center mb-4">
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
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#B45309] hover:underline"
            >
              Découvrir les offres vérifiées <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
