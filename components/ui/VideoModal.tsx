"use client";

import { useEffect } from "react";
import { useVideoModal } from "@/hooks/useVideoModal";
import { Icon } from "./Icon";

export function VideoModal() {
  const { videoUrl, close } = useVideoModal();

  useEffect(() => {
    if (!videoUrl) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [videoUrl, close]);

  if (!videoUrl) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-4"
      onClick={close}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative aspect-video w-full max-w-3xl animate-[mfp-zoom_0.3s_ease]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close video"
          className="absolute -top-10 right-0 text-2xl text-white hover:text-main"
        >
          <Icon name="fa-plus" className="rotate-45" />
        </button>
        <iframe
          src={videoUrl}
          title="Video player"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          className="h-full w-full rounded"
        />
      </div>
    </div>
  );
}
