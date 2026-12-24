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
  CDI: "bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]",
  CDD: "bg-sky-50 text-sky-800 border-sky-200",
  INTERIM: "bg-amber-50 text-amber-800 border-amber-200",
  ALTERNANCE: "bg-emerald-50 text-emerald-800 border-emerald-200",
  STAGE: "bg-purple-50 text-purple-800 border-purple-200",
  CDDI: "bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]",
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
  PENDING: "bg-amber-50 text-amber-800 border-amber-200",
  PUBLISHED: "bg-emerald-50 text-emerald-800 border-emerald-200",
  CHANGES_REQUESTED: "bg-orange-50 text-orange-800 border-orange-200",
  REJECTED: "bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]",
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
  SUBMITTED: "bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]",
  REVIEWING: "bg-amber-50 text-amber-800 border-amber-200",
  INTERVIEW: "bg-indigo-50 text-indigo-800 border-indigo-200",
  ACCEPTED: "bg-emerald-50 text-emerald-800 border-emerald-200",
  REJECTED: "bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]",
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

