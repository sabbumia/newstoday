import Link from "next/link";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";
import { PlayButton } from "./PlayButton";

interface PostListItemProps {
  href: string;
  image: string;
  title: string;
  date?: string;
  white?: boolean;
  playButton?: boolean;
  className?: string;
}

export function PostListItem({ href, image, title, date, white, playButton, className }: PostListItemProps) {
  return (
    <div className={cn("mb-[17px] flex", className)}>
      <div className="relative mr-[13px] shrink-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt={title} className="w-[70px] rounded-[5px]" />
        {playButton && (
          <div className="absolute left-1/2 top-1/2 z-[5] -translate-x-1/2 -translate-y-1/2">
            <PlayButton videoUrl="#" size="small" color="gray" />
          </div>
        )}
      </div>
      <div className="min-w-0 self-center">
        {date && (
          <div className="post-meta-single mb-1">
            <Icon name="fa-clock-o" className={cn("mr-[5px] text-sm", white ? "text-white" : "text-heading")} />
            <span className={cn("text-sm", white ? "text-white" : "text-heading")}>{date}</span>
          </div>
        )}
        <h6 className="mb-0 text-[15px] leading-[1.4]">
          <Link href={href} className={cn(white ? "text-white" : "text-heading", "hover:text-main")}>
            {title}
          </Link>
        </h6>
      </div>
    </div>
  );
}
