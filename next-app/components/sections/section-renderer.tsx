import React from "react";
import type { PageSection } from "@/types/theme";
import { HeroSection } from "./hero-section";
import { ImageBannerSection } from "./image-banner-section";
import { RichTextSection } from "./rich-text-section";
import { FeaturedCollectionSection } from "./featured-collection-section";
import { ProductGridSection } from "./product-grid-section";
import { CarouselSection } from "./carousel-section";
import { NewsletterSection } from "./newsletter-section";
import { ImageWithTextSection } from "./image-with-text-section";
import { CollageSection } from "./collage-section";
import { CountdownTimerSection } from "./countdown-timer-section";

export function renderPageSections(sections: PageSection[]) {
  const sortedSections = [...sections].sort((a, b) => a.order - b.order);

  return (
    <>
      {sortedSections.map((section) => {
        switch (section.type) {
          case "hero":
            return <HeroSection key={section.id} section={section} />;
          case "image_banner":
            return <ImageBannerSection key={section.id} section={section} />;
          case "rich_text":
            return <RichTextSection key={section.id} section={section} />;
          case "featured_collection":
            return <FeaturedCollectionSection key={section.id} section={section} />;
          case "product_grid":
            return <ProductGridSection key={section.id} section={section} />;
          case "carousel":
            return <CarouselSection key={section.id} section={section} />;
          case "newsletter":
            return <NewsletterSection key={section.id} section={section} />;
          case "image_with_text":
            return <ImageWithTextSection key={section.id} section={section} />;
          case "collage":
            return <CollageSection key={section.id} section={section} />;
          case "countdown_timer":
            return <CountdownTimerSection key={section.id} section={section} />;
          default:
            return null;
        }
      })}
    </>
  );
}

