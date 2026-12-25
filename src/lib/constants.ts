import { ApplicationStatus, ContractType, JobStatus } from "./types";

export const CONTRACT_LABELS: Record<ContractType, string> = {
  CDI: "CDI",
  CDD: "CDD",
  INTERIM: "Intérim",
  ALTERNANCE: "Alternance",
  STAGE: "Stage",
  CDDI: "CDDI (Insertion)",
};

export const CONTRACT_COLORS: Record<ContractType, string> = {
  CDI: "bg-[#EEF2FF] text-[#090F36] border-[#C7D2FE]",
  CDD: "bg-sky-50 text-sky-800 border-sky-200",
  INTERIM: "bg-indigo-50 text-amber-800 border-indigo-200",
  ALTERNANCE: "bg-emerald-50 text-emerald-800 border-emerald-200",
  STAGE: "bg-purple-50 text-purple-800 border-purple-200",
  CDDI: "bg-[#F5F7FF] text-[#2563EB] border-[#C7D2FE]",
};

export const JOB_STATUS_LABELS: Record<JobStatus, string> = {
  DRAFT: "Brouillon",
  PENDING: "En attente de validation",
  PUBLISHED: "Publiée",
  CHANGES_REQUESTED: "Modifications demandées",
  REJECTED: "Refusée",
  ARCHIVED: "Archivée",
};

export const JOB_STATUS_STYLES: Record<JobStatus, string> = {
  DRAFT: "bg-slate-100 text-slate-700 border-slate-200",
  PENDING: "bg-indigo-50 text-amber-800 border-indigo-200",
  PUBLISHED: "bg-emerald-50 text-emerald-800 border-emerald-200",
  CHANGES_REQUESTED: "bg-orange-50 text-orange-800 border-orange-200",
  REJECTED: "bg-[#F5F7FF] text-[#2563EB] border-[#C7D2FE]",
  ARCHIVED: "bg-slate-100 text-slate-500 border-slate-200",
};

export const APPLICATION_STATUS_LABELS: Record<ApplicationStatus, string> = {
  SUBMITTED: "Candidature envoyée",
  REVIEWING: "En cours d'étude",
  INTERVIEW: "Entretien proposé",
  ACCEPTED: "Retenue",
  REJECTED: "Non retenue",
};

export const APPLICATION_STATUS_STYLES: Record<ApplicationStatus, string> = {
  SUBMITTED: "bg-[#EEF2FF] text-[#090F36] border-[#C7D2FE]",
  REVIEWING: "bg-indigo-50 text-amber-800 border-indigo-200",
  INTERVIEW: "bg-indigo-50 text-indigo-800 border-indigo-200",
  ACCEPTED: "bg-emerald-50 text-emerald-800 border-emerald-200",
  REJECTED: "bg-[#F5F7FF] text-[#2563EB] border-[#C7D2FE]",
};

export const SECTORS = [
  "Bâtiment & Travaux Publics",
  "Logistique & Transport",
  "Aide à la personne & Santé",
  "Commerce & Grande Distribution",
  "Hôtellerie & Restauration",
  "Propreté & Espaces Verts",
  "Industrie & Maintenance",
  "Numérique & Administratif",
];

