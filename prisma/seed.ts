import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // 1. Utilisateurs
  await prisma.user.upsert({
    where: { id: "usr-admin-1" },
    update: {
      email: "admin@captalent.exemple",
      employerProfile: {
        update: {
          companyName: "CapTalent (Interne)",
        },
      },
    },
    create: {
      id: "usr-admin-1",
      email: "admin@captalent.exemple",
      password: "demo1234",
      firstName: "Sophie",
      lastName: "Delacroix",
      roles: ["ADMIN", "EMPLOYER", "CANDIDATE"],
      candidateProfile: {
        create: {
          phone: "06 99 88 77 66",
          city: "Paris (75)",
          headline: "Conseillère en insertion & coordination",
          bio: "Profil multi-accès permettant de tester la sélection d'espace.",
          skills: ["Accompagnement social", "Recrutement", "Gestion de projet"],
          experienceLevel: "Plus de 5 ans",
          availability: "Immédiate",
          mobility: "Région parisienne",
        },
      },
      employerProfile: {
        create: {
          companyName: "CapTalent (Interne)",
          siret: "800 123 456 00010",
          sector: "Numérique & Administratif",
          city: "Paris (75)",
          description: "Structure d'insertion professionnelle.",
          verified: true,
        },
      },
    },
  });

  await prisma.user.upsert({
    where: { email: "camille.martin@exemple.fr" },
    update: {
      candidateProfile: {
        update: {
          targetRoles: [
            "Préparateur de commandes",
            "Cariste / Magasinier",
            "Chauffeur-livreur",
          ],
          languages: ["Français (Natif)", "Anglais (Notions)"],
          preferredContracts: ["CDI", "CDD", "INTERIM"],
          drivingLicense: "Permis B + CACES 1-3",
          experiences: [
            {
              id: "exp-1",
              title: "Préparateur de commandes",
              company: "Plateforme Rhône Logistique",
              period: "2024 - 2025",
              description:
                "Préparation vocale et par scan, filmage de palettes et contrôle qualité avant expédition.",
            },
            {
              id: "exp-2",
              title: "Agent polyvalent de manutention",
              company: "Entrepôt Sud Distribution",
              period: "2023 - 2024",
              description:
                "Réception des marchandises, rangement en stock et aide au chargement des véhicules.",
            },
          ],
          educations: [
            {
              id: "edu-1",
              title: "Certificat CACES R489 Catégories 1, 3 & 5",
              institution: "Centre AFPA Lyon",
              year: "2024",
              level: "Certification professionnelle",
              description: "Conduite en sécurité des chariots élévateurs.",
            },
            {
              id: "edu-2",
              title: "CAP Opérateur / Opératrice Logistique",
              institution: "Lycée Professionnel Jean Moulin",
              year: "2022",
              level: "Niveau 3 (CAP / BEP)",
              description: "Gestion des flux, inventaires et sécurité entrepôt.",
            },
          ],
        },
      },
    },
    create: {
      id: "usr-cand-1",
      email: "camille.martin@exemple.fr",
      password: "demo1234",
      firstName: "Camille",
      lastName: "Martin",
      roles: ["CANDIDATE"],
      candidateProfile: {
        create: {
          phone: "06 12 34 56 78",
          city: "Lyon (69)",
          headline: "Agent logistique / Préparateur de commandes",
          targetRoles: [
            "Préparateur de commandes",
            "Cariste / Magasinier",
            "Chauffeur-livreur",
          ],
          bio: "Motivé(e) et rigoureux(se), je souhaite intégrer une entreprise dynamique dans la logistique ou le transport pour un parcours durable.",
          skills: [
            "Préparation de commandes",
            "CACES 1-3",
            "Gestion des stocks",
            "Travail en équipe",
          ],
          languages: ["Français (Natif)", "Anglais (Notions)"],
          preferredContracts: ["CDI", "CDD", "INTERIM"],
          experienceLevel: "1 à 3 ans",
          availability: "Immédiate",
          mobility: "Métropole de Lyon",
          drivingLicense: "Permis B + CACES 1-3",
          experiences: [
            {
              id: "exp-1",
              title: "Préparateur de commandes",
              company: "Plateforme Rhône Logistique",
              period: "2024 - 2025",
              description:
                "Préparation vocale et par scan, filmage de palettes et contrôle qualité avant expédition.",
            },
            {
              id: "exp-2",
              title: "Agent polyvalent de manutention",
              company: "Entrepôt Sud Distribution",
              period: "2023 - 2024",
              description:
                "Réception des marchandises, rangement en stock et aide au chargement des véhicules.",
            },
          ],
          educations: [
            {
              id: "edu-1",
              title: "Certificat CACES R489 Catégories 1, 3 & 5",
              institution: "Centre AFPA Lyon",
              year: "2024",
              level: "Certification professionnelle",
              description: "Conduite en sécurité des chariots élévateurs.",
            },
            {
              id: "edu-2",
              title: "CAP Opérateur / Opératrice Logistique",
              institution: "Lycée Professionnel Jean Moulin",
              year: "2022",
              level: "Niveau 3 (CAP / BEP)",
              description: "Gestion des flux, inventaires et sécurité entrepôt.",
            },
          ],
          cvFileName: "CV_Camille_Martin_2026.pdf",
          adminNotes:
            "Profil très sérieux. Accompagnement atelier CV validé en octobre. Prêt(e) pour prise de poste rapide.",
        },
      },
    },
  });

  await prisma.user.upsert({
    where: { email: "rh@batipro.exemple" },
    update: {},
    create: {
      id: "usr-emp-1",
      email: "rh@batipro.exemple",
      password: "demo1234",
      firstName: "Marc",
      lastName: "Lefèvre",
      roles: ["EMPLOYER"],
      employerProfile: {
        create: {
          companyName: "BâtiPro Rénovation",
          siret: "812 345 678 00024",
          sector: "Bâtiment & Travaux Publics",
          city: "Lyon (69)",
          description:
            "Entreprise engagée dans la rénovation énergétique et l'insertion professionnelle.",
          verified: true,
        },
      },
    },
  });

  await prisma.user.upsert({
    where: { email: "recrutement@logisud.fr" },
    update: {},
    create: {
      id: "usr-emp-2",
      email: "recrutement@logisud.fr",
      password: "demo1234",
      firstName: "Nadia",
      lastName: "Benali",
      roles: ["EMPLOYER", "CANDIDATE"],
      employerProfile: {
        create: {
          companyName: "LogiSud Solidarité",
          siret: "794 112 890 00019",
          sector: "Logistique & Transport",
          city: "Marseille (13)",
          description:
            "Plateforme logistique écoresponsable accueillant des parcours d'insertion et de formation certifiante.",
          verified: true,
        },
      },
      candidateProfile: {
        create: {
          phone: "06 45 78 90 12",
          city: "Marseille (13)",
          headline: "Responsable exploitation logistique",
          bio: "Expérience en management d'entrepôt et insertion.",
          skills: ["Logistique", "Management", "Sécurité"],
          experienceLevel: "Plus de 5 ans",
          availability: "À convenir",
          mobility: "Bouches-du-Rhône",
        },
      },
    },
  });

  // 2. Offres d'emploi
  const jobs = [
    {
      id: "job-1",
      title: "Agent polyvalent de rénovation énergétique (H/F)",
      companyName: "BâtiPro Rénovation",
      employerId: "usr-emp-1",
      contractType: "CDDI" as const,
      sector: "Bâtiment & Travaux Publics",
      location: "Lyon (69)",
      salary: "1 820 € - 1 950 € brut / mois",
      workSchedule: "Temps plein (35h)",
      description:
        "Rejoignez nos équipes chantier pour des travaux d'isolation thermique, pose de cloisons et finitions. Parcours accompagné avec tuteur dédié et formation sécurité prise en charge.",
      requirements:
        "Motivation, ponctualité et goût pour le travail manuel en équipe. Aucune qualification préalable exigée.",
      noDiplomaRequired: true,
      urgent: true,
      status: "PUBLISHED" as const,
      publishedAt: new Date("2026-11-01T14:00:00.000Z"),
    },
    {
      id: "job-2",
      title: "Préparateur de commandes / Cariste (H/F)",
      companyName: "LogiSud Solidarité",
      employerId: "usr-emp-2",
      contractType: "CDI" as const,
      sector: "Logistique & Transport",
      location: "Marseille (13)",
      salary: "1 900 € - 2 150 € brut / mois",
      workSchedule: "Temps plein (35h)",
      description:
        "Au sein de notre entrepôt certifié, vous assurez la réception, le tri et la préparation des commandes clients avec utilisation de scan et transpalette.",
      requirements:
        "Sens de l'organisation et respect des consignes de sécurité. CACES 1 apprécié (financement possible).",
      noDiplomaRequired: true,
      urgent: false,
      status: "PUBLISHED" as const,
      publishedAt: new Date("2026-11-03T16:00:00.000Z"),
    },
    {
      id: "job-3",
      title: "Assistant(e) administratif(ve) et accueil en alternance",
      companyName: "BâtiPro Rénovation",
      employerId: "usr-emp-1",
      contractType: "ALTERNANCE" as const,
      sector: "Numérique & Administratif",
      location: "Villeurbanne (69)",
      salary: "Selon barème légal (% SMIC)",
      workSchedule: "Alternance (3j entreprise / 2j CFA)",
      description:
        "Vous accompagnez le pôle administratif sur la gestion des dossiers clients, le standard téléphonique, le classement numérique et le suivi des plannings.",
      requirements:
        "Maîtrise des bases bureautiques, aisance relationnelle et rigueur.",
      noDiplomaRequired: false,
      urgent: false,
      status: "PUBLISHED" as const,
      publishedAt: new Date("2026-11-05T11:30:00.000Z"),
    },
    {
      id: "job-4",
      title: "Agent d'entretien des espaces verts (H/F)",
      companyName: "LogiSud Solidarité",
      employerId: "usr-emp-2",
      contractType: "CDD" as const,
      sector: "Propreté & Espaces Verts",
      location: "Aix-en-Provence (13)",
      salary: "1 850 € brut / mois",
      workSchedule: "Temps plein (35h)",
      description:
        "Entretien des parcs d'activités, taille, débroussaillage et valorisation des déchets verts au sein d'une équipe encadrée.",
      requirements:
        "Goût pour le travail en extérieur. Débutants acceptés avec accompagnement.",
      noDiplomaRequired: true,
      urgent: true,
      status: "PUBLISHED" as const,
      publishedAt: new Date("2026-11-08T17:10:00.000Z"),
    },
    {
      id: "job-5",
      title: "Chauffeur-livreur permis B (H/F)",
      companyName: "LogiSud Solidarité",
      employerId: "usr-emp-2",
      contractType: "INTERIM" as const,
      sector: "Logistique & Transport",
      location: "Toulouse (31)",
      salary: "12,50 € / heure + primes",
      workSchedule: "Temps plein (35h)",
      description:
        "Livraison de colis sur le secteur toulousain avec véhicule utilitaire 12m³ fourni. Mission de 3 mois renouvelable vers CDI.",
      requirements: "Permis B depuis plus de 1 an, bon sens du contact client.",
      noDiplomaRequired: true,
      urgent: false,
      status: "PUBLISHED" as const,
      publishedAt: new Date("2026-11-10T15:00:00.000Z"),
    },
    {
      id: "job-8",
      title: "Employé(e) polyvalent(e) de restauration collective",
      companyName: "LogiSud Solidarité",
      employerId: "usr-emp-2",
      contractType: "CDI" as const,
      sector: "Hôtellerie & Restauration",
      location: "Bordeaux (33)",
      salary: "1 840 € brut / mois",
      workSchedule: "Temps plein (coupure le week-end)",
      description:
        "Préparation des entrées et desserts, service au self et entretien des locaux dans un restaurant d'entreprise.",
      requirements: "Sens de l'hygiène et esprit d'équipe.",
      noDiplomaRequired: true,
      urgent: false,
      status: "PUBLISHED" as const,
      publishedAt: new Date("2026-11-11T10:30:00.000Z"),
    },
    {
      id: "job-9",
      title: "Agent de propreté urbaine et locaux tertiaires (H/F)",
      companyName: "BâtiPro Rénovation",
      employerId: "usr-emp-1",
      contractType: "CDDI" as const,
      sector: "Propreté & Espaces Verts",
      location: "Nantes (44)",
      salary: "1 801 € brut / mois",
      workSchedule: "Temps plein (35h)",
      description:
        "Nettoyage et remise en état de bureaux et parties communes avec formation aux produits éco-labellisés.",
      requirements: "Ponctualité et autonomie. Aucun diplôme requis.",
      noDiplomaRequired: true,
      urgent: false,
      status: "PUBLISHED" as const,
      publishedAt: new Date("2026-11-12T12:00:00.000Z"),
    },
    {
      id: "job-10",
      title: "Hôte / Hôtesse de caisse et mise en rayon (H/F)",
      companyName: "LogiSud Solidarité",
      employerId: "usr-emp-2",
      contractType: "CDD" as const,
      sector: "Commerce & Grande Distribution",
      location: "Lille (59)",
      salary: "1 830 € brut / mois",
      workSchedule: "Temps plein (35h)",
      description:
        "Accueil de la clientèle, encaissement et réapprovisionnement des rayons au sein d'un magasin de proximité.",
      requirements: "Sourire, sens du service et fiabilité.",
      noDiplomaRequired: true,
      urgent: true,
      status: "PUBLISHED" as const,
      publishedAt: new Date("2026-11-14T14:00:00.000Z"),
    },
    {
      id: "job-11",
      title: "Assistant(e) ressources humaines (H/F) — Stage",
      companyName: "BâtiPro Rénovation",
      employerId: "usr-emp-1",
      contractType: "STAGE" as const,
      sector: "Numérique & Administratif",
      location: "Lyon (69)",
      salary: "Gratification légale",
      workSchedule: "Temps plein (35h)",
      description:
        "Stage conventionné de 2 à 4 mois au sein du service RH : tri des candidatures, planification des entretiens et suivi administratif.",
      requirements:
        "Formation en cours en RH, gestion ou administration. Sens de l'écoute et discrétion.",
      noDiplomaRequired: false,
      urgent: false,
      status: "PUBLISHED" as const,
      publishedAt: new Date("2026-11-14T15:00:00.000Z"),
    },
    {
      id: "job-6",
      title: "Aide-comptable junior (H/F) — Stage de 2 mois",
      companyName: "BâtiPro Rénovation",
      employerId: "usr-emp-1",
      contractType: "STAGE" as const,
      sector: "Numérique & Administratif",
      location: "Lyon (69)",
      salary: "Gratification légale",
      workSchedule: "Temps plein (35h)",
      description:
        "Participation à la saisie des factures fournisseurs, rapprochements bancaires et préparation des dossiers de paie.",
      requirements:
        "Étudiant(e) ou stagiaire en formation comptabilité/gestion.",
      noDiplomaRequired: false,
      urgent: false,
      status: "PENDING" as const,
      publishedAt: null,
    },
    {
      id: "job-7",
      title: "Manutentionnaire polyvalent (H/F)",
      companyName: "BâtiPro Rénovation",
      employerId: "usr-emp-1",
      contractType: "CDD" as const,
      sector: "Bâtiment & Travaux Publics",
      location: "Saint-Étienne (42)",
      salary: "À préciser",
      workSchedule: "Temps plein",
      description:
        "Aide au chargement et déchargement des matériaux sur dépôt.",
      requirements: "Bonne condition physique.",
      noDiplomaRequired: true,
      urgent: false,
      status: "CHANGES_REQUESTED" as const,
      adminFeedback:
        "Merci de préciser la fourchette de rémunération exacte ainsi que la durée du CDD avant publication.",
      publishedAt: null,
    },
  ];

  for (const job of jobs) {
    await prisma.jobOffer.upsert({
      where: { id: job.id },
      update: {},
      create: job,
    });
  }

  // 3. Candidatures
  await prisma.application.upsert({
    where: { id: "app-1" },
    update: {},
    create: {
      id: "app-1",
      jobId: "job-1",
      candidateId: "usr-cand-1",
      message:
        "Bonjour, je suis très intéressé(e) par ce poste d'agent polyvalent en CDDI. Je suis disponible immédiatement sur Lyon.",
      status: "REVIEWING",
    },
  });

  await prisma.application.upsert({
    where: { id: "app-2" },
    update: {},
    create: {
      id: "app-2",
      jobId: "job-2",
      candidateId: "usr-cand-1",
      message:
        "Titulaire d'une expérience en préparation de commandes et CACES 1-3, je souhaite rejoindre votre équipe.",
      status: "INTERVIEW",
    },
  });

  // 4. Bannières Pub Employeur
  const promos = [
    {
      id: "promo-1",
      badge: "Publicité & Visibilité",
      title: "Mettez vos offres urgentes en tête de la ruche !",
      description:
        "Activez l'option « Recrutement urgent » lors de la soumission de votre annonce pour attirer 2x plus rapidement les candidats disponibles.",
      ctaLabel: "Publier une annonce",
      ctaHref: "#creer-annonce",
      tone: "dark" as const,
      active: true,
    },
    {
      id: "promo-2",
      badge: "Annonce Partenaires",
      title: "Accompagnement sur-mesure pour vos recrutements inclusifs",
      description:
        "Nos conseillers présélectionnent et préparent les candidats motivés avant votre entretien. Gagnez du temps sur vos recrutements.",
      ctaLabel: "Voir nos engagements",
      ctaHref: "/offres",
      tone: "amber" as const,
      active: true,
    },
    {
      id: "promo-3",
      badge: "Événement",
      title: "Forum Emploi & Insertion — Inscrivez votre entreprise",
      description:
        "Rencontrez des dizaines de candidats qualifiés lors de nos prochaines rencontres employeurs-candidats.",
      ctaLabel: "Compléter mon profil entreprise",
      ctaHref: "#profil-entreprise",
      tone: "gold" as const,
      active: true,
    },
  ];

  for (const promo of promos) {
    await prisma.employerPromo.upsert({
      where: { id: promo.id },
      update: {},
      create: promo,
    });
  }

  // 5. Statistiques de visites
  const visits = [
    { date: "2026-11-11", label: "11 nov.", visits: 142, uniqueVisitors: 98 },
    { date: "2026-11-12", label: "12 nov.", visits: 189, uniqueVisitors: 131 },
    { date: "2026-11-13", label: "13 nov.", visits: 164, uniqueVisitors: 112 },
    { date: "2026-11-14", label: "14 nov.", visits: 228, uniqueVisitors: 156 },
    { date: "2026-11-15", label: "15 nov.", visits: 276, uniqueVisitors: 184 },
    { date: "2026-11-16", label: "16 nov.", visits: 315, uniqueVisitors: 212 },
    { date: "2026-11-17", label: "17 nov.", visits: 348, uniqueVisitors: 239 },
  ];

  for (const v of visits) {
    await prisma.dailyVisitStat.upsert({
      where: { date: v.date },
      update: {},
      create: v,
    });
  }

  console.log("Seed PostgreSQL terminé avec succès !");
}

main()
  .catch((e) => {
    console.error("Erreur lors du seed :", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

