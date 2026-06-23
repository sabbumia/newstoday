"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

interface VideoModalContextValue {
  videoUrl: string | null;
  open: (url: string) => void;
  close: () => void;
}

const VideoModalContext = createContext<VideoModalContextValue | null>(null);

function toEmbedUrl(url: string): string {
  const match = url.match(/(?:v=|youtu\.be\/)([\w-]{11})/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : url;
}

export function VideoModalProvider({ children }: { children: React.ReactNode }) {
  const [videoUrl, setVideoUrl] = useState<string | null>(null);

  const open = useCallback((url: string) => setVideoUrl(toEmbedUrl(url)), []);
  const close = useCallback(() => setVideoUrl(null), []);

  const value = useMemo(() => ({ videoUrl, open, close }), [videoUrl, open, close]);

  return <VideoModalContext.Provider value={value}>{children}</VideoModalContext.Provider>;
}

export function useVideoModal() {
  const ctx = useContext(VideoModalContext);
  if (!ctx) throw new Error("useVideoModal must be used within VideoModalProvider");
  return ctx;
}
