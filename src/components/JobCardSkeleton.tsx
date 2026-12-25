import { Clock, MapPin } from "lucide-react";

export function JobCardSkeleton() {
  return (
    <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-dashed border-[#C7D2FE] bg-white/85 shadow-[0_10px_28px_-8px_rgba(9,15,54,0.06)]">
      {/* Barre d'accent */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#090F36]/20 via-[#2563EB]/30 to-[#60A5FA]/20" />

      <div className="p-5 flex-1 flex flex-col">
        {/* En-tête : initiale + entreprise + contrat */}
        <div className="flex items-start justify-between gap-3 mb-3.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="h-10 w-10 rounded-xl bg-[#EEF2FF] border border-[#C7D2FE]/70 text-[#2563EB]/70 font-extrabold text-sm flex items-center justify-center shrink-0">
              C
            </div>
            <div className="min-w-0 space-y-1">
              <p className="text-xs font-bold text-slate-400 truncate">
                Entreprise partenaire
              </p>
              <p className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400">
                <MapPin className="h-3 w-3 text-[#2563EB]/50 shrink-0" />
                Localisation à venir
              </p>
            </div>
          </div>

          <span className="inline-flex items-center rounded-md border border-[#C7D2FE]/70 bg-[#EEF2FF]/70 px-2 py-0.5 text-[11px] font-bold text-[#2563EB]/70 shrink-0">
            À pourvoir
          </span>
        </div>

        {/* Titre */}
        <h3 className="text-base font-extrabold text-slate-400 leading-snug">
          Opportunité en cours de publication
        </h3>

        {/* Description */}
        <p className="mt-2.5 text-xs sm:text-sm text-slate-400/90 leading-relaxed flex-1">
          Cette carte accueillera une nouvelle offre vérifiée par l&apos;équipe
          CapTalent dès sa mise en ligne.
        </p>

        {/* Badges complémentaires */}
        <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-md bg-[#F4F6FB] border border-slate-200/80 px-2 py-0.5 text-[11px] font-medium text-slate-400">
            <Clock className="h-3 w-3 text-[#2563EB]/50" />
            Temps plein / partiel
          </span>
        </div>
      </div>

      {/* Pied de carte */}
      <div className="bg-[#F8FAFF] border-t border-slate-100 px-5 py-3 flex items-center justify-between gap-2">
        <div>
          <p className="text-xs font-bold text-slate-400">Rémunération selon profil</p>
          <p className="text-[11px] text-slate-400">Bientôt disponible</p>
        </div>
        <span className="text-xs font-bold text-[#2563EB]/60">En attente</span>
      </div>
    </div>
  );
}
