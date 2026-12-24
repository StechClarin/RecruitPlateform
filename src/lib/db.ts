import {
  Application as PrismaApplication,
  CandidateProfile as PrismaCandidateProfile,
  DailyVisitStat as PrismaDailyVisitStat,
  EmployerProfile as PrismaEmployerProfile,
  EmployerPromo as PrismaEmployerPromo,
  JobOffer as PrismaJobOffer,
  User as PrismaUser,
} from "@prisma/client";
import { prisma } from "./prisma";
import {
  Application,
  DailyVisitStat,
  EmployerPromo,
  JobOffer,
  PublicUser,
} from "./types";

export type PrismaUserWithProfiles = PrismaUser & {
  candidateProfile?: PrismaCandidateProfile | null;
  employerProfile?: PrismaEmployerProfile | null;
};

export function serializeUser(user: PrismaUserWithProfiles): PublicUser {
  return {
    id: user.id,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    roles: user.roles,
    createdAt: user.createdAt.toISOString(),
    ...(user.candidateProfile
      ? {
          candidateProfile: {
            photoUrl: user.candidateProfile.photoUrl ?? undefined,
            phone: user.candidateProfile.phone,
            city: user.candidateProfile.city,
            headline: user.candidateProfile.headline,
            targetRoles: user.candidateProfile.targetRoles,
            bio: user.candidateProfile.bio,
            skills: user.candidateProfile.skills,
            languages: user.candidateProfile.languages,
            preferredContracts: user.candidateProfile.preferredContracts,
            experienceLevel: user.candidateProfile.experienceLevel,
            availability: user.candidateProfile.availability,
            mobility: user.candidateProfile.mobility,
            drivingLicense: user.candidateProfile.drivingLicense,
            experiences: Array.isArray(user.candidateProfile.experiences)
              ? (user.candidateProfile.experiences as unknown as PublicUser["candidateProfile"] extends infer T
                  ? T extends { experiences: infer E }
                    ? E
                    : never
                  : never)
              : [],
            educations: Array.isArray(user.candidateProfile.educations)
              ? (user.candidateProfile.educations as unknown as PublicUser["candidateProfile"] extends infer T
                  ? T extends { educations: infer E }
                    ? E
                    : never
                  : never)
              : [],
            cvFileName: user.candidateProfile.cvFileName ?? undefined,
            adminNotes: user.candidateProfile.adminNotes ?? undefined,
          },
        }
      : {}),
    ...(user.employerProfile
      ? {
          employerProfile: {
            companyName: user.employerProfile.companyName,
            siret: user.employerProfile.siret,
            sector: user.employerProfile.sector,
            city: user.employerProfile.city,
            description: user.employerProfile.description,
            verified: user.employerProfile.verified,
            suspended: user.employerProfile.suspended,
          },
        }
      : {}),
  };
}

export function serializeJob(job: PrismaJobOffer): JobOffer {
  return {
    id: job.id,
    title: job.title,
    companyName: job.companyName,
    employerId: job.employerId,
    contractType: job.contractType,
    sector: job.sector,
    location: job.location,
    salary: job.salary,
    workSchedule: job.workSchedule,
    description: job.description,
    requirements: job.requirements,
    noDiplomaRequired: job.noDiplomaRequired,
    urgent: job.urgent,
    status: job.status,
    adminFeedback: job.adminFeedback ?? undefined,
    createdAt: job.createdAt.toISOString(),
    updatedAt: job.updatedAt.toISOString(),
    publishedAt: job.publishedAt ? job.publishedAt.toISOString() : undefined,
  };
}

export function serializeApplication(app: PrismaApplication): Application {
  return {
    id: app.id,
    jobId: app.jobId,
    candidateId: app.candidateId,
    message: app.message,
    status: app.status,
    createdAt: app.createdAt.toISOString(),
    updatedAt: app.updatedAt.toISOString(),
  };
}

export function serializePromo(promo: PrismaEmployerPromo): EmployerPromo {
  return {
    id: promo.id,
    badge: promo.badge,
    title: promo.title,
    description: promo.description,
    ctaLabel: promo.ctaLabel ?? undefined,
    ctaHref: promo.ctaHref ?? undefined,
    tone: promo.tone,
    active: promo.active,
    createdAt: promo.createdAt.toISOString(),
  };
}

export function serializeVisitStat(stat: PrismaDailyVisitStat): DailyVisitStat {
  return {
    date: stat.date,
    label: stat.label,
    visits: stat.visits,
    uniqueVisitors: stat.uniqueVisitors,
  };
}

export async function recordSiteVisit(): Promise<void> {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const label = new Date().toLocaleDateString("fr-FR", {
      day: "numeric",
      month: "short",
    });

    await prisma.dailyVisitStat.upsert({
      where: { date: today },
      update: { visits: { increment: 1 } },
      create: {
        date: today,
        label,
        visits: 1,
        uniqueVisitors: 1,
      },
    });
  } catch {
    // Ignorer si la base n'est pas encore initialisée
  }
}
