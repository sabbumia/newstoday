import type { PostSummary, PostTag, VideoPostSummary } from "@/types/post";

const TECH: PostTag = { label: "Tech", color: "blue", href: "/cat-tech" };
const FOOD: PostTag = { label: "Food", color: "orange", href: "/cat-food" };
const FASHION: PostTag = { label: "fashion", color: "blue", href: "/cat-fashion" };
const VIDEO_URL = "https://www.youtube.com/watch?v=cReIHnePBT0";

export const bannerHero = {
  image: "/img/banner/1.png",
  tag: TECH,
  date: "08.22.2020",
  title: "ReZoom outage left some people locked out.",
  excerpt:
    "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  href: "/blog-details",
};

export const bannerSide: PostSummary[] = [
  { id: "b1", title: "The FAA will test drone detecting technologies in airports this year", href: "/blog-details", image: "/img/post/1.png", date: "08.22.2020", tag: TECH },
  { id: "b2", title: "Rocket Lab will resume launches no sooner than August 27th", href: "/blog-details", image: "/img/post/2.png", date: "08.22.2020", tag: FOOD },
  { id: "b3", title: "Google Drive flaw may attackers fool you into install malware", href: "/blog-details", image: "/img/post/3.png", date: "08.22.2020", tag: TECH },
  { id: "b4", title: "TikTok will sue the US over threatened ban", href: "/blog-details", image: "/img/post/4.png", date: "08.22.2020", tag: FOOD },
];

const trendingGroup: PostSummary[] = [
  { id: "t1", title: "The FAA will test drone ", href: "/blog-details", image: "/img/post/5.png", date: "December 26, 2018" },
  { id: "t2", title: "Flight schedule and quarantine", href: "/blog-details", image: "/img/post/6.png", date: "December 26, 2018" },
  { id: "t3", title: "Indore bags cleanest city", href: "/blog-details", image: "/img/post/7.png", date: "December 26, 2018" },
];
export const trendingSlides: PostSummary[][] = [trendingGroup, trendingGroup];

const latestGroup: PostSummary[] = [
  { id: "l1", title: "Himachal Pradesh rules in order to allow tourists ", href: "/blog-details", image: "/img/post/list/1.png", date: "08.22.2020" },
  { id: "l2", title: "Online registration, booking for Vaishno Devi ", href: "/blog-details", image: "/img/post/list/2.png", date: "08.22.2020" },
  { id: "l3", title: "Detecting technologies in airports this year", href: "/blog-details", image: "/img/post/list/3.png", date: "08.22.2020" },
  { id: "l4", title: "The FAA will drone detect-ing in airports this year", href: "/blog-details", image: "/img/post/list/4.png", date: "08.22.2020" },
  { id: "l5", title: "Thailand makes it mand-atory for tourists to stay", href: "/blog-details", image: "/img/post/list/5.png", date: "08.22.2020" },
];
export const latestSlides: PostSummary[][] = [latestGroup, latestGroup];

const whatsNewExcerpt =
  "Lorem ipsum dolor sit amet, consectetur adipi sicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ";
export const whatsNewSlides: PostSummary[] = [
  { id: "w1", title: "Uttarakhand’s Hemkund Sahib yatra to start from September 4", href: "/blog-details", image: "/img/post/8.png", date: "08.22.2020", tag: TECH, excerpt: whatsNewExcerpt },
  { id: "w2", title: "Uttarakhand’s Hemkund Sahib yatra to start from September 4", href: "/blog-details", image: "/img/post/8.png", date: "08.22.2020", tag: TECH, excerpt: whatsNewExcerpt },
];

export const joinUsSocial = [
  { brand: "facebook", label: "Like", count: "12,300" },
  { brand: "twitter", label: "Followers", count: "12,600" },
  { brand: "youtube", label: "Subscribers", count: "1,300" },
  { brand: "instagram", label: "Followers", count: "52,400" },
  { brand: "google-plus", label: "Subscribers", count: "19,101" },
] as const;

export const skyFashionPost: PostSummary = {
  id: "sky-fashion",
  title: "A Comparison of the Sony FE 85mm f/1.4 GM and Sigma",
  href: "/blog-details",
  image: "/img/post/9.png",
  date: "08.22.2020",
  tag: FASHION,
};

export const skyColumn2: PostSummary[] = [
  { id: "sky2-1", title: "Rocket Lab will resume launches no sooner than", href: "/blog-details", image: "/img/post/10.png", date: "08.22.2020" },
  { id: "sky2-2", title: "P2P Exchanges in Africa Pivot: Nigeria and Kenya the", href: "/blog-details", image: "/img/post/11.png", date: "08.22.2020" },
];

export const skyColumn3: PostSummary[] = [
  { id: "sky3-1", title: "Bitmex Restricts Ontario Residents as Mandated by", href: "/blog-details", image: "/img/post/12.png", date: "08.22.2020" },
  { id: "sky3-2", title: "The Bitcoin Network Now 7 Plants Worth of Power", href: "/blog-details", image: "/img/post/13.png", date: "08.22.2020" },
];

const skyTrendingGroup: PostSummary[] = [
  { id: "st1", title: "Important to rate more liquidity", href: "/blog-details", image: "/img/post/list/1.png", date: "08.22.2020" },
  { id: "st2", title: "Sounds like John got the Josh", href: "/blog-details", image: "/img/post/list/2.png", date: "08.22.2020" },
  { id: "st3", title: "Grayscale's and Bitcoin Trusts", href: "/blog-details", image: "/img/post/list/3.png", date: "08.22.2020" },
  { id: "st4", title: "Sounds like John got the Josh", href: "/blog-details", image: "/img/post/list/4.png", date: "08.22.2020" },
  { id: "st5", title: "Grayscale's and Bitcoin Trusts", href: "/blog-details", image: "/img/post/list/5.png", date: "08.22.2020" },
];
export const skyTrendingSlides: PostSummary[][] = [skyTrendingGroup, skyTrendingGroup];

const midGridTags: PostTag[] = [
  { label: "Tech", color: "purple", href: "/cat-tech" },
  { label: "Tech", color: "green", href: "/cat-tech" },
  { label: "Tech", color: "red", href: "/cat-tech" },
  { label: "Tech", color: "purple", href: "/cat-tech" },
  { label: "Tech", color: "red", href: "/cat-tech" },
  { label: "Tech", color: "blue", href: "/cat-tech" },
  { label: "Tech", color: "light-green", href: "/cat-tech" },
  { label: "Tech", color: "blue", href: "/cat-tech" },
];
const midGridTitles = [
  "Why Are the Offspring of Older ",
  "People Who Eat a Late Dinner May",
  "Kids eat more calories in ",
  "The FAA will test drone ",
  "Lifting Weights Makes Your Nervous",
  "New, Remote Weight-Loss Method ",
  "Social Connection Boosts Fitness App ",
  "Internet For Things - New results ",
];
export const midGridPosts: PostSummary[] = midGridTitles.map((title, i) => ({
  id: `mid-${i}`,
  title,
  href: "/blog-details",
  image: `/img/post/${15 + i}.png`,
  date: "08.22.2020",
  tag: midGridTags[i],
}));

export const videoTabs: VideoPostSummary[] = [
  { id: "v1", title: "Scientists Discover the Switch That Makes Human", href: "/blog-details", image: "/img/post/23.png", date: "08.22.2020", tag: TECH, videoUrl: VIDEO_URL },
  { id: "v2", title: "Here’s our take on the latest technology trends that will ", href: "/blog-details", image: "/img/video/01.png", date: "08.22.2020", tag: TECH, videoUrl: VIDEO_URL },
  { id: "v3", title: "The gear and game plan you need to stay connected ", href: "/blog-details", image: "/img/post/23.png", date: "08.22.2020", tag: TECH, videoUrl: VIDEO_URL },
  { id: "v4", title: "Google Doodle celebrates modernist sculptor ", href: "/blog-details", image: "/img/video/1.png", date: "08.22.2020", tag: TECH, videoUrl: VIDEO_URL },
];

export const videoTabThumbs = [
  "/img/post/list/9.png",
  "/img/post/list/10.png",
  "/img/post/list/11.png",
  "/img/post/list/12.png",
];

export const automobileGroup: PostSummary[] = [
  { id: "a1", title: "Himachal Pradesh rules in order to allow tourists ", href: "/blog-details", image: "/img/post/list/1.png", date: "08.22.2020" },
  { id: "a2", title: "Online registration, booking for Vaishno Devi ", href: "/blog-details", image: "/img/post/list/2.png", date: "08.22.2020" },
  { id: "a3", title: "Detecting technologies in airports this year", href: "/blog-details", image: "/img/post/list/3.png", date: "08.22.2020" },
  { id: "a4", title: "The FAA will drone detect-ing in airports this", href: "/blog-details", image: "/img/post/list/4.png", date: "08.22.2020" },
];
export const automobileSlides: PostSummary[][] = [automobileGroup, automobileGroup];

export const videoFeaturePost: VideoPostSummary = {
  id: "video-feature",
  title: "Scientists Discover the Switch That Makes Human",
  href: "/blog-details",
  image: "/img/video/7.png",
  date: "08.22.2020",
  tag: TECH,
  videoUrl: VIDEO_URL,
};

const entertainmentTabs = [
  { id: 19, tag: { label: "Tech", color: "light-green", href: "/cat-tech" } as PostTag, title: "Snowflake a Cloud Data Files Warehouse, to Go Public " },
  { id: 20, tag: { label: "Tech", color: "blue", href: "/cat-tech" } as PostTag, title: "Mirzapur Season 2 Is Coming Soon, Amazon Prime Video" },
  { id: 21, tag: { label: "Tech", color: "light-green", href: "/cat-tech" } as PostTag, title: "Tesla Seeks Approval for Sensor That Could Child" },
  { id: 22, tag: { label: "Tech", color: "blue", href: "/cat-tech" } as PostTag, title: "Nokia C3 With HD+ Display, 3,04 0mAh Battery May " },
];
const trendingExcerpt =
  "Lorem ipsum dolor sit amet, consectetur adipi sicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";

function buildTrendingTabPosts(order: number[]): PostSummary[] {
  return order.map((n, i) => {
    const item = entertainmentTabs[i % entertainmentTabs.length]!;
    return {
      id: `trend-${n}-${i}`,
      title: item.title,
      href: "/blog-details",
      image: `/img/post/${n}.png`,
      date: "08.22.2020",
      author: "John R. Lambert",
      tag: item.tag,
      excerpt: trendingExcerpt,
    };
  });
}

export const trendingTopicTabs = [
  { label: "Entertainment", posts: buildTrendingTabPosts([19, 20, 21, 22]) },
  { label: "Politics", posts: buildTrendingTabPosts([20, 21, 22, 19].map((n) => n)) },
  { label: "Fashion", posts: buildTrendingTabPosts([19, 20, 21, 22]) },
  { label: "Tech", posts: buildTrendingTabPosts([20, 21, 19, 22]) },
  { label: "Shop", posts: buildTrendingTabPosts([20, 21, 19, 22]) },
];
