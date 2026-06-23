import Link from "next/link";
import { Carousel } from "@/components/ui/Carousel";
import { PostCard } from "@/components/ui/PostCard";
import { TabbedPostList } from "@/components/ui/TabbedPostList";
import { NewsletterForm } from "@/components/ui/NewsletterForm";
import { socialLinks } from "@/lib/data/nav";
import { Icon } from "@/components/ui/Icon";
import type { PostSummary, PostTag } from "@/types/post";

interface CategoryThumb {
  image: string;
  tag: PostTag;
}

interface BlogSidebarProps {
  categories: CategoryThumb[];
  adImage: string;
  trendingSlides: PostSummary[][];
  tabs: { label: string; posts: PostSummary[] }[];
  className?: string;
}

export function BlogSidebar({ categories, adImage, trendingSlides, tabs, className }: BlogSidebarProps) {
  return (
    <div className={className}>
      <div className="widget">
        <h6 className="widget-title mb-4">Category</h6>
        <div className="-mx-[7px] flex flex-wrap">
          {categories.map((cat, i) => (
            <div className="w-1/2 px-[7px]" key={i}>
              <div className="relative mb-[15px] overflow-hidden rounded-[5px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={cat.image} alt={cat.tag.label} className="w-full" />
                <div className="absolute inset-0 rounded-[5px] bg-black/50" />
                <Link
                  href={cat.tag.href}
                  className="absolute left-1/2 top-1/2 z-[4] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-[30px] bg-main px-[25px] py-2 text-sm text-white hover:bg-[#0f68c0]"
                >
                  {cat.tag.label}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="widget mt-8">
        <Link href="#">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {/* <img className="w-full" src={adImage} alt="advertisement" /> */}
        </Link>
      </div>

      <div className="widget mt-8">
        <h6 className="widget-title mb-4">Join to Us</h6>
        <ul className="m-0 list-none p-0">
          {socialLinks.map((s) => (
            <li key={s.label} className="mx-[6px] inline-block first:ml-0">
              <Link
                href={s.href}
                aria-label={s.label}
                className={
                  "inline-block h-8 w-8 rounded-full text-center leading-[33px] text-white " +
                  {
                    facebook: "bg-[#3b5998]",
                    twitter: "bg-[#55acee]",
                    youtube: "bg-[#d42428]",
                    instagram: "bg-[#6c27b3]",
                    google: "bg-[#dc4e41]",
                  }[s.brand]
                }
              >
                <Icon name={s.icon} />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="widget mt-8">
        <h6 className="widget-title mb-4">Trending</h6>
        <Carousel>
          {trendingSlides.map((slide, i) => (
            <div key={i}>
              {slide.map((post) => (
                <PostCard key={post.id} variant="overlay" href={post.href} image={post.image} title={post.title} date={post.date} />
              ))}
            </div>
          ))}
        </Carousel>
      </div>

      <div className="widget mt-8">
        <TabbedPostList tabs={tabs} />
      </div>

      <div className="widget mt-8">
        <NewsletterForm variant="blue" />
      </div>
    </div>
  );
}
