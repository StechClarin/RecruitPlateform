import { serializePromo } from "@/lib/db";
import { prisma } from "@/lib/prisma";
import { EmployerPromo } from "@/lib/types";

export async function getAllPromos(): Promise<EmployerPromo[]> {
  const promos = await prisma.employerPromo.findMany({
    orderBy: { createdAt: "desc" },
  });
  return promos.map(serializePromo);
}

export async function getActivePromos(): Promise<EmployerPromo[]> {
  const promos = await prisma.employerPromo.findMany({
    where: { active: true },
    orderBy: { createdAt: "desc" },
  });
  return promos.map(serializePromo);
}

