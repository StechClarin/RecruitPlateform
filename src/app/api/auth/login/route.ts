import { setSessionCookie } from "@/lib/auth";
import { serializeUser } from "@/lib/db";
import { apiError, apiOk } from "@/lib/http";
import { verifyPassword } from "@/lib/password";
import { prisma } from "@/lib/prisma";
import { normalizeEmail } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
    };

    const email = normalizeEmail(body.email);
    const password = body.password;

    if (!email || !password) {
      return apiError("Veuillez saisir votre e-mail et votre mot de passe.", 400);
    }

    const user = await prisma.user.findUnique({
      where: { email },
      include: {
        candidateProfile: true,
        employerProfile: true,
      },
    });

    if (!user || !verifyPassword(password, user.password)) {
      return apiError("Identifiants incorrects.", 401);
    }

    if (
      user.roles.includes("EMPLOYER") &&
      user.roles.length === 1 &&
      user.employerProfile?.suspended
    ) {
      return apiError("Ce compte employeur est actuellement suspendu.", 403);
    }

    await setSessionCookie(user.id);
    return apiOk({ user: serializeUser(user) });
  } catch {
    return apiError("Erreur lors de la connexion.", 500);
  }
}
