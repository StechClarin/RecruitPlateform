export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/**
 * Préfixe un chemin relatif avec `NEXT_PUBLIC_BASE_PATH` (ex: `/captalent`)
 * pour les appels `fetch` et les balises `<img>` lorsque l'application
 * est servie sous un sous-chemin (ex: http://72.60.2.96/captalent).
 */
export function withBasePath(path: string): string {
  if (!BASE_PATH || !path.startsWith("/") || path.startsWith("//")) {
    return path;
  }
  if (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`)) {
    return path;
  }
  return `${BASE_PATH}${path}`;
}

