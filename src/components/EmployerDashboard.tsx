"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { withBasePath } from "@/lib/paths";
import {
  AlertTriangle,
  Archive,
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  Copy,
  Edit3,
  Eye,
  FilePlus2,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Save,
  Search,
  Send,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { EmployerPromoCarousel } from "@/components/EmployerPromoCarousel";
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
  ApplicationStatus,
  ContractType,
  EmployerPromo,
  JobOffer,
  PublicUser,
} from "@/lib/types";

interface EnrichedEmployerApplication extends Application {
  job: JobOffer | null;
  candidate: PublicUser | null;
}

interface EmployerDashboardProps {
  user: PublicUser;
  initialJobs: JobOffer[];
  initialApplications: EnrichedEmployerApplication[];
  promos: EmployerPromo[];
}

const CARD_SHADOW =
  "shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)]";

export function EmployerDashboard({
  user,
  initialJobs,
  initialApplications,
  promos,
}: EmployerDashboardProps) {
  const router = useRouter();
  const [tab, setTab] = useState<"jobs" | "create" | "applications" | "company">(
    "jobs"
  );
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [jobSearch, setJobSearch] = useState("");
  const [editingJobId, setEditingJobId] = useState<string | null>(null);

  // Filtres candidatures + modale dossier complet
  const [appJobFilter, setAppJobFilter] = useState<string>("ALL");
  const [appStatusFilter, setAppStatusFilter] = useState<string>("ALL");
  const [appSearch, setAppSearch] = useState("");
  const [selectedApplication, setSelectedApplication] =
    useState<EnrichedEmployerApplication | null>(null);

  // Form offre
  const [title, setTitle] = useState("");
  const [contractType, setContractType] = useState<ContractType>("CDI");
  const [sector, setSector] = useState(
    user.employerProfile?.sector || SECTORS[0]
  );
  const [location, setLocation] = useState(user.employerProfile?.city || "");
  const [salary, setSalary] = useState("");
  const [workSchedule, setWorkSchedule] = useState("Temps plein (35h)");
  const [description, setDescription] = useState("");
  const [requirements, setRequirements] = useState("");
  const [noDiplomaRequired, setNoDiplomaRequired] = useState(false);
  const [urgent, setUrgent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // Form profil entreprise
  const [companyName, setCompanyName] = useState(
    user.employerProfile?.companyName || ""
  );
  const [siret, setSiret] = useState(user.employerProfile?.siret || "");
  const [companySector, setCompanySector] = useState(
    user.employerProfile?.sector || SECTORS[0]
  );
  const [companyCity, setCompanyCity] = useState(
    user.employerProfile?.city || ""
  );
  const [companyDesc, setCompanyDesc] = useState(
    user.employerProfile?.description || ""
  );
  const [savingCompany, setSavingCompany] = useState(false);

  const applicationsByJob = useMemo(() => {
    const map: Record<string, number> = {};
    for (const app of initialApplications) {
      map[app.jobId] = (map[app.jobId] || 0) + 1;
    }
    return map;
  }, [initialApplications]);

  const filteredJobs = useMemo(() => {
    return initialJobs.filter((j) => {
      if (statusFilter !== "ALL" && j.status !== statusFilter) return false;
      if (jobSearch.trim()) {
        const q = jobSearch.trim().toLowerCase();
        const hay = `${j.title} ${j.location} ${j.sector}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [initialJobs, statusFilter, jobSearch]);

  const filteredApplications = useMemo(() => {
    return initialApplications.filter((app) => {
      if (appJobFilter !== "ALL" && app.jobId !== appJobFilter) return false;
      if (appStatusFilter !== "ALL" && app.status !== appStatusFilter)
        return false;
      if (appSearch.trim()) {
        const q = appSearch.trim().toLowerCase();
        const cand = app.candidate;
        const hay = `${cand?.firstName || ""} ${cand?.lastName || ""} ${cand?.candidateProfile?.headline || ""} ${(cand?.candidateProfile?.skills || []).join(" ")} ${app.job?.title || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [initialApplications, appJobFilter, appStatusFilter, appSearch]);

  function resetForm() {
    setEditingJobId(null);
    setTitle("");
    setContractType("CDI");
    setSector(user.employerProfile?.sector || SECTORS[0]);
    setLocation(user.employerProfile?.city || "");
    setSalary("");
    setWorkSchedule("Temps plein (35h)");
    setDescription("");
    setRequirements("");
    setNoDiplomaRequired(false);
    setUrgent(false);
    setErrorMsg("");
  }

  function startEdit(job: JobOffer, asDuplicate = false) {
    setEditingJobId(asDuplicate ? null : job.id);
    setTitle(asDuplicate ? `${job.title} (Copie)` : job.title);
    setContractType(job.contractType);
    setSector(job.sector);
    setLocation(job.location);
    setSalary(job.salary);
    setWorkSchedule(job.workSchedule);
    setDescription(job.description);
    setRequirements(job.requirements);
    setNoDiplomaRequired(job.noDiplomaRequired);
    setUrgent(job.urgent);
    setErrorMsg("");
    setFeedbackMsg("");
    setTab("create");
  }

  async function handleSaveOffer(submitNow: boolean) {
    setSubmitting(true);
    setErrorMsg("");
    setFeedbackMsg("");

    try {
      const payload = {
        title,
        contractType,
        sector,
        location,
        salary,
        workSchedule,
        description,
        requirements,
        noDiplomaRequired,
        urgent,
        ...(editingJobId
          ? { status: submitNow ? "PENDING" : "DRAFT" }
          : { submitNow }),
      };

      const res = await fetch(
        withBasePath(editingJobId ? `/api/jobs/${editingJobId}` : "/api/jobs"),
        {
          method: editingJobId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setErrorMsg(data.error || "Erreur lors de l'enregistrement.");
        setSubmitting(false);
        return;
      }

      setFeedbackMsg(
        submitNow
          ? "Annonce soumise à l'équipe pour validation et publication !"
          : "Brouillon enregistré."
      );
      resetForm();
      setTab("jobs");
      router.refresh();
    } catch {
      setErrorMsg("Erreur réseau.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleSaveCompany(e: React.FormEvent) {
    e.preventDefault();
    setSavingCompany(true);
    setFeedbackMsg("");
    try {
      const res = await fetch(withBasePath("/api/auth/me"), {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          employerProfile: {
            companyName,
            siret,
            sector: companySector,
            city: companyCity,
            description: companyDesc,
          },
        }),
      });
      if (res.ok) {
        setFeedbackMsg("Fiche entreprise mise à jour avec succès.");
        router.refresh();
      }
    } finally {
      setSavingCompany(false);
    }
  }

  async function changeJobStatus(jobId: string, status: "PENDING" | "ARCHIVED") {
    await fetch(withBasePath(`/api/jobs/${jobId}`), {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    router.refresh();
  }

  async function deleteDraft(jobId: string) {
    await fetch(withBasePath(`/api/jobs/${jobId}`), { method: "DELETE" });
    router.refresh();
  }

  async function updateAppStatus(appId: string, status: ApplicationStatus) {
    const res = await fetch(withBasePath(`/api/applications/${appId}`), {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok && selectedApplication?.id === appId) {
      setSelectedApplication({ ...selectedApplication, status });
    }
    router.refresh();
  }

  function handlePromoAnchor(anchor: string) {
    if (anchor === "#creer-annonce") {
      resetForm();
      setTab("create");
    } else if (anchor === "#profil-entreprise") {
      setTab("company");
    }
  }

  const publishedCount = initialJobs.filter(
    (j) => j.status === "PUBLISHED"
  ).length;
  const pendingCount = initialJobs.filter((j) => j.status === "PENDING").length;
  const changesRequestedCount = initialJobs.filter(
    (j) => j.status === "CHANGES_REQUESTED"
  ).length;
  const draftCount = initialJobs.filter((j) => j.status === "DRAFT").length;
  const newAppsCount = initialApplications.filter(
    (a) => a.status === "SUBMITTED"
  ).length;

  return (
    <div className="space-y-6">
      {/* Bannière Carrousel Publicité & Annonces Employeur */}
      <EmployerPromoCarousel
        promos={promos}
        onActionAnchor={handlePromoAnchor}
      />

      {/* Statistiques complètes */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
        <button
          type="button"
          onClick={() => {
            setTab("jobs");
            setStatusFilter("PUBLISHED");
          }}
          className={`text-left rounded-xl border border-slate-200 bg-white p-4 ${CARD_SHADOW} hover:border-[#090F36] transition-colors cursor-pointer`}
        >
          <p className="text-xs font-semibold text-slate-500">Publiées</p>
          <p className="text-2xl font-extrabold text-emerald-700 mt-1">
            {publishedCount}
          </p>
        </button>

        <button
          type="button"
          onClick={() => {
            setTab("jobs");
            setStatusFilter("PENDING");
          }}
          className={`text-left rounded-xl border border-slate-200 bg-white p-4 ${CARD_SHADOW} hover:border-[#090F36] transition-colors cursor-pointer`}
        >
          <p className="text-xs font-semibold text-slate-500">En attente</p>
          <p className="text-2xl font-extrabold text-[#2563EB] mt-1">
            {pendingCount}
          </p>
        </button>

        <button
          type="button"
          onClick={() => {
            setTab("jobs");
            setStatusFilter("CHANGES_REQUESTED");
          }}
          className={`text-left rounded-xl border border-orange-200 bg-orange-50/40 p-4 ${CARD_SHADOW} hover:border-orange-400 transition-colors cursor-pointer`}
        >
          <p className="text-xs font-semibold text-orange-800">À modifier</p>
          <p className="text-2xl font-extrabold text-orange-600 mt-1">
            {changesRequestedCount}
          </p>
        </button>

        <button
          type="button"
          onClick={() => {
            setTab("jobs");
            setStatusFilter("DRAFT");
          }}
          className={`text-left rounded-xl border border-slate-200 bg-white p-4 ${CARD_SHADOW} hover:border-[#090F36] transition-colors cursor-pointer`}
        >
          <p className="text-xs font-semibold text-slate-500">Brouillons</p>
          <p className="text-2xl font-extrabold text-slate-700 mt-1">
            {draftCount}
          </p>
        </button>

        <button
          type="button"
          onClick={() => {
            setTab("jobs");
            setStatusFilter("ALL");
          }}
          className={`text-left rounded-xl border border-slate-200 bg-white p-4 ${CARD_SHADOW} hover:border-[#090F36] transition-colors cursor-pointer`}
        >
          <p className="text-xs font-semibold text-slate-500">Total annonces</p>
          <p className="text-2xl font-extrabold text-[#090F36] mt-1">
            {initialJobs.length}
          </p>
        </button>

        <button
          type="button"
          onClick={() => setTab("applications")}
          className={`text-left rounded-xl border border-[#C7D2FE] bg-[#F5F7FF] p-4 ${CARD_SHADOW} hover:border-[#2563EB] transition-colors cursor-pointer`}
        >
          <p className="text-xs font-semibold text-[#1E3A8A]">
            Candidatures{" "}
            {newAppsCount > 0 && (
              <span className="ml-1 rounded-full bg-[#2563EB] text-white px-1.5 py-0.5 text-[10px]">
                +{newAppsCount}
              </span>
            )}
          </p>
          <p className="text-2xl font-extrabold text-[#2563EB] mt-1">
            {initialApplications.length}
          </p>
        </button>
      </div>

      {feedbackMsg && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          {feedbackMsg}
        </div>
      )}

      {/* Onglets */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        <button
          type="button"
          onClick={() => setTab("jobs")}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold cursor-pointer ${
            tab === "jobs"
              ? "bg-[#090F36] text-[#60A5FA]"
              : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
          }`}
        >
          <Briefcase className="h-4 w-4" />
          Mes annonces ({initialJobs.length})
        </button>

        <button
          type="button"
          onClick={() => {
            resetForm();
            setTab("create");
          }}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold cursor-pointer ${
            tab === "create"
              ? "bg-[#2563EB] text-white"
              : "bg-white text-[#2563EB] border border-[#C7D2FE] hover:bg-[#F5F7FF]"
          }`}
        >
          <FilePlus2 className="h-4 w-4" />
          {editingJobId ? "Modifier l'annonce" : "Créer une annonce"}
        </button>

        <button
          type="button"
          onClick={() => setTab("applications")}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold cursor-pointer ${
            tab === "applications"
              ? "bg-[#090F36] text-[#60A5FA]"
              : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
          }`}
        >
          <Users className="h-4 w-4" />
          Candidatures reçues ({initialApplications.length})
        </button>

        <button
          type="button"
          onClick={() => setTab("company")}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold cursor-pointer ${
            tab === "company"
              ? "bg-[#090F36] text-[#60A5FA]"
              : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
          }`}
        >
          <Building2 className="h-4 w-4" />
          Profil entreprise
        </button>
      </div>

      {/* ==================== ONGLET 1: MES ANNONCES ==================== */}
      {tab === "jobs" && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ["ALL", `Toutes (${initialJobs.length})`],
                  ["PUBLISHED", `Publiées (${publishedCount})`],
                  ["PENDING", `En attente (${pendingCount})`],
                  ["CHANGES_REQUESTED", `À modifier (${changesRequestedCount})`],
                  ["DRAFT", `Brouillons (${draftCount})`],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setStatusFilter(key)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold border cursor-pointer transition-colors ${
                    statusFilter === key
                      ? "bg-[#090F36] text-[#60A5FA] border-[#090F36]"
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={jobSearch}
                onChange={(e) => setJobSearch(e.target.value)}
                placeholder="Rechercher une annonce..."
                className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-1.5 text-xs focus:border-[#090F36] focus:outline-none"
              />
            </div>
          </div>

          {filteredJobs.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <p className="font-bold text-slate-800">
                Aucune annonce ne correspond à vos critères.
              </p>
              <button
                type="button"
                onClick={() => setTab("create")}
                className="mt-4 rounded-lg bg-[#090F36] px-4 py-2 text-sm font-semibold text-white cursor-pointer"
              >
                Soumettre une offre
              </button>
            </div>
          ) : (
            filteredJobs.map((job) => {
              const candCount = applicationsByJob[job.id] || 0;
              return (
                <div
                  key={job.id}
                  className={`rounded-xl border border-slate-200 bg-white p-5 ${CARD_SHADOW} space-y-3`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span
                          className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-bold ${JOB_STATUS_STYLES[job.status]}`}
                        >
                          {JOB_STATUS_LABELS[job.status]}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setAppJobFilter(job.id);
                            setTab("applications");
                          }}
                          className="inline-flex items-center gap-1 rounded-md bg-[#EEF2FF] hover:bg-[#C7D2FE] px-2 py-0.5 text-xs font-bold text-[#1E3A8A] cursor-pointer"
                        >
                          <Users className="h-3 w-3" />
                          {candCount} candidature{candCount > 1 ? "s" : ""}
                        </button>
                        <span className="text-xs font-semibold text-slate-500">
                          {CONTRACT_LABELS[job.contractType]} • {job.location}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900">
                        {job.title}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {job.sector} • {job.salary}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {job.status === "PUBLISHED" && (
                        <Link
                          href={`/offres/${job.id}`}
                          className="rounded-lg border border-[#090F36] px-3 py-1.5 text-xs font-semibold text-[#090F36] hover:bg-[#EEF2FF]"
                        >
                          Voir en ligne
                        </Link>
                      )}
                      <button
                        type="button"
                        onClick={() => startEdit(job, true)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                        title="Créer une nouvelle annonce à partir de celle-ci"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        Dupliquer
                      </button>
                      {(job.status === "DRAFT" ||
                        job.status === "PENDING" ||
                        job.status === "CHANGES_REQUESTED") && (
                        <>
                          <button
                            type="button"
                            onClick={() => startEdit(job)}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                            Modifier
                          </button>
                          {job.status !== "PENDING" && (
                            <button
                              type="button"
                              onClick={() => changeJobStatus(job.id, "PENDING")}
                              className="inline-flex items-center gap-1 rounded-lg bg-[#090F36] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1E3A8A] cursor-pointer"
                            >
                              <Send className="h-3.5 w-3.5" />
                              Soumettre
                            </button>
                          )}
                        </>
                      )}
                      {job.status === "ARCHIVED" && (
                        <button
                          type="button"
                          onClick={() => changeJobStatus(job.id, "PENDING")}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#090F36] px-3 py-1.5 text-xs font-semibold text-[#090F36] hover:bg-[#EEF2FF] cursor-pointer"
                        >
                          <Send className="h-3.5 w-3.5" />
                          Réactiver
                        </button>
                      )}
                      {job.status === "PUBLISHED" && (
                        <button
                          type="button"
                          onClick={() => changeJobStatus(job.id, "ARCHIVED")}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                        >
                          <Archive className="h-3.5 w-3.5" />
                          Archiver
                        </button>
                      )}
                      {job.status === "DRAFT" && (
                        <button
                          type="button"
                          onClick={() => deleteDraft(job.id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#C7D2FE] px-3 py-1.5 text-xs font-semibold text-[#2563EB] hover:bg-[#F5F7FF] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Supprimer
                        </button>
                      )}
                    </div>
                  </div>

                  {job.adminFeedback && (
                    <div className="rounded-lg border border-orange-200 bg-orange-50 px-3.5 py-2.5 text-xs text-orange-900 flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 text-orange-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold">Retour de l&apos;équipe : </span>
                        {job.adminFeedback}
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

      {/* ==================== ONGLET 2: CRÉATION / MODIFICATION ==================== */}
      {tab === "create" && (
        <div
          className={`rounded-xl border border-slate-200 bg-white p-6 sm:p-8 ${CARD_SHADOW} space-y-5`}
        >
          <div>
            <h2 className="text-lg font-bold text-[#090F36]">
              {editingJobId
                ? "Modifier et soumettre l'annonce"
                : "Soumettre une nouvelle offre d'emploi"}
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Une fois soumise, votre annonce est vérifiée par notre équipe
              avant d&apos;être publiée sur la vitrine.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Intitulé du poste *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex: Agent d'entretien polyvalent (H/F)"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Type de contrat *
              </label>
              <select
                value={contractType}
                onChange={(e) =>
                  setContractType(e.target.value as ContractType)
                }
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
              >
                {(Object.keys(CONTRACT_LABELS) as ContractType[]).map((key) => (
                  <option key={key} value={key}>
                    {CONTRACT_LABELS[key]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Secteur d&apos;activité *
              </label>
              <select
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
              >
                {SECTORS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Lieu de travail *
              </label>
              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Ex: Lyon (69)"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Rémunération
              </label>
              <input
                type="text"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                placeholder="Ex: 1 900 € brut / mois"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Horaires / Temps de travail
              </label>
              <input
                type="text"
                value={workSchedule}
                onChange={(e) => setWorkSchedule(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Description des missions *
              </label>
              <textarea
                rows={4}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Décrivez les missions quotidiennes, l'environnement et l'accompagnement proposé..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Profil recherché / Prérequis
              </label>
              <textarea
                rows={3}
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                placeholder="Compétences souhaitées, permis, savoir-être..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-6 pt-2">
            <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={noDiplomaRequired}
                onChange={(e) => setNoDiplomaRequired(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-[#090F36]"
              />
              Poste accessible sans diplôme
            </label>
            <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={urgent}
                onChange={(e) => setUrgent(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-[#2563EB]"
              />
              Recrutement urgent
            </label>
          </div>

          {errorMsg && (
            <p className="text-xs font-semibold text-[#2563EB] bg-[#F5F7FF] border border-[#C7D2FE] rounded-lg px-3 py-2">
              {errorMsg}
            </p>
          )}

          <div className="pt-4 border-t border-slate-100 flex flex-wrap justify-end gap-3">
            <button
              type="button"
              disabled={submitting}
              onClick={() => handleSaveOffer(false)}
              className="rounded-lg border border-slate-300 bg-white hover:bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 cursor-pointer"
            >
              Enregistrer en brouillon
            </button>
            <button
              type="button"
              disabled={submitting}
              onClick={() => handleSaveOffer(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#090F36] hover:bg-[#1E3A8A] px-5 py-2.5 text-sm font-bold text-white cursor-pointer"
            >
              <Send className="h-4 w-4" />
              {submitting ? "Envoi..." : "Soumettre pour validation"}
            </button>
          </div>
        </div>
      )}

      {/* ==================== ONGLET 3: CANDIDATURES REÇUES + FILTRES + DOSSIER ==================== */}
      {tab === "applications" && (
        <div className="space-y-4">
          {/* Barre de filtres */}
          <div
            className={`rounded-xl border border-slate-200 bg-white p-4 ${CARD_SHADOW} grid grid-cols-1 md:grid-cols-3 gap-3`}
          >
            <div className="relative">
              <Search className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={appSearch}
                onChange={(e) => setAppSearch(e.target.value)}
                placeholder="Rechercher un candidat, une compétence..."
                className="w-full rounded-lg border border-slate-300 bg-slate-50 pl-9 pr-3 py-2 text-xs focus:border-[#090F36] focus:bg-white focus:outline-none"
              />
            </div>

            <select
              value={appJobFilter}
              onChange={(e) => setAppJobFilter(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 focus:border-[#090F36] focus:outline-none"
            >
              <option value="ALL">Toutes mes offres ({initialJobs.length})</option>
              {initialJobs.map((j) => (
                <option key={j.id} value={j.id}>
                  {j.title} ({applicationsByJob[j.id] || 0})
                </option>
              ))}
            </select>

            <select
              value={appStatusFilter}
              onChange={(e) => setAppStatusFilter(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 focus:border-[#090F36] focus:outline-none"
            >
              <option value="ALL">Tous les statuts</option>
              {(
                Object.keys(APPLICATION_STATUS_LABELS) as ApplicationStatus[]
              ).map((st) => (
                <option key={st} value={st}>
                  {APPLICATION_STATUS_LABELS[st]}
                </option>
              ))}
            </select>
          </div>

          {filteredApplications.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
              Aucune candidature ne correspond à vos filtres.
            </div>
          ) : (
            filteredApplications.map((app) => {
              const cand = app.candidate;
              const cp = cand?.candidateProfile;
              return (
                <div
                  key={app.id}
                  className={`rounded-xl border border-slate-200 bg-white p-5 ${CARD_SHADOW} space-y-3`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      {cp?.photoUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={cp.photoUrl}
                          alt={`${cand?.firstName} ${cand?.lastName}`}
                          className="h-12 w-12 rounded-xl object-cover border border-[#60A5FA] shrink-0"
                        />
                      ) : (
                        <div className="h-12 w-12 rounded-xl bg-[#090F36] text-[#60A5FA] flex items-center justify-center text-sm font-extrabold shrink-0">
                          {cand?.firstName.charAt(0) || "C"}
                          {cand?.lastName.charAt(0) || ""}
                        </div>
                      )}

                      <div>
                        <p className="text-xs font-bold text-[#090F36]">
                          Offre : {app.job?.title || "Offre supprimée"}
                        </p>
                        <h3 className="text-base font-bold text-slate-900 mt-0.5">
                          {cand
                            ? `${cand.firstName} ${cand.lastName}`
                            : "Candidat"}
                        </h3>
                        {cp && (
                          <p className="text-xs text-slate-600 mt-0.5">
                            {cp.headline || "Candidat"} • {cp.city} •{" "}
                            {cp.availability}
                          </p>
                        )}
                        {cp?.skills && cp.skills.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {cp.skills.slice(0, 5).map((s) => (
                              <span
                                key={s}
                                className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                        )}
                        <p className="mt-2 text-sm text-slate-700 italic">
                          &laquo; {app.message} &raquo;
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 flex flex-col items-start sm:items-end gap-2">
                      <span
                        className={`inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-bold ${APPLICATION_STATUS_STYLES[app.status]}`}
                      >
                        {APPLICATION_STATUS_LABELS[app.status]}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedApplication(app)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#090F36] bg-[#F5F7FF] px-2.5 py-1.5 text-xs font-bold text-[#1E3A8A] hover:bg-[#EEF2FF] cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Voir dossier
                        </button>
                        <select
                          value={app.status}
                          onChange={(e) =>
                            updateAppStatus(
                              app.id,
                              e.target.value as ApplicationStatus
                            )
                          }
                          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 focus:border-[#090F36] focus:outline-none"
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
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* ==================== ONGLET 4: PROFIL ENTREPRISE ==================== */}
      {tab === "company" && (
        <form
          onSubmit={handleSaveCompany}
          className={`rounded-xl border border-slate-200 bg-white p-6 sm:p-8 ${CARD_SHADOW} space-y-5`}
        >
          <div>
            <h2 className="text-lg font-bold text-[#090F36]">
              Fiche de votre entreprise
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Ces informations sont affichées aux candidats sur vos offres
              d&apos;emploi.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nom de l&apos;entreprise *
              </label>
              <input
                type="text"
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                SIRET / Immatriculation
              </label>
              <input
                type="text"
                value={siret}
                onChange={(e) => setSiret(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Secteur principal
              </label>
              <select
                value={companySector}
                onChange={(e) => setCompanySector(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
              >
                {SECTORS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Ville
              </label>
              <input
                type="text"
                value={companyCity}
                onChange={(e) => setCompanyCity(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Présentation de l&apos;entreprise
              </label>
              <textarea
                rows={4}
                value={companyDesc}
                onChange={(e) => setCompanyDesc(e.target.value)}
                placeholder="Présentez votre activité, vos valeurs et votre engagement en faveur de l'emploi..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex justify-end">
            <button
              type="submit"
              disabled={savingCompany}
              className="inline-flex items-center gap-2 rounded-lg bg-[#090F36] hover:bg-[#1E3A8A] text-white font-bold text-sm px-6 py-2.5 cursor-pointer"
            >
              <Save className="h-4 w-4" />
              {savingCompany ? "Enregistrement..." : "Enregistrer la fiche"}
            </button>
          </div>
        </form>
      )}

      {/* ==================== MODALE DOSSIER COMPLET CANDIDAT ==================== */}
      {selectedApplication && selectedApplication.candidate && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedApplication(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div className="flex items-center gap-4">
                {selectedApplication.candidate.candidateProfile?.photoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={selectedApplication.candidate.candidateProfile.photoUrl}
                    alt={`${selectedApplication.candidate.firstName} ${selectedApplication.candidate.lastName}`}
                    className="h-16 w-16 rounded-2xl object-cover border-2 border-[#60A5FA]"
                  />
                ) : (
                  <div className="h-16 w-16 rounded-2xl bg-[#090F36] text-[#60A5FA] flex items-center justify-center text-xl font-extrabold">
                    {selectedApplication.candidate.firstName.charAt(0)}
                    {selectedApplication.candidate.lastName.charAt(0)}
                  </div>
                )}
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900">
                    {selectedApplication.candidate.firstName}{" "}
                    {selectedApplication.candidate.lastName}
                  </h2>
                  <p className="text-sm font-semibold text-[#090F36]">
                    {selectedApplication.candidate.candidateProfile?.headline ||
                      "Candidat"}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Postule pour : {selectedApplication.job?.title}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedApplication(null)}
                className="p-2 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Coordonnées & Mobilité */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-slate-50 rounded-xl p-4 border border-slate-100">
              <div className="flex items-center gap-2 text-slate-700">
                <Mail className="h-4 w-4 text-[#090F36]" />
                {selectedApplication.candidate.email}
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <Phone className="h-4 w-4 text-[#090F36]" />
                {selectedApplication.candidate.candidateProfile?.phone ||
                  "Non renseigné"}
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <MapPin className="h-4 w-4 text-[#2563EB]" />
                {selectedApplication.candidate.candidateProfile?.city || "—"} (
                {selectedApplication.candidate.candidateProfile?.mobility ||
                  "Mobilité non précisée"}
                )
              </div>
              <div className="flex items-center gap-2 text-slate-700">
                <Award className="h-4 w-4 text-[#090F36]" />
                {selectedApplication.candidate.candidateProfile
                  ?.drivingLicense || "Permis non renseigné"}
              </div>
              {selectedApplication.candidate.candidateProfile?.cvFileName && (
                <div className="sm:col-span-2 flex items-center gap-2 font-bold text-[#1E3A8A]">
                  <FileText className="h-4 w-4" />
                  CV joint :{" "}
                  {selectedApplication.candidate.candidateProfile.cvFileName}
                </div>
              )}
            </div>

            {/* Message */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                Message de candidature
              </h3>
              <p className="text-sm text-slate-700 italic bg-[#F5F7FF] border border-[#C7D2FE] rounded-xl p-3.5">
                &laquo; {selectedApplication.message} &raquo;
              </p>
            </div>

            {/* Postes visés, Compétences & Langues */}
            {selectedApplication.candidate.candidateProfile?.targetRoles &&
              selectedApplication.candidate.candidateProfile.targetRoles.length >
                0 && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Postes visés par le candidat
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedApplication.candidate.candidateProfile.targetRoles.map(
                      (r) => (
                        <span
                          key={r}
                          className="rounded-full bg-[#EEF2FF] border border-[#C7D2FE] px-3 py-1 text-xs font-bold text-[#1E3A8A]"
                        >
                          {r}
                        </span>
                      )
                    )}
                  </div>
                </div>
              )}

            {selectedApplication.candidate.candidateProfile?.skills &&
              selectedApplication.candidate.candidateProfile.skills.length >
                0 && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Compétences clés
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedApplication.candidate.candidateProfile.skills.map(
                      (s) => (
                        <span
                          key={s}
                          className="rounded-full bg-slate-100 border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-800"
                        >
                          {s}
                        </span>
                      )
                    )}
                  </div>
                </div>
              )}

            {selectedApplication.candidate.candidateProfile?.languages &&
              selectedApplication.candidate.candidateProfile.languages.length >
                0 && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Langues parlées
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedApplication.candidate.candidateProfile.languages.map(
                      (lang) => (
                        <span
                          key={lang}
                          className="rounded-full bg-slate-100 border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700"
                        >
                          {lang}
                        </span>
                      )
                    )}
                  </div>
                </div>
              )}

            {/* Expériences */}
            {selectedApplication.candidate.candidateProfile?.experiences &&
              selectedApplication.candidate.candidateProfile.experiences.length >
                0 && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
                    <Briefcase className="h-3.5 w-3.5 text-[#090F36]" />
                    Expériences professionnelles
                  </h3>
                  <div className="space-y-2">
                    {selectedApplication.candidate.candidateProfile.experiences.map(
                      (exp) => (
                        <div
                          key={exp.id}
                          className="rounded-lg border border-slate-200 p-3 text-xs"
                        >
                          <p className="font-bold text-slate-900">
                            {exp.title} —{" "}
                            <span className="text-[#090F36]">
                              {exp.company}
                            </span>
                          </p>
                          <p className="text-slate-500">{exp.period}</p>
                          {exp.description && (
                            <p className="text-slate-700 mt-1">
                              {exp.description}
                            </p>
                          )}
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}

            {/* Formations */}
            {selectedApplication.candidate.candidateProfile?.educations &&
              selectedApplication.candidate.candidateProfile.educations.length >
                0 && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
                    <GraduationCap className="h-3.5 w-3.5 text-[#090F36]" />
                    Formations &amp; Certifications
                  </h3>
                  <div className="space-y-2">
                    {selectedApplication.candidate.candidateProfile.educations.map(
                      (edu) => (
                        <div
                          key={edu.id}
                          className="rounded-lg border border-slate-200 p-3 text-xs"
                        >
                          <p className="font-bold text-slate-900">
                            {edu.title} ({edu.year})
                          </p>
                          <p className="text-slate-500">
                            {edu.institution} • {edu.level}
                          </p>
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}

            {/* Décision rapide */}
            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span
                className={`inline-flex items-center rounded-md border px-3 py-1 text-xs font-bold ${APPLICATION_STATUS_STYLES[selectedApplication.status]}`}
              >
                {APPLICATION_STATUS_LABELS[selectedApplication.status]}
              </span>

              <div className="flex items-center gap-2">
                <label className="text-xs font-semibold text-slate-600">
                  Changer le statut :
                </label>
                <select
                  value={selectedApplication.status}
                  onChange={(e) =>
                    updateAppStatus(
                      selectedApplication.id,
                      e.target.value as ApplicationStatus
                    )
                  }
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-800 focus:border-[#090F36] focus:outline-none"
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
          </div>
        </div>
      )}
    </div>
  );
}
