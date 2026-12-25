"use client";

import {
  AlertTriangle,
  BarChart3,
  Briefcase,
  Building2,
  CheckCircle2,
  ClipboardList,
  Clock,
  FileEdit,
  Megaphone,
  Sparkles,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react";
import {
  DonutChart,
  DonutSegment,
  VisitsAreaChart,
} from "@/components/AdminCharts";
import { AdminSection } from "@/components/admin/AdminSidebar";
import {
  APPLICATION_STATUS_LABELS,
  APPLICATION_STATUS_STYLES,
  CONTRACT_LABELS,
  JOB_STATUS_LABELS,
  JOB_STATUS_STYLES,
  SECTORS,
} from "@/lib/constants";
import {
  Application,
  ContractType,
  DailyVisitStat,
  EmployerPromo,
  JobOffer,
  PublicUser,
} from "@/lib/types";

interface EnrichedApp extends Application {
  job: JobOffer | null;
  candidate: PublicUser | null;
}

interface AdminOverviewProps {
  jobs: JobOffer[];
  users: PublicUser[];
  applications: EnrichedApp[];
  promos: EmployerPromo[];
  siteVisits: DailyVisitStat[];
  onNavigate: (section: AdminSection, statusPreset?: string) => void;
}

const CARD_SHADOW =
  "shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)]";

export function AdminOverview({
  jobs,
  users,
  applications,
  promos,
  siteVisits,
  onNavigate,
}: AdminOverviewProps) {
  const pendingJobs = jobs.filter((j) => j.status === "PENDING");
  const publishedJobs = jobs.filter((j) => j.status === "PUBLISHED");
  const changesJobs = jobs.filter((j) => j.status === "CHANGES_REQUESTED");
  const draftJobs = jobs.filter((j) => j.status === "DRAFT");
  const rejectedJobs = jobs.filter((j) => j.status === "REJECTED");
  const archivedJobs = jobs.filter((j) => j.status === "ARCHIVED");
  const urgentPublished = publishedJobs.filter((j) => j.urgent);
  const noDiplomaPublished = publishedJobs.filter((j) => j.noDiplomaRequired);

  const employers = users.filter((u) => u.roles.includes("EMPLOYER"));
  const verifiedEmployers = employers.filter(
    (e) => e.employerProfile?.verified
  );
  const pendingEmployers = employers.filter(
    (e) => !e.employerProfile?.verified && !e.employerProfile?.suspended
  );
  const candidates = users.filter((u) => u.roles.includes("CANDIDATE"));

  const submittedApps = applications.filter((a) => a.status === "SUBMITTED");
  const reviewingApps = applications.filter((a) => a.status === "REVIEWING");
  const interviewApps = applications.filter((a) => a.status === "INTERVIEW");
  const acceptedApps = applications.filter((a) => a.status === "ACCEPTED");
  const rejectedApps = applications.filter((a) => a.status === "REJECTED");

  const placementRate =
    applications.length > 0
      ? Math.round((acceptedApps.length / applications.length) * 100)
      : 0;
  const publishedRate =
    jobs.length > 0 ? Math.round((publishedJobs.length / jobs.length) * 100) : 0;
  const activePromos = promos.filter((p) => p.active);

  const contractDonutSegments: DonutSegment[] = [
    {
      label: "CDI",
      value: jobs.filter((j) => j.contractType === "CDI").length,
      color: "#090F36",
    },
    {
      label: "CDD",
      value: jobs.filter((j) => j.contractType === "CDD").length,
      color: "#2563EB",
    },
    {
      label: "Intérim",
      value: jobs.filter((j) => j.contractType === "INTERIM").length,
      color: "#3B82F6",
    },
    {
      label: "Alternance",
      value: jobs.filter((j) => j.contractType === "ALTERNANCE").length,
      color: "#60A5FA",
    },
    {
      label: "Stage",
      value: jobs.filter((j) => j.contractType === "STAGE").length,
      color: "#090F36",
    },
    {
      label: "CDDI",
      value: jobs.filter((j) => j.contractType === "CDDI").length,
      color: "#0F172A",
    },
  ];

  const statusDonutSegments: DonutSegment[] = [
    { label: "Publiées", value: publishedJobs.length, color: "#10B981" },
    { label: "En attente", value: pendingJobs.length, color: "#3B82F6" },
    { label: "À modifier", value: changesJobs.length, color: "#F97316" },
    { label: "Brouillons", value: draftJobs.length, color: "#64748B" },
    { label: "Refusées", value: rejectedJobs.length, color: "#EF4444" },
    { label: "Archivées", value: archivedJobs.length, color: "#CBD5E1" },
  ];

  const appsDonutSegments: DonutSegment[] = [
    { label: "Envoyées", value: submittedApps.length, color: "#60A5FA" },
    { label: "En étude", value: reviewingApps.length, color: "#2563EB" },
    { label: "Entretien", value: interviewApps.length, color: "#6366F1" },
    { label: "Retenues", value: acceptedApps.length, color: "#10B981" },
    { label: "Non retenues", value: rejectedApps.length, color: "#EF4444" },
  ];

  const contractCounts = (Object.keys(CONTRACT_LABELS) as ContractType[]).map(
    (type) => ({
      type,
      label: CONTRACT_LABELS[type],
      count: jobs.filter((j) => j.contractType === type).length,
    })
  );
  const maxContract = Math.max(1, ...contractCounts.map((c) => c.count));

  const sectorCounts = SECTORS.map((sector) => ({
    sector,
    count: jobs.filter((j) => j.sector === sector).length,
  }))
    .filter((s) => s.count > 0)
    .sort((a, b) => b.count - a.count);
  const maxSector = Math.max(1, ...sectorCounts.map((s) => s.count));

  return (
    <div className="space-y-6">
      {pendingJobs.length > 0 && (
        <div className="rounded-2xl border border-[#3B82F6] bg-[#F5F7FF] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="h-10 w-10 rounded-xl bg-[#2563EB] text-white flex items-center justify-center shrink-0">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-slate-900">
                {pendingJobs.length} annonce
                {pendingJobs.length > 1 ? "s" : ""} en attente de validation
              </h2>
              <p className="text-xs text-slate-700 mt-0.5">
                Des employeurs attendent votre contrôle avant mise en ligne sur
                la vitrine.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("moderation", "PENDING")}
            className="rounded-xl bg-[#090F36] hover:bg-black text-[#60A5FA] font-bold text-xs px-4 py-2.5 cursor-pointer shrink-0"
          >
            Modérer maintenant →
          </button>
        </div>
      )}

      {/* Grille de 12 KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => onNavigate("moderation", "PENDING")}
          className={`text-left rounded-xl border border-indigo-200 bg-white p-5 ${CARD_SHADOW} hover:border-[#2563EB] transition-all cursor-pointer`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">
              En attente de validation
            </span>
            <Clock className="h-4 w-4 text-[#2563EB]" />
          </div>
          <p className="text-3xl font-extrabold text-[#2563EB] mt-2">
            {pendingJobs.length}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            À contrôler &amp; publier
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("moderation", "PUBLISHED")}
          className={`text-left rounded-xl border border-slate-200 bg-white p-5 ${CARD_SHADOW} hover:border-[#090F36] transition-all cursor-pointer`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">
              Offres publiées
            </span>
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="text-3xl font-extrabold text-emerald-700 mt-2">
            {publishedJobs.length}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            Visibles sur la vitrine
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("moderation", "CHANGES_REQUESTED")}
          className={`text-left rounded-xl border border-orange-200 bg-white p-5 ${CARD_SHADOW} hover:border-orange-400 transition-all cursor-pointer`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">À modifier</span>
            <FileEdit className="h-4 w-4 text-orange-500" />
          </div>
          <p className="text-3xl font-extrabold text-orange-600 mt-2">
            {changesJobs.length}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            En attente de correction
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("moderation", "DRAFT")}
          className={`text-left rounded-xl border border-slate-200 bg-white p-5 ${CARD_SHADOW} hover:border-slate-400 transition-all cursor-pointer`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">
              Brouillons employeurs
            </span>
            <Briefcase className="h-4 w-4 text-slate-500" />
          </div>
          <p className="text-3xl font-extrabold text-slate-700 mt-2">
            {draftJobs.length}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">Non encore soumis</p>
        </button>

        <div
          className={`rounded-xl border border-slate-200 bg-white p-5 ${CARD_SHADOW}`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">
              Offres urgentes
            </span>
            <AlertTriangle className="h-4 w-4 text-[#2563EB]" />
          </div>
          <p className="text-3xl font-extrabold text-[#2563EB] mt-2">
            {urgentPublished.length}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            Parmi les offres actives
          </p>
        </div>

        <div
          className={`rounded-xl border border-slate-200 bg-white p-5 ${CARD_SHADOW}`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">
              Sans diplôme requis
            </span>
          </div>
          <p className="text-3xl font-extrabold text-slate-900 mt-2">
            {noDiplomaPublished.length}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            Postes inclusifs actifs
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate("employers")}
          className={`text-left rounded-xl border border-slate-200 bg-white p-5 ${CARD_SHADOW} hover:border-[#090F36] transition-all cursor-pointer`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">
              Employeurs partenaires
            </span>
            <Building2 className="h-4 w-4 text-[#090F36]" />
          </div>
          <p className="text-3xl font-extrabold text-slate-900 mt-2">
            {employers.length}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            {verifiedEmployers.length} vérifié(s) • {pendingEmployers.length} à
            valider
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("candidates")}
          className={`text-left rounded-xl border border-slate-200 bg-white p-5 ${CARD_SHADOW} hover:border-[#090F36] transition-all cursor-pointer`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">
              Candidats inscrits
            </span>
            <Users className="h-4 w-4 text-[#090F36]" />
          </div>
          <p className="text-3xl font-extrabold text-slate-900 mt-2">
            {candidates.length}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            Profils en accompagnement
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("applications")}
          className={`text-left rounded-xl border border-[#C7D2FE] bg-[#F5F7FF] p-5 ${CARD_SHADOW} hover:border-[#2563EB] transition-all cursor-pointer`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#1E3A8A]">
              Total candidatures
            </span>
            <ClipboardList className="h-4 w-4 text-[#2563EB]" />
          </div>
          <p className="text-3xl font-extrabold text-[#090F36] mt-2">
            {applications.length}
          </p>
          <p className="text-[11px] text-[#1E3A8A] mt-1">
            Mises en relation totales
          </p>
        </button>

        <div
          className={`rounded-xl border border-slate-200 bg-white p-5 ${CARD_SHADOW}`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">
              Entretiens en cours
            </span>
            <UserCheck className="h-4 w-4 text-indigo-600" />
          </div>
          <p className="text-3xl font-extrabold text-indigo-700 mt-2">
            {interviewApps.length}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            Candidats en phase finale
          </p>
        </div>

        <div
          className={`rounded-xl border border-slate-200 bg-white p-5 ${CARD_SHADOW}`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">
              Candidatures retenues
            </span>
            <TrendingUp className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="text-3xl font-extrabold text-emerald-700 mt-2">
            {acceptedApps.length}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            Taux de placement : {placementRate}%
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate("promos")}
          className={`text-left rounded-xl border border-slate-200 bg-white p-5 ${CARD_SHADOW} hover:border-[#090F36] transition-all cursor-pointer`}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500">
              Pubs Employeur actives
            </span>
            <Megaphone className="h-4 w-4 text-[#2563EB]" />
          </div>
          <p className="text-3xl font-extrabold text-slate-900 mt-2">
            {activePromos.length}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            Sur {promos.length} enregistrée(s)
          </p>
        </button>
      </div>

      {/* Graphique des visites du site */}
      <VisitsAreaChart data={siteVisits} />

      {/* 3 Donuts analytiques */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <DonutChart
          title="Offres par type de contrat"
          subtitle="Incluant CDI, CDD, Intérim, Alternance, Stage & CDDI"
          segments={contractDonutSegments}
          centerValue={jobs.length}
          centerLabel="Offres"
        />
        <DonutChart
          title="Répartition par statut d'offre"
          subtitle="Suivi du flux de modération"
          segments={statusDonutSegments}
          centerValue={`${publishedRate}%`}
          centerLabel="Publiées"
        />
        <DonutChart
          title="Pipeline des candidatures"
          subtitle="Conversion jusqu'à l'embauche"
          segments={appsDonutSegments}
          centerValue={`${placementRate}%`}
          centerLabel="Retenues"
        />
      </div>

      {/* Graphiques en barres complémentaires */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div
          className={`rounded-2xl border border-slate-200 bg-white p-6 ${CARD_SHADOW} space-y-4`}
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-[#2563EB]" />
              Volume détaillé par contrat
            </h3>
            <span className="text-xs font-semibold text-slate-400">
              Total {jobs.length}
            </span>
          </div>
          <div className="space-y-3">
            {contractCounts.map((item) => (
              <div key={item.type} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-700">{item.label}</span>
                  <span className="text-[#090F36] font-bold">{item.count}</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#090F36] to-[#60A5FA]"
                    style={{ width: `${Math.round((item.count / maxContract) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className={`rounded-2xl border border-slate-200 bg-white p-6 ${CARD_SHADOW} space-y-4`}
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-[#2563EB]" />
              Top secteurs d&apos;activité
            </h3>
          </div>
          <div className="space-y-3">
            {sectorCounts.map((item) => (
              <div key={item.sector} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold gap-2">
                  <span className="text-slate-700 truncate">{item.sector}</span>
                  <span className="text-slate-900 font-bold shrink-0">
                    {item.count}
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#090F36]"
                    style={{ width: `${Math.round((item.count / maxSector) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Activité récente */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div
          className={`rounded-2xl border border-slate-200 bg-white p-6 ${CARD_SHADOW} space-y-4`}
        >
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-slate-900">
              Dernières offres mises à jour
            </h3>
            <button
              type="button"
              onClick={() => onNavigate("moderation", "ALL")}
              className="text-xs font-bold text-[#090F36] hover:underline cursor-pointer"
            >
              Tout voir →
            </button>
          </div>
          <div className="space-y-2.5">
            {jobs.slice(0, 5).map((job) => (
              <div
                key={job.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-900 truncate">
                    {job.title}
                  </p>
                  <p className="text-xs text-slate-500">
                    {job.companyName} • {CONTRACT_LABELS[job.contractType]}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-md border px-2 py-0.5 text-[11px] font-bold ${JOB_STATUS_STYLES[job.status]}`}
                >
                  {JOB_STATUS_LABELS[job.status]}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div
          className={`rounded-2xl border border-slate-200 bg-white p-6 ${CARD_SHADOW} space-y-4`}
        >
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-slate-900">
              Dernières candidatures reçues
            </h3>
            <button
              type="button"
              onClick={() => onNavigate("applications")}
              className="text-xs font-bold text-[#090F36] hover:underline cursor-pointer"
            >
              Tout voir →
            </button>
          </div>
          <div className="space-y-2.5">
            {applications.slice(0, 5).map((app) => (
              <div
                key={app.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-900 truncate">
                    {app.candidate
                      ? `${app.candidate.firstName} ${app.candidate.lastName}`
                      : "Candidat"}
                  </p>
                  <p className="text-xs text-slate-500 truncate">
                    {app.job?.title || "Offre"}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-md border px-2 py-0.5 text-[11px] font-bold ${APPLICATION_STATUS_STYLES[app.status]}`}
                >
                  {APPLICATION_STATUS_LABELS[app.status]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

