import { DynamicSection } from "./DynamicSection";
import type { PageSection } from "@/types/theme";

interface SectionRendererProps {
  section: PageSection;
  storeId: string;
}

// Server component wrapper that handles async sections
export async function SectionRenderer({ section, storeId }: SectionRendererProps) {
  // For sections that need server-side data fetching, we handle them here
  if (section.type === "featured_collection" || section.type === "product_grid") {
    // These are handled as server components directly
    const { FeaturedCollectionSection } = await import("./FeaturedCollectionSection");
    const { ProductGridSection } = await import("./ProductGridSection");
    
    if (section.type === "featured_collection") {
      return <FeaturedCollectionSection section={section} storeId={storeId} />;
    }
    if (section.type === "product_grid") {
      return <ProductGridSection section={section} storeId={storeId} />;
    }
  }

  // For client components, use DynamicSection
  return <DynamicSection section={section} storeId={storeId} />;
}

