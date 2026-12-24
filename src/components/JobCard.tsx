import Link from "next/link";
import { Building2, Clock, MapPin, Sparkles } from "lucide-react";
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

  return (
    <Link
      href={`/offres/${job.id}`}
      className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)] hover:border-[#B45309] hover:-translate-y-1 hover:shadow-[0_16px_32px_-8px_rgba(24,24,27,0.2),0_6px_14px_-4px_rgba(217,119,6,0.18)] transition-all duration-200"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span
            className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-bold ${CONTRACT_COLORS[job.contractType]}`}
          >
            {CONTRACT_LABELS[job.contractType]}
          </span>
          <div className="flex items-center gap-1.5">
            {job.urgent && (
              <span className="inline-flex items-center rounded-md bg-[#D97706] px-2 py-0.5 text-[11px] font-bold text-white">
                Urgent
              </span>
            )}
            {job.noDiplomaRequired && (
              <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
                
                Sans diplôme accepté
              </span>
            )}
          </div>
        </div>

        <h3 className="text-base font-bold text-slate-900 group-hover:text-[#B45309] transition-colors line-clamp-2">
          {job.title}
        </h3>

        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-slate-600">
          <span className="inline-flex items-center gap-1">
            <Building2 className="h-3.5 w-3.5 text-[#B45309]" />
            {job.companyName}
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-[#D97706]" />
            {job.location}
          </span>
        </div>

        <p className="mt-3 text-sm text-slate-600 line-clamp-2 leading-relaxed">
          {job.description}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
        <span className="font-semibold text-slate-800">{job.salary}</span>
        <span className="inline-flex items-center gap-1 text-slate-500">
          <Clock className="h-3.5 w-3.5" />
          {dateLabel}
        </span>
      </div>
    </Link>
  );
}

