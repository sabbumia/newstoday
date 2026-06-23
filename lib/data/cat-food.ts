import type { PostSummary } from "@/types/post";

export const gridPostsRow1: PostSummary[] = [
  { id: "food-1", title: "A Comparison of the Sony FE 85mm f/1.4 GM and Sigma", href: "/blog-details", image: "/img/food/f10.png", date: "08.22.2020" },
  { id: "food-2", title: "ReZoom outage left some people locked out left some.", href: "/blog-details", image: "/img/food/f11.png", date: "08.22.2020" },
  { id: "food-3", title: "Dinner Drive flaw may fool you into install malware", href: "/blog-details", image: "/img/food/f12.png", date: "08.22.2020" },
  { id: "food-4", title: "TikTok will sue the US over ban flaw may food", href: "/blog-details", image: "/img/food/f13.png", date: "08.22.2020" },
];

export const adImage = "/img/food/add.png";

export const gridPostsRow2: PostSummary[] = [
  { id: "food-5", title: "A Rocket Food will resume launches no sooner than", href: "/blog-details", image: "/img/food/f14.png", date: "08.22.2020" },
  { id: "food-6", title: "A of the Sony FE 85mm f/1.4 GM and Sigma", href: "/blog-details", image: "/img/food/f15.png", date: "08.22.2020" },
  { id: "food-7", title: "Snowflake a Cloud Data Files Warehouse, to Go Public food", href: "/blog-details", image: "/img/food/f16.png", date: "08.22.2020" },
  { id: "food-8", title: "A Comparison of the Sony FE 85mm f/1.4 GM and Sigma", href: "/blog-details", image: "/img/food/f17.png", date: "08.22.2020" },
];

export const sidebarCategories = [9, 10, 11, 12, 13, 14, 15, 16].map((n) => ({
  image: `/img/category/${n}.png`,
  tag: { label: "Tech", color: "blue" as const, href: "/cat-tech" },
}));

export const sidebarAdImage = "/img/food/f24.png";

const trendingGroup: PostSummary[] = [
  { id: "t1", title: "The FAA will test drone ", href: "/blog-details", image: "/img/post/5.png", date: "December 26, 2018" },
  { id: "t2", title: "Flight schedule and quarantine", href: "/blog-details", image: "/img/post/6.png", date: "December 26, 2018" },
  { id: "t3", title: "Indore bags cleanest city", href: "/blog-details", image: "/img/post/7.png", date: "December 26, 2018" },
];
export const sidebarTrendingSlides: PostSummary[][] = [trendingGroup, trendingGroup];

const recentPosts: PostSummary[] = [
  { id: "rec1", title: "Himachal Pradesh rules in order to allow tourists ", href: "/blog-details", image: "/img/post/list/1.png", date: "08.22.2020" },
  { id: "rec2", title: "Online registration, booking for Vaishno Devi ", href: "/blog-details", image: "/img/post/list/2.png", date: "08.22.2020" },
  { id: "rec3", title: "Detecting technologies in airports this year", href: "/blog-details", image: "/img/post/list/3.png", date: "08.22.2020" },
];
const popularPosts: PostSummary[] = [
  { id: "pop1", title: "Online registration, booking for Vaishno Devi ", href: "/blog-details", image: "/img/post/list/2.png", date: "08.22.2020" },
  { id: "pop2", title: "Detecting technologies in airports this year", href: "/blog-details", image: "/img/post/list/3.png", date: "08.22.2020" },
  { id: "pop3", title: "Detecting technologies in airports this year", href: "/blog-details", image: "/img/post/list/3.png", date: "08.22.2020" },
];
const commentPosts: PostSummary[] = [
  { id: "com1", title: "Online registration, booking for Vaishno Devi ", href: "/blog-details", image: "/img/post/list/2.png", date: "08.22.2020" },
  { id: "com2", title: "Online registration, booking for Vaishno Devi ", href: "/blog-details", image: "/img/post/list/2.png", date: "08.22.2020" },
  { id: "com3", title: "Detecting technologies in airports this year", href: "/blog-details", image: "/img/post/list/3.png", date: "08.22.2020" },
];

export const sidebarTabs = [
  { label: "Recent", posts: recentPosts },
  { label: "Populer", posts: popularPosts },
  { label: "Comment", posts: commentPosts },
];
