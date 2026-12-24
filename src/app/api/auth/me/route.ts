import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { serializeUser } from "@/lib/db";
import { prisma } from "@/lib/prisma";
import { CandidateProfile, EmployerProfile } from "@/lib/types";

export async function GET() {
  const user = await getCurrentUser();
  return NextResponse.json({ user });
}

export async function PATCH(request: Request) {
  const current = await getCurrentUser();
  if (!current) {
    return NextResponse.json({ error: "Non authentifié." }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      firstName?: string;
      lastName?: string;
      candidateProfile?: Partial<CandidateProfile>;
      employerProfile?: Partial<EmployerProfile>;
    };

    const existing = await prisma.user.findUnique({
      where: { id: current.id },
      include: {
        candidateProfile: true,
        employerProfile: true,
      },
    });

    if (!existing) {
      return NextResponse.json(
        { error: "Utilisateur introuvable." },
        { status: 404 }
      );
    }

    const updated = await prisma.user.update({
      where: { id: current.id },
      data: {
        ...(body.firstName?.trim() ? { firstName: body.firstName.trim() } : {}),
        ...(body.lastName?.trim() ? { lastName: body.lastName.trim() } : {}),
        ...(existing.roles.includes("CANDIDATE") && body.candidateProfile
          ? {
              candidateProfile: {
                upsert: {
                  create: {
                    photoUrl: body.candidateProfile.photoUrl,
                    phone: body.candidateProfile.phone || "",
                    city: body.candidateProfile.city || "",
                    headline: body.candidateProfile.headline || "",
                    targetRoles: body.candidateProfile.targetRoles || [],
                    bio: body.candidateProfile.bio || "",
                    skills: body.candidateProfile.skills || [],
                    languages: body.candidateProfile.languages || [],
                    preferredContracts:
                      body.candidateProfile.preferredContracts || [],
                    experienceLevel:
                      body.candidateProfile.experienceLevel ||
                      "Débutant / Tous niveaux",
                    availability:
                      body.candidateProfile.availability || "Immédiate",
                    mobility: body.candidateProfile.mobility || "",
                    drivingLicense: body.candidateProfile.drivingLicense || "",
                    experiences: (body.candidateProfile.experiences ||
                      []) as unknown as object,
                    educations: (body.candidateProfile.educations ||
                      []) as unknown as object,
                    cvFileName: body.candidateProfile.cvFileName,
                  },
                  update: {
                    ...(body.candidateProfile.photoUrl !== undefined
                      ? { photoUrl: body.candidateProfile.photoUrl }
                      : {}),
                    ...(body.candidateProfile.phone !== undefined
                      ? { phone: body.candidateProfile.phone }
                      : {}),
                    ...(body.candidateProfile.city !== undefined
                      ? { city: body.candidateProfile.city }
                      : {}),
                    ...(body.candidateProfile.headline !== undefined
                      ? { headline: body.candidateProfile.headline }
                      : {}),
                    ...(body.candidateProfile.targetRoles !== undefined
                      ? { targetRoles: body.candidateProfile.targetRoles }
                      : {}),
                    ...(body.candidateProfile.bio !== undefined
                      ? { bio: body.candidateProfile.bio }
                      : {}),
                    ...(body.candidateProfile.skills !== undefined
                      ? { skills: body.candidateProfile.skills }
                      : {}),
                    ...(body.candidateProfile.languages !== undefined
                      ? { languages: body.candidateProfile.languages }
                      : {}),
                    ...(body.candidateProfile.preferredContracts !== undefined
                      ? {
                          preferredContracts:
                            body.candidateProfile.preferredContracts,
                        }
                      : {}),
                    ...(body.candidateProfile.experienceLevel !== undefined
                      ? {
                          experienceLevel:
                            body.candidateProfile.experienceLevel,
                        }
                      : {}),
                    ...(body.candidateProfile.availability !== undefined
                      ? { availability: body.candidateProfile.availability }
                      : {}),
                    ...(body.candidateProfile.mobility !== undefined
                      ? { mobility: body.candidateProfile.mobility }
                      : {}),
                    ...(body.candidateProfile.drivingLicense !== undefined
                      ? {
                          drivingLicense: body.candidateProfile.drivingLicense,
                        }
                      : {}),
                    ...(body.candidateProfile.experiences !== undefined
                      ? {
                          experiences: body.candidateProfile
                            .experiences as unknown as object,
                        }
                      : {}),
                    ...(body.candidateProfile.educations !== undefined
                      ? {
                          educations: body.candidateProfile
                            .educations as unknown as object,
                        }
                      : {}),
                    ...(body.candidateProfile.cvFileName !== undefined
                      ? { cvFileName: body.candidateProfile.cvFileName }
                      : {}),
                  },
                },
              },
            }
          : {}),
        ...(existing.roles.includes("EMPLOYER") && body.employerProfile
          ? {
              employerProfile: {
                upsert: {
                  create: {
                    companyName:
                      body.employerProfile.companyName ||
                      `${existing.firstName} ${existing.lastName}`,
                    siret: body.employerProfile.siret || "",
                    sector: body.employerProfile.sector || "",
                    city: body.employerProfile.city || "",
                    description: body.employerProfile.description || "",
                  },
                  update: {
                    ...(body.employerProfile.companyName !== undefined
                      ? { companyName: body.employerProfile.companyName }
                      : {}),
                    ...(body.employerProfile.siret !== undefined
                      ? { siret: body.employerProfile.siret }
                      : {}),
                    ...(body.employerProfile.sector !== undefined
                      ? { sector: body.employerProfile.sector }
                      : {}),
                    ...(body.employerProfile.city !== undefined
                      ? { city: body.employerProfile.city }
                      : {}),
                    ...(body.employerProfile.description !== undefined
                      ? { description: body.employerProfile.description }
                      : {}),
                  },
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
      { error: "Erreur lors de la mise à jour du profil." },
      { status: 500 }
    );
  }
}
