import Link from "next/link";
import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/PageBanner";
import { PostCard } from "@/components/ui/PostCard";
import { Pagination } from "@/components/ui/Pagination";
import { BlogSidebar } from "@/components/sections/BlogSidebar";
import {
  fetchTopHeadlines,
  mapArticleToPostSummary,
} from "@/lib/newsapi";
import type { PostTag } from "@/types/post";

export const metadata: Metadata = {
  title: "Lifestyle - NextPage",
  description: "Inspiring lifestyle content covering wellness, travel, home, and personal growth.",
};

const sidebarCategories = [9, 10, 11, 12, 13, 14, 15, 16].map((n) => ({
  image: `/img/category/${n}.png`,
  tag: { label: "Lifestyle", color: "blue" as const, href: "/cat-lifestyle" },
}));

const TAG_LIFESTYLE: PostTag = { label: "Lifestyle", color: "light-blue", href: "/cat-lifestyle" };
const TAG_GENERAL: PostTag   = { label: "General",   color: "orange",     href: "/blog"          };

export default async function CatLifestylePage() {
  const [mainArticles, trendingArticles, sidebarArticles] = await Promise.all([
    fetchTopHeadlines("health",   10),
    fetchTopHeadlines("general",   3),
    fetchTopHeadlines("general",   9),
  ]);

  const gridPostsRow1 = mainArticles.slice(0, 5).map((a, i) => mapArticleToPostSummary(a, i, TAG_LIFESTYLE));
  const gridPostsRow2 = mainArticles.slice(5, 10).map((a, i) => mapArticleToPostSummary(a, i, TAG_LIFESTYLE));

  const trendingPosts  = trendingArticles.map((a, i) => mapArticleToPostSummary(a, i, TAG_GENERAL));
  const trendingSlides = trendingPosts.length > 0 ? [trendingPosts] : [];

  const recent  = sidebarArticles.slice(0, 3).map((a, i) => mapArticleToPostSummary(a, i));
  const popular = sidebarArticles.slice(3, 6).map((a, i) => mapArticleToPostSummary(a, i));
  const comment = sidebarArticles.slice(6, 9).map((a, i) => mapArticleToPostSummary(a, i));
  const sidebarTabs = [
    { label: "Recent",  posts: recent  },
    { label: "Popular", posts: popular },
    { label: "Comment", posts: comment },
  ];

  return (
    <>
      <PageBanner title="Lifestyle" crumb="Lifestyle" />

      <div className="pb-[80px]">
        <div className="container">
          <div className="flex flex-wrap -mx-[15px]">
            <div className="w-full px-[15px] pt-[50px] lg:w-3/4">
              <div className="flex flex-wrap -mx-[15px]">
                {gridPostsRow1.map((post) => (
                  <div className="w-full px-[15px] md:w-1/2 lg:w-1/3" key={post.id}>
                    <PostCard
                      variant="box"
                      href={post.href}
                      image={post.image}
                      title={post.title}
                      excerpt={post.excerpt}
                      author={post.author}
                      tag={post.tag}
                      cta={{ label: "Read more", href: post.href }}
                      metaPosition="above"
                    />
                  </div>
                ))}
              </div>

              <div className="mb-4">
                <Link href="#">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {/* <img className="w-full" src="/img/add/2.png" alt="advertisement" /> */}
                </Link>
              </div>

              <div className="flex flex-wrap -mx-[15px]">
                {gridPostsRow2.map((post) => (
                  <div className="w-full px-[15px] md:w-1/2 lg:w-1/3" key={post.id}>
                    <PostCard
                      variant="box"
                      href={post.href}
                      image={post.image}
                      title={post.title}
                      excerpt={post.excerpt}
                      author={post.author}
                      tag={post.tag}
                      cta={{ label: "Read more", href: post.href }}
                      metaPosition="above"
                    />
                  </div>
                ))}
              </div>

              <div className="mt-4 text-center">
                <Pagination pageCount={4} current={1} />
              </div>
            </div>

            <BlogSidebar
              className="w-full px-[15px] pt-[50px] lg:w-1/4"
              categories={sidebarCategories}
              adImage="/img/add/3.png"
              trendingSlides={trendingSlides}
              tabs={sidebarTabs}
            />
          </div>
        </div>
      </div>
    </>
  );
}
