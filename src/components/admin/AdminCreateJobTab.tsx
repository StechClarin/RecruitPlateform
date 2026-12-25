"use client";

import { useState } from "react";
import { CONTRACT_LABELS, SECTORS } from "@/lib/constants";
import { withBasePath } from "@/lib/paths";
import { ContractType } from "@/lib/types";

interface AdminCreateJobTabProps {
  onCreated: () => void;
}

export function AdminCreateJobTab({ onCreated }: AdminCreateJobTabProps) {
  const [title, setTitle] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [contractType, setContractType] = useState<ContractType>("CDI");
  const [sector, setSector] = useState(SECTORS[0]);
  const [location, setLocation] = useState("");
  const [salary, setSalary] = useState("");
  const [description, setDescription] = useState("");
  const [requirements, setRequirements] = useState("");
  const [noDiplomaRequired, setNoDiplomaRequired] = useState(true);
  const [urgent, setUrgent] = useState(false);
  const [creating, setCreating] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setCreating(true);
    try {
      const res = await fetch(withBasePath("/api/jobs"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          companyName,
          contractType,
          sector,
          location,
          salary,
          description,
          requirements,
          noDiplomaRequired,
          urgent,
          submitNow: true,
        }),
      });
      if (res.ok) {
        setTitle("");
        setCompanyName("");
        setLocation("");
        setSalary("");
        setDescription("");
        setRequirements("");
        onCreated();
      }
    } finally {
      setCreating(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)] space-y-4"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Intitulé du poste *
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Entreprise partenaire *
          </label>
          <input
            type="text"
            required
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Ex: Atelier Solidaire"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Type de contrat *
          </label>
          <select
            value={contractType}
            onChange={(e) => setContractType(e.target.value as ContractType)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
          >
            {(Object.keys(CONTRACT_LABELS) as ContractType[]).map((key) => (
              <option key={key} value={key}>
                {CONTRACT_LABELS[key]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Secteur *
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
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Lieu *
          </label>
          <input
            type="text"
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Ex: Lyon (69)"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Rémunération
          </label>
          <input
            type="text"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            placeholder="Ex: 1 950 € brut / mois"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Description *
          </label>
          <textarea
            rows={4}
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Prérequis
          </label>
          <textarea
            rows={2}
            value={requirements}
            onChange={(e) => setRequirements(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-6">
        <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={noDiplomaRequired}
            onChange={(e) => setNoDiplomaRequired(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-[#090F36]"
          />
          Accessible sans diplôme
        </label>
        <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 cursor-pointer">
          <input
            type="checkbox"
            checked={urgent}
            onChange={(e) => setUrgent(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-[#2563EB]"
          />
          Urgent
        </label>
      </div>

      <div className="pt-3 flex justify-end">
        <button
          type="submit"
          disabled={creating}
          className="rounded-lg bg-[#090F36] hover:bg-[#1E3A8A] text-white font-bold text-sm px-6 py-2.5 cursor-pointer"
        >
          {creating ? "Publication..." : "Publier immédiatement"}
        </button>
      </div>
    </form>
  );
}

