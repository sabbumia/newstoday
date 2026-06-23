import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/PageBanner";
import { Pagination } from "@/components/ui/Pagination";
import { BlogSidebar } from "@/components/sections/BlogSidebar";
import { SingleBlogPost } from "@/components/sections/SingleBlogPost";
import type { SingleBlogPostData } from "@/components/sections/SingleBlogPost";
import {
  fetchTopHeadlines,
  mapArticleToPostSummary,
} from "@/lib/newsapi";
import type { NewsApiArticle } from "@/lib/newsapi";

export const metadata: Metadata = {
  title: "Blog Left Sidebar - NextPage",
  description: "Browse the latest news and editorial content with a convenient left-sidebar layout.",
};

const sidebarCategories = [9, 10, 11, 12, 13, 14, 15, 16].map((n) => ({
  image: `/img/category/${n}.png`,
  tag: { label: "Tech", color: "blue" as const, href: "/cat-tech" },
}));

const VARIANTS: SingleBlogPostData["variant"][] = ["image", "image", "bg", "image", "bordered"];

function articleToBlogPost(article: NewsApiArticle, index: number): SingleBlogPostData {
  const date = new Date(article.publishedAt).toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
  return {
    id:       `blog-ls-${index}-${encodeURIComponent(article.url).slice(-16)}`,
    href:     article.url,
    title:    article.title || "Untitled",
    author:   article.author ?? article.source.name ?? "Unknown",
    date,
    comments: "0",
    excerpt:  article.description?.replace(/\s*\[\+\d+ chars\]\s*$/, "").trim() ?? undefined,
    image:    article.urlToImage ?? "/img/post/1.png",
    variant:  VARIANTS[index % VARIANTS.length],
  };
}

export default async function BlogLeftSidebarPage() {
  const [mainArticles, trendingArticles, sidebarArticles] = await Promise.all([
    fetchTopHeadlines("entertainment", 5),
    fetchTopHeadlines("sports",        3),
    fetchTopHeadlines("technology",    9),
  ]);

  const blogPosts = mainArticles.map((a, i) => articleToBlogPost(a, i));

  const trendingPosts  = trendingArticles.map((a, i) => mapArticleToPostSummary(a, i));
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
      <PageBanner title="Blog Left Sidebar" crumb="Blog Left Sidebar" />

      <div className="pb-[80px]">
        <div className="container">
          <div className="flex flex-wrap -mx-[15px]">
            <div className="order-2 w-full px-[15px] pt-[50px] lg:order-2 lg:w-3/4">
              {blogPosts.map((post) => (
                <SingleBlogPost key={post.id} {...post} />
              ))}

              <div className="mt-4">
                <Pagination pageCount={4} current={1} />
              </div>
            </div>

            <BlogSidebar
              className="order-1 w-full px-[15px] pt-[50px] lg:order-1 lg:w-1/4"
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
