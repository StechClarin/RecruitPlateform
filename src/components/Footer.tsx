import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-[#18181B] text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <span className="inline-flex h-3 w-3 rounded-xs bg-[#FACC15]" />
              <span className="inline-flex h-3 w-3 rounded-xs bg-[#F59E0B]" />
              <span className="inline-flex h-3 w-3 rounded-xs bg-white" />
              <span className="ml-1 text-lg font-bold text-white">
                Alveole
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              Entreprise d&apos;insertion professionnelle dédiée au rapprochement
              entre employeurs engagés et chercheurs d&apos;emploi.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-3">
              Espaces
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/offres" className="hover:text-white transition-colors">
                  Consulter les offres
                </Link>
              </li>
              <li>
                <Link href="/candidat" className="hover:text-white transition-colors">
                  Espace Candidat
                </Link>
              </li>
              <li>
                <Link href="/employeur" className="hover:text-white transition-colors">
                  Espace Employeur
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-3">
              Engagement
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>Offres vérifiées avant publication</li>
              <li>Accompagnement personnalisé</li>
              <li>Tous contrats : CDI, CDD, CDDI, Intérim</li>
              <li>Égalité des chances &amp; Inclusion</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 Alveole — Plateforme d&apos;insertion professionnelle.</p>
          <p className="flex items-center gap-2">
            <span className="h-2 w-6 bg-[#FACC15] rounded-xs inline-block" />
            <span className="h-2 w-6 bg-[#F59E0B] rounded-xs inline-block" />
            <span className="h-2 w-6 bg-white rounded-xs inline-block" />
          </p>
        </div>
      </div>
    </footer>
  );
}
