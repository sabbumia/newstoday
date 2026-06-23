"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";

interface CarouselProps {
  children: React.ReactNode[];
  loop?: boolean;
  showNav?: boolean;
  className?: string;
}

export function Carousel({ children, loop = true, showNav = true, className }: CarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop, align: "start" });
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => {
      setCanScrollPrev(emblaApi.canScrollPrev());
      setCanScrollNext(emblaApi.canScrollNext());
    };
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi]);

  return (
    <div className={cn("relative", className)}>
      {showNav && (
        <div className="absolute -top-[63px] right-[-4px] inline-block">
          <button
            type="button"
            aria-label="Previous slide"
            onClick={scrollPrev}
            disabled={!loop && !canScrollPrev}
            className="ml-[21px] border-0 bg-transparent p-0 text-xl text-main disabled:opacity-30"
          >
            <Icon name="la-angle-left" />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            onClick={scrollNext}
            disabled={!loop && !canScrollNext}
            className="ml-[21px] border-0 bg-transparent p-0 text-xl text-main disabled:opacity-30"
          >
            <Icon name="la-angle-right" />
          </button>
        </div>
      )}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {children.map((child, i) => (
            <div className="min-w-0 flex-[0_0_100%]" key={i}>
              {child}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
