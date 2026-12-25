"use client";

import { useState } from "react";
import { withBasePath } from "@/lib/paths";
import { EmployerPromo } from "@/lib/types";

interface AdminPromosTabProps {
  promos: EmployerPromo[];
  onNotify: (msg: string) => void;
  onRefresh: () => void;
}

export function AdminPromosTab({
  promos,
  onNotify,
  onRefresh,
}: AdminPromosTabProps) {
  const [promoBadge, setPromoBadge] = useState("Publicité");
  const [promoTitle, setPromoTitle] = useState("");
  const [promoDesc, setPromoDesc] = useState("");
  const [promoCtaLabel, setPromoCtaLabel] = useState("");
  const [promoCtaHref, setPromoCtaHref] = useState("#creer-annonce");
  const [promoTone, setPromoTone] = useState<"dark" | "amber" | "gold">("dark");
  const [savingPromo, setSavingPromo] = useState(false);

  async function handleCreatePromo(e: React.FormEvent) {
    e.preventDefault();
    setSavingPromo(true);
    try {
      const res = await fetch(withBasePath("/api/admin/promos"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          badge: promoBadge,
          title: promoTitle,
          description: promoDesc,
          ctaLabel: promoCtaLabel,
          ctaHref: promoCtaHref,
          tone: promoTone,
        }),
      });
      if (res.ok) {
        setPromoTitle("");
        setPromoDesc("");
        setPromoCtaLabel("");
        onNotify("Bannière pub/annonce publiée dans l'Espace Employeur !");
        onRefresh();
      }
    } finally {
      setSavingPromo(false);
    }
  }

  async function togglePromoActive(id: string, active: boolean) {
    const res = await fetch(withBasePath("/api/admin/promos"), {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, active }),
    });
    if (res.ok) {
      onNotify(active ? "Bannière activée." : "Bannière masquée.");
      onRefresh();
    }
  }

  async function deletePromo(id: string) {
    const res = await fetch(
      withBasePath(`/api/admin/promos?id=${encodeURIComponent(id)}`),
      {
      method: "DELETE",
    });
    if (res.ok) {
      onNotify("Bannière supprimée.");
      onRefresh();
    }
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleCreatePromo}
        className="rounded-xl border border-slate-200 bg-white p-6 shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)] space-y-4"
      >
        <h2 className="text-lg font-bold text-[#090F36]">
          Ajouter une pub ou annonce dans l&apos;Espace Employeur
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Badge (ex: Publicité, Annonce, Événement)
            </label>
            <input
              type="text"
              value={promoBadge}
              onChange={(e) => setPromoBadge(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Style visuel
            </label>
            <select
              value={promoTone}
              onChange={(e) =>
                setPromoTone(e.target.value as "dark" | "amber" | "gold")
              }
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
            >
              <option value="dark">Anthracite &amp; Or</option>
              <option value="amber">Ambre &amp; Miel</option>
              <option value="gold">Crème dorée</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Titre de l&apos;annonce / pub *
            </label>
            <input
              type="text"
              required
              value={promoTitle}
              onChange={(e) => setPromoTitle(e.target.value)}
              placeholder="Ex: Boostez la visibilité de vos offres ce mois-ci"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Texte / Description *
            </label>
            <textarea
              rows={2}
              required
              value={promoDesc}
              onChange={(e) => setPromoDesc(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Texte du bouton (optionnel)
            </label>
            <input
              type="text"
              value={promoCtaLabel}
              onChange={(e) => setPromoCtaLabel(e.target.value)}
              placeholder="Ex: Publier une annonce"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Lien du bouton
            </label>
            <input
              type="text"
              value={promoCtaHref}
              onChange={(e) => setPromoCtaHref(e.target.value)}
              placeholder="#creer-annonce ou /offres"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
            />
          </div>
        </div>
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={savingPromo}
            className="rounded-lg bg-[#090F36] hover:bg-[#1E3A8A] text-white font-bold text-sm px-5 py-2.5 cursor-pointer"
          >
            {savingPromo ? "Ajout..." : "Publier dans le carrousel employeur"}
          </button>
        </div>
      </form>

      <div className="space-y-3">
        {promos.map((p) => (
          <div
            key={p.id}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[#EEF2FF] px-2.5 py-0.5 text-[11px] font-bold text-[#1E3A8A]">
                  {p.badge}
                </span>
                <span
                  className={`text-[11px] font-bold ${
                    p.active ? "text-emerald-700" : "text-slate-400"
                  }`}
                >
                  {p.active ? "Visible chez les employeurs" : "Masquée"}
                </span>
              </div>
              <p className="text-sm font-bold text-slate-900 mt-1">{p.title}</p>
              <p className="text-xs text-slate-600">{p.description}</p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => togglePromoActive(p.id, !p.active)}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                {p.active ? "Masquer" : "Activer"}
              </button>
              <button
                type="button"
                onClick={() => deletePromo(p.id)}
                className="rounded-lg border border-[#C7D2FE] px-3 py-1.5 text-xs font-semibold text-[#2563EB] hover:bg-[#F5F7FF] cursor-pointer"
              >
                Supprimer
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

