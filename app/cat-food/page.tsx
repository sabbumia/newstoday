import Link from "next/link";
import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/PageBanner";
import { PostCard } from "@/components/ui/PostCard";
import { Pagination } from "@/components/ui/Pagination";
import { BlogSidebar } from "@/components/sections/BlogSidebar";
import {
  fetchEverything,
  fetchTopHeadlines,
  mapArticleToPostSummary,
} from "@/lib/newsapi";
import type { PostTag } from "@/types/post";

export const metadata: Metadata = {
  title: "Food - NextPage",
  description: "Explore the latest food news, recipes, restaurant reviews, and culinary trends.",
};

const sidebarCategories = [9, 10, 11, 12, 13, 14, 15, 16].map((n) => ({
  image: `/img/category/${n}.png`,
  tag: { label: "Food", color: "blue" as const, href: "/cat-food" },
}));

const TAG_FOOD: PostTag   = { label: "Food",   color: "orange",     href: "/cat-food" };
const TAG_HEALTH: PostTag = { label: "Health",  color: "light-blue", href: "/cat-lifestyle" };

export default async function CatFoodPage() {
  const [mainArticles, trendingArticles, sidebarArticles] = await Promise.all([
    fetchEverything("food",         8),
    fetchTopHeadlines("health",     3),
    fetchTopHeadlines("general",    9),
  ]);

  // Food page uses 4-column layout (md:w-1/2) — show 4 per row
  const gridPostsRow1 = mainArticles.slice(0, 4).map((a, i) => mapArticleToPostSummary(a, i, TAG_FOOD));
  const gridPostsRow2 = mainArticles.slice(4, 8).map((a, i) => mapArticleToPostSummary(a, i, TAG_FOOD));

  const trendingPosts  = trendingArticles.map((a, i) => mapArticleToPostSummary(a, i, TAG_HEALTH));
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
      <PageBanner title="Food" crumb="Food" />

      <div className="pb-[80px]">
        <div className="container">
          <div className="flex flex-wrap -mx-[15px]">
            <div className="w-full px-[15px] pt-[50px] lg:w-3/4">
              <div className="flex flex-wrap -mx-[15px]">
                {gridPostsRow1.map((post) => (
                  <div className="w-full px-[15px] md:w-1/2" key={post.id}>
                    <PostCard
                      variant="plain"
                      href={post.href}
                      image={post.image}
                      title={post.title}
                      date={post.date}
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
                  <div className="w-full px-[15px] md:w-1/2" key={post.id}>
                    <PostCard
                      variant="plain"
                      href={post.href}
                      image={post.image}
                      title={post.title}
                      date={post.date}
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
