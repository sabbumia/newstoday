import Link from "next/link";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { PlayButton } from "@/components/ui/PlayButton";

export interface SingleBlogPostData {
  id: string;
  href: string;
  title: string;
  author: string;
  date: string;
  comments: string;
  excerpt?: string;
  image?: string;
  videoUrl?: string;
  /** "image" = thumb + details (default); "bg" = full bleed bg-image, no excerpt/cta; "bordered" = bordered box, no image, no excerpt/cta */
  variant?: "image" | "bg" | "bordered";
}

export function SingleBlogPost({
  href,
  title,
  author,
  date,
  comments,
  excerpt,
  image,
  videoUrl,
  variant = "image",
}: SingleBlogPostData) {
  const Meta = (
    <div className="mb-[10px] text-lg text-[#696969]">
      <span className="mr-[25px] inline-block">
        <Icon name="fa-user" className="mr-[7px] text-main" />
        {author}
      </span>
      <span className="mr-[25px] inline-block">
        <Icon name="fa-calendar" className="mr-[7px] text-main" />
        {date}
      </span>
      <span className="mr-[25px] inline-block">
        <Icon name="fa-comments" className="mr-[7px] text-main" />
        Comments ({comments})
      </span>
    </div>
  );

  if (variant === "bg") {
    return (
      <div
        className="mb-[55px] rounded-[5px] bg-cover bg-center px-[25px] py-[36px] pl-[50px]"
        style={{ backgroundImage: image ? `url(${image})` : undefined }}
      >
        <div>
          {Meta}
          <h3 className="text-[34px] font-medium leading-[1.3] text-white hover:text-[#27debf]">
            <Link href={href}>{title}</Link>
          </h3>
        </div>
      </div>
    );
  }

  if (variant === "bordered") {
    return (
      <div className="mb-[55px] border-2 border-[#eeeeee] px-[40px] py-[7px] pb-[15px] pl-[50px]">
        <div>
          {Meta}
          <h3 className="text-[34px] font-semibold leading-[1.3] text-heading hover:text-main">
            <Link href={href}>{title}</Link>
          </h3>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-[55px]">
      <div className="relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt={title} className="w-full" />
        {videoUrl && (
          <div className="absolute left-1/2 top-1/2 z-[1] -translate-x-1/2 -translate-y-1/2">
            <PlayButton videoUrl={videoUrl} size="large" color="yellow" />
          </div>
        )}
      </div>
      <div className="my-[35px]">
        {Meta}
        <h3 className="text-[34px] font-semibold leading-[1.3] text-heading hover:text-main">
          <Link href={href}>{title}</Link>
        </h3>
        {excerpt && <p className="mt-[21px] text-[15px] text-[#696969]">{excerpt}</p>}
        <Link
          href={href}
          className={cn(
            "relative mt-[22px] inline-block h-11 overflow-hidden rounded bg-main px-[17px] text-[15px] leading-[44px] text-white hover:bg-[#283f62]"
          )}
        >
          Learn More
        </Link>
      </div>
    </div>
  );
}
