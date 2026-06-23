"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { PostListItem } from "./PostListItem";
import type { PostSummary } from "@/types/post";

interface TabbedPostListProps {
  tabs: { label: string; posts: PostSummary[] }[];
  className?: string;
}

export function TabbedPostList({ tabs, className }: TabbedPostListProps) {
  const [active, setActive] = useState(0);
  const current = tabs[active];

  return (
    <div className={className}>
      <ul className="mb-4 flex list-none gap-6 border-b border-[#ebebeb] p-0">
        {tabs.map((tab, i) => (
          <li key={tab.label}>
            <button
              type="button"
              onClick={() => setActive(i)}
              className={cn(
                "pb-3 text-sm font-medium uppercase tracking-wide",
                i === active ? "border-b-2 border-main text-main" : "text-heading hover:text-main"
              )}
            >
              {tab.label}
            </button>
          </li>
        ))}
      </ul>
      <div>
        {current?.posts.map((post, i) => (
          <PostListItem
            key={post.id}
            href={post.href}
            image={post.image}
            title={post.title}
            date={post.date}
            className={i === (current?.posts.length ?? 0) - 1 ? "mb-0" : undefined}
          />
        ))}
      </div>
    </div>
  );
}
