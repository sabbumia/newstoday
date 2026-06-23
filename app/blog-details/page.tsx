import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/PageBanner";
import { BlogSidebar } from "@/components/sections/BlogSidebar";
import { BlogDetailsArticle } from "@/components/sections/BlogDetailsArticle";
import {
  sidebarAdImage,
  sidebarCategories,
  sidebarTabs,
  sidebarTrendingSlides,
} from "@/lib/data/blog-details";
import { heroPost } from "@/lib/data/blog-details";

export const metadata: Metadata = {
  title: `${heroPost.title} - NewsToday - World's Leading News Portal`,
};

export default function BlogDetailsPage() {
  return (
    <>
      <PageBanner title="Blog Details" crumb="Blog Details" />

      <div className="pb-[80px]">
        <div className="container">
          <div className="flex flex-wrap -mx-[15px]">
            <div className="w-full px-[15px] pt-[50px] lg:w-3/4">
              <BlogDetailsArticle variant="hero" />
            </div>

            <BlogSidebar
              className="w-full px-[15px] pt-[50px] lg:w-1/4"
              categories={sidebarCategories}
              adImage={sidebarAdImage}
              trendingSlides={sidebarTrendingSlides}
              tabs={sidebarTabs}
            />
          </div>
        </div>
      </div>
    </>
  );
}
