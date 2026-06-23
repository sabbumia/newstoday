import type { PostSummary } from "@/types/post";
import type { SingleBlogPostData } from "@/components/sections/SingleBlogPost";

const excerpt =
  "But must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth, the master-builder of human happiness. No one rejects, dislikes, or avoids pleasure itse";

export const blogPosts: SingleBlogPostData[] = [
  {
    id: "blog-1",
    href: "/blog-details",
    image: "/img/blog/1.png",
    title: "Inspired Design Decisions With Herb Typography Can Be As Exciting As Illustration & Photog",
    author: "Nichel Jhon",
    date: "25 Aug 2020",
    comments: "05",
    excerpt,
    variant: "image",
  },
  {
    id: "blog-2",
    href: "/blog-details",
    image: "/img/blog/2.png",
    title: "What Should You Do When A Web Design Trend Becomes Too Popular? Typography",
    author: "Nichel Jhon",
    date: "25 Aug 2020",
    comments: "05",
    excerpt,
    variant: "image",
  },
  {
    id: "blog-3",
    image: "/img/blog/01.png",
    href: "/blog-details",
    title: "Visual Design Language The Building Blocks Of Design Web Design Trend Becomes",
    author: "Nichel Jhon",
    date: "25 Aug 2020",
    comments: "05",
    variant: "bg",
  },
  {
    id: "blog-4",
    href: "/blog-details",
    image: "/img/blog/3.png",
    videoUrl: "https://www.youtube.com/embed/Wimkqo8gDZ0",
    title: "How Increase Mobile Conversions With Category Page DesignTrend Becomes Typography",
    author: "Nichel Jhon",
    date: "25 Aug 2020",
    comments: "05",
    excerpt,
    variant: "image",
  },
  {
    id: "blog-5",
    href: "/blog-details",
    title: "Inspired Design Decisions With Otto Storch When Idea Copy Art And Typography",
    author: "Nichel Jhon",
    date: "25 Aug 2020",
    comments: "05",
    excerpt,
    variant: "bordered",
  },
];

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
