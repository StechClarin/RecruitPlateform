import { connection } from "next/server";
import { OffersCatalog } from "@/components/OffersCatalog";
import { recordSiteVisit, serializeJob } from "@/lib/db";
import { prisma } from "@/lib/prisma";

export const instant = false;

interface OffresPageProps {
  searchParams: Promise<{
    q?: string;
    location?: string;
    contract?: string;
  }>;
}

export default async function OffresPage({ searchParams }: OffresPageProps) {
  await connection();
  await recordSiteVisit();
  const params = await searchParams;

  const jobsRaw = await prisma.jobOffer.findMany({
    where: { status: "PUBLISHED" },
    orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
  });
  const publishedJobs = jobsRaw.map(serializeJob);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-wider text-[#D97706]">
          Catalogue des opportunités
        </span>
        <h1 className="text-3xl font-extrabold text-[#B45309] mt-1">
          Toutes les offres d&apos;emploi
        </h1>
        <p className="mt-2 text-sm text-slate-600 max-w-2xl">
          Toutes les annonces affichées ici ont été vérifiées et publiées par
          notre équipe d&apos;insertion professionnelle.
        </p>
      </div>

      <OffersCatalog
        initialJobs={publishedJobs}
        initialQuery={params.q || ""}
        initialLocation={params.location || ""}
        initialContract={params.contract || ""}
        pageSize={12}
      />
    </div>
  );
}
