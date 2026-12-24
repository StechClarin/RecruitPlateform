import { getCurrentUser } from "@/lib/auth";
import { apiCreated, apiError, apiOk, requireRole } from "@/lib/http";
import { ContractType } from "@/lib/types";
import { isValidContractType } from "@/lib/validators";
import {
  createJobOffer,
  getAllJobsForAdmin,
  getEmployerJobs,
  getPublishedJobs,
} from "@/services/jobs.service";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const scope = searchParams.get("scope") || "public";
  const current = await getCurrentUser();

  if (scope === "employer") {
    if (!current || !current.roles.includes("EMPLOYER")) {
      return apiError("Accès refusé.", 403);
    }
    return apiOk({ jobs: await getEmployerJobs(current.id) });
  }

  if (scope === "admin") {
    if (!current || !current.roles.includes("ADMIN")) {
      return apiError("Accès refusé.", 403);
    }
    return apiOk({ jobs: await getAllJobsForAdmin() });
  }

  return apiOk({ jobs: await getPublishedJobs() });
}

export async function POST(request: Request) {
  const auth = await requireRole(
    ["EMPLOYER", "ADMIN"],
    "Seuls les employeurs et l'administrateur peuvent créer des offres."
  );
  if (auth.errorResponse) return auth.errorResponse;

  try {
    const body = (await request.json()) as {
      title?: string;
      companyName?: string;
      contractType?: ContractType;
      sector?: string;
      location?: string;
      salary?: string;
      workSchedule?: string;
      description?: string;
      requirements?: string;
      noDiplomaRequired?: boolean;
      urgent?: boolean;
      submitNow?: boolean;
    };

    if (
      !body.title?.trim() ||
      !isValidContractType(body.contractType) ||
      !body.sector?.trim() ||
      !body.location?.trim() ||
      !body.description?.trim()
    ) {
      return apiError(
        "Veuillez remplir tous les champs obligatoires de l'annonce.",
        400
      );
    }

    const job = await createJobOffer(auth.user, {
      ...body,
      title: body.title,
      contractType: body.contractType,
      sector: body.sector,
      location: body.location,
      description: body.description,
    });

    return apiCreated({ job });
  } catch {
    return apiError("Erreur lors de la création de l'annonce.", 500);
  }
}
