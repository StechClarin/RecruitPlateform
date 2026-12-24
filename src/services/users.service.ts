import { serializeUser } from "@/lib/db";
import { prisma } from "@/lib/prisma";
import { PublicUser } from "@/lib/types";

export async function getAllUsersForAdmin(): Promise<PublicUser[]> {
  const users = await prisma.user.findMany({
    include: {
      candidateProfile: true,
      employerProfile: true,
    },
    orderBy: { createdAt: "desc" },
  });
  return users.map(serializeUser);
}

export async function getPlatformCounters() {
  const [employerCount, candidateCount] = await Promise.all([
    prisma.user.count({ where: { roles: { has: "EMPLOYER" } } }),
    prisma.user.count({ where: { roles: { has: "CANDIDATE" } } }),
  ]);
  return { employerCount, candidateCount };
}

