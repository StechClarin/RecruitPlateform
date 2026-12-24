import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { serializeApplication } from "@/lib/db";
import { prisma } from "@/lib/prisma";
import { ApplicationStatus } from "@/lib/types";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const current = await getCurrentUser();
  if (
    !current ||
    (!current.roles.includes("EMPLOYER") && !current.roles.includes("ADMIN"))
  ) {
    return NextResponse.json({ error: "Accès refusé." }, { status: 403 });
  }

  const application = await prisma.application.findUnique({
    where: { id },
    include: { job: true },
  });
  if (!application) {
    return NextResponse.json(
      { error: "Candidature introuvable." },
      { status: 404 }
    );
  }

  if (
    !current.roles.includes("ADMIN") &&
    application.job.employerId !== current.id
  ) {
    return NextResponse.json({ error: "Accès refusé." }, { status: 403 });
  }

  try {
    const body = (await request.json()) as { status?: ApplicationStatus };
    if (!body.status) {
      return NextResponse.json({ error: "Statut manquant." }, { status: 400 });
    }

    const updated = await prisma.application.update({
      where: { id },
      data: { status: body.status },
    });

    return NextResponse.json({ application: serializeApplication(updated) });
  } catch {
    return NextResponse.json(
      { error: "Erreur lors de la mise à jour." },
      { status: 500 }
    );
  }
}
