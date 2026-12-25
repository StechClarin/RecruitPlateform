import Link from "next/link";
import { EmployerDashboard } from "@/components/EmployerDashboard";
import { EmployerPromoCarousel } from "@/components/EmployerPromoCarousel";
import { getCurrentUser } from "@/lib/auth";
import {
  serializeApplication,
  serializeJob,
  serializePromo,
  serializeUser,
} from "@/lib/db";
import { prisma } from "@/lib/prisma";

export const instant = false;

export default async function EmployeurPage() {
  const user = await getCurrentUser();
  const promosRaw = await prisma.employerPromo.findMany({
    orderBy: { createdAt: "desc" },
  });
  const promos = promosRaw.map(serializePromo);

  if (!user || !user.roles.includes("EMPLOYER")) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <EmployerPromoCarousel promos={promos} />

        <div className="max-w-2xl mx-auto rounded-2xl border border-slate-200 bg-white p-8 shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)] text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
            Espace Employeur
          </span>
          <h1 className="text-2xl font-extrabold text-[#090F36] mt-2">
            Soumettez vos offres d&apos;emploi
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Connectez-vous avec votre compte employeur pour créer vos annonces,
            les soumettre à notre équipe et gérer les candidatures reçues.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/connexion?redirect=/employeur"
              className="rounded-lg bg-[#090F36] hover:bg-[#1E3A8A] text-white font-semibold text-sm px-5 py-2.5"
            >
              Se connecter (ou compte démo)
            </Link>
            <Link
              href="/inscription"
              className="rounded-lg border border-[#2563EB] text-[#2563EB] hover:bg-[#F5F7FF] font-semibold text-sm px-5 py-2.5"
            >
              Créer un compte employeur
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const [jobsRaw, appsRaw] = await Promise.all([
    prisma.jobOffer.findMany({
      where: { employerId: user.id },
      orderBy: { updatedAt: "desc" },
    }),
    prisma.application.findMany({
      where: { job: { employerId: user.id } },
      include: {
        job: true,
        candidate: {
          include: {
            candidateProfile: true,
            employerProfile: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const employerJobs = jobsRaw.map(serializeJob);
  const applications = appsRaw.map((app) => ({
    ...serializeApplication(app),
    job: app.job ? serializeJob(app.job) : null,
    candidate: app.candidate ? serializeUser(app.candidate) : null,
  }));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
            Espace Employeur
          </span>
          <h1 className="text-3xl font-extrabold text-[#090F36] mt-1">
            {user.employerProfile?.companyName ||
              `${user.firstName} ${user.lastName}`}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Créez vos annonces, suivez leur validation par notre équipe et
            gérez vos candidats.
          </p>
        </div>

        <span
          className={`inline-flex items-center rounded-full px-3.5 py-1 text-xs font-bold border ${
            user.employerProfile?.verified
              ? "bg-emerald-50 text-emerald-800 border-emerald-200"
              : "bg-indigo-50 text-amber-800 border-indigo-200"
          }`}
        >
          {user.employerProfile?.verified
            ? "Entreprise vérifiée"
            : "Vérification en cours"}
        </span>
      </div>

      <EmployerDashboard
        user={user}
        initialJobs={employerJobs}
        initialApplications={applications}
        promos={promos}
      />
    </div>
  );
}
