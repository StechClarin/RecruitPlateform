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
    <div className="bg-[#F4F6FB] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8 rounded-2xl bg-gradient-to-br from-[#090F36] via-[#111C59] to-[#1E3A8A] text-white p-6 sm:p-8 shadow-[0_16px_36px_-12px_rgba(9,15,54,0.35)]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center rounded-full bg-white/10 border border-white/20 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-blue-200">
                Catalogue des opportunités
              </span>
              <h1 className="text-3xl font-extrabold text-white mt-2">
                Toutes les offres d&apos;emploi
              </h1>
              <p className="mt-2 text-sm text-blue-100/90 max-w-2xl">
                Toutes les annonces affichées ici ont été vérifiées et publiées
                par notre équipe d&apos;insertion professionnelle.
              </p>
            </div>
            <div className="shrink-0">
              <span className="inline-flex items-center rounded-xl bg-white/15 border border-white/20 px-4 py-2 text-sm font-bold text-white">
                {publishedJobs.length} offres publiées
              </span>
            </div>
          </div>
        </div>

        <OffersCatalog
          initialJobs={publishedJobs}
          initialQuery={params.q || ""}
          initialLocation={params.location || ""}
          initialContract={params.contract || ""}
          pageSize={12}
        />
      </div>
    </div>
  );
}
