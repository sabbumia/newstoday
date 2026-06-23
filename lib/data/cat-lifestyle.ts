import type { PostSummary, PostTag } from "@/types/post";

const TECH: PostTag = { label: "Tech", color: "light-blue", href: "/cat-tech" };

const title = "Night-time co recording app predicts asthma.";
const excerpt = "Lorem ipsum dolor sit amet, consectetur adipi elit";

export const gridPostsRow1: PostSummary[] = [1, 2, 3, 4, 5, 6].map((n) => ({
  id: `lifestyle-r1-${n}`,
  title,
  href: n === 1 ? "/blog-details" : "#",
  image: `/img/lifestyle/${n}.png`,
  date: "08.22.2020",
  author: "John R.bert",
  tag: TECH,
  excerpt,
}));

export const gridPostsRow2: PostSummary[] = [7, 8, 9, 3, 4, 5].map((n, i) => ({
  id: `lifestyle-r2-${i}`,
  title,
  href: "#",
  image: `/img/lifestyle/${n}.png`,
  date: "08.22.2020",
  author: "John R.bert",
  tag: TECH,
  excerpt,
}));

export const adImage = "/img/add/2.png";

export const sidebarCategories = [9, 10, 11, 12, 13, 14, 15, 16].map((n) => ({
  image: `/img/category/${n}.png`,
  tag: { label: "Tech", color: "blue" as const, href: "/cat-tech" },
}));

export const sidebarAdImage = "/img/add/3.png";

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
