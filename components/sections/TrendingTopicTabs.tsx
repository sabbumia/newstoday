"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { PostCard } from "@/components/ui/PostCard";
import type { PostSummary } from "@/types/post";

interface TrendingTopicTabsProps {
  tabs: { label: string; posts: PostSummary[] }[];
}

export function TrendingTopicTabs({ tabs }: TrendingTopicTabsProps) {
  const [active, setActive] = useState(0);
  const current = tabs[active];

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#b3b3b3] pb-4">
        <h6 className="mb-0 text-[20px] text-heading">Trending News</h6>
        <ul className="m-0 flex list-none flex-wrap gap-6 p-0">
          {tabs.map((tab, i) => (
            <li key={tab.label}>
              <button
                type="button"
                onClick={() => setActive(i)}
                className={cn(
                  "text-sm font-medium uppercase tracking-wide",
                  i === active ? "text-main" : "text-heading hover:text-main"
                )}
              >
                {tab.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-wrap -mx-[15px]">
        {current?.posts.map((post) => (
          <div className="w-full px-[15px] sm:w-1/2 lg:w-1/4" key={post.id}>
            <PostCard
              variant="plain"
              href={post.href}
              image={post.image}
              title={post.title}
              date={post.date}
              author={post.author}
              tag={post.tag}
              excerpt={post.excerpt}
              metaPosition="above"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
