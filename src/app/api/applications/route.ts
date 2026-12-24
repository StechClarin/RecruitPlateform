import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { serializeApplication, serializeJob, serializeUser } from "@/lib/db";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const current = await getCurrentUser();
  if (!current) {
    return NextResponse.json({ error: "Non authentifié." }, { status: 401 });
  }

  const where = current.roles.includes("ADMIN")
    ? {}
    : current.roles.includes("EMPLOYER")
      ? {
          OR: [
            { job: { employerId: current.id } },
            { candidateId: current.id },
          ],
        }
      : { candidateId: current.id };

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

  const enriched = apps.map((app) => ({
    ...serializeApplication(app),
    job: app.job ? serializeJob(app.job) : null,
    candidate: app.candidate ? serializeUser(app.candidate) : null,
  }));

  return NextResponse.json({ applications: enriched });
}

export async function POST(request: Request) {
  const current = await getCurrentUser();
  if (!current || !current.roles.includes("CANDIDATE")) {
    return NextResponse.json(
      { error: "Connectez-vous avec un profil candidat pour postuler." },
      { status: 403 }
    );
  }

  try {
    const body = (await request.json()) as {
      jobId?: string;
      message?: string;
    };

    if (!body.jobId) {
      return NextResponse.json(
        { error: "Identifiant de l'offre manquant." },
        { status: 400 }
      );
    }

    const job = await prisma.jobOffer.findFirst({
      where: { id: body.jobId, status: "PUBLISHED" },
    });
    if (!job) {
      return NextResponse.json(
        { error: "Cette offre n'est plus disponible." },
        { status: 404 }
      );
    }

    const existing = await prisma.application.findUnique({
      where: {
        jobId_candidateId: {
          jobId: body.jobId,
          candidateId: current.id,
        },
      },
    });
    if (existing) {
      return NextResponse.json(
        { error: "Vous avez déjà postulé à cette offre." },
        { status: 409 }
      );
    }

    const app = await prisma.application.create({
      data: {
        jobId: body.jobId,
        candidateId: current.id,
        message:
          body.message?.trim() ||
          "Bonjour, je souhaite vous proposer ma candidature pour ce poste.",
        status: "SUBMITTED",
      },
    });

    return NextResponse.json(
      { application: serializeApplication(app) },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Erreur lors de l'envoi de la candidature." },
      { status: 500 }
    );
  }
}
