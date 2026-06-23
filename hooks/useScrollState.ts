"use client";

import { useEffect, useState } from "react";

export function useScrollState() {
  const [isSticky, setIsSticky] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      setIsSticky(scrollTop >= 445);
      setShowBackToTop(scrollTop > 1000);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return { isSticky, showBackToTop };
}
