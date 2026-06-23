import { cn } from "@/lib/utils";
import { Icon } from "./Icon";

interface PostMetaProps {
  date?: string;
  author?: string;
  className?: string;
  white?: boolean;
}

export function PostMeta({ date, author, className, white }: PostMetaProps) {
  return (
    <div className={cn("post-meta-single", className)}>
      <ul className="m-0 list-none p-0">
        {date && (
          <li
            className={cn(
              "mx-[6px] inline-block text-sm first:ml-0 last:mr-0",
              white ? "text-white" : "text-heading"
            )}
          >
            <Icon name="fa-clock-o" className="mr-[5px]" />
            {date}
          </li>
        )}
        {author && (
          <li
            className={cn(
              "mx-[6px] inline-block text-sm first:ml-0 last:mr-0",
              white ? "text-white" : "text-heading"
            )}
          >
            <Icon name="fa-user" className="mr-[5px]" />
            {author}
          </li>
        )}
      </ul>
    </div>
  );
}
