"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="max-w-xl mx-auto px-4 py-20 text-center">
      <div className="rounded-2xl border border-slate-200 bg-white p-10 shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)]">
        <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
          Incident technique
        </span>
        <h1 className="text-2xl font-extrabold text-slate-900 mt-2">
          Une erreur inattendue est survenue
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Veuillez réessayer. Si le problème persiste, vérifiez la connexion à
          la base de données.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 rounded-lg bg-[#090F36] hover:bg-[#1E3A8A] text-white font-semibold text-sm px-5 py-2.5 cursor-pointer"
        >
          Réessayer
        </button>
      </div>
    </div>
  );
}

