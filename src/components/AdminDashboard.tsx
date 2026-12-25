"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { withBasePath } from "@/lib/paths";
import {
  Archive,
  CheckCircle2,
  MessageSquareWarning,
  Search,
  Trash2,
  Users,
  XCircle,
} from "lucide-react";
import { AdminCreateJobTab } from "@/components/admin/AdminCreateJobTab";
import { AdminOverview } from "@/components/admin/AdminOverview";
import { AdminPromosTab } from "@/components/admin/AdminPromosTab";
import { AdminSection, AdminSidebar } from "@/components/admin/AdminSidebar";
import {
  APPLICATION_STATUS_LABELS,
  APPLICATION_STATUS_STYLES,
  CONTRACT_LABELS,
  JOB_STATUS_LABELS,
  JOB_STATUS_STYLES,
} from "@/lib/constants";
import {
  Application,
  ApplicationStatus,
  ContractType,
  DailyVisitStat,
  EmployerPromo,
  JobOffer,
  JobStatus,
  PublicUser,
} from "@/lib/types";

interface EnrichedAdminApplication extends Application {
  job: JobOffer | null;
  candidate: PublicUser | null;
}

interface AdminDashboardProps {
  adminName: string;
  initialJobs: JobOffer[];
  initialUsers: PublicUser[];
  initialApplications: EnrichedAdminApplication[];
  initialPromos: EmployerPromo[];
  siteVisits: DailyVisitStat[];
}

const SECTION_META: Record<AdminSection, { title: string; subtitle: string }> =
  {
    dashboard: {
      title: "Tableau de bord général",
      subtitle:
        "Vue analytique en temps réel des visites, des offres et des placements.",
    },
    moderation: {
      title: "Modération & Gestion des offres",
      subtitle:
        "Validez, publiez, demandez des corrections ou archivez les annonces.",
    },
    create: {
      title: "Publication directe d'une offre",
      subtitle:
        "Créez une annonce partenaire immédiatement visible sur la vitrine.",
    },
    employers: {
      title: "Entreprises & Employeurs partenaires",
      subtitle:
        "Vérifiez les comptes employeurs et suivez leur volume d'offres.",
    },
    candidates: {
      title: "Candidats & Accompagnement insertion",
      subtitle:
        "Consultez les profils et tenez à jour vos notes confidentielles de suivi.",
    },
    applications: {
      title: "Suivi global des candidatures",
      subtitle:
        "Pilotez l'ensemble des mises en relation entre candidats et employeurs.",
    },
    promos: {
      title: "Bannières Pub & Annonces Employeur",
      subtitle:
        "Gérez le carrousel promotionnel affiché dans l'Espace Employeur.",
    },
  };

const CARD_SHADOW =
  "shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)]";

export function AdminDashboard({
  adminName,
  initialJobs,
  initialUsers,
  initialApplications,
  initialPromos,
  siteVisits,
}: AdminDashboardProps) {
  const router = useRouter();
  const [section, setSection] = useState<AdminSection>("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>("PENDING");
  const [contractFilter, setContractFilter] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState("");
  const [appStatusFilter, setAppStatusFilter] = useState<string>("ALL");
  const [toast, setToast] = useState("");

  const [feedbackDrafts, setFeedbackDrafts] = useState<Record<string, string>>(
    {}
  );
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>(() => {
    const map: Record<string, string> = {};
    for (const u of initialUsers) {
      if (u.roles.includes("CANDIDATE")) {
        map[u.id] = u.candidateProfile?.adminNotes || "";
      }
    }
    return map;
  });

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 4000);
  }

  function navigateSection(next: AdminSection, statusPreset?: string) {
    setSection(next);
    if (statusPreset) setStatusFilter(statusPreset);
    setMobileMenuOpen(false);
  }

  const employers = initialUsers.filter((u) => u.roles.includes("EMPLOYER"));
  const candidates = initialUsers.filter((u) => u.roles.includes("CANDIDATE"));
  const pendingJobs = initialJobs.filter((j) => j.status === "PENDING");
  const publishedJobs = initialJobs.filter((j) => j.status === "PUBLISHED");
  const acceptedApps = initialApplications.filter(
    (a) => a.status === "ACCEPTED"
  );
  const placementRate =
    initialApplications.length > 0
      ? Math.round((acceptedApps.length / initialApplications.length) * 100)
      : 0;
  const totalSiteVisits = siteVisits.reduce((s, d) => s + d.visits, 0);

  const applicationsByJob = useMemo(() => {
    const map: Record<string, number> = {};
    for (const app of initialApplications) {
      map[app.jobId] = (map[app.jobId] || 0) + 1;
    }
    return map;
  }, [initialApplications]);

  const jobsByEmployer = useMemo(() => {
    const map: Record<string, number> = {};
    for (const job of initialJobs) {
      map[job.employerId] = (map[job.employerId] || 0) + 1;
    }
    return map;
  }, [initialJobs]);

  const appsByCandidate = useMemo(() => {
    const map: Record<string, number> = {};
    for (const app of initialApplications) {
      map[app.candidateId] = (map[app.candidateId] || 0) + 1;
    }
    return map;
  }, [initialApplications]);

  const filteredJobs = useMemo(() => {
    return initialJobs.filter((j) => {
      if (statusFilter !== "ALL" && j.status !== statusFilter) return false;
      if (contractFilter && j.contractType !== contractFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const hay = `${j.title} ${j.companyName} ${j.location} ${j.sector}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [initialJobs, statusFilter, contractFilter, searchQuery]);

  const filteredEmployers = useMemo(() => {
    if (!searchQuery.trim()) return employers;
    const q = searchQuery.trim().toLowerCase();
    return employers.filter((e) =>
      `${e.firstName} ${e.lastName} ${e.email} ${e.employerProfile?.companyName || ""} ${e.employerProfile?.city || ""}`
        .toLowerCase()
        .includes(q)
    );
  }, [employers, searchQuery]);

  const filteredCandidates = useMemo(() => {
    if (!searchQuery.trim()) return candidates;
    const q = searchQuery.trim().toLowerCase();
    return candidates.filter((c) =>
      `${c.firstName} ${c.lastName} ${c.email} ${c.candidateProfile?.headline || ""} ${c.candidateProfile?.city || ""}`
        .toLowerCase()
        .includes(q)
    );
  }, [candidates, searchQuery]);

  const filteredApplications = useMemo(() => {
    return initialApplications.filter((a) => {
      if (appStatusFilter !== "ALL" && a.status !== appStatusFilter)
        return false;
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const hay = `${a.candidate?.firstName || ""} ${a.candidate?.lastName || ""} ${a.job?.title || ""} ${a.job?.companyName || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [initialApplications, appStatusFilter, searchQuery]);

  async function moderateJob(
    jobId: string,
    status: JobStatus,
    useFeedback = false
  ) {
    const adminFeedback = useFeedback ? feedbackDrafts[jobId] || "" : "";
    const res = await fetch(withBasePath(`/api/jobs/${jobId}`), {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, adminFeedback }),
    });
    if (res.ok) {
      showToast(`Annonce mise à jour : ${JOB_STATUS_LABELS[status]}`);
      router.refresh();
    }
  }

  async function deleteJob(jobId: string) {
    const res = await fetch(withBasePath(`/api/jobs/${jobId}`), { method: "DELETE" });
    if (res.ok) {
      showToast("Annonce supprimée.");
      router.refresh();
    }
  }

  async function updateEmployer(
    userId: string,
    updates: { verified?: boolean; suspended?: boolean }
  ) {
    const res = await fetch(withBasePath("/api/admin/users"), {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, ...updates }),
    });
    if (res.ok) {
      showToast("Statut de l'employeur mis à jour.");
      router.refresh();
    }
  }

  async function saveCandidateNote(userId: string) {
    const res = await fetch(withBasePath("/api/admin/users"), {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, adminNotes: noteDrafts[userId] || "" }),
    });
    if (res.ok) {
      showToast("Note d'accompagnement enregistrée.");
      router.refresh();
    }
  }

  async function updateAppStatus(appId: string, status: ApplicationStatus) {
    const res = await fetch(withBasePath(`/api/applications/${appId}`), {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      showToast("Statut de la candidature mis à jour.");
      router.refresh();
    }
  }

  return (
    <div className="flex-1 w-full flex flex-col lg:flex-row items-stretch">
      <AdminSidebar
        adminName={adminName}
        section={section}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen(!mobileMenuOpen)}
        onSelectSection={(s) => navigateSection(s)}
        counts={{
          pendingJobs: pendingJobs.length,
          publishedJobs: publishedJobs.length,
          employers: employers.length,
          candidates: candidates.length,
          applications: initialApplications.length,
          activePromos: initialPromos.filter((p) => p.active).length,
          totalVisits: totalSiteVisits,
          placementRate,
        }}
      />

      <div className="flex-1 min-w-0 w-full p-5 sm:p-8 space-y-6">
        <div
          className={`rounded-2xl border border-slate-200 bg-white p-6 ${CARD_SHADOW} flex flex-col md:flex-row md:items-center justify-between gap-4`}
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
              Administration CapTalent
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-0.5">
              {SECTION_META[section].title}
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              {SECTION_META[section].subtitle}
            </p>
          </div>

          {section !== "dashboard" &&
            section !== "create" &&
            section !== "promos" && (
              <div className="relative w-full md:w-72">
                <Search className="h-4 w-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher..."
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 pl-9 pr-3 py-2 text-sm focus:border-[#090F36] focus:bg-white focus:outline-none"
                />
              </div>
            )}
        </div>

        {toast && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {toast}
          </div>
        )}

        {section === "dashboard" && (
          <AdminOverview
            jobs={initialJobs}
            users={initialUsers}
            applications={initialApplications}
            promos={initialPromos}
            siteVisits={siteVisits}
            onNavigate={navigateSection}
          />
        )}

        {section === "moderation" && (
          <div className="space-y-5">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {(
                [
                  ["PENDING", "En attente", pendingJobs.length, "text-[#2563EB]"],
                  ["PUBLISHED", "Publiées", publishedJobs.length, "text-emerald-700"],
                  [
                    "CHANGES_REQUESTED",
                    "À modifier",
                    initialJobs.filter((j) => j.status === "CHANGES_REQUESTED")
                      .length,
                    "text-orange-600",
                  ],
                  [
                    "DRAFT",
                    "Brouillons",
                    initialJobs.filter((j) => j.status === "DRAFT").length,
                    "text-slate-700",
                  ],
                  [
                    "REJECTED",
                    "Refusées",
                    initialJobs.filter((j) => j.status === "REJECTED").length,
                    "text-rose-600",
                  ],
                  [
                    "ARCHIVED",
                    "Archivées",
                    initialJobs.filter((j) => j.status === "ARCHIVED").length,
                    "text-slate-500",
                  ],
                ] as const
              ).map(([key, label, count, color]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setStatusFilter(key)}
                  className={`text-left rounded-xl border p-3.5 transition-all cursor-pointer ${
                    statusFilter === key
                      ? "border-[#090F36] bg-[#F5F7FF] ring-1 ring-[#090F36]"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <p className="text-[11px] font-bold text-slate-500">{label}</p>
                  <p className={`text-xl font-extrabold mt-0.5 ${color}`}>
                    {count}
                  </p>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStatusFilter("ALL")}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold border cursor-pointer ${
                  statusFilter === "ALL"
                    ? "bg-[#090F36] text-[#60A5FA] border-[#090F36]"
                    : "bg-white text-slate-600 border-slate-200"
                }`}
              >
                Toutes ({initialJobs.length})
              </button>

              <select
                value={contractFilter}
                onChange={(e) => setContractFilter(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
              >
                <option value="">Tous les contrats</option>
                {(Object.keys(CONTRACT_LABELS) as ContractType[]).map((c) => (
                  <option key={c} value={c}>
                    {CONTRACT_LABELS[c]}
                  </option>
                ))}
              </select>
            </div>

            {filteredJobs.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
                Aucune annonce ne correspond à ces filtres.
              </div>
            ) : (
              filteredJobs.map((job) => {
                const candCount = applicationsByJob[job.id] || 0;
                return (
                  <div
                    key={job.id}
                    className={`rounded-xl border border-slate-200 bg-white p-6 ${CARD_SHADOW} space-y-4`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span
                            className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-bold ${JOB_STATUS_STYLES[job.status]}`}
                          >
                            {JOB_STATUS_LABELS[job.status]}
                          </span>
                          <span className="text-xs font-semibold text-[#090F36]">
                            {CONTRACT_LABELS[job.contractType]}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-md bg-[#EEF2FF] px-2 py-0.5 text-[11px] font-bold text-[#1E3A8A]">
                            <Users className="h-3 w-3" />
                            {candCount} candidature{candCount > 1 ? "s" : ""}
                          </span>
                          <span className="text-xs text-slate-500">
                            • {job.companyName} • {job.location}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900">
                          {job.title}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {job.sector} • {job.salary} • {job.workSchedule}
                        </p>
                      </div>

                      {job.status === "PUBLISHED" && (
                        <Link
                          href={`/offres/${job.id}`}
                          className="text-xs font-bold text-[#090F36] hover:underline shrink-0"
                        >
                          Voir sur la vitrine →
                        </Link>
                      )}
                    </div>

                    <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 rounded-lg p-3 border border-slate-100">
                      {job.description}
                    </p>

                    <div className="pt-2 border-t border-slate-100 space-y-3">
                      <input
                        type="text"
                        value={
                          feedbackDrafts[job.id] ?? job.adminFeedback ?? ""
                        }
                        onChange={(e) =>
                          setFeedbackDrafts({
                            ...feedbackDrafts,
                            [job.id]: e.target.value,
                          })
                        }
                        placeholder="Commentaire pour l'employeur (requis si demande de modification ou refus)..."
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#090F36] focus:outline-none"
                      />

                      <div className="flex flex-wrap gap-2">
                        {job.status !== "PUBLISHED" && (
                          <button
                            type="button"
                            onClick={() => moderateJob(job.id, "PUBLISHED")}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3.5 py-2 cursor-pointer"
                          >
                            <CheckCircle2 className="h-4 w-4" />
                            Publier l&apos;annonce
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() =>
                            moderateJob(job.id, "CHANGES_REQUESTED", true)
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs px-3.5 py-2 cursor-pointer"
                        >
                          <MessageSquareWarning className="h-4 w-4" />
                          Demander modification
                        </button>

                        <button
                          type="button"
                          onClick={() => moderateJob(job.id, "REJECTED", true)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs px-3.5 py-2 cursor-pointer"
                        >
                          <XCircle className="h-4 w-4" />
                          Refuser
                        </button>

                        {job.status === "PUBLISHED" && (
                          <button
                            type="button"
                            onClick={() => moderateJob(job.id, "ARCHIVED")}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-xs px-3 py-2 cursor-pointer"
                          >
                            <Archive className="h-4 w-4" />
                            Archiver
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => deleteJob(job.id)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-white hover:bg-rose-50 text-rose-600 font-semibold text-xs px-3 py-2 cursor-pointer ml-auto"
                        >
                          <Trash2 className="h-4 w-4" />
                          Supprimer
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {section === "create" && (
          <AdminCreateJobTab
            onCreated={() => {
              showToast("Offre créée et publiée directement sur la vitrine !");
              navigateSection("moderation", "PUBLISHED");
              router.refresh();
            }}
          />
        )}

        {section === "employers" && (
          <div className="space-y-4">
            {filteredEmployers.map((emp) => {
              const jobCount = jobsByEmployer[emp.id] || 0;
              return (
                <div
                  key={emp.id}
                  className={`rounded-xl border border-slate-200 bg-white p-5 ${CARD_SHADOW} flex flex-col sm:flex-row sm:items-center justify-between gap-4`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-bold text-slate-900">
                        {emp.employerProfile?.companyName ||
                          `${emp.firstName} ${emp.lastName}`}
                      </h3>
                      <span
                        className={`rounded-md px-2 py-0.5 text-xs font-bold border ${
                          emp.employerProfile?.verified
                            ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                            : "bg-indigo-50 text-amber-800 border-indigo-200"
                        }`}
                      >
                        {emp.employerProfile?.verified
                          ? "Vérifiée"
                          : "À vérifier"}
                      </span>
                      <span className="rounded-md bg-[#EEF2FF] px-2 py-0.5 text-xs font-bold text-[#1E3A8A]">
                        {jobCount} annonce{jobCount > 1 ? "s" : ""}
                      </span>
                      {emp.employerProfile?.suspended && (
                        <span className="rounded-md bg-rose-50 border border-rose-200 text-rose-700 px-2 py-0.5 text-xs font-bold">
                          Suspendue
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 mt-1">
                      Contact : {emp.firstName} {emp.lastName} ({emp.email}) •
                      SIRET : {emp.employerProfile?.siret || "Non renseigné"} •{" "}
                      {emp.employerProfile?.city}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        updateEmployer(emp.id, {
                          verified: !emp.employerProfile?.verified,
                        })
                      }
                      className="rounded-lg border border-[#090F36] px-3 py-1.5 text-xs font-semibold text-[#090F36] hover:bg-[#EEF2FF] cursor-pointer"
                    >
                      {emp.employerProfile?.verified
                        ? "Retirer vérification"
                        : "Valider l'entreprise"}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateEmployer(emp.id, {
                          suspended: !emp.employerProfile?.suspended,
                        })
                      }
                      className="rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 cursor-pointer"
                    >
                      {emp.employerProfile?.suspended
                        ? "Réactiver"
                        : "Suspendre"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {section === "candidates" && (
          <div className="space-y-4">
            {filteredCandidates.map((cand) => {
              const appCount = appsByCandidate[cand.id] || 0;
              return (
                <div
                  key={cand.id}
                  className={`rounded-xl border border-slate-200 bg-white p-5 ${CARD_SHADOW} space-y-3`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-bold text-slate-900">
                          {cand.firstName} {cand.lastName}
                        </h3>
                        <span className="rounded-md bg-[#EEF2FF] px-2 py-0.5 text-[11px] font-bold text-[#1E3A8A]">
                          {appCount} candidature{appCount > 1 ? "s" : ""}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {cand.candidateProfile?.headline || "Profil candidat"} •{" "}
                        {cand.candidateProfile?.city || "Ville non renseignée"}{" "}
                        • {cand.email} • {cand.candidateProfile?.phone}
                      </p>
                      {cand.candidateProfile?.skills &&
                        cand.candidateProfile.skills.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {cand.candidateProfile.skills.map((s) => (
                              <span
                                key={s}
                                className="rounded-full bg-[#EEF2FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#090F36]"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                        )}
                    </div>
                    <span className="text-xs font-semibold text-slate-500">
                      Dispo : {cand.candidateProfile?.availability || "—"}
                    </span>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={noteDrafts[cand.id] ?? ""}
                      onChange={(e) =>
                        setNoteDrafts({
                          ...noteDrafts,
                          [cand.id]: e.target.value,
                        })
                      }
                      placeholder="Note interne d'accompagnement insertion (confidentielle)..."
                      className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-[#090F36] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => saveCandidateNote(cand.id)}
                      className="rounded-lg bg-[#090F36] hover:bg-[#1E3A8A] text-white font-semibold text-xs px-4 py-2 cursor-pointer"
                    >
                      Enregistrer la note
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {section === "applications" && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ["ALL", `Toutes (${initialApplications.length})`],
                  [
                    "SUBMITTED",
                    `Envoyées (${initialApplications.filter((a) => a.status === "SUBMITTED").length})`,
                  ],
                  [
                    "REVIEWING",
                    `En étude (${initialApplications.filter((a) => a.status === "REVIEWING").length})`,
                  ],
                  [
                    "INTERVIEW",
                    `Entretien (${initialApplications.filter((a) => a.status === "INTERVIEW").length})`,
                  ],
                  ["ACCEPTED", `Retenues (${acceptedApps.length})`],
                  [
                    "REJECTED",
                    `Non retenues (${initialApplications.filter((a) => a.status === "REJECTED").length})`,
                  ],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setAppStatusFilter(key)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold border cursor-pointer ${
                    appStatusFilter === key
                      ? "bg-[#090F36] text-[#60A5FA] border-[#090F36]"
                      : "bg-white text-slate-600 border-slate-200"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {filteredApplications.map((app) => (
              <div
                key={app.id}
                className={`rounded-xl border border-slate-200 bg-white p-5 ${CARD_SHADOW} flex flex-col sm:flex-row sm:items-center justify-between gap-4`}
              >
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    {app.candidate
                      ? `${app.candidate.firstName} ${app.candidate.lastName}`
                      : "Candidat"}{" "}
                    →{" "}
                    <span className="text-[#090F36]">
                      {app.job?.title || "Offre"}
                    </span>
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {app.job?.companyName} • Envoyée le{" "}
                    {new Date(app.createdAt).toLocaleDateString("fr-FR")}
                  </p>
                  <p className="text-xs text-slate-600 italic mt-1.5">
                    &laquo; {app.message} &raquo;
                  </p>
                </div>

                <div className="flex flex-col sm:items-end gap-2 shrink-0">
                  <span
                    className={`inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-bold ${APPLICATION_STATUS_STYLES[app.status]}`}
                  >
                    {APPLICATION_STATUS_LABELS[app.status]}
                  </span>
                  <select
                    value={app.status}
                    onChange={(e) =>
                      updateAppStatus(
                        app.id,
                        e.target.value as ApplicationStatus
                      )
                    }
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700"
                  >
                    {(
                      Object.keys(
                        APPLICATION_STATUS_LABELS
                      ) as ApplicationStatus[]
                    ).map((st) => (
                      <option key={st} value={st}>
                        {APPLICATION_STATUS_LABELS[st]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}

        {section === "promos" && (
          <AdminPromosTab
            promos={initialPromos}
            onNotify={showToast}
            onRefresh={() => router.refresh()}
          />
        )}
      </div>
    </div>
  );
}
