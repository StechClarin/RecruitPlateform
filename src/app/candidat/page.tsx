import Link from "next/link";
import { CandidateDashboard } from "@/components/CandidateDashboard";
import { getCurrentUser } from "@/lib/auth";
import { getApplicationsForUser } from "@/services/applications.service";
import { getPublishedJobs } from "@/services/jobs.service";

export const instant = false;

export default async function CandidatPage() {
  const user = await getCurrentUser();

  if (!user || !user.roles.includes("CANDIDATE")) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)]">
          <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
            Espace Chercheur d&apos;emploi
          </span>
          <h1 className="text-2xl font-extrabold text-[#090F36] mt-2">
            Connectez-vous à votre compte candidat
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Créez votre profil complet (photo, postes visés, formations,
            expériences) et suivez toutes vos candidatures en un seul endroit.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/connexion?redirect=/candidat"
              className="rounded-lg bg-[#090F36] hover:bg-[#1E3A8A] text-white font-semibold text-sm px-5 py-2.5"
            >
              Se connecter
            </Link>
            <Link
              href="/inscription"
              className="rounded-lg border border-[#090F36] text-[#090F36] hover:bg-[#EEF2FF] font-semibold text-sm px-5 py-2.5"
            >
              Créer un compte candidat
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const [allApps, publishedJobs] = await Promise.all([
    getApplicationsForUser(user),
    getPublishedJobs(),
  ]);

  const applications = allApps.filter((a) => a.candidateId === user.id);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <CandidateDashboard
        user={user}
        applications={applications}
        publishedJobs={publishedJobs}
      />
    </div>
  );
}
