"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { Building2, LogIn, ShieldCheck, UserCheck } from "lucide-react";
import { withBasePath } from "@/lib/paths";
import { UserRole } from "@/lib/types";

function getRoleDestination(roles: UserRole[]): string {
  if (roles.length >= 2) return "/selection-espace";
  if (roles[0] === "ADMIN") return "/admin";
  if (roles[0] === "EMPLOYER") return "/employeur";
  return "/candidat";
}

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submitLogin(loginEmail: string, loginPassword: string) {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(withBasePath("/api/auth/login"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = (await res.json()) as {
        error?: string;
        user?: { roles: UserRole[] };
      };
      if (!res.ok) {
        setError(data.error || "Erreur de connexion.");
        setLoading(false);
        return;
      }

      if (redirect) {
        router.push(redirect);
      } else {
        router.push(getRoleDestination(data.user?.roles || ["CANDIDATE"]));
      }
      router.refresh();
    } catch {
      setError("Erreur réseau.");
      setLoading(false);
    }
  }

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    submitLogin(email, password);
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
        {/* Formulaire principal */}
        <div className="lg:col-span-3 rounded-2xl border border-slate-200 bg-white p-8 shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)]">
          <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
            Accès sécurisé
          </span>
          <h1 className="text-2xl font-extrabold text-[#090F36] mt-1">
            Connexion à votre espace
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Votre espace est détecté automatiquement selon votre profil (ou
            proposé au choix si vous avez plusieurs accès).
          </p>

          <form onSubmit={handleFormSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Adresse e-mail
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nom@exemple.fr"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#090F36] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Mot de passe
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#090F36] focus:outline-none"
              />
            </div>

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
              <LogIn className="h-4 w-4" />
              {loading ? "Connexion..." : "Se connecter"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            Pas encore de compte ?{" "}
            <Link
              href="/inscription"
              className="font-bold text-[#090F36] hover:underline"
            >
              Créer un compte gratuitement
            </Link>
          </p>
        </div>

        {/* Accès rapide démo */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)] space-y-4">
          <div>
            <span className="inline-flex items-center rounded-md bg-[#EEF2FF] px-2.5 py-0.5 text-xs font-bold text-[#090F36]">
              Test rapide (1 clic)
            </span>
            <h2 className="text-base font-bold text-slate-900 mt-2">
              Comptes de démonstration
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Testez la redirection directe (1 rôle) ou le sélecteur
              d&apos;espace (multi-rôles).
            </p>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              disabled={loading}
              onClick={() =>
                submitLogin("camille.martin@exemple.fr", "demo1234")
              }
              className="w-full text-left rounded-xl border border-slate-200 hover:border-[#090F36] hover:bg-[#F6F7F9] p-3.5 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2 font-bold text-sm text-[#090F36]">
                <UserCheck className="h-4 w-4" />
                Candidat unique (Camille)
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                1 rôle → accès direct /candidat
              </p>
            </button>

            <button
              type="button"
              disabled={loading}
              onClick={() => submitLogin("rh@batipro.exemple", "demo1234")}
              className="w-full text-left rounded-xl border border-slate-200 hover:border-[#2563EB] hover:bg-[#F8FAFC] p-3.5 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2 font-bold text-sm text-[#2563EB]">
                <Building2 className="h-4 w-4" />
                Employeur unique (BâtiPro)
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                1 rôle → accès direct /employeur
              </p>
            </button>

            <button
              type="button"
              disabled={loading}
              onClick={() =>
                submitLogin("admin@captalent.exemple", "demo1234")
              }
              className="w-full text-left rounded-xl border border-slate-200 hover:border-[#090F36] hover:bg-[#F6F7F9] p-3.5 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2 font-bold text-sm text-slate-900">
                <ShieldCheck className="h-4 w-4 text-[#090F36]" />
                Multi-profils (Admin + Emp. + Cand.)
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                3 rôles → choix de l&apos;espace
              </p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ConnexionPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-4xl mx-auto px-4 py-12 text-sm text-slate-500">
          Chargement...
        </div>
      }
    >
      <LoginFormContent />
    </Suspense>
  );
}
