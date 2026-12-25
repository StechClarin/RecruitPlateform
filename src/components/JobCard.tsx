import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, MapPin } from "lucide-react";
import { CONTRACT_COLORS, CONTRACT_LABELS } from "@/lib/constants";
import { JobOffer } from "@/lib/types";

interface JobCardProps {
  job: JobOffer;
}

export function JobCard({ job }: JobCardProps) {
  const dateLabel = new Date(
    job.publishedAt || job.createdAt
  ).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "short",
  });

  const companyInitial = (job.companyName || "Y").trim().charAt(0).toUpperCase();

  return (
    <Link
      href={`/offres/${job.id}`}
      className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_10px_28px_-8px_rgba(9,15,54,0.12),0_4px_10px_-4px_rgba(37,99,235,0.08)] hover:border-[#2563EB]/60 hover:-translate-y-1 hover:shadow-[0_20px_36px_-10px_rgba(9,15,54,0.2),0_8px_18px_-4px_rgba(37,99,235,0.18)] transition-all duration-200"
    >
      {/* Barre d'accent Ylab */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#090F36] via-[#2563EB] to-[#60A5FA] opacity-80 group-hover:opacity-100 transition-opacity" />

      <div className="p-5 flex-1 flex flex-col">
        {/* En-tête : initiale entreprise + badges contrat/urgence */}
        <div className="flex items-start justify-between gap-3 mb-3.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="h-10 w-10 rounded-xl bg-[#EEF2FF] border border-[#C7D2FE] text-[#090F36] font-extrabold text-sm flex items-center justify-center shrink-0 group-hover:bg-[#090F36] group-hover:text-white group-hover:border-[#090F36] transition-colors">
              {companyInitial}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold text-[#090F36] truncate">
                {job.companyName}
              </p>
              <p className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 truncate">
                <MapPin className="h-3 w-3 text-[#2563EB] shrink-0" />
                {job.location}
              </p>
            </div>
          </div>

          <div className="flex flex-col items-end gap-1 shrink-0">
            <span
              className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-bold ${CONTRACT_COLORS[job.contractType]}`}
            >
              {CONTRACT_LABELS[job.contractType]}
            </span>
            {job.urgent && (
              <span className="inline-flex items-center rounded-md bg-[#2563EB] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                Urgent
              </span>
            )}
          </div>
        </div>

        {/* Titre */}
        <h3 className="text-base font-extrabold text-[#090F36] group-hover:text-[#2563EB] transition-colors line-clamp-2 leading-snug">
          {job.title}
        </h3>

        {/* Description */}
        <p className="mt-2.5 text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed flex-1">
          {job.description}
        </p>

        {/* Badges complémentaires */}
        <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
          {job.workSchedule && (
            <span className="inline-flex items-center gap-1 rounded-md bg-[#F4F6FB] border border-slate-200/80 px-2 py-0.5 text-[11px] font-medium text-slate-700">
              <Clock className="h-3 w-3 text-[#2563EB]" />
              {job.workSchedule}
            </span>
          )}
          {job.noDiplomaRequired && (
            <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
              <CheckCircle2 className="h-3 w-3 text-emerald-600" />
              Sans diplôme
            </span>
          )}
        </div>
      </div>

      {/* Pied de carte */}
      <div className="bg-[#F8FAFF] border-t border-slate-100 px-5 py-3 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-extrabold text-[#090F36] truncate">
            {job.salary}
          </p>
          <p className="text-[11px] text-slate-500">Publiée le {dateLabel}</p>
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#2563EB] shrink-0 group-hover:translate-x-0.5 transition-transform">
          Voir l&apos;offre
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}

