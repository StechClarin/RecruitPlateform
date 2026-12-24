import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { serializeJob } from "@/lib/db";
import { prisma } from "@/lib/prisma";
import { ContractType, JobStatus } from "@/lib/types";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const current = await getCurrentUser();
  const job = await prisma.jobOffer.findUnique({ where: { id } });

  if (!job) {
    return NextResponse.json({ error: "Offre introuvable." }, { status: 404 });
  }

  const canViewUnpublished =
    current?.roles.includes("ADMIN") ||
    (current?.roles.includes("EMPLOYER") && job.employerId === current.id);

  if (job.status !== "PUBLISHED" && !canViewUnpublished) {
    return NextResponse.json(
      { error: "Offre non disponible." },
      { status: 404 }
    );
  }

  return NextResponse.json({ job: serializeJob(job) });
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const current = await getCurrentUser();
  if (!current) {
    return NextResponse.json({ error: "Non authentifié." }, { status: 401 });
  }

  const job = await prisma.jobOffer.findUnique({ where: { id } });
  if (!job) {
    return NextResponse.json({ error: "Offre introuvable." }, { status: 404 });
  }

  const isOwner =
    current.roles.includes("EMPLOYER") && job.employerId === current.id;
  const isAdmin = current.roles.includes("ADMIN");

  if (!isOwner && !isAdmin) {
    return NextResponse.json({ error: "Accès refusé." }, { status: 403 });
  }

  try {
    const body = (await request.json()) as {
      title?: string;
      contractType?: ContractType;
      sector?: string;
      location?: string;
      salary?: string;
      workSchedule?: string;
      description?: string;
      requirements?: string;
      noDiplomaRequired?: boolean;
      urgent?: boolean;
      status?: JobStatus;
      adminFeedback?: string;
    };

    let nextStatus = job.status;
    let nextFeedback = job.adminFeedback;
    let nextPublishedAt = job.publishedAt;

    if (isAdmin) {
      if (body.status) {
        nextStatus = body.status;
        if (body.status === "PUBLISHED" && !job.publishedAt) {
          nextPublishedAt = new Date();
        }
      }
      if (body.adminFeedback !== undefined) {
        nextFeedback = body.adminFeedback.trim() || null;
      }
    } else if (isOwner && body.status) {
      const allowedEmployerStatuses: JobStatus[] = [
        "DRAFT",
        "PENDING",
        "ARCHIVED",
      ];
      if (!allowedEmployerStatuses.includes(body.status)) {
        return NextResponse.json(
          {
            error:
              "Seul l'administrateur peut publier ou modérer directement une offre.",
          },
          { status: 403 }
        );
      }
      nextStatus = body.status;
      if (body.status === "PENDING") {
        nextFeedback = null;
      }
    }

    const updated = await prisma.jobOffer.update({
      where: { id },
      data: {
        ...(body.title !== undefined ? { title: body.title.trim() } : {}),
        ...(body.contractType !== undefined
          ? { contractType: body.contractType }
          : {}),
        ...(body.sector !== undefined ? { sector: body.sector.trim() } : {}),
        ...(body.location !== undefined
          ? { location: body.location.trim() }
          : {}),
        ...(body.salary !== undefined ? { salary: body.salary.trim() } : {}),
        ...(body.workSchedule !== undefined
          ? { workSchedule: body.workSchedule.trim() }
          : {}),
        ...(body.description !== undefined
          ? { description: body.description.trim() }
          : {}),
        ...(body.requirements !== undefined
          ? { requirements: body.requirements.trim() }
          : {}),
        ...(body.noDiplomaRequired !== undefined
          ? { noDiplomaRequired: body.noDiplomaRequired }
          : {}),
        ...(body.urgent !== undefined ? { urgent: body.urgent } : {}),
        status: nextStatus,
        adminFeedback: nextFeedback,
        publishedAt: nextPublishedAt,
      },
    });

    return NextResponse.json({ job: serializeJob(updated) });
  } catch {
    return NextResponse.json(
      { error: "Erreur lors de la mise à jour de l'annonce." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const current = await getCurrentUser();
  if (!current) {
    return NextResponse.json({ error: "Non authentifié." }, { status: 401 });
  }

  const job = await prisma.jobOffer.findUnique({ where: { id } });
  if (!job) {
    return NextResponse.json({ error: "Offre introuvable." }, { status: 404 });
  }

  const isAdmin = current.roles.includes("ADMIN");
  const isOwnerDraft =
    current.roles.includes("EMPLOYER") &&
    job.employerId === current.id &&
    job.status === "DRAFT";

  if (!isAdmin && !isOwnerDraft) {
    return NextResponse.json(
      { error: "Suppression non autorisée." },
      { status: 403 }
    );
  }

  await prisma.jobOffer.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
