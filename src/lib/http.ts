import { NextResponse } from "next/server";
import { getCurrentUser } from "./auth";
import { PublicUser, UserRole } from "./types";

export function apiOk<T>(data: T, status = 200): NextResponse {
  return NextResponse.json(data, { status });
}

export function apiCreated<T>(data: T): NextResponse {
  return NextResponse.json(data, { status: 201 });
}

export function apiError(message: string, status = 400): NextResponse {
  return NextResponse.json({ error: message }, { status });
}

type AuthSuccess = { user: PublicUser; errorResponse?: never };
type AuthFailure = { user?: never; errorResponse: NextResponse };

/**
 * Vérifie que la requête provient d'un utilisateur authentifié.
 */
export async function requireAuth(): Promise<AuthSuccess | AuthFailure> {
  const user = await getCurrentUser();
  if (!user) {
    return { errorResponse: apiError("Non authentifié.", 401) };
  }
  return { user };
}

/**
 * Vérifie que l'utilisateur authentifié possède au moins un des rôles autorisés.
 */
export async function requireRole(
  allowedRoles: UserRole[],
  forbiddenMessage = "Accès refusé."
): Promise<AuthSuccess | AuthFailure> {
  const auth = await requireAuth();
  if (auth.errorResponse) return auth;

  const hasAccess = allowedRoles.some((r) => auth.user.roles.includes(r));
  if (!hasAccess) {
    return { errorResponse: apiError(forbiddenMessage, 403) };
  }
  return auth;
}

