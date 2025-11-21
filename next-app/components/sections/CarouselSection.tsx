"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import type { PageSection } from "@/types/theme";
import { DynamicBlock } from "./DynamicBlock";

interface CarouselSectionProps {
  section: PageSection;
  storeId: string;
}

export function CarouselSection({ section, storeId }: CarouselSectionProps) {
  const { title, autoplay, speed, loop } = section.settings;
  const blocks = section.blocks || [];

  if (blocks.length === 0) return null;

  return (
    <div className="w-full py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {title && (
          <h2 className="text-3xl font-bold mb-8 text-center">{title as string}</h2>
        )}
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          navigation
          pagination={{ clickable: true }}
          autoplay={autoplay ? { delay: speed || 3000 } : false}
          loop={loop || false}
        >
          {blocks.map((block) => (
            <SwiperSlide key={block.id}>
              <DynamicBlock block={block} storeId={storeId} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

