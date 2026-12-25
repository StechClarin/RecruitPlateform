import Link from "next/link";
import { AdminDashboard } from "@/components/AdminDashboard";
import { getCurrentUser } from "@/lib/auth";
import { serializeVisitStat } from "@/lib/db";
import { prisma } from "@/lib/prisma";
import { getApplicationsForUser } from "@/services/applications.service";
import { getAllJobsForAdmin } from "@/services/jobs.service";
import { getAllPromos } from "@/services/promos.service";
import { getAllUsersForAdmin } from "@/services/users.service";

export const instant = false;

export default async function AdminPage() {
  const user = await getCurrentUser();

  if (!user || !user.roles.includes("ADMIN")) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)]">
          <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
            Administration CapTalent
          </span>
          <h1 className="text-2xl font-extrabold text-[#090F36] mt-2">
            Accès réservé à l&apos;équipe d&apos;insertion
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Connectez-vous avec le compte administrateur pour accéder au
            cockpit de pilotage, valider les annonces et suivre les parcours.
          </p>
          <div className="mt-6 flex justify-center">
            <Link
              href="/connexion?redirect=/admin"
              className="rounded-lg bg-[#090F36] hover:bg-[#1E3A8A] text-white font-semibold text-sm px-5 py-2.5"
            >
              Connexion Administrateur
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const [jobs, users, applications, promos, visitsRaw] = await Promise.all([
    getAllJobsForAdmin(),
    getAllUsersForAdmin(),
    getApplicationsForUser(user),
    getAllPromos(),
    prisma.dailyVisitStat.findMany({
      orderBy: { date: "asc" },
      take: 14,
    }),
  ]);

  return (
    <div className="w-full min-h-[calc(100vh-4.375rem)] flex flex-col">
      <AdminDashboard
        adminName={`${user.firstName} ${user.lastName}`}
        initialJobs={jobs}
        initialUsers={users}
        initialApplications={applications}
        initialPromos={promos}
        siteVisits={visitsRaw.map(serializeVisitStat)}
      />
    </div>
  );
}
