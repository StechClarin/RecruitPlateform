import { serializeApplication, serializeJob, serializeUser } from "@/lib/db";
import { prisma } from "@/lib/prisma";
import { Application, JobOffer, PublicUser } from "@/lib/types";

export interface EnrichedApplication extends Application {
  job: JobOffer | null;
  candidate: PublicUser | null;
}

export async function getApplicationsForUser(
  user: PublicUser
): Promise<EnrichedApplication[]> {
  const where = user.roles.includes("ADMIN")
    ? {}
    : user.roles.includes("EMPLOYER")
      ? {
          OR: [{ job: { employerId: user.id } }, { candidateId: user.id }],
        }
      : { candidateId: user.id };

  const apps = await prisma.application.findMany({
    where,
    include: {
      job: true,
      candidate: {
        include: {
          candidateProfile: true,
          employerProfile: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return apps.map((app) => ({
    ...serializeApplication(app),
    job: app.job ? serializeJob(app.job) : null,
    candidate: app.candidate ? serializeUser(app.candidate) : null,
  }));
}

