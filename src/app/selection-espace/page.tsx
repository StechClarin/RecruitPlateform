import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, Building2, ShieldCheck, UserCheck } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { UserRole } from "@/lib/types";

export const instant = false;

const ROLE_SPACE_CONFIG: Record<
  UserRole,
  {
    href: string;
    title: string;
    description: string;
    badge: string;
    accent: string;
    icon: typeof UserCheck;
  }
> = {
  CANDIDATE: {
    href: "/candidat",
    title: "Espace Chercheur d'emploi",
    description:
      "Gérez votre profil, mettez à jour votre CV et suivez l'avancement de vos candidatures.",
    badge: "Profil Candidat",
    accent: "border-[#B45309]/30 hover:border-[#B45309] text-[#B45309]",
    icon: UserCheck,
  },
  EMPLOYER: {
    href: "/employeur",
    title: "Espace Employeur",
    description:
      "Créez et soumettez vos annonces d'emploi, suivez leur validation et gérez les candidatures reçues.",
    badge: "Profil Employeur",
    accent: "border-[#D97706]/30 hover:border-[#D97706] text-[#D97706]",
    icon: Building2,
  },
  ADMIN: {
    href: "/admin",
    title: "Portail Administration",
    description:
      "Modérez et publiez les offres soumises, validez les entreprises et assurez le suivi d'insertion.",
    badge: "Équipe Insertion",
    accent: "border-slate-300 hover:border-[#B45309] text-slate-900",
    icon: ShieldCheck,
  },
};

export default async function SelectionEspacePage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/connexion");
  }

  // Si l'utilisateur n'a qu'un seul rôle, redirection directe vers son espace
  if (user.roles.length === 1) {
    redirect(ROLE_SPACE_CONFIG[user.roles[0]].href);
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs font-bold uppercase tracking-wider text-[#D97706]">
          Compte multi-profils reconnu
        </span>
        <h1 className="text-3xl font-extrabold text-[#B45309] mt-1">
          Bonjour {user.firstName}, choisissez votre espace
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Votre compte dispose de {user.roles.length} accès actifs. Sélectionnez
          l&apos;espace dans lequel vous souhaitez travailler maintenant.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {user.roles.map((role) => {
          const cfg = ROLE_SPACE_CONFIG[role];
          const Icon = cfg.icon;
          return (
            <Link
              key={role}
              href={cfg.href}
              className={`group rounded-2xl border-2 bg-white p-6 shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)] hover:shadow-md transition-all flex flex-col justify-between ${cfg.accent}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="h-11 w-11 rounded-xl bg-slate-100 flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                    {cfg.badge}
                  </span>
                </div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  {cfg.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {cfg.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 inline-flex items-center gap-1.5 text-sm font-bold group-hover:translate-x-0.5 transition-transform">
                Accéder à cet espace
                <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

