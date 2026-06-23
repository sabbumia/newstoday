"use client";

import { useScrollState } from "@/hooks/useScrollState";
import { Icon } from "@/components/ui/Icon";

export function BackToTop() {
  const { showBackToTop } = useScrollState();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      className={
        "back-to-top fixed bottom-[30px] right-[30px] z-[99] h-12 w-12 cursor-pointer rounded text-base text-white shadow-none transition-all duration-400 hover:shadow-[0px_3px_7px_0px_rgba(254,242,46,0.35)] " +
        (showBackToTop ? "flex" : "hidden") +
        " items-center justify-center bg-main"
      }
    >
      <Icon name="fa-angle-up" />
    </button>
  );
}
