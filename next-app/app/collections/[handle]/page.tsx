import { getStoreContext } from "@/lib/db";
import { ThemeProvider } from "@/lib/theme-provider";
import { SectionRenderer } from "@/components/sections/SectionRenderer";
import { prisma } from "@/lib/db/prisma";
import { Header } from "@/components/Header";
import { headers } from "next/headers";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

interface CollectionPageProps {
  params: Promise<{ handle: string }>;
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { handle } = await params;
  const storeContext = await getStoreContext();

  if (!storeContext) {
    notFound();
  }

  const { theme, storeId } = storeContext;

  // Verify collection exists
  let collection;
  
  // Use mock data if enabled
  if (!process.env.DATABASE_URL || process.env.NODE_ENV === "development") {
    const { MOCK_COLLECTIONS } = await import("@/lib/db/mock-data");
    collection = MOCK_COLLECTIONS.find((c) => c.handle === handle && c.storeId === storeId);
  } else {
    collection = await prisma.collection.findFirst({
      where: {
        storeId,
        handle,
        published: true,
      },
    });
  }

  if (!collection) {
    notFound();
  }

  const sections = theme.pages.collection || [];
  const sortedSections = [...sections].sort((a, b) => (a.order || 0) - (b.order || 0));

  return (
    <ThemeProvider theme={theme}>
      <Header />
      <div className="min-h-screen">
        <div className="py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl font-bold mb-4">{collection.title}</h1>
            {collection.description && (
              <p className="text-lg text-gray-600 mb-8">{collection.description}</p>
            )}
          </div>
        </div>
        {sortedSections.map((section) => (
          <SectionRenderer key={section.id} section={section} storeId={storeId} />
        ))}
      </div>
    </ThemeProvider>
  );
}
