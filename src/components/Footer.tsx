import Image from "next/image";
import Link from "next/link";
import { withBasePath } from "@/lib/paths";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-[#090F36] text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="h-8 w-8 rounded-lg bg-white p-1 flex items-center justify-center">
                <Image
                  src={withBasePath("/images/ylab2.svg")}
                  alt="CapTalent"
                  width={26}
                  height={28}
                  className="h-6 w-auto"
                />
              </div>
              <span className="text-lg font-bold text-white">
                CapTalent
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
          <p>© 2026 CapTalent — Plateforme d&apos;insertion professionnelle.<br></br>
            <a href="https://ethernanos.space/portfolio" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">
              Developed by Stech.C@Levirtuoz
            </a>
          </p>
          <p className="flex items-center gap-2">
            <span className="h-2 w-6 bg-[#60A5FA] rounded-xs inline-block" />
            <span className="h-2 w-6 bg-[#3B82F6] rounded-xs inline-block" />
            <span className="h-2 w-6 bg-white rounded-xs inline-block" />
          </p>
        </div>
      </div>
    </footer>
  );
}
