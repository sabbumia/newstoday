import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/PageBanner";
import { BlogSidebar } from "@/components/sections/BlogSidebar";
import { BlogDetailsArticle } from "@/components/sections/BlogDetailsArticle";
import {
  heroPost,
  sidebarAdImage,
  sidebarCategories,
  sidebarTabs,
  sidebarTrendingSlides,
} from "@/lib/data/blog-details";

export const metadata: Metadata = {
  title: `${heroPost.title} - NextPage`,
};

export default function BlogDetails2Page() {
  return (
    <>
      <PageBanner title="Blog Details 2" crumb="Blog Details 2" />

      <div className="pb-[80px]">
        <div className="container">
          <div className="flex flex-wrap -mx-[15px]">
            <div className="w-full px-[15px] pt-[50px] lg:w-3/4">
              <BlogDetailsArticle variant="no-hero" />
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
