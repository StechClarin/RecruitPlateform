import { serializeJob } from "@/lib/db";
import { prisma } from "@/lib/prisma";
import { ContractType, JobOffer, JobStatus, PublicUser } from "@/lib/types";

export async function getPublishedJobs(): Promise<JobOffer[]> {
  const rows = await prisma.jobOffer.findMany({
    where: { status: "PUBLISHED" },
    orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
  });
  return rows.map(serializeJob);
}

export async function getEmployerJobs(employerId: string): Promise<JobOffer[]> {
  const rows = await prisma.jobOffer.findMany({
    where: { employerId },
    orderBy: { updatedAt: "desc" },
  });
  return rows.map(serializeJob);
}

export async function getAllJobsForAdmin(): Promise<JobOffer[]> {
  const rows = await prisma.jobOffer.findMany({
    orderBy: { updatedAt: "desc" },
  });
  return rows.map(serializeJob);
}

export interface CreateJobPayload {
  title: string;
  companyName?: string;
  contractType: ContractType;
  sector: string;
  location: string;
  salary?: string;
  workSchedule?: string;
  description: string;
  requirements?: string;
  noDiplomaRequired?: boolean;
  urgent?: boolean;
  submitNow?: boolean;
}

export async function createJobOffer(
  actor: PublicUser,
  payload: CreateJobPayload
): Promise<JobOffer> {
  const isDirectAdminPublish =
    actor.roles.includes("ADMIN") && Boolean(payload.companyName?.trim());

  let status: JobStatus = payload.submitNow ? "PENDING" : "DRAFT";
  if (isDirectAdminPublish && payload.submitNow !== false) {
    status = "PUBLISHED";
  }

  const companyName = isDirectAdminPublish
    ? payload.companyName!.trim()
    : actor.employerProfile?.companyName ||
      `${actor.firstName} ${actor.lastName}`;

  const created = await prisma.jobOffer.create({
    data: {
      title: payload.title.trim(),
      companyName,
      employerId: actor.id,
      contractType: payload.contractType,
      sector: payload.sector.trim(),
      location: payload.location.trim(),
      salary: payload.salary?.trim() || "Selon profil",
      workSchedule: payload.workSchedule?.trim() || "Temps plein (35h)",
      description: payload.description.trim(),
      requirements: payload.requirements?.trim() || "Motivation et ponctualité.",
      noDiplomaRequired: Boolean(payload.noDiplomaRequired),
      urgent: Boolean(payload.urgent),
      status,
      publishedAt: status === "PUBLISHED" ? new Date() : null,
    },
  });

  return serializeJob(created);
}

