import { setSessionCookie } from "@/lib/auth";
import { serializeUser } from "@/lib/db";
import { apiCreated, apiError } from "@/lib/http";
import { hashPassword } from "@/lib/password";
import { prisma } from "@/lib/prisma";
import { UserRole } from "@/lib/types";
import { normalizeEmail, sanitizeRoles } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
      firstName?: string;
      lastName?: string;
      roles?: UserRole[];
      role?: UserRole;
      companyName?: string;
      siret?: string;
      sector?: string;
      city?: string;
      phone?: string;
    };

    const email = normalizeEmail(body.email);
    const password = body.password?.trim();
    const firstName = body.firstName?.trim();
    const lastName = body.lastName?.trim();
    const roles = sanitizeRoles(body.roles, body.role);

    if (!email || !password || !firstName || !lastName) {
      return apiError("Tous les champs obligatoires doivent être renseignés.", 400);
    }

    if (password.length < 4) {
      return apiError("Le mot de passe doit contenir au moins 4 caractères.", 400);
    }

    if (roles.includes("EMPLOYER") && !body.companyName?.trim()) {
      return apiError(
        "Le nom de l'entreprise est obligatoire pour un profil employeur.",
        400
      );
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return apiError("Un compte existe déjà avec cette adresse e-mail.", 409);
    }

    const newUser = await prisma.user.create({
      data: {
        email,
        password: hashPassword(password),
        firstName,
        lastName,
        roles,
        ...(roles.includes("CANDIDATE")
          ? {
              candidateProfile: {
                create: {
                  phone: body.phone?.trim() || "",
                  city: body.city?.trim() || "",
                  headline: "",
                  bio: "",
                  skills: [],
                  experienceLevel: "Débutant / Tous niveaux",
                  availability: "Immédiate",
                  mobility: "",
                },
              },
            }
          : {}),
        ...(roles.includes("EMPLOYER")
          ? {
              employerProfile: {
                create: {
                  companyName: body.companyName!.trim(),
                  siret: body.siret?.trim() || "",
                  sector: body.sector?.trim() || "Autre",
                  city: body.city?.trim() || "",
                  description: "",
                  verified: false,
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

    await setSessionCookie(newUser.id);
    return apiCreated({ user: serializeUser(newUser) });
  } catch {
    return apiError("Erreur lors de la création du compte.", 500);
  }
}
