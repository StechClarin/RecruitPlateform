"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { withBasePath } from "@/lib/paths";
import {
  Award,
  Briefcase,
  Camera,
  CheckCircle2,
  Compass,
  FileText,
  GraduationCap,
  Layers,
  MapPin,
  Plus,
  Save,
  Sparkles,
  Trash2,
  UserCheck,
  X,
} from "lucide-react";
import { JobCard } from "@/components/JobCard";
import {
  APPLICATION_STATUS_LABELS,
  APPLICATION_STATUS_STYLES,
  CONTRACT_LABELS,
} from "@/lib/constants";
import {
  Application,
  CandidateEducation,
  CandidateExperience,
  ContractType,
  JobOffer,
  PublicUser,
} from "@/lib/types";

interface EnrichedApplication extends Application {
  job: JobOffer | null;
}

interface CandidateDashboardProps {
  user: PublicUser;
  applications: EnrichedApplication[];
  publishedJobs: JobOffer[];
}

const CARD_SHADOW =
  "shadow-[0_8px_22px_-6px_rgba(24,24,27,0.14),0_2px_6px_-1px_rgba(180,83,9,0.08)]";

const ROLE_SUGGESTIONS = [
  "Préparateur de commandes",
  "Cariste / Magasinier",
  "Chauffeur-livreur",
  "Agent polyvalent de rénovation",
  "Agent d'entretien",
  "Assistant administratif",
  "Employé de restauration",
  "Hôte de caisse / Mise en rayon",
];

const EDUCATION_LEVELS = [
  "Sans diplôme / Attestation de formation",
  "Certificat ou habilitation métier (CACES, SST, Permis...)",
  "Formation d'insertion / Remise à niveau",
  "Brevet des collèges / Fin de scolarité obligatoire",
  "Niveau 3 — CAP / BEP (Qualification professionnelle de base)",
  "Niveau 4 — Baccalauréat / Brevet Pro / Titre Pro",
  "Niveau 5 — Bac+2 (BTS, DUT, Technicien supérieur)",
  "Niveau 6 — Bac+3 (Licence, Licence Pro, Bachelor)",
  "Niveau 7/8 — Bac+5 et plus (Master, Ingénieur, Doctorat)",
];

export function CandidateDashboard({
  user,
  applications,
  publishedJobs,
}: CandidateDashboardProps) {
  const router = useRouter();
  const profile = user.candidateProfile;

  const [tab, setTab] = useState<
    "profile" | "experiences" | "education" | "matching" | "applications"
  >("profile");

  // Infos générales & photo
  const [photoUrl, setPhotoUrl] = useState(profile?.photoUrl || "");
  const [firstName, setFirstName] = useState(user.firstName);
  const [lastName, setLastName] = useState(user.lastName);
  const [phone, setPhone] = useState(profile?.phone || "");
  const [city, setCity] = useState(profile?.city || "");
  const [headline, setHeadline] = useState(profile?.headline || "");
  const [bio, setBio] = useState(profile?.bio || "");
  const [experienceLevel, setExperienceLevel] = useState(
    profile?.experienceLevel || "Débutant / Tous niveaux"
  );
  const [availability, setAvailability] = useState(
    profile?.availability || "Immédiate"
  );
  const [mobility, setMobility] = useState(profile?.mobility || "");
  const [drivingLicense, setDrivingLicense] = useState(
    profile?.drivingLicense || ""
  );
  const [cvFileName, setCvFileName] = useState(profile?.cvFileName || "");

  // Multi-profils, compétences, langues, contrats
  const [targetRoles, setTargetRoles] = useState<string[]>(
    profile?.targetRoles || []
  );
  const [roleInput, setRoleInput] = useState("");
  const [skills, setSkills] = useState<string[]>(profile?.skills || []);
  const [skillInput, setSkillInput] = useState("");
  const [languages, setLanguages] = useState<string[]>(
    profile?.languages || []
  );
  const [langInput, setLangInput] = useState("");
  const [preferredContracts, setPreferredContracts] = useState<ContractType[]>(
    profile?.preferredContracts || []
  );

  // Expériences & Formations
  const [experiences, setExperiences] = useState<CandidateExperience[]>(
    profile?.experiences || []
  );
  const [expTitle, setExpTitle] = useState("");
  const [expCompany, setExpCompany] = useState("");
  const [expPeriod, setExpPeriod] = useState("");
  const [expDesc, setExpDesc] = useState("");

  const [educations, setEducations] = useState<CandidateEducation[]>(
    profile?.educations || []
  );
  const [eduTitle, setEduTitle] = useState("");
  const [eduInst, setEduInst] = useState("");
  const [eduYear, setEduYear] = useState("");
  const [eduLevel, setEduLevel] = useState(EDUCATION_LEVELS[0]);
  const [eduDesc, setEduDesc] = useState("");

  // Filtre candidatures
  const [appFilter, setAppFilter] = useState<string>("ALL");

  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");

  // Complétude du profil (%)
  const completeness = useMemo(() => {
    const checks = [
      Boolean(photoUrl),
      Boolean(phone.trim() && city.trim()),
      targetRoles.length > 0 || Boolean(headline.trim()),
      skills.length > 0,
      experiences.length > 0,
      educations.length > 0,
      Boolean(cvFileName.trim()),
    ];
    const done = checks.filter(Boolean).length;
    return Math.round((done / checks.length) * 100);
  }, [
    photoUrl,
    phone,
    city,
    targetRoles,
    headline,
    skills,
    experiences,
    educations,
    cvFileName,
  ]);

  // Matching offres recommandées selon postes visés, compétences & contrats
  const recommendedJobs = useMemo(() => {
    const keywords = [
      ...targetRoles,
      ...skills,
      headline,
    ]
      .join(" ")
      .toLowerCase()
      .split(/[\s,;/()-]+/)
      .filter((w) => w.length >= 4);

    return publishedJobs
      .map((job) => {
        let score = 0;
        const reasons: string[] = [];
        const hay =
          `${job.title} ${job.description} ${job.requirements} ${job.sector}`.toLowerCase();

        if (
          preferredContracts.length > 0 &&
          preferredContracts.includes(job.contractType)
        ) {
          score += 2;
          reasons.push(`Contrat ${CONTRACT_LABELS[job.contractType]}`);
        }

        const matchedWords = new Set<string>();
        for (const kw of keywords) {
          if (hay.includes(kw)) matchedWords.add(kw);
        }
        if (matchedWords.size > 0) {
          score += Math.min(4, matchedWords.size);
          reasons.push("Correspond à vos aptitudes");
        }

        if (job.noDiplomaRequired) {
          score += 1;
        }

        return { job, score, reasons };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score);
  }, [publishedJobs, targetRoles, skills, headline, preferredContracts]);

  const filteredApplications = useMemo(() => {
    if (appFilter === "ALL") return applications;
    return applications.filter((a) => a.status === appFilter);
  }, [applications, appFilter]);

  async function persistProfile(
    overrides?: Partial<{
      experiences: CandidateExperience[];
      educations: CandidateEducation[];
      photoUrl: string;
    }>
  ) {
    setSaving(true);
    setSavedMsg("");
    try {
      const res = await fetch(withBasePath("/api/auth/me"), {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          candidateProfile: {
            photoUrl: overrides?.photoUrl ?? photoUrl,
            phone,
            city,
            headline,
            targetRoles,
            bio,
            skills,
            languages,
            preferredContracts,
            experienceLevel,
            availability,
            mobility,
            drivingLicense,
            experiences: overrides?.experiences ?? experiences,
            educations: overrides?.educations ?? educations,
            cvFileName,
          },
        }),
      });
      if (res.ok) {
        setSavedMsg("Profil enregistré avec succès.");
        router.refresh();
        setTimeout(() => setSavedMsg(""), 3500);
      }
    } finally {
      setSaving(false);
    }
  }

  function handlePhotoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new window.Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const size = 240;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.82);
        setPhotoUrl(dataUrl);
        persistProfile({ photoUrl: dataUrl });
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  }

  function addTag(
    value: string,
    list: string[],
    setList: (v: string[]) => void,
    clear: () => void
  ) {
    const clean = value.trim();
    if (clean && !list.includes(clean)) {
      setList([...list, clean]);
    }
    clear();
  }

  function toggleContract(ct: ContractType) {
    if (preferredContracts.includes(ct)) {
      setPreferredContracts(preferredContracts.filter((c) => c !== ct));
    } else {
      setPreferredContracts([...preferredContracts, ct]);
    }
  }

  function handleAddExperience(e: React.FormEvent) {
    e.preventDefault();
    if (!expTitle.trim() || !expCompany.trim()) return;
    const next: CandidateExperience[] = [
      {
        id: `exp-${Date.now()}`,
        title: expTitle.trim(),
        company: expCompany.trim(),
        period: expPeriod.trim() || "Récemment",
        description: expDesc.trim(),
      },
      ...experiences,
    ];
    setExperiences(next);
    setExpTitle("");
    setExpCompany("");
    setExpPeriod("");
    setExpDesc("");
    persistProfile({ experiences: next });
  }

  function handleDeleteExperience(id: string) {
    const next = experiences.filter((e) => e.id !== id);
    setExperiences(next);
    persistProfile({ experiences: next });
  }

  function handleAddEducation(e: React.FormEvent) {
    e.preventDefault();
    if (!eduTitle.trim() || !eduInst.trim()) return;
    const next: CandidateEducation[] = [
      {
        id: `edu-${Date.now()}`,
        title: eduTitle.trim(),
        institution: eduInst.trim(),
        year: eduYear.trim() || "2026",
        level: eduLevel,
        description: eduDesc.trim(),
      },
      ...educations,
    ];
    setEducations(next);
    setEduTitle("");
    setEduInst("");
    setEduYear("");
    setEduDesc("");
    persistProfile({ educations: next });
  }

  function handleDeleteEducation(id: string) {
    const next = educations.filter((e) => e.id !== id);
    setEducations(next);
    persistProfile({ educations: next });
  }

  const inProgressCount = applications.filter(
    (a) => a.status === "REVIEWING" || a.status === "INTERVIEW"
  ).length;
  const acceptedCount = applications.filter(
    (a) => a.status === "ACCEPTED"
  ).length;

  return (
    <div className="space-y-6">
      {/* Bandeau Profil Candidat avec Photo & Complétude */}
      <div
        className={`rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 ${CARD_SHADOW}`}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            {/* Photo de profil */}
            <div className="relative shrink-0">
              {photoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={photoUrl}
                  alt={`${firstName} ${lastName}`}
                  className="h-24 w-24 rounded-2xl object-cover border-2 border-[#60A5FA] shadow-sm"
                />
              ) : (
                <div className="h-24 w-24 rounded-2xl bg-[#090F36] text-[#60A5FA] flex items-center justify-center text-2xl font-extrabold border-2 border-[#3B82F6]">
                  {firstName.charAt(0)}
                  {lastName.charAt(0)}
                </div>
              )}

              <label className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full bg-[#090F36] hover:bg-[#1E3A8A] text-white flex items-center justify-center shadow-md cursor-pointer transition-colors">
                <Camera className="h-4 w-4" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                  Espace Chercheur d&apos;emploi
                </span>
                <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                  Dispo : {availability}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                {firstName} {lastName}
              </h1>
              <p className="text-sm font-semibold text-[#090F36]">
                {headline || "Complétez votre titre professionnel"}
              </p>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                {city && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#2563EB]" />
                    {city}
                  </span>
                )}
                {drivingLicense && (
                  <span className="inline-flex items-center gap-1">
                    <Award className="h-3.5 w-3.5 text-[#090F36]" />
                    {drivingLicense}
                  </span>
                )}
                {targetRoles.length > 0 && (
                  <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
                    <Layers className="h-3.5 w-3.5 text-[#2563EB]" />
                    {targetRoles.length} poste{targetRoles.length > 1 ? "s" : ""} visé{targetRoles.length > 1 ? "s" : ""}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Jauge de complétude du profil */}
          <div className="lg:w-72 rounded-xl bg-[#F5F7FF] border border-[#C7D2FE] p-4 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-[#1E3A8A]">Complétude du profil</span>
              <span className="text-[#090F36]">{completeness}%</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-white border border-[#C7D2FE] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#090F36] to-[#60A5FA] transition-all duration-300"
                style={{ width: `${completeness}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-600">
              {completeness === 100
                ? "Profil complet ! Vous maximisez vos chances de recrutement."
                : "Ajoutez photo, postes visés, expériences et formations."}
            </p>
          </div>
        </div>
      </div>

      {/* 4 KPIs Candidat */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => setTab("applications")}
          className={`text-left rounded-xl border border-slate-200 bg-white p-4 ${CARD_SHADOW} hover:border-[#090F36] cursor-pointer`}
        >
          <p className="text-xs font-semibold text-slate-500">
            Candidatures envoyées
          </p>
          <p className="text-2xl font-extrabold text-[#090F36] mt-1">
            {applications.length}
          </p>
        </button>
        <button
          type="button"
          onClick={() => setTab("applications")}
          className={`text-left rounded-xl border border-slate-200 bg-white p-4 ${CARD_SHADOW} hover:border-[#090F36] cursor-pointer`}
        >
          <p className="text-xs font-semibold text-slate-500">
            En étude / Entretiens
          </p>
          <p className="text-2xl font-extrabold text-indigo-700 mt-1">
            {inProgressCount}
          </p>
        </button>
        <button
          type="button"
          onClick={() => setTab("applications")}
          className={`text-left rounded-xl border border-slate-200 bg-white p-4 ${CARD_SHADOW} hover:border-[#090F36] cursor-pointer`}
        >
          <p className="text-xs font-semibold text-slate-500">
            Offres retenues
          </p>
          <p className="text-2xl font-extrabold text-emerald-700 mt-1">
            {acceptedCount}
          </p>
        </button>
        <button
          type="button"
          onClick={() => setTab("matching")}
          className={`text-left rounded-xl border border-[#C7D2FE] bg-[#F5F7FF] p-4 ${CARD_SHADOW} hover:border-[#2563EB] cursor-pointer`}
        >
          <p className="text-xs font-semibold text-[#1E3A8A]">
            Offres pour votre profil
          </p>
          <p className="text-2xl font-extrabold text-[#2563EB] mt-1">
            {recommendedJobs.length}
          </p>
        </button>
      </div>

      {savedMsg && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          {savedMsg}
        </div>
      )}

      {/* Onglets */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {(
          [
            ["profile", "Profil & Postes visés", UserCheck],
            ["experiences", `Expériences (${experiences.length})`, Briefcase],
            ["education", `Formations (${educations.length})`, GraduationCap],
            ["matching", `Offres pour moi (${recommendedJobs.length})`, Compass],
            ["applications", `Candidatures (${applications.length})`, FileText],
          ] as const
        ).map(([key, label, Icon]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition-colors cursor-pointer ${
              tab === key
                ? "bg-[#090F36] text-[#60A5FA]"
                : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>

      {/* ==================== ONGLET 1: PROFIL & MULTI-POSTES ==================== */}
      {tab === "profile" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            persistProfile();
          }}
          className={`rounded-xl border border-slate-200 bg-white p-6 sm:p-8 ${CARD_SHADOW} space-y-6`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-lg font-bold text-[#090F36]">
                Identité, aptitudes &amp; postes recherchés
              </h2>
              <p className="text-xs text-slate-500">
                Ajoutez plusieurs postes visés si vos aptitudes vous permettent
                de répondre à différents métiers.
              </p>
            </div>
            {photoUrl && (
              <button
                type="button"
                onClick={() => {
                  setPhotoUrl("");
                  persistProfile({ photoUrl: "" });
                }}
                className="text-xs font-semibold text-slate-500 hover:text-rose-600 cursor-pointer"
              >
                Retirer la photo
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Prénom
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
                Nom
              </label>
              <input
                type="text"
                required
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Téléphone
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Ville / Zone
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Titre principal du profil
            </label>
            <input
              type="text"
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              placeholder="Ex: Agent logistique polyvalent / Chauffeur-livreur"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
            />
          </div>

          {/* Multi-postes / Profils visés */}
          <div className="rounded-xl bg-[#F5F7FF] border border-[#C7D2FE] p-4 space-y-3">
            <label className="block text-xs font-bold text-[#1E3A8A]">
              Postes &amp; profils pour lesquels vous êtes apte (multi-choix)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={roleInput}
                onChange={(e) => setRoleInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addTag(roleInput, targetRoles, setTargetRoles, () =>
                      setRoleInput("")
                    );
                  }
                }}
                placeholder="Ex: Préparateur de commandes, Agent d'accueil..."
                className="flex-1 rounded-lg border border-indigo-300 bg-white px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
              />
              <button
                type="button"
                onClick={() =>
                  addTag(roleInput, targetRoles, setTargetRoles, () =>
                    setRoleInput("")
                  )
                }
                className="inline-flex items-center gap-1 rounded-lg bg-[#090F36] text-white font-semibold text-sm px-3.5 py-2 hover:bg-[#1E3A8A] cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                Ajouter
              </button>
            </div>

            {targetRoles.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {targetRoles.map((role) => (
                  <span
                    key={role}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#3B82F6] px-3 py-1 text-xs font-bold text-[#1E3A8A]"
                  >
                    {role}
                    <button
                      type="button"
                      onClick={() =>
                        setTargetRoles(targetRoles.filter((r) => r !== role))
                      }
                      className="text-slate-400 hover:text-rose-600 cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </span>
                ))}
              </div>
            )}

            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className="text-[11px] font-semibold text-slate-500 mr-1">
                Suggestions :
              </span>
              {ROLE_SUGGESTIONS.filter((s) => !targetRoles.includes(s)).map(
                (sug) => (
                  <button
                    key={sug}
                    type="button"
                    onClick={() => setTargetRoles([...targetRoles, sug])}
                    className="rounded-full bg-white/80 border border-indigo-200 px-2.5 py-0.5 text-[11px] font-medium text-slate-700 hover:border-[#090F36] hover:text-[#090F36] cursor-pointer"
                  >
                    + {sug}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Types de contrats souhaités */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">
              Types de contrats recherchés
            </label>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(CONTRACT_LABELS) as ContractType[]).map((ct) => {
                const active = preferredContracts.includes(ct);
                return (
                  <button
                    key={ct}
                    type="button"
                    onClick={() => toggleContract(ct)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      active
                        ? "border-[#090F36] bg-[#EEF2FF] text-[#1E3A8A]"
                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {CONTRACT_LABELS[ct]}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Présentation &amp; projet professionnel
            </label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Décrivez votre parcours, vos points forts et vos objectifs..."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Expérience globale
              </label>
              <select
                value={experienceLevel}
                onChange={(e) => setExperienceLevel(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
              >
                <option>Débutant / Tous niveaux</option>
                <option>Moins d&apos;1 an</option>
                <option>1 à 3 ans</option>
                <option>3 à 5 ans</option>
                <option>Plus de 5 ans</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Disponibilité
              </label>
              <select
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
              >
                <option>Immédiate</option>
                <option>Sous 15 jours</option>
                <option>Sous 1 mois</option>
                <option>À convenir</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Zone de mobilité
              </label>
              <input
                type="text"
                value={mobility}
                onChange={(e) => setMobility(e.target.value)}
                placeholder="Ex: Métropole de Lyon"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Permis / Habilitations
              </label>
              <input
                type="text"
                value={drivingLicense}
                onChange={(e) => setDrivingLicense(e.target.value)}
                placeholder="Ex: Permis B, CACES 1-3"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
              />
            </div>
          </div>

          {/* Compétences & Langues */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Compétences techniques &amp; savoir-être
              </label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addTag(skillInput, skills, setSkills, () =>
                        setSkillInput("")
                      );
                    }
                  }}
                  placeholder="Ex: Gestion des stocks, Accueil..."
                  className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() =>
                    addTag(skillInput, skills, setSkills, () =>
                      setSkillInput("")
                    )
                  }
                  className="rounded-lg bg-[#EEF2FF] text-[#090F36] font-semibold text-sm px-3 py-2 hover:bg-[#C7D2FE] cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1 rounded-full bg-slate-100 border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-800"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() =>
                        setSkills(skills.filter((s) => s !== skill))
                      }
                      className="text-slate-400 hover:text-rose-600 cursor-pointer"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Langues parlées
              </label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={langInput}
                  onChange={(e) => setLangInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addTag(langInput, languages, setLanguages, () =>
                        setLangInput("")
                      );
                    }
                  }}
                  placeholder="Ex: Français (Courant), Anglais (B1)..."
                  className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() =>
                    addTag(langInput, languages, setLanguages, () =>
                      setLangInput("")
                    )
                  }
                  className="rounded-lg bg-[#EEF2FF] text-[#090F36] font-semibold text-sm px-3 py-2 hover:bg-[#C7D2FE] cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {languages.map((lang) => (
                  <span
                    key={lang}
                    className="inline-flex items-center gap-1 rounded-full bg-slate-100 border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-800"
                  >
                    {lang}
                    <button
                      type="button"
                      onClick={() =>
                        setLanguages(languages.filter((l) => l !== lang))
                      }
                      className="text-slate-400 hover:text-rose-600 cursor-pointer"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* CV */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Référence CV (nom de fichier ou lien)
            </label>
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-[#090F36]" />
              <input
                type="text"
                value={cvFileName}
                onChange={(e) => setCvFileName(e.target.value)}
                placeholder="Ex: CV_Prenom_Nom_2026.pdf"
                className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-[#090F36] hover:bg-[#1E3A8A] text-white font-bold text-sm px-6 py-2.5 transition-colors cursor-pointer disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              {saving ? "Enregistrement..." : "Enregistrer mon profil"}
            </button>
          </div>
        </form>
      )}

      {/* ==================== ONGLET 2: EXPÉRIENCES ==================== */}
      {tab === "experiences" && (
        <div className="space-y-6">
          <form
            onSubmit={handleAddExperience}
            className={`rounded-xl border border-slate-200 bg-white p-6 ${CARD_SHADOW} space-y-4`}
          >
            <h2 className="text-base font-bold text-[#090F36]">
              Ajouter une expérience professionnelle
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Intitulé du poste *
                </label>
                <input
                  type="text"
                  required
                  value={expTitle}
                  onChange={(e) => setExpTitle(e.target.value)}
                  placeholder="Ex: Préparateur de commandes"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Entreprise / Structure *
                </label>
                <input
                  type="text"
                  required
                  value={expCompany}
                  onChange={(e) => setExpCompany(e.target.value)}
                  placeholder="Ex: LogiSud"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Période
                </label>
                <input
                  type="text"
                  value={expPeriod}
                  onChange={(e) => setExpPeriod(e.target.value)}
                  placeholder="Ex: 2024 - 2025 (6 mois)"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-3">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Missions réalisées
                </label>
                <textarea
                  rows={2}
                  value={expDesc}
                  onChange={(e) => setExpDesc(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
                />
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#090F36] hover:bg-[#1E3A8A] text-white font-bold text-sm px-5 py-2 cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                Ajouter l&apos;expérience
              </button>
            </div>
          </form>

          <div className="space-y-3">
            {experiences.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
                Aucune expérience enregistrée pour le moment.
              </div>
            ) : (
              experiences.map((exp) => (
                <div
                  key={exp.id}
                  className={`rounded-xl border border-slate-200 bg-white p-5 ${CARD_SHADOW} flex items-start justify-between gap-4`}
                >
                  <div>
                    <span className="inline-block rounded-md bg-[#EEF2FF] px-2.5 py-0.5 text-[11px] font-bold text-[#1E3A8A]">
                      {exp.period}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 mt-1.5">
                      {exp.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#090F36]">
                      {exp.company}
                    </p>
                    {exp.description && (
                      <p className="text-sm text-slate-600 mt-2">
                        {exp.description}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteExperience(exp.id)}
                    className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                    aria-label="Supprimer cette expérience"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ==================== ONGLET 3: FORMATIONS & CERTIFICATIONS ==================== */}
      {tab === "education" && (
        <div className="space-y-6">
          <form
            onSubmit={handleAddEducation}
            className={`rounded-xl border border-slate-200 bg-white p-6 ${CARD_SHADOW} space-y-4`}
          >
            <h2 className="text-base font-bold text-[#090F36]">
              Ajouter une formation, un diplôme ou une certification
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Intitulé de la formation / diplôme *
                </label>
                <input
                  type="text"
                  required
                  value={eduTitle}
                  onChange={(e) => setEduTitle(e.target.value)}
                  placeholder="Ex: CACES R489, CAP Logistique, Titre Pro..."
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Organisme / Établissement *
                </label>
                <input
                  type="text"
                  required
                  value={eduInst}
                  onChange={(e) => setEduInst(e.target.value)}
                  placeholder="Ex: AFPA, Lycée Professionnel, Greta..."
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Niveau / Catégorie
                </label>
                <select
                  value={eduLevel}
                  onChange={(e) => setEduLevel(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
                >
                  {EDUCATION_LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Année d&apos;obtention (ou en cours)
                </label>
                <input
                  type="text"
                  value={eduYear}
                  onChange={(e) => setEduYear(e.target.value)}
                  placeholder="Ex: 2025"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Précisions / Acquis
                </label>
                <textarea
                  rows={2}
                  value={eduDesc}
                  onChange={(e) => setEduDesc(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#090F36] focus:outline-none"
                />
              </div>
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#090F36] hover:bg-[#1E3A8A] text-white font-bold text-sm px-5 py-2 cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                Ajouter la formation
              </button>
            </div>
          </form>

          <div className="space-y-3">
            {educations.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
                Aucune formation ou certification enregistrée pour le moment.
              </div>
            ) : (
              educations.map((edu) => (
                <div
                  key={edu.id}
                  className={`rounded-xl border border-slate-200 bg-white p-5 ${CARD_SHADOW} flex items-start justify-between gap-4`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-[#EEF2FF] px-2.5 py-0.5 text-[11px] font-bold text-[#1E3A8A]">
                        {edu.year}
                      </span>
                      <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                        {edu.level}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 mt-1.5">
                      {edu.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#090F36]">
                      {edu.institution}
                    </p>
                    {edu.description && (
                      <p className="text-sm text-slate-600 mt-2">
                        {edu.description}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteEducation(edu.id)}
                    className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                    aria-label="Supprimer cette formation"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ==================== ONGLET 4: OFFRES POUR MOI (MATCHING) ==================== */}
      {tab === "matching" && (
        <div className="space-y-4">
          <div
            className={`rounded-xl border border-[#C7D2FE] bg-[#F5F7FF] p-5 ${CARD_SHADOW} flex flex-col sm:flex-row sm:items-center justify-between gap-3`}
          >
            <div className="flex items-start gap-3">
              <Sparkles className="h-5 w-5 text-[#2563EB] shrink-0 mt-0.5" />
              <div>
                <h2 className="text-sm font-extrabold text-slate-900">
                  Offres sélectionnées selon vos postes visés et aptitudes
                </h2>
                <p className="text-xs text-slate-700 mt-0.5">
                  Plus vous renseignez de postes visés, compétences et contrats
                  souhaités, plus cette sélection est précise.
                </p>
              </div>
            </div>
            <Link
              href="/offres"
              className="text-xs font-bold text-[#090F36] hover:underline shrink-0"
            >
              Voir tout le catalogue →
            </Link>
          </div>

          {recommendedJobs.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
              Complétez vos postes visés et compétences dans l&apos;onglet
              Profil pour obtenir des recommandations personnalisées.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {recommendedJobs.map(({ job, reasons }) => (
                <div key={job.id} className="space-y-1.5">
                  {reasons.length > 0 && (
                    <div className="flex flex-wrap gap-1 px-1">
                      {reasons.map((r) => (
                        <span
                          key={r}
                          className="rounded-full bg-[#EEF2FF] border border-[#C7D2FE] px-2.5 py-0.5 text-[10px] font-bold text-[#1E3A8A]"
                        >
                          ✓ {r}
                        </span>
                      ))}
                    </div>
                  )}
                  <JobCard job={job} />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ==================== ONGLET 5: MES CANDIDATURES ==================== */}
      {tab === "applications" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["ALL", `Toutes (${applications.length})`],
                ["SUBMITTED", "Envoyées"],
                ["REVIEWING", "En étude"],
                ["INTERVIEW", "Entretiens"],
                ["ACCEPTED", "Retenues"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setAppFilter(key)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold border cursor-pointer ${
                  appFilter === key
                    ? "bg-[#090F36] text-[#60A5FA] border-[#090F36]"
                    : "bg-white text-slate-600 border-slate-200"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {filteredApplications.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <p className="font-bold text-slate-800">
                Aucune candidature dans cette catégorie.
              </p>
              <Link
                href="/offres"
                className="mt-4 inline-block rounded-lg bg-[#090F36] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1E3A8A]"
              >
                Parcourir les offres d&apos;emploi
              </Link>
            </div>
          ) : (
            filteredApplications.map((app) => (
              <div
                key={app.id}
                className={`rounded-xl border border-slate-200 bg-white p-5 ${CARD_SHADOW} flex flex-col sm:flex-row sm:items-center justify-between gap-4`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    {app.job && (
                      <span className="text-xs font-bold text-[#090F36]">
                        {CONTRACT_LABELS[app.job.contractType]}
                      </span>
                    )}
                    <span className="text-xs text-slate-400">•</span>
                    <span className="text-xs text-slate-500">
                      Envoyée le{" "}
                      {new Date(app.createdAt).toLocaleDateString("fr-FR")}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    {app.job ? (
                      <Link
                        href={`/offres/${app.job.id}`}
                        className="hover:text-[#090F36] hover:underline"
                      >
                        {app.job.title}
                      </Link>
                    ) : (
                      "Offre supprimée"
                    )}
                  </h3>
                  {app.job && (
                    <p className="text-xs text-slate-600 mt-0.5">
                      {app.job.companyName} — {app.job.location}
                    </p>
                  )}
                  <p className="mt-2 text-sm text-slate-600 italic">
                    &laquo; {app.message} &raquo;
                  </p>
                </div>

                <span
                  className={`shrink-0 inline-flex items-center rounded-lg border px-3 py-1.5 text-xs font-bold ${APPLICATION_STATUS_STYLES[app.status]}`}
                >
                  {APPLICATION_STATUS_LABELS[app.status]}
                </span>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
