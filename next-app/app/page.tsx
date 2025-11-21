import { getStoreContext } from "@/lib/db";
import { ThemeProvider } from "@/lib/theme-provider";
import { SectionRenderer } from "@/components/sections/SectionRenderer";
import { Header } from "@/components/Header";
import { headers } from "next/headers";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const storeContext = await getStoreContext();

  if (!storeContext) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Store Not Found</h1>
          <p>This store does not exist.</p>
        </div>
      </div>
    );
  }

  const { theme, storeId } = storeContext;
  const sections = theme.pages.home || [];

  // Sort sections by order
  const sortedSections = [...sections].sort((a, b) => (a.order || 0) - (b.order || 0));

  return (
    <ThemeProvider theme={theme}>
      <Header />
      <div className="min-h-screen">
        {sortedSections.map((section) => (
          <SectionRenderer key={section.id} section={section} storeId={storeId} />
        ))}
      </div>
    </ThemeProvider>
  );
}
