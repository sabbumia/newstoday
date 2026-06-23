"use client";

import { cn } from "@/lib/utils";
import { useVideoModal } from "@/hooks/useVideoModal";
import { Icon } from "./Icon";

const sizeClasses = {
  large: "h-20 w-20 pl-[3px] text-xl",
  medium: "h-[65px] w-[65px] pl-[3px] text-xl opacity-80",
  small: "h-10 w-10 pl-[3px] text-sm",
};

const colorClasses = {
  yellow: "bg-[rgba(255,190,0,0.8)]",
  gray: "bg-black/40",
};

interface PlayButtonProps {
  videoUrl: string;
  size?: keyof typeof sizeClasses;
  color?: keyof typeof colorClasses;
  className?: string;
}

export function PlayButton({ videoUrl, size = "large", color = "yellow", className }: PlayButtonProps) {
  const { open } = useVideoModal();

  return (
    <button
      type="button"
      onClick={() => open(videoUrl)}
      aria-label="Play video"
      className={cn(
        "inline-block rounded-full text-center leading-[1] text-white",
        sizeClasses[size],
        colorClasses[color],
        className
      )}
      style={{ lineHeight: size === "large" ? "80px" : size === "medium" ? "65px" : "40px" }}
    >
      <Icon name="fa-play" />
    </button>
  );
}
