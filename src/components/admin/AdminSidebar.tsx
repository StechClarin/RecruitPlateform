"use client";

import {
  Building2,
  ClipboardList,
  FilePlus2,
  LayoutDashboard,
  Megaphone,
  Menu,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";

export type AdminSection =
  | "dashboard"
  | "moderation"
  | "create"
  | "employers"
  | "candidates"
  | "applications"
  | "promos";

interface AdminSidebarProps {
  adminName: string;
  section: AdminSection;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onSelectSection: (section: AdminSection) => void;
  counts: {
    pendingJobs: number;
    publishedJobs: number;
    employers: number;
    candidates: number;
    applications: number;
    activePromos: number;
    totalVisits: number;
    placementRate: number;
  };
}

export function AdminSidebar({
  adminName,
  section,
  mobileMenuOpen,
  onToggleMobileMenu,
  onSelectSection,
  counts,
}: AdminSidebarProps) {
  const navItems: Array<{
    id: AdminSection;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: number;
    badgeAlert?: boolean;
  }> = [
    { id: "dashboard", label: "Tableau de bord", icon: LayoutDashboard },
    {
      id: "moderation",
      label: "Modération & Offres",
      icon: ShieldCheck,
      badge: counts.pendingJobs,
      badgeAlert: counts.pendingJobs > 0,
    },
    { id: "create", label: "Publier une offre", icon: FilePlus2 },
    {
      id: "employers",
      label: "Employeurs",
      icon: Building2,
      badge: counts.employers,
    },
    {
      id: "candidates",
      label: "Candidats & Suivi",
      icon: Users,
      badge: counts.candidates,
    },
    {
      id: "applications",
      label: "Candidatures",
      icon: ClipboardList,
      badge: counts.applications,
    },
    {
      id: "promos",
      label: "Pubs Employeur",
      icon: Megaphone,
      badge: counts.activePromos,
    },
  ];

  return (
    <aside className="w-full lg:w-72 shrink-0 bg-[#090F36] text-white border-b lg:border-b-0 lg:border-r border-zinc-800 flex flex-col justify-between">
      <div>
        <div className="p-5 border-b border-zinc-800 flex items-center justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#60A5FA]">
              <span className="h-2 w-2 rounded-full bg-[#60A5FA]" />
              Cockpit Admin
            </span>
            <p className="text-base font-extrabold mt-0.5">{adminName}</p>
          </div>
          <button
            type="button"
            onClick={onToggleMobileMenu}
            className="lg:hidden p-2 rounded-lg bg-zinc-800 text-white"
            aria-label="Menu administration"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        <nav
          className={`${
            mobileMenuOpen ? "block" : "hidden"
          } lg:block p-3 space-y-1`}
        >
          {navItems.map((item) => {
            const active = section === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                className={`w-full flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-[#60A5FA] text-[#090F36] font-bold"
                    : "text-zinc-300 hover:bg-zinc-800/90 hover:text-white"
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0" />
                  {item.label}
                </span>
                {item.badge !== undefined && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold ${
                      active
                        ? "bg-[#090F36] text-[#60A5FA]"
                        : item.badgeAlert
                          ? "bg-[#2563EB] text-white"
                          : "bg-zinc-800 text-zinc-300"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="hidden lg:block p-4 m-3 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2 text-xs">
        <p className="font-bold text-[#60A5FA]">État de la plateforme</p>
        <div className="flex justify-between text-zinc-400">
          <span>Visites (7j)</span>
          <span className="font-bold text-[#60A5FA]">
            {counts.totalVisits}
          </span>
        </div>
        <div className="flex justify-between text-zinc-400">
          <span>Offres en ligne</span>
          <span className="font-bold text-white">{counts.publishedJobs}</span>
        </div>
        <div className="flex justify-between text-zinc-400">
          <span>Taux retenues</span>
          <span className="font-bold text-emerald-400">
            {counts.placementRate}%
          </span>
        </div>
        <div className="flex justify-between text-zinc-400">
          <span>Pubs actives</span>
          <span className="font-bold text-white">{counts.activePromos}</span>
        </div>
      </div>
    </aside>
  );
}

