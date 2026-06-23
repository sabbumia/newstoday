import { cn } from "@/lib/utils";

type Variant = "yellow" | "blue" | "black";

const variantClasses: Record<Variant, string> = {
  yellow: "bg-yellow",
  blue: "bg-main",
  black: "bg-dark",
};

const textClasses: Record<Variant, string> = {
  yellow: "text-heading",
  blue: "text-white",
  black: "text-white",
};

const inputClasses: Record<Variant, string> = {
  yellow: "bg-white text-heading",
  blue: "bg-transparent text-white placeholder:text-white/70 border border-white/30",
  black: "bg-transparent text-white placeholder:text-white/70 border border-white/30",
};

const buttonClasses: Record<Variant, string> = {
  yellow: "bg-main hover:bg-[#283f62] text-white",
  blue: "bg-white text-heading hover:bg-[#283f62] hover:text-white",
  black: "bg-white text-heading hover:bg-main hover:text-white",
};

interface NewsletterFormProps {
  variant?: Variant;
  className?: string;
}

export function NewsletterForm({ variant = "yellow", className }: NewsletterFormProps) {
  return (
    <form className={cn("rounded p-8 text-center", variantClasses[variant], className)}>
      <h5 className={cn("mb-2", textClasses[variant])}>Newsletter</h5>
      <p className={textClasses[variant]}>Stay Updated on all that&apos;s new add noteworthy</p>
      <div className="mb-3 mt-4">
        <input
          type="text"
          placeholder="Enter Your Name"
          className={cn("h-12 w-full rounded px-4 outline-none", inputClasses[variant])}
        />
      </div>
      <div className="mb-4">
        <input
          type="text"
          placeholder="Enter Your Email"
          className={cn("h-12 w-full rounded px-4 outline-none", inputClasses[variant])}
        />
      </div>
      <button
        type="submit"
        className={cn(
          "relative w-full overflow-hidden rounded px-6 py-3 transition-colors duration-400",
          buttonClasses[variant]
        )}
      >
        Subscribe Now
      </button>
    </form>
  );
}
