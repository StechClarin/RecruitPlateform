import { serializePromo } from "@/lib/db";
import { apiCreated, apiError, apiOk, requireRole } from "@/lib/http";
import { prisma } from "@/lib/prisma";
import { getActivePromos } from "@/services/promos.service";

export async function GET() {
  return apiOk({ promos: await getActivePromos() });
}

export async function POST(request: Request) {
  const auth = await requireRole(["ADMIN"], "Accès réservé à l'administrateur.");
  if (auth.errorResponse) return auth.errorResponse;

  try {
    const body = (await request.json()) as {
      badge?: string;
      title?: string;
      description?: string;
      ctaLabel?: string;
      ctaHref?: string;
      tone?: "amber" | "dark" | "gold";
    };

    if (!body.title?.trim() || !body.description?.trim()) {
      return apiError("Le titre et la description sont obligatoires.", 400);
    }

    const promo = await prisma.employerPromo.create({
      data: {
        badge: body.badge?.trim() || "Annonce",
        title: body.title.trim(),
        description: body.description.trim(),
        ctaLabel: body.ctaLabel?.trim() || null,
        ctaHref: body.ctaHref?.trim() || null,
        tone: body.tone || "dark",
        active: true,
      },
    });

    return apiCreated({ promo: serializePromo(promo) });
  } catch {
    return apiError("Erreur lors de la création de la bannière.", 500);
  }
}

export async function PATCH(request: Request) {
  const auth = await requireRole(["ADMIN"], "Accès réservé à l'administrateur.");
  if (auth.errorResponse) return auth.errorResponse;

  try {
    const body = (await request.json()) as { id?: string; active?: boolean };
    if (!body.id) {
      return apiError("id requis.", 400);
    }

    const updated = await prisma.employerPromo.update({
      where: { id: body.id },
      data: {
        ...(body.active !== undefined ? { active: body.active } : {}),
      },
    });

    return apiOk({ promo: serializePromo(updated) });
  } catch {
    return apiError("Erreur lors de la mise à jour.", 500);
  }
}

export async function DELETE(request: Request) {
  const auth = await requireRole(["ADMIN"], "Accès réservé à l'administrateur.");
  if (auth.errorResponse) return auth.errorResponse;

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return apiError("id requis.", 400);
  }

  await prisma.employerPromo.delete({ where: { id } });
  return apiOk({ ok: true });
}
