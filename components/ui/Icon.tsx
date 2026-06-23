import { cn } from "@/lib/utils";

interface IconProps {
  name: string;
  className?: string;
}

export function Icon({ name, className }: IconProps) {
  const family = name.startsWith("la-") ? "la" : "fa";
  return <i className={cn(family, name, className)} aria-hidden="true" />;
}
