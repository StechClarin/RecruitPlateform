"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Building2, UserCheck, UserPlus } from "lucide-react";
import { SECTORS } from "@/lib/constants";
import { withBasePath } from "@/lib/paths";

export default function InscriptionPage() {
  const router = useRouter();
  const [role, setRole] = useState<"CANDIDATE" | "EMPLOYER">("CANDIDATE");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [siret, setSiret] = useState("");
  const [sector, setSector] = useState(SECTORS[0]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch(withBasePath("/api/auth/register"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          roles: [role],
          firstName,
          lastName,
          email,
          password,
          city,
          phone,
          companyName,
          siret,
          sector,
        }),
      });
      const data = (await res.json()) as {
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || "Erreur lors de l'inscription.");
        setLoading(false);
        return;
      }

      router.push(role === "EMPLOYER" ? "/employeur" : "/candidat");
      router.refresh();
    } catch {
      setError("Erreur réseau.");
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)]">
        <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
          Nouveau compte
        </span>
        <h1 className="text-2xl font-extrabold text-[#090F36] mt-1">
          Rejoindre CapTalent
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Choisissez votre profil pour accéder à votre espace dédié.
        </p>

        {/* Sélecteur exclusif de rôle */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setRole("CANDIDATE")}
            className={`flex items-center justify-center gap-2 rounded-xl border p-3.5 text-sm font-bold transition-colors cursor-pointer ${
              role === "CANDIDATE"
                ? "border-[#090F36] bg-[#EEF2FF] text-[#090F36]"
                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            <UserCheck className="h-4 w-4" />
            Chercheur d&apos;emploi
          </button>

          <button
            type="button"
            onClick={() => setRole("EMPLOYER")}
            className={`flex items-center justify-center gap-2 rounded-xl border p-3.5 text-sm font-bold transition-colors cursor-pointer ${
              role === "EMPLOYER"
                ? "border-[#2563EB] bg-[#F5F7FF] text-[#2563EB]"
                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            <Building2 className="h-4 w-4" />
            Employeur
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Prénom *
              </label>
              <input
                type="text"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nom *
              </label>
              <input
                type="text"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Adresse e-mail *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Mot de passe *
              </label>
              <input
                type="password"
                required
                minLength={4}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Ville / Département
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Ex: Lyon (69)"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
              />
            </div>
          </div>

          {role === "CANDIDATE" ? (
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Téléphone
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="06 00 00 00 00"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
              />
            </div>
          ) : (
            <div className="space-y-4 pt-2 border-t border-slate-100">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nom de l&apos;entreprise *
                </label>
                <input
                  type="text"
                  required
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    SIRET (optionnel)
                  </label>
                  <input
                    type="text"
                    value={siret}
                    onChange={(e) => setSiret(e.target.value)}
                    placeholder="123 456 789 00012"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Secteur principal
                  </label>
                  <select
                    value={sector}
                    onChange={(e) => setSector(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
                  >
                    {SECTORS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {error && (
            <p className="text-xs font-semibold text-[#2563EB] bg-[#F5F7FF] border border-[#C7D2FE] rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#090F36] hover:bg-[#1E3A8A] text-white font-bold text-sm py-3 transition-colors cursor-pointer disabled:opacity-60"
          >
            <UserPlus className="h-4 w-4" />
            {loading ? "Création en cours..." : "Créer mon compte"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Déjà inscrit(e) ?{" "}
          <Link
            href="/connexion"
            className="font-bold text-[#090F36] hover:underline"
          >
            Se connecter
          </Link>
        </p>
      </div>
    </div>
  );
}
