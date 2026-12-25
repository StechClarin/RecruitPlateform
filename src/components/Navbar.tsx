"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  Building2,
  LayoutGrid,
  LogIn,
  LogOut,
  Menu,
  ShieldCheck,
  UserCheck,
  X,
} from "lucide-react";
import { withBasePath } from "@/lib/paths";
import { PublicUser, UserRole } from "@/lib/types";

interface NavbarProps {
  user: PublicUser | null;
}

const ROLE_LINKS: Record<
  UserRole,
  { href: string; label: string; icon: typeof UserCheck }
> = {
  CANDIDATE: {
    href: "/candidat",
    label: "Mon Profil Candidat",
    icon: UserCheck,
  },
  EMPLOYER: {
    href: "/employeur",
    label: "Espace Employeur",
    icon: Building2,
  },
  ADMIN: {
    href: "/admin",
    label: "Espace Admin",
    icon: ShieldCheck,
  },
};

export function Navbar({ user }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    await fetch(withBasePath("/api/auth/logout"), { method: "POST" });
    setLoggingOut(false);
    router.push("/");
    router.refresh();
  }

  const roles = user?.roles || [];
  const hasMultipleRoles = roles.length >= 2;
  const singleSpaceLink = roles.length === 1 ? ROLE_LINKS[roles[0]] : null;

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
      {/* Liseré Ylab : Bleu Nuit - Bleu Cobalt - Indigo Clair */}
      <div className="grid grid-cols-3 h-1.5 w-full" aria-hidden="true">
        <div className="bg-[#090F36]" />
        <div className="bg-[#2563EB]" />
        <div className="bg-[#C7D2FE]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <Image
              src={withBasePath("/images/ylab.svg")}
              alt="Logo CapTalent"
              width={44}
              height={48}
              className="h-11 w-auto transition-transform duration-200 group-hover:scale-105"
              priority
            />
            <div className="leading-tight">
              <span className="block text-xl font-black tracking-tight text-[#090F36]">
                Cap<span className="text-[#2563EB]">Talent</span>
              </span>
              <span className="hidden sm:block text-[11px] font-semibold text-slate-500">
                Passerelle Emploi &amp; Inclusion
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-2">
            <Link
              href="/"
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                pathname === "/"
                  ? "bg-[#EEF2FF] text-[#090F36]"
                  : "text-slate-700 hover:bg-slate-100 hover:text-[#090F36]"
              }`}
            >
              Accueil
            </Link>
            <Link
              href="/offres"
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                pathname.startsWith("/offres")
                  ? "bg-[#EEF2FF] text-[#090F36]"
                  : "text-slate-700 hover:bg-slate-100 hover:text-[#090F36]"
              }`}
            >
              Offres d&apos;emploi
            </Link>

            {!user && (
              <Link
                href="/employeur"
                className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  pathname.startsWith("/employeur")
                    ? "bg-[#EEF2FF] text-[#090F36]"
                    : "text-slate-700 hover:bg-slate-100 hover:text-[#090F36]"
                }`}
              >
                Publier une offre
              </Link>
            )}

            {singleSpaceLink && (
              <Link
                href={singleSpaceLink.href}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  pathname.startsWith(singleSpaceLink.href)
                    ? "bg-[#090F36] text-white"
                    : "bg-[#EEF2FF] text-[#090F36] hover:bg-[#C7D2FE]"
                }`}
              >
                <singleSpaceLink.icon className="h-4 w-4" />
                {singleSpaceLink.label}
              </Link>
            )}

            {hasMultipleRoles && (
              <Link
                href="/selection-espace"
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  pathname.startsWith("/selection-espace")
                    ? "bg-[#090F36] text-white"
                    : "bg-[#EEF2FF] text-[#090F36] hover:bg-[#C7D2FE]"
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
                Mes espaces ({roles.length})
              </Link>
            )}
          </nav>

          {/* Auth actions */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="text-right leading-tight">
                  <p className="text-sm font-semibold text-slate-900">
                    {user.firstName} {user.lastName}
                  </p>
                  <p className="text-xs font-medium text-slate-500">
                    {roles.length >= 2
                      ? `${roles.length} profils actifs`
                      : roles[0] === "ADMIN"
                        ? "Administrateur"
                        : roles[0] === "EMPLOYER"
                          ? user.employerProfile?.companyName || "Employeur"
                          : "Candidat"}
                  </p>
                </div>
                <button
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:border-[#2563EB] hover:text-[#2563EB] transition-colors cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                  Déconnexion
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/connexion"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#090F36] px-4 py-2 text-sm font-semibold text-[#090F36] hover:bg-[#EEF2FF] transition-colors"
                >
                  <LogIn className="h-4 w-4" />
                  Connexion
                </Link>
                <Link
                  href="/inscription"
                  className="inline-flex items-center rounded-lg bg-[#090F36] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1E3A8A] transition-colors shadow-xs"
                >
                  Créer un compte
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
            aria-label="Ouvrir le menu"
          >
            {mobileOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-800 hover:bg-slate-100"
          >
            Accueil
          </Link>
          <Link
            href="/offres"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-800 hover:bg-slate-100"
          >
            Offres d&apos;emploi
          </Link>
          {singleSpaceLink ? (
            <Link
              href={singleSpaceLink.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold bg-[#EEF2FF] text-[#090F36]"
            >
              {singleSpaceLink.label}
            </Link>
          ) : hasMultipleRoles ? (
            <Link
              href="/selection-espace"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold bg-[#EEF2FF] text-[#090F36]"
            >
              Mes espaces ({roles.length})
            </Link>
          ) : (
            <Link
              href="/employeur"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-800 hover:bg-slate-100"
            >
              Espace Employeur
            </Link>
          )}
          <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
            {user ? (
              <button
                onClick={() => {
                  setMobileOpen(false);
                  handleLogout();
                }}
                className="w-full rounded-lg border border-[#2563EB] px-4 py-2 text-sm font-semibold text-[#2563EB]"
              >
                Déconnexion ({user.firstName})
              </button>
            ) : (
              <>
                <Link
                  href="/connexion"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center rounded-lg border border-[#090F36] px-4 py-2 text-sm font-semibold text-[#090F36]"
                >
                  Connexion
                </Link>
                <Link
                  href="/inscription"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center rounded-lg bg-[#090F36] px-4 py-2 text-sm font-semibold text-white"
                >
                  Créer un compte
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
