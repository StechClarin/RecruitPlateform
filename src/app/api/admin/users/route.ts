import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { serializeUser } from "@/lib/db";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const current = await getCurrentUser();
  if (!current || !current.roles.includes("ADMIN")) {
    return NextResponse.json(
      { error: "Accès réservé à l'administrateur." },
      { status: 403 }
    );
  }

  const users = await prisma.user.findMany({
    include: {
      candidateProfile: true,
      employerProfile: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ users: users.map(serializeUser) });
}

export async function PATCH(request: Request) {
  const current = await getCurrentUser();
  if (!current || !current.roles.includes("ADMIN")) {
    return NextResponse.json(
      { error: "Accès réservé à l'administrateur." },
      { status: 403 }
    );
  }

  try {
    const body = (await request.json()) as {
      userId?: string;
      verified?: boolean;
      suspended?: boolean;
      adminNotes?: string;
    };

    if (!body.userId) {
      return NextResponse.json({ error: "userId requis." }, { status: 400 });
    }

    const user = await prisma.user.findUnique({
      where: { id: body.userId },
      include: {
        candidateProfile: true,
        employerProfile: true,
      },
    });
    if (!user) {
      return NextResponse.json(
        { error: "Utilisateur introuvable." },
        { status: 404 }
      );
    }

    const updated = await prisma.user.update({
      where: { id: body.userId },
      data: {
        ...(user.roles.includes("EMPLOYER") &&
        user.employerProfile &&
        (body.verified !== undefined || body.suspended !== undefined)
          ? {
              employerProfile: {
                update: {
                  ...(body.verified !== undefined
                    ? { verified: body.verified }
                    : {}),
                  ...(body.suspended !== undefined
                    ? { suspended: body.suspended }
                    : {}),
                },
              },
            }
          : {}),
        ...(user.roles.includes("CANDIDATE") && body.adminNotes !== undefined
          ? {
              candidateProfile: {
                upsert: {
                  create: { adminNotes: body.adminNotes },
                  update: { adminNotes: body.adminNotes },
                },
              },
            }
          : {}),
      },
      include: {
        candidateProfile: true,
        employerProfile: true,
      },
    });

    return NextResponse.json({ user: serializeUser(updated) });
  } catch {
    return NextResponse.json(
      { error: "Erreur lors de la mise à jour utilisateur." },
      { status: 500 }
    );
  }
}
