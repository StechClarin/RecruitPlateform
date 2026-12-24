import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 py-20 text-center">
      <div className="rounded-2xl border border-slate-200 bg-white p-10 shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)]">
        <span className="text-xs font-bold uppercase tracking-wider text-[#D97706]">
          Erreur 404
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 mt-2">
          Page introuvable
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          La page ou l&apos;offre que vous recherchez n&apos;existe plus ou a
          été déplacée.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-lg bg-[#B45309] hover:bg-[#92400E] text-white font-semibold text-sm px-5 py-2.5"
          >
            Retour à l&apos;accueil
          </Link>
          <Link
            href="/offres"
            className="rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 font-semibold text-sm px-5 py-2.5"
          >
            Voir les offres
          </Link>
        </div>
      </div>
    </div>
  );
}

