import Link from "next/link";
import { cn } from "@/lib/utils";
import type { TagColor } from "@/types/post";

const colorClasses: Record<TagColor, string> = {
  blue: "bg-main hover:bg-[#0f68c0]",
  "light-blue": "bg-[#e6f2fd] text-main hover:bg-[#cee3f6] hover:text-white",
  orange: "bg-[#fa6400] hover:bg-[#fa2000]",
  purple: "bg-[#7530ff] hover:bg-[#6227da]",
  red: "bg-[#ed1c24] hover:bg-[#d21c23]",
  green: "bg-[#00bff3] hover:bg-[#18a9d1]",
  "light-green": "bg-[#8dc63f] hover:bg-[#74ad27]",
  yellow: "bg-[#f3b500] hover:bg-[#d4a10e]",
};

interface TagProps {
  label: string;
  color: TagColor;
  href: string;
  className?: string;
}

export function Tag({ label, color, href, className }: TagProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-block h-7 rounded-[3px] px-[14px] text-[15px] leading-7 text-white transition-colors duration-400",
        colorClasses[color],
        className
      )}
    >
      {label}
    </Link>
  );
}
