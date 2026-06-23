import Link from "next/link";
import { cn } from "@/lib/utils";
import type { PostTag } from "@/types/post";
import { Tag } from "./Tag";
import { Icon } from "./Icon";
import { PlayButton } from "./PlayButton";

type Variant = "plain" | "white" | "overlay" | "overlay-bg" | "box";

interface PostCardProps {
  variant?: Variant;
  href: string;
  image: string;
  title: string;
  excerpt?: string;
  date?: string;
  author?: string;
  tag?: PostTag;
  thumbTag?: PostTag;
  thumbDate?: string;
  metaPosition?: "above" | "below";
  playButton?: { videoUrl: string; size?: "large" | "medium" | "small"; color?: "yellow" | "gray" };
  cta?: { label: string; href: string };
  className?: string;
}

function MetaRow({
  date,
  author,
  tag,
  white,
  className,
}: {
  date?: string;
  author?: string;
  tag?: PostTag;
  white?: boolean;
  className?: string;
}) {
  if (!date && !author && !tag) return null;
  return (
    <div className={cn("post-meta-single flex flex-wrap items-center gap-3", className)}>
      {tag && <Tag {...tag} />}
      {date && (
        <p className={cn("m-0 text-sm", white ? "text-white" : "text-heading")}>
          <Icon name="fa-clock-o" className="mr-[5px]" />
          {date}
        </p>
      )}
      {author && (
        <p className={cn("m-0 text-sm", white ? "text-white" : "text-heading")}>
          <Icon name="fa-user" className="mr-[5px]" />
          {author}
        </p>
      )}
    </div>
  );
}

export function PostCard({
  variant = "plain",
  href,
  image,
  title,
  excerpt,
  date,
  author,
  tag,
  thumbTag,
  thumbDate,
  metaPosition = "below",
  playButton,
  cta,
  className,
}: PostCardProps) {
  const isOverlay = variant === "overlay" || variant === "overlay-bg";
  const isBox = variant === "box";

  return (
    <div
      className={cn(
        "group relative mb-[30px] transition-shadow duration-400",
        isBox && "overflow-hidden rounded-[5px] bg-[#fafafa] hover:shadow-[0px_3px_10px_0px_rgba(0,0,0,0.09)]",
        className
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden",
          isOverlay || isBox ? "mb-0 rounded-none" : "mb-[27px] rounded-[5px]"
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={title}
          className="w-full scale-[1.01] transition-transform duration-700 group-hover:scale-[1.06]"
        />

        {isOverlay && (
          <>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-[70%] rounded-[5px] bg-[linear-gradient(to_top,rgba(32,22,84,0.6)_52%,rgba(0,0,100,0))] transition-opacity duration-400" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-[75%] rounded-[5px] bg-[linear-gradient(to_top,rgba(32,22,84,0.38)_52%,rgba(0,0,100,0))] opacity-0 transition-opacity duration-400 group-hover:opacity-100" />
          </>
        )}

        {thumbTag && <Tag {...thumbTag} className="absolute left-[17px] top-[19px] z-[3]" />}

        {thumbDate && (
          <p className="absolute bottom-[19px] left-[17px] z-[3] m-0 inline-block h-10 rounded-[40px] bg-white px-[22px] leading-[41px] text-heading">
            <Icon name="fa-clock-o" className="mr-[5px]" />
            {thumbDate}
          </p>
        )}

        {playButton && (
          <div className="absolute left-1/2 top-1/2 z-[5] -translate-x-1/2 -translate-y-1/2">
            <PlayButton videoUrl={playButton.videoUrl} size={playButton.size} color={playButton.color} />
          </div>
        )}

        {isOverlay && (
          <div
            className={cn(
              "absolute inset-x-0 bottom-0 z-[4]",
              variant === "overlay-bg"
                ? "m-[15px] rounded-lg bg-white/90 p-[18px]"
                : "p-[18px_20px]"
            )}
          >
            <MetaRow date={date} author={author} tag={tag} white={variant === "overlay"} className="mb-2" />
            <h6 className="mb-0 text-[18px] leading-[1.338]">
              <Link
                href={href}
                className={cn(variant === "overlay" ? "text-white hover:text-[#ffbe00]" : "text-heading hover:text-main")}
              >
                {title}
              </Link>
            </h6>
          </div>
        )}
      </div>

      {!isOverlay && (
        <div className={cn("details", isBox && "p-[25px]")}>
          {metaPosition === "above" && (
            <MetaRow date={date} author={author} tag={tag} white={variant === "white"} className="mb-3" />
          )}
          <h6 className="mb-0 text-[18px] leading-[1.338]">
            <Link
              href={href}
              className={cn(variant === "white" ? "text-white hover:text-main" : "text-heading hover:text-main")}
            >
              {title}
            </Link>
          </h6>
          {excerpt && (
            <p className={cn("mb-0 mt-4", variant === "white" ? "text-white" : "text-paragraph")}>{excerpt}</p>
          )}
          {metaPosition === "below" && (date || author || tag) && (
            <MetaRow date={date} author={author} tag={tag} white={variant === "white"} className="mt-3" />
          )}
          {cta && (
            <Link
              href={cta.href}
              className="relative mt-4 inline-block h-11 overflow-hidden rounded bg-main px-[17px] text-[15px] leading-[44px] text-white hover:bg-[#283f62]"
            >
              {cta.label}
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
