import { ContractType, UserRole } from "./types";

const VALID_CONTRACTS: ContractType[] = [
  "CDI",
  "CDD",
  "INTERIM",
  "ALTERNANCE",
  "STAGE",
  "CDDI",
];

export function normalizeEmail(email?: string): string {
  return (email ?? "").trim().toLowerCase();
}

export function sanitizeRoles(
  roles?: UserRole[],
  legacyRole?: UserRole
): UserRole[] {
  const raw =
    Array.isArray(roles) && roles.length > 0
      ? roles
      : legacyRole
        ? [legacyRole]
        : (["CANDIDATE"] as UserRole[]);

  const filtered = Array.from(
    new Set(
      raw.filter((r): r is UserRole => r === "CANDIDATE" || r === "EMPLOYER")
    )
  );
  return filtered.length > 0 ? filtered : ["CANDIDATE"];
}

export function isValidContractType(value: unknown): value is ContractType {
  return typeof value === "string" && VALID_CONTRACTS.includes(value as ContractType);
}

