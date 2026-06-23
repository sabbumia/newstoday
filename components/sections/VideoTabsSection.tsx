"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { PostCard } from "@/components/ui/PostCard";
import type { VideoPostSummary } from "@/types/post";

interface VideoTabsSectionProps {
  videos: VideoPostSummary[];
  thumbs: string[];
}

export function VideoTabsSection({ videos, thumbs }: VideoTabsSectionProps) {
  const [active, setActive] = useState(0);
  const activeVideo = videos[active];

  if (!activeVideo) return null;

  return (
    <div className="flex flex-wrap -mx-[15px]">
      <div className="w-full px-[15px] lg:w-1/2">
        <PostCard
          variant="overlay"
          href={activeVideo.href}
          image={activeVideo.image}
          title={activeVideo.title}
          date={activeVideo.date}
          tag={activeVideo.tag}
          playButton={{ videoUrl: activeVideo.videoUrl, size: "large", color: "yellow" }}
          className="mb-0"
        />
      </div>
      <div className="w-full px-[15px] lg:w-1/2">
        <div className="text-center">
          <ul className="m-0 list-none p-0">
            {videos.map((video, i) => (
              <li key={video.id}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className="block w-full text-left"
                >
                  <div
                    className={cn(
                      "mb-[17px] flex items-center rounded p-3 transition-colors duration-400",
                      i === active ? "bg-white shadow-md" : "bg-transparent"
                    )}
                  >
                    <div className="relative mr-[13px] shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={thumbs[i]} alt={video.title} className="w-[70px] rounded-[5px]" />
                      <div className="absolute left-1/2 top-1/2 z-[5] flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white">
                        <Icon name="fa-play" />
                      </div>
                    </div>
                    <div className="min-w-0 text-left">
                      <div className="post-meta-single mb-1 flex items-center gap-2">
                        <span className="inline-block rounded-[3px] bg-main px-[14px] py-1 text-[13px] text-white">
                          {video.tag?.label}
                        </span>
                        <span className="text-sm text-heading">
                          <Icon name="fa-clock-o" className="mr-[5px]" />
                          {video.date}
                        </span>
                      </div>
                      <h6 className="mt-2 text-[16px] text-heading">{video.title}</h6>
                    </div>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
