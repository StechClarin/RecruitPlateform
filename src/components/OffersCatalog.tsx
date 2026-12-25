"use client";

import { useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Filter,
  RotateCcw,
  Search,
} from "lucide-react";
import { JobCard } from "@/components/JobCard";
import { JobCardSkeleton } from "@/components/JobCardSkeleton";
import { CONTRACT_LABELS, SECTORS } from "@/lib/constants";
import { ContractType, JobOffer } from "@/lib/types";

interface OffersCatalogProps {
  initialJobs: JobOffer[];
  initialQuery?: string;
  initialLocation?: string;
  initialContract?: string;
  pageSize?: number;
}

export function OffersCatalog({
  initialJobs,
  initialQuery = "",
  initialLocation = "",
  initialContract = "",
  pageSize = 12,
}: OffersCatalogProps) {
  const [query, setQuery] = useState(initialQuery);
  const [location, setLocation] = useState(initialLocation);
  const [contract, setContract] = useState(initialContract);
  const [sector, setSector] = useState("");
  const [noDiplomaOnly, setNoDiplomaOnly] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = useMemo(() => {
    return initialJobs.filter((job) => {
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        const hay =
          `${job.title} ${job.companyName} ${job.description} ${job.sector}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (location.trim()) {
        const loc = location.trim().toLowerCase();
        if (!job.location.toLowerCase().includes(loc)) return false;
      }
      if (contract && job.contractType !== contract) return false;
      if (sector && job.sector !== sector) return false;
      if (noDiplomaOnly && !job.noDiplomaRequired) return false;
      return true;
    });
  }, [initialJobs, query, location, contract, sector, noDiplomaOnly]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedJobs = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, safePage, pageSize]);

  function resetFilters() {
    setQuery("");
    setLocation("");
    setContract("");
    setSector("");
    setNoDiplomaOnly(false);
    setCurrentPage(1);
  }

  function goToPage(page: number) {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <div className="space-y-6">
      {/* Barre de filtres */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)]">
        <div className="flex items-center justify-between gap-4 mb-4">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Filter className="h-4 w-4 text-[#090F36]" />
            Rechercher et filtrer les offres d&apos;emploi
          </h2>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#2563EB] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Réinitialiser
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Mot-clé, métier, entreprise..."
              className="w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 py-2 text-sm focus:border-[#090F36] focus:bg-white focus:outline-none"
            />
          </div>

          <input
            type="text"
            value={location}
            onChange={(e) => {
              setLocation(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Ville ou département..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-[#090F36] focus:bg-white focus:outline-none"
          />

          <select
            value={contract}
            onChange={(e) => {
              setContract(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-[#090F36] focus:bg-white focus:outline-none"
          >
            <option value="">Tous les types de contrat</option>
            {(Object.keys(CONTRACT_LABELS) as ContractType[]).map((key) => (
              <option key={key} value={key}>
                {CONTRACT_LABELS[key]}
              </option>
            ))}
          </select>

          <select
            value={sector}
            onChange={(e) => {
              setSector(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-[#090F36] focus:bg-white focus:outline-none"
          >
            <option value="">Tous les secteurs</option>
            {SECTORS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
          <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={noDiplomaOnly}
              onChange={(e) => {
                setNoDiplomaOnly(e.target.checked);
                setCurrentPage(1);
              }}
              className="h-4 w-4 rounded border-slate-300 text-[#090F36] focus:ring-[#090F36]"
            />
            Uniquement les postes accessibles sans diplôme
          </label>
          <p className="text-sm font-semibold text-[#090F36]">
            {filtered.length} offre{filtered.length > 1 ? "s" : ""} publiée
            {filtered.length > 1 ? "s" : ""}
            {totalPages > 1 && ` • Page ${safePage} sur ${totalPages}`}
          </p>
        </div>
      </div>

      {/* Résultats */}
      {initialJobs.length === 0 ? (
        <div className="space-y-6">
          <div className="rounded-xl border border-[#C7D2FE]/80 bg-white px-6 py-4 text-center">
            <p className="text-sm font-bold text-[#090F36]">
              Aucune offre publiée pour le moment.
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Les offres soumises par les employeurs apparaîtront ici dès leur validation.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, idx) => (
              <JobCardSkeleton key={idx} />
            ))}
          </div>
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-base font-bold text-slate-800">
            Aucune offre ne correspond à vos critères.
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Essayez d&apos;élargir votre recherche ou de réinitialiser les
            filtres.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 rounded-lg bg-[#090F36] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1E3A8A] cursor-pointer"
          >
            Afficher toutes les offres
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {paginatedJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav
              aria-label="Pagination des offres"
              className="flex flex-wrap items-center justify-center gap-2 pt-4"
            >
              <button
                type="button"
                onClick={() => goToPage(safePage - 1)}
                disabled={safePage === 1}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
                Précédent
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => goToPage(page)}
                    aria-current={page === safePage ? "page" : undefined}
                    className={`h-9 min-w-9 rounded-lg px-3 text-sm font-bold transition-colors cursor-pointer ${
                      page === safePage
                        ? "bg-[#090F36] text-white shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)]"
                        : "border border-slate-300 bg-white text-slate-700 hover:border-[#090F36] hover:text-[#090F36]"
                    }`}
                  >
                    {page}
                  </button>
                )
              )}

              <button
                type="button"
                onClick={() => goToPage(safePage + 1)}
                disabled={safePage === totalPages}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                Suivant
                <ChevronRight className="h-4 w-4" />
              </button>
            </nav>
          )}
        </>
      )}
    </div>
  );
}
