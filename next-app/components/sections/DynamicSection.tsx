"use client";

import type { PageSection } from "@/types/theme";
import { HeroSection } from "./HeroSection";
import { ImageBannerSection } from "./ImageBannerSection";
import { RichTextSection } from "./RichTextSection";
import { CarouselSection } from "./CarouselSection";
import { NewsletterSection } from "./NewsletterSection";
import { ImageWithTextSection } from "./ImageWithTextSection";
import { CollageSection } from "./CollageSection";
import { CountdownTimerSection } from "./CountdownTimerSection";

interface DynamicSectionProps {
  section: PageSection;
  storeId: string;
}

export function DynamicSection({ section, storeId }: DynamicSectionProps) {
  const components: Record<string, React.ComponentType<any>> = {
    hero: HeroSection,
    image_banner: ImageBannerSection,
    rich_text: RichTextSection,
    carousel: CarouselSection,
    newsletter: NewsletterSection,
    image_with_text: ImageWithTextSection,
    collage: CollageSection,
    countdown_timer: CountdownTimerSection,
  };

  const Component = components[section.type];

  if (!Component) {
    console.warn(`Unknown section type: ${section.type}`);
    return null;
  }

  return <Component section={section} storeId={storeId} />;
}

