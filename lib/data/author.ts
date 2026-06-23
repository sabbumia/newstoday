import type { PostSummary, PostTag } from "@/types/post";

export const authorProfile = {
  image: "/img/author/4.png",
  name: "Nadia M. Case",
  website: "www.website.com",
  bio: "No one rejects, dislikes, or avoids pleasure itself, because it is pleasure, but because those who do not know how to pursue pleasure rationally encounter consequences that aextremely painful. Nor again is there anyone who loves",
};

const articleExcerpt =
  "Lorem ipsum dolor sit amet, Lorem ipsum dolor sit amet, consectetur adipisicing elit Lorem ipsum dolor sit coLorem ipsum dolor sit amet, consectetur adipisicing elit eiusmod tempor";

export interface AuthorArticle {
  id: string;
  href: string;
  image: string;
  tag: PostTag;
  title: string;
  author: string;
  date: string;
  excerpt: string;
}

export const articlesByAuthor: AuthorArticle[] = [
  {
    id: "art-1",
    href: "/blog-details",
    image: "/img/post/41.png",
    tag: { label: "Movies", color: "blue", href: "/cat-tech" },
    title: "Here’s our take on the latest technology ",
    author: "IJM NH",
    date: "june 25,2020",
    excerpt: articleExcerpt,
  },
  {
    id: "art-2",
    href: "/blog-details",
    image: "/img/post/42.png",
    tag: { label: "LifeStyle", color: "green", href: "/cat-lifestyle" },
    title: "Here’s our take on the latest technology ",
    author: "IJM NH",
    date: "june 25,2020",
    excerpt: articleExcerpt,
  },
  {
    id: "art-3",
    href: "/blog-details",
    image: "/img/post/43.png",
    tag: { label: "Sports", color: "red", href: "/cat-sports" },
    title: "Here’s our take on the latest technology ",
    author: "IJM NH",
    date: "june 25,2020",
    excerpt: articleExcerpt,
  },
];

export const articlesByAuthor2: AuthorArticle[] = [
  {
    id: "art-4",
    href: "/blog-details",
    image: "/img/post/41.png",
    tag: { label: "Movies", color: "blue", href: "/cat-tech" },
    title: "Here’s our take on the latest technology ",
    author: "IJM NH",
    date: "june 25,2020",
    excerpt: articleExcerpt,
  },
  {
    id: "art-5",
    href: "/blog-details",
    image: "/img/post/42.png",
    tag: { label: "LifeStyle", color: "green", href: "/cat-lifestyle" },
    title: "Here’s our take on the latest technology ",
    author: "IJM NH",
    date: "june 25,2020",
    excerpt: articleExcerpt,
  },
  {
    id: "art-6",
    href: "/blog-details",
    image: "/img/post/44.png",
    tag: { label: "Food", color: "red", href: "/cat-food" },
    title: "Here’s our take on the latest technology ",
    author: "IJM NH",
    date: "june 25,2020",
    excerpt: articleExcerpt,
  },
];

export const adImage = "/img/add/2.png";

export const gridPosts: PostSummary[] = [
  {
    id: "grid-1",
    href: "#",
    image: "/img/post/19.png",
    date: "08.22.2020",
    author: "08.22.2020",
    title: "Lifting Weights Makes Your Nervous",
    tag: { label: "Tech", color: "red", href: "#" },
  },
  {
    id: "grid-2",
    href: "#",
    image: "/img/post/20.png",
    date: "08.22.2020",
    author: "08.22.2020",
    title: "New, Remote Weight-Loss Method ",
    tag: { label: "Tech", color: "blue", href: "#" },
  },
  {
    id: "grid-3",
    href: "#",
    image: "/img/post/21.png",
    date: "08.22.2020",
    author: "08.22.2020",
    title: "Social Connection Boosts Fitness App ",
    tag: { label: "Tech", color: "light-green", href: "#" },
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
