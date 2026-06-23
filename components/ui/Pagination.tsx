import { cn } from "@/lib/utils";
import { Icon } from "./Icon";

interface PaginationProps {
  pageCount: number;
  current?: number;
  className?: string;
}

export function Pagination({ pageCount, current = 1, className }: PaginationProps) {
  const pages = Array.from({ length: pageCount }, (_, i) => i + 1);

  return (
    <ul className={cn("m-0 inline-flex text-center", className)}>
      <li className="mx-[5px] first:ml-0">
        <a
          href="#"
          className="flex h-[50px] w-[50px] items-center justify-center rounded border-2 border-[#e3e3e3] text-heading hover:border-main hover:bg-main hover:text-white"
        >
          <Icon name="fa-angle-left" />
        </a>
      </li>
      {pages.map((page) => (
        <li key={page} className="mx-[5px]">
          <a
            href="#"
            className={cn(
              "flex h-[50px] w-[50px] items-center justify-center rounded border-2 text-heading hover:border-main hover:bg-main hover:text-white",
              page === current ? "border-main bg-main text-white" : "border-[#e3e3e3]"
            )}
          >
            {page}
          </a>
        </li>
      ))}
      <li className="mx-[5px] last:mr-0">
        <a
          href="#"
          className="flex h-[50px] w-[50px] items-center justify-center rounded border-2 border-[#e3e3e3] text-heading hover:border-main hover:bg-main hover:text-white"
        >
          <Icon name="fa-angle-right" />
        </a>
      </li>
    </ul>
  );
}
