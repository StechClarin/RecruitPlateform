"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { APPLICATION_STATUS_LABELS } from "@/lib/constants";
import { withBasePath } from "@/lib/paths";
import { ApplicationStatus, PublicUser } from "@/lib/types";

interface ApplyBoxProps {
  jobId: string;
  user: PublicUser | null;
  existingStatus?: ApplicationStatus | null;
}

export function ApplyBox({ jobId, user, existingStatus }: ApplyBoxProps) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [appliedStatus, setAppliedStatus] = useState<ApplicationStatus | null>(
    existingStatus || null
  );

  async function handleApply(e: React.FormEvent) {
    e.preventDefault();

    // Redirection vers la connexion uniquement au clic sur "Envoyer ma candidature"
    if (!user) {
      router.push(`/connexion?redirect=/offres/${jobId}`);
      return;
    }

    if (!user.roles.includes("CANDIDATE")) {
      setError(
        "Votre compte actuel ne dispose pas d'un profil candidat pour postuler."
      );
      return;
    }

    setLoading(true);
    setError("");
    try {
      const res = await fetch(withBasePath("/api/applications"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobId, message }),
      });
      const data = (await res.json()) as {
        error?: string;
        application?: { status: ApplicationStatus };
      };
      if (!res.ok) {
        setError(data.error || "Impossible d'envoyer votre candidature.");
      } else {
        setAppliedStatus(data.application?.status || "SUBMITTED");
        router.refresh();
      }
    } catch {
      setError("Erreur réseau.");
    } finally {
      setLoading(false);
    }
  }

  if (appliedStatus) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6">
        <div className="flex items-center gap-2 text-emerald-800 font-bold">
          <CheckCircle2 className="h-5 w-5" />
          Candidature enregistrée
        </div>
        <p className="mt-2 text-sm text-emerald-900">
          Statut actuel :{" "}
          <span className="font-bold">
            {APPLICATION_STATUS_LABELS[appliedStatus]}
          </span>
        </p>
        <Link
          href="/candidat"
          className="mt-4 inline-block text-sm font-bold text-[#090F36] hover:underline"
        >
          Suivre mes candidatures →
        </Link>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleApply}
      className="rounded-xl border border-slate-200 bg-white p-6 shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)] space-y-4"
    >
      <div>
        <h3 className="text-lg font-bold text-[#090F36]">
          Postuler à cette offre
        </h3>
        {user ? (
          <p className="text-xs text-slate-500 mt-1">
            Votre profil ({user.firstName} {user.lastName}
            {user.candidateProfile?.cvFileName
              ? ` • ${user.candidateProfile.cvFileName}`
              : ""}
            ) sera transmis avec votre message.
          </p>
        ) : (
          <p className="text-xs text-slate-500 mt-1">
            Rédigez votre message puis cliquez sur envoyer : vous pourrez vous
            connecter ou créer votre compte à l&apos;étape suivante.
          </p>
        )}
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1.5">
          Message de motivation (optionnel)
        </label>
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Présentez brièvement votre motivation et vos disponibilités..."
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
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
        className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#2563EB] hover:bg-[#090F36] text-white font-bold text-sm py-3 transition-colors cursor-pointer disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        {loading ? "Envoi en cours..." : "Envoyer ma candidature"}
      </button>
    </form>
  );
}
