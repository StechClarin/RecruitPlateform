import crypto from "node:crypto";

const KEY_LENGTH = 64;

/**
 * Hache un mot de passe avec un sel aléatoire via scrypt.
 * Format stocké : `scrypt:<salt>:<hash>`
 */
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, KEY_LENGTH).toString("hex");
  return `scrypt:${salt}:${derived}`;
}

/**
 * Vérifie un mot de passe en temps constant.
 * Supporte le format hashé `scrypt:<salt>:<hash>` et la compatibilité avec d'anciens comptes de démo.
 */
export function verifyPassword(password: string, stored: string): boolean {
  if (!stored.startsWith("scrypt:")) {
    return password === stored;
  }

  const parts = stored.split(":");
  if (parts.length !== 3) return false;
  const [, salt, originalHex] = parts;

  const derived = crypto.scryptSync(password, salt, KEY_LENGTH);
  const original = Buffer.from(originalHex, "hex");
  if (derived.length !== original.length) return false;

  return crypto.timingSafeEqual(derived, original);
}

