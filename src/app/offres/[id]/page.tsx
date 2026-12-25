import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Euro,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { ApplyBox } from "@/components/ApplyBox";
import { JobCard } from "@/components/JobCard";
import { getCurrentUser } from "@/lib/auth";
import {
  CONTRACT_COLORS,
  CONTRACT_LABELS,
  JOB_STATUS_LABELS,
} from "@/lib/constants";
import { serializeJob } from "@/lib/db";
import { prisma } from "@/lib/prisma";

export const instant = false;

interface OfferDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function OfferDetailPage({ params }: OfferDetailPageProps) {
  const { id } = await params;
  const user = await getCurrentUser();

  const jobRaw = await prisma.jobOffer.findUnique({
    where: { id },
    include: {
      employer: {
        include: { employerProfile: true },
      },
      _count: {
        select: { applications: true },
      },
    },
  });

  if (!jobRaw) notFound();

  const canViewUnpublished =
    user?.roles.includes("ADMIN") ||
    (user?.roles.includes("EMPLOYER") && jobRaw.employerId === user.id);

  if (jobRaw.status !== "PUBLISHED" && !canViewUnpublished) {
    notFound();
  }

  const job = serializeJob(jobRaw);
  const applicantsCount = jobRaw._count.applications;

  const existingApp = user
    ? await prisma.application.findUnique({
        where: {
          jobId_candidateId: {
            jobId: job.id,
            candidateId: user.id,
          },
        },
      })
    : null;

  const similarRaw = await prisma.jobOffer.findMany({
    where: {
      id: { not: job.id },
      status: "PUBLISHED",
      OR: [{ sector: job.sector }, { contractType: job.contractType }],
    },
    take: 3,
    orderBy: { publishedAt: "desc" },
  });
  const similarJobs = similarRaw.map(serializeJob);

  const employerProfile = jobRaw.employer.employerProfile;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link
        href="/offres"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#090F36] hover:underline mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Retour aux offres d&apos;emploi
      </Link>

      {job.status !== "PUBLISHED" && (
        <div className="mb-6 rounded-xl border border-indigo-300 bg-indigo-50 px-4 py-3 text-sm font-semibold text-amber-900">
          Aperçu interne — Statut actuel : {JOB_STATUS_LABELS[job.status]} (non
          visible par le public)
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Colonne principale */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)]">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center rounded-md border px-3 py-1 text-xs font-bold ${CONTRACT_COLORS[job.contractType]}`}
                >
                  {CONTRACT_LABELS[job.contractType]}
                </span>
                {job.urgent && (
                  <span className="inline-flex items-center rounded-md bg-[#2563EB] px-2.5 py-1 text-xs font-bold text-white">
                    Recrutement urgent
                  </span>
                )}
                {job.noDiplomaRequired && (
                  <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                    Accessible sans diplôme
                  </span>
                )}
              </div>

              {/* Visibilité du nombre de candidats ayant postulé */}
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF2FF] border border-[#C7D2FE] px-3 py-1 text-xs font-bold text-[#1E3A8A]">
                <Users className="h-3.5 w-3.5 text-[#2563EB]" />
                {applicantsCount === 0
                  ? "Soyez le premier à postuler"
                  : `${applicantsCount} candidat${applicantsCount > 1 ? "s ont" : " a"} déjà postulé`}
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {job.title}
            </h1>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-700 pt-4 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-[#090F36]" />
                <span className="font-semibold">{job.companyName}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#2563EB]" />
                <span>{job.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Euro className="h-4 w-4 text-[#090F36]" />
                <span>{job.salary}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-slate-500" />
                <span>{job.workSchedule}</span>
              </div>
              <div className="flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-slate-500" />
                <span>{job.sector}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-slate-500" />
                <span>
                  Publiée le{" "}
                  {new Date(
                    job.publishedAt || job.createdAt
                  ).toLocaleDateString("fr-FR")}
                </span>
              </div>
            </div>
          </div>

          {/* Description & Prérequis */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)] space-y-6">
            <div>
              <h2 className="text-lg font-bold text-[#090F36] mb-2">
                Description du poste
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                {job.description}
              </p>
            </div>

            <div className="pt-5 border-t border-slate-100">
              <h2 className="text-lg font-bold text-[#090F36] mb-2">
                Profil recherché &amp; prérequis
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                {job.requirements}
              </p>
            </div>

            {/* Étapes du recrutement */}
            <div className="pt-5 border-t border-slate-100">
              <h2 className="text-lg font-bold text-[#090F36] mb-3">
                Comment se déroule le recrutement ?
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-lg bg-[#F5F7FF] border border-[#C7D2FE] p-3.5">
                  <span className="text-xs font-extrabold text-[#090F36]">
                    1. Candidature
                  </span>
                  <p className="text-xs text-slate-700 mt-1">
                    Envoyez votre profil et votre message en quelques clics.
                  </p>
                </div>
                <div className="rounded-lg bg-[#F5F7FF] border border-[#C7D2FE] p-3.5">
                  <span className="text-xs font-extrabold text-[#090F36]">
                    2. Étude &amp; Suivi
                  </span>
                  <p className="text-xs text-slate-700 mt-1">
                    L&apos;employeur et notre équipe examinent votre dossier.
                  </p>
                </div>
                <div className="rounded-lg bg-[#F5F7FF] border border-[#C7D2FE] p-3.5">
                  <span className="text-xs font-extrabold text-[#090F36]">
                    3. Entretien
                  </span>
                  <p className="text-xs text-slate-700 mt-1">
                    Rencontre et intégration accompagnée sur le poste.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Colonne latérale Candidature + Entreprise */}
        <div className="space-y-6">
          <ApplyBox
            jobId={job.id}
            user={user}
            existingStatus={existingApp?.status || null}
          />

          {/* Carte Entreprise */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)] space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900">
                À propos de l&apos;employeur
              </h3>
              {employerProfile?.verified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                  <ShieldCheck className="h-3 w-3" />
                  Vérifié
                </span>
              )}
            </div>
            <p className="text-base font-extrabold text-[#090F36]">
              {job.companyName}
            </p>
            <p className="text-xs text-slate-500">
              {job.sector} • {employerProfile?.city || job.location}
            </p>
            {employerProfile?.description && (
              <p className="text-xs text-slate-600 leading-relaxed pt-1">
                {employerProfile.description}
              </p>
            )}
            <div className="pt-2 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-slate-700">
              <CheckCircle2 className="h-4 w-4 text-[#2563EB] shrink-0" />
              Annonce contrôlée avant publication
            </div>
          </div>
        </div>
      </div>

      {/* Offres similaires */}
      {similarJobs.length > 0 && (
        <section className="mt-12 pt-8 border-t border-slate-200">
          <div className="flex items-center justify-between gap-4 mb-5">
            <h2 className="text-xl font-extrabold text-slate-900">
              Offres similaires qui pourraient vous intéresser
            </h2>
            <Link
              href="/offres"
              className="text-sm font-bold text-[#090F36] hover:underline"
            >
              Voir tout →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {similarJobs.map((sim) => (
              <JobCard key={sim.id} job={sim} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
