import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/ui/Icon";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { PostCard } from "@/components/ui/PostCard";
import { PostListItem } from "@/components/ui/PostListItem";
import { Carousel } from "@/components/ui/Carousel";
import { NewsletterForm } from "@/components/ui/NewsletterForm";
import { VideoTabsSection } from "@/components/sections/VideoTabsSection";
import { TrendingTopicTabs } from "@/components/sections/TrendingTopicTabs";
import {
  fetchHeadlinesAsPosts,
  fetchEverythingAsPosts,
  fetchTopHeadlines,
  fetchEverything,
  mapArticleToPostSummary,
  FALLBACK_IMAGE,
} from "@/lib/newsapi";
import type { PostTag } from "@/types/post";

// ─── Static data that is not news-related ─────────────────────────────────────

const joinUsSocial = [
  { brand: "facebook", label: "Like", count: "12,300" },
  { brand: "twitter", label: "Followers", count: "12,600" },
  { brand: "youtube", label: "Subscribers", count: "1,300" },
  { brand: "instagram", label: "Followers", count: "52,400" },
  { brand: "google-plus", label: "Subscribers", count: "19,101" },
] as const;

const VIDEO_URL = "https://www.youtube.com/watch?v=cReIHnePBT0";

const videoTabs = [
  { id: "v1", title: "Scientists Discover the Switch That Makes Human", href: "/blog-details", image: "/img/post/23.png", date: "Featured", tag: { label: "Tech", color: "blue", href: "/cat-tech" } as PostTag, videoUrl: VIDEO_URL },
  { id: "v2", title: "Here's our take on the latest technology trends", href: "/blog-details", image: "/img/video/01.png", date: "Featured", tag: { label: "Tech", color: "blue", href: "/cat-tech" } as PostTag, videoUrl: VIDEO_URL },
  { id: "v3", title: "The gear and game plan you need to stay connected", href: "/blog-details", image: "/img/post/23.png", date: "Featured", tag: { label: "Tech", color: "blue", href: "/cat-tech" } as PostTag, videoUrl: VIDEO_URL },
  { id: "v4", title: "Google Doodle celebrates modernist sculptor", href: "/blog-details", image: "/img/video/1.png", date: "Featured", tag: { label: "Tech", color: "blue", href: "/cat-tech" } as PostTag, videoUrl: VIDEO_URL },
];

const videoTabThumbs = [
  "/img/post/list/9.png",
  "/img/post/list/10.png",
  "/img/post/list/11.png",
  "/img/post/list/12.png",
];

const videoFeaturePost = {
  id: "video-feature",
  title: "Scientists Discover the Switch That Makes Human",
  href: "/blog-details",
  image: "/img/video/7.png",
  date: "Featured",
  tag: { label: "Tech", color: "blue", href: "/cat-tech" } as PostTag,
  videoUrl: VIDEO_URL,
};

const socialBrandClasses: Record<string, string> = {
  facebook: "bg-[#3b5998]",
  twitter: "bg-[#55acee]",
  youtube: "bg-[#d42428]",
  instagram: "bg-[#6c27b3]",
  "google-plus": "bg-[#dc4e41]",
};

// ─── Tags ──────────────────────────────────────────────────────────────────────

const TAG_TECH: PostTag      = { label: "Tech",          color: "blue",        href: "/cat-tech"      };
const TAG_GENERAL: PostTag   = { label: "General",       color: "orange",      href: "/blog"          };
const TAG_ENTERTAIN: PostTag = { label: "Entertainment", color: "purple",      href: "/blog"          };
const TAG_BUSINESS: PostTag  = { label: "Business",      color: "light-green", href: "/blog"          };
const TAG_SPORTS: PostTag    = { label: "Sports",        color: "red",         href: "/cat-sports"    };
const TAG_SCIENCE: PostTag   = { label: "Science",       color: "green",       href: "/blog"          };
const TAG_FASHION: PostTag   = { label: "Fashion",       color: "blue",        href: "/cat-fashion"   };
const TAG_HEALTH: PostTag    = { label: "Health",        color: "light-blue",  href: "/cat-lifestyle" };

// ─── Metadata ─────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: "NewsToday — Live News Portal",
  description: "Stay up to date with the latest breaking news across technology, sports, entertainment, business, fashion, health, and more.",
};

// ─── Page (async Server Component) ───────────────────────────────────────────

export default async function HomePage() {
  // Fetch everything in parallel to minimise total latency
  const [
    generalArticles,      // banner hero + side (5 articles)
    trendingArticles,     // trending news carousel (3)
    latestArticles,       // latest news list carousel (5)
    entertainArticles,    // what's new (2) + sky fashion (1)
    businessArticles,     // sky column 2 & 3 (4)
    sportsArticles,       // sky trending (5)
    midGridArticles,      // mid-grid posts (8)
    scienceArticles,      // automobile section (4)
    entertainTabArticles, // trending topic — entertainment tab (4)
    businessTabArticles,  // trending topic — business tab (4)
    fashionTabArticles,   // trending topic — fashion tab (4)
    techTabArticles,      // trending topic — tech tab (4)
    healthTabArticles,    // trending topic — health/lifestyle tab (4)
  ] = await Promise.all([
    fetchTopHeadlines("general",       5),
    fetchTopHeadlines("technology",    3),
    fetchTopHeadlines("general",       5),
    fetchTopHeadlines("entertainment", 3),
    fetchTopHeadlines("business",      4),
    fetchTopHeadlines("sports",        5),
    fetchTopHeadlines("technology",    8),
    fetchTopHeadlines("science",       4),
    fetchTopHeadlines("entertainment", 4),
    fetchTopHeadlines("business",      4),
    fetchEverything("fashion",         4),
    fetchTopHeadlines("technology",    4),
    fetchTopHeadlines("health",        4),
  ]);

  // ── Banner ─────────────────────────────────────────────────────────────────
  const bannerHeroArticle  = generalArticles[0];
  const bannerSideArticles = generalArticles.slice(1, 5);

  const bannerHero = bannerHeroArticle
    ? {
        image:   bannerHeroArticle.urlToImage ?? FALLBACK_IMAGE,
        tag:     TAG_GENERAL,
        date:    new Date(bannerHeroArticle.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
        title:   bannerHeroArticle.title,
        excerpt: bannerHeroArticle.description ?? "",
        href:    bannerHeroArticle.url,
      }
    : null;

  const bannerSide = bannerSideArticles.map((a, i) => mapArticleToPostSummary(a, i, TAG_TECH));

  // ── Trending carousel ──────────────────────────────────────────────────────
  const trendingPosts  = trendingArticles.map((a, i) => mapArticleToPostSummary(a, i, TAG_TECH));
  const trendingSlides = trendingPosts.length > 0 ? [trendingPosts] : [];

  // ── Latest news list ───────────────────────────────────────────────────────
  const latestPosts  = latestArticles.map((a, i) => mapArticleToPostSummary(a, i));
  const latestSlides = latestPosts.length > 0 ? [latestPosts] : [];

  // ── What's new carousel ────────────────────────────────────────────────────
  const whatsNewSlides = entertainArticles.slice(0, 2).map((a, i) =>
    mapArticleToPostSummary(a, i, TAG_ENTERTAIN)
  );

  // ── Sky section ────────────────────────────────────────────────────────────
  const skyFashionPost  = entertainArticles[2]
    ? mapArticleToPostSummary(entertainArticles[2], 0, TAG_FASHION)
    : null;
  const skyColumn2      = businessArticles.slice(0, 2).map((a, i) => mapArticleToPostSummary(a, i, TAG_BUSINESS));
  const skyColumn3      = businessArticles.slice(2, 4).map((a, i) => mapArticleToPostSummary(a, i, TAG_BUSINESS));
  const skyTrendingPosts = sportsArticles.map((a, i) => mapArticleToPostSummary(a, i, TAG_SPORTS));
  const skyTrendingSlides = skyTrendingPosts.length > 0 ? [skyTrendingPosts] : [];

  // ── Mid-grid ───────────────────────────────────────────────────────────────
  const midGridTags: PostTag[] = [
    { label: "Tech",    color: "purple",      href: "/cat-tech"   },
    { label: "Tech",    color: "green",       href: "/cat-tech"   },
    { label: "Tech",    color: "red",         href: "/cat-tech"   },
    { label: "Tech",    color: "purple",      href: "/cat-tech"   },
    { label: "Tech",    color: "red",         href: "/cat-tech"   },
    { label: "Tech",    color: "blue",        href: "/cat-tech"   },
    { label: "Tech",    color: "light-green", href: "/cat-tech"   },
    { label: "Tech",    color: "blue",        href: "/cat-tech"   },
  ];
  const midGridPosts = midGridArticles.map((a, i) =>
    mapArticleToPostSummary(a, i, midGridTags[i] ?? TAG_TECH)
  );

  // ── Automobile / Science section ───────────────────────────────────────────
  const automobilePosts  = scienceArticles.map((a, i) => mapArticleToPostSummary(a, i, TAG_SCIENCE));
  const automobileSlides = automobilePosts.length > 0 ? [automobilePosts] : [];

  // ── Trending topic tabs ────────────────────────────────────────────────────
  const trendingTopicTabs = [
    { label: "Entertainment", posts: entertainTabArticles.map((a, i) => mapArticleToPostSummary(a, i, TAG_ENTERTAIN)) },
    { label: "Business",      posts: businessTabArticles.map((a, i)  => mapArticleToPostSummary(a, i, TAG_BUSINESS))  },
    { label: "Fashion",       posts: fashionTabArticles.map((a, i)   => mapArticleToPostSummary(a, i, TAG_FASHION))   },
    { label: "Tech",          posts: techTabArticles.map((a, i)      => mapArticleToPostSummary(a, i, TAG_TECH))      },
    { label: "Health",        posts: healthTabArticles.map((a, i)    => mapArticleToPostSummary(a, i, TAG_HEALTH))    },
  ];

  // ────────────────────────────────────────────────────────────────────────────

  return (
    <>
      {/* Banner */}
      <div className="bg-dark">
        <div className="pt-5">
          <div className="container">
            {bannerHero && (
              <div className="flex flex-wrap items-center -mx-[15px]">
                <div className="w-full px-[15px] lg:w-1/2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={bannerHero.image} alt={bannerHero.title} />
                </div>
                <div className="mt-4 w-full self-center px-[15px] lg:mt-0 lg:w-1/2">
                  <div className="post-meta-single flex items-center gap-3">
                    <Link
                      href={bannerHero.href}
                      className="inline-block h-7 rounded-[3px] bg-main px-[14px] text-[15px] leading-7 text-white hover:bg-[#0f68c0]"
                    >
                      {bannerHero.tag.label}
                    </Link>
                    <span className="text-sm text-white/80">
                      <Icon name="fa-clock-o" className="mr-[5px]" />
                      {bannerHero.date}
                    </span>
                  </div>
                  <h2 className="mt-4 text-white">{bannerHero.title}</h2>
                  <p className="text-white/70">{bannerHero.excerpt}</p>
                  <Link
                    href={bannerHero.href}
                    className="relative inline-block overflow-hidden rounded bg-[#283f62] px-6 py-3 text-white"
                  >
                    Read More
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="container">
          <div className="flex flex-wrap -mx-[15px]">
            {bannerSide.map((post) => (
              <div className="w-1/2 px-[15px] lg:w-1/4" key={post.id}>
                <PostCard
                  variant="white"
                  href={post.href}
                  image={post.image}
                  title={post.title}
                  date={post.date}
                  thumbTag={post.tag}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trending / Latest / What's new / Join with us */}
      <div className="pt-[75px] pb-[50px]">
        <div className="container">
          <div className="flex flex-wrap -mx-[15px]">
            <div className="w-full px-[15px] md:w-1/2 lg:w-1/4">
              <SectionTitle title="Trending News" />
              <Carousel>
                {trendingSlides.map((slide, i) => (
                  <div key={i}>
                    {slide.map((post) => (
                      <PostCard
                        key={post.id}
                        variant="overlay"
                        href={post.href}
                        image={post.image}
                        title={post.title}
                        date={post.date}
                      />
                    ))}
                  </div>
                ))}
              </Carousel>
            </div>

            <div className="w-full px-[15px] md:w-1/2 lg:w-1/4">
              <SectionTitle title="Latest News" />
              <Carousel>
                {latestSlides.map((slide, i) => (
                  <div key={i}>
                    {slide.map((post) => (
                      <PostListItem key={post.id} href={post.href} image={post.image} title={post.title} date={post.date} />
                    ))}
                  </div>
                ))}
              </Carousel>
            </div>

            <div className="w-full px-[15px] md:w-1/2 lg:w-1/4">
              <SectionTitle title="What's new" />
              <Carousel>
                {whatsNewSlides.map((post) => (
                  <PostCard
                    key={post.id}
                    variant="plain"
                    href={post.href}
                    image={post.image}
                    title={post.title}
                    date={post.date}
                    tag={post.tag}
                    excerpt={post.excerpt}
                    metaPosition="above"
                  />
                ))}
              </Carousel>
            </div>

            <div className="w-full px-[15px] md:w-1/2 lg:w-1/4">
              <SectionTitle title="Join With Us" />
              <ul className="m-0 mb-4 list-none p-0">
                {joinUsSocial.map((s) => (
                  <li key={s.brand} className="mb-[5px] border-b border-[#ebebeb] pb-[5px] last:mb-0 last:border-0 last:pb-0">
                    <Link href="#" className="flex items-center text-[14px]">
                      <span
                        className={`mr-3 inline-block h-10 w-10 rounded-full text-center leading-10 text-white ${socialBrandClasses[s.brand]}`}
                      >
                        <Icon name={`fa-${s.brand === "google-plus" ? "google" : s.brand === "youtube" ? "youtube-play" : s.brand}`} />
                      </span>
                      <span className="text-heading">{s.count}</span>
                      <span className="ml-1 text-heading">{s.label}</span>
                      <Icon name="fa-plus" className="ml-auto text-[#3b5998]" />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="add-area">
                <Link href="/blog-details">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {/* <img className="w-full" src="/img/add/6.png" alt="advertisement" /> */}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sky section */}
      <div className="bg-sky pt-[80px] pb-[50px]">
        <div className="container">
          <div className="flex flex-wrap -mx-[15px]">
            <div className="w-full px-[15px] sm:w-1/2 lg:w-1/4">
              {skyFashionPost && (
                <PostCard
                  variant="overlay-bg"
                  href={skyFashionPost.href}
                  image={skyFashionPost.image}
                  title={skyFashionPost.title}
                  date={skyFashionPost.date}
                  tag={skyFashionPost.tag}
                />
              )}
            </div>
            <div className="w-full px-[15px] sm:w-1/2 lg:w-1/4">
              {skyColumn2.map((post) => (
                <PostCard key={post.id} variant="plain" href={post.href} image={post.image} title={post.title} thumbDate={post.date} />
              ))}
            </div>
            <div className="w-full px-[15px] sm:w-1/2 lg:w-1/4">
              {skyColumn3.map((post) => (
                <PostCard key={post.id} variant="plain" href={post.href} image={post.image} title={post.title} thumbDate={post.date} />
              ))}
            </div>
            <div className="w-full px-[15px] sm:w-1/2 lg:w-1/4">
              <div className="rounded-[5px] bg-white p-[33px_23px_23px] shadow-[0px_6px_47px_3px_rgba(37,37,37,0.05)]">
                <SectionTitle title="Trending News" />
                <Carousel>
                  {skyTrendingSlides.map((slide, i) => (
                    <div key={i}>
                      {slide.map((post) => (
                        <PostListItem key={post.id} href={post.href} image={post.image} title={post.title} date={post.date} />
                      ))}
                    </div>
                  ))}
                </Carousel>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mid grid */}
      <div className="pt-[80px] pb-[50px]">
        <div className="container">
          <div className="flex flex-wrap -mx-[15px]">
            {midGridPosts.map((post) => (
              <div className="w-1/2 px-[15px] lg:w-1/4" key={post.id}>
                <PostCard
                  variant="overlay"
                  href={post.href}
                  image={post.image}
                  title={post.title}
                  date={post.date}
                  thumbTag={post.tag}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Video area */}
      <div className="bg-dark pt-[80px] pb-[150px]">
        <div className="container">
          <VideoTabsSection videos={videoTabs} thumbs={videoTabThumbs} />
        </div>
      </div>

      {/* Ad banner */}
      <div className="bg-sky -mt-[100px]">
        <div className="container">
          <Link href="#">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {/* <img src="/img/add/2.png" alt="advertisement" /> */}
          </Link>
        </div>
      </div>

      {/* Video feature + Automobile news + Newsletter */}
      <div className="bg-sky pt-[80px] pb-[60px]">
        <div className="container">
          <div className="flex flex-wrap -mx-[15px]">
            <div className="order-3 w-full px-[15px] lg:order-2 lg:w-1/2">
              <PostCard
                variant="overlay"
                href={videoFeaturePost.href}
                image={videoFeaturePost.image}
                title={videoFeaturePost.title}
                date={videoFeaturePost.date}
                tag={videoFeaturePost.tag}
                playButton={{ videoUrl: videoFeaturePost.videoUrl, size: "large", color: "yellow" }}
              />
            </div>
            <div className="order-1 w-full px-[15px] lg:w-1/4">
              <SectionTitle title="Automobile News" />
              <Carousel>
                {automobileSlides.map((slide, i) => (
                  <div key={i}>
                    {slide.map((post) => (
                      <PostListItem key={post.id} href={post.href} image={post.image} title={post.title} date={post.date} />
                    ))}
                  </div>
                ))}
              </Carousel>
            </div>
            <div className="order-2 w-full px-[15px] lg:order-3 lg:w-1/4">
              <NewsletterForm />
            </div>
          </div>
        </div>
      </div>

      {/* Trending topic tabs */}
      <div className="pt-[75px] pb-[50px]">
        <div className="container">
          <TrendingTopicTabs tabs={trendingTopicTabs} />
        </div>
      </div>
    </>
  );
}
