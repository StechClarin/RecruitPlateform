export function JobCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_10px_28px_-8px_rgba(9,15,54,0.08)]"
    >
      {/* Barre d'accent */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#090F36]/25 via-[#2563EB]/25 to-[#60A5FA]/25 animate-pulse" />

      <div className="p-5 flex-1 flex flex-col animate-pulse">
        {/* En-tête : initiale + badges */}
        <div className="flex items-start justify-between gap-3 mb-3.5">
          <div className="flex items-center gap-2.5">
            <div className="h-10 w-10 rounded-xl bg-[#EEF2FF] border border-[#C7D2FE]/60 shrink-0" />
            <div className="space-y-1.5">
              <div className="h-3 w-24 rounded bg-slate-200" />
              <div className="h-2.5 w-16 rounded bg-slate-100" />
            </div>
          </div>
          <div className="h-5 w-12 rounded-md bg-[#EEF2FF]" />
        </div>

        {/* Titre */}
        <div className="space-y-2">
          <div className="h-4 w-5/6 rounded bg-slate-200" />
          <div className="h-4 w-2/3 rounded bg-slate-200" />
        </div>

        {/* Description */}
        <div className="mt-3 space-y-1.5 flex-1">
          <div className="h-3 w-full rounded bg-slate-100" />
          <div className="h-3 w-4/5 rounded bg-slate-100" />
        </div>

        {/* Badges complémentaires */}
        <div className="mt-4 flex items-center gap-2">
          <div className="h-5 w-20 rounded-md bg-slate-100" />
          <div className="h-5 w-24 rounded-md bg-slate-100" />
        </div>
      </div>

      {/* Pied de carte */}
      <div className="bg-[#F8FAFF] border-t border-slate-100 px-5 py-3 flex items-center justify-between gap-2 animate-pulse">
        <div className="space-y-1.5">
          <div className="h-3 w-20 rounded bg-slate-200" />
          <div className="h-2.5 w-24 rounded bg-slate-100" />
        </div>
        <div className="h-3.5 w-16 rounded bg-[#EEF2FF]" />
      </div>
    </div>
  );
}

