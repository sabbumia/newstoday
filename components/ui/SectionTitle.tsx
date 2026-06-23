import { cn } from "@/lib/utils";

interface SectionTitleProps {
  title: string;
  white?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export function SectionTitle({ title, white, className, children }: SectionTitleProps) {
  return (
    <div className={cn("relative pb-[34px]", className)}>
      <h6 className={cn("mb-0 inline-block text-[20px]", white ? "text-white" : "text-[#201654]")}>
        {title}
      </h6>
      {children}
    </div>
  );
}
