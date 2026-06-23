import type { PostSummary, PostTag } from "@/types/post";
import type { CommentData } from "@/components/sections/CommentList";

const TECH: PostTag = { label: "Tech", color: "blue", href: "/cat-tech" };

export const heroPost = {
  href: "#",
  image: "/img/blog/4.png",
  title: "Uttarakhand’s Hemkund Sahib yatra to start from",
  date: "08.22.2020",
  author: "R. Lambert",
  tag: TECH,
  videoUrl: "https://www.youtube.com/embed/Wimkqo8gDZ0",
};

export const articleIntroParagraph =
  "Lorem ipsum dolor sit amet elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut unde omnis iste natus error sit voluptatem, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione sequi nesciunt Neque por quisquam est";

export const blockquoteText =
  "Lorem ipsum dolor sit amet elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud ullamco laboris nisi ut aliquip ex ea commodo. Duis aute irure dolor in in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non";

export const bodyParagraph =
  "No one rejects, dislikes, or avoids pleasure itself, because it is pleasure, but because those who do not know how to pursue pleasure rationally encounter consequences that are extremely painful. Nor again is there anyone who loves or pursues or desires to obtain pain of itself, because it is pain, but because occasionally circumstances occur in which toil and pain can procure him some great pleasure.";

export const secondHeading = "Expression in New Human Rights Policy";

export const inlineImages = ["/img/blog/5.png", "/img/blog/6.png"];

export const adImage = "/img/add/2.png";

export const videoSectionImage = "/img/blog/7.png";
export const videoSectionUrl = "https://www.youtube.com/embed/Wimkqo8gDZ0";

export const postTags = ["News,", "Blog,", "Magazine"];

export const authorBio = {
  name: "Nathan George",
  avatar: "/img/author/1.png",
  bio: "No one rejects, dislikes, or avoids pleasure itself, because it is pleasure, but because those who do not know how to pursue pleasure rationally encounter consequences that aextremely painful. Nor again is there anyone who loves",
};

export const relatedPosts: PostSummary[] = [
  {
    id: "related-1",
    title: "Lifting Weights Makes Your Nervous",
    href: "#",
    image: "/img/post/19.png",
    date: "08.22.2020",
    author: "08.22.2020",
    tag: { label: "Tech", color: "red", href: "/cat-tech" },
  },
  {
    id: "related-2",
    title: "New, Remote Weight-Loss Method ",
    href: "#",
    image: "/img/post/20.png",
    date: "08.22.2020",
    author: "08.22.2020",
    tag: { label: "Tech", color: "blue", href: "/cat-tech" },
  },
  {
    id: "related-3",
    title: "Social Connection Boosts Fitness App ",
    href: "#",
    image: "/img/post/21.png",
    date: "08.22.2020",
    author: "08.22.2020",
    tag: { label: "Tech", color: "light-green", href: "/cat-tech" },
  },
];

export const comments: CommentData[] = [
  {
    id: "comment-1",
    avatar: "/img/author/2.png",
    name: "John F. Medina",
    date: "25 July 2020",
    text: "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pawas born and I will give you a complete account",
  },
  {
    id: "comment-2",
    avatar: "/img/author/3.png",
    name: "Jeffrey T. Kelly",
    date: "25 July 2020",
    text: "Again is there anyone who loves or pursues or desires to obtain paiits ecause it is pain, but because occasionally circumstances occur in which",
    nested: true,
  },
  {
    id: "comment-3",
    avatar: "/img/author/2.png",
    name: "Richard B. Zellmer",
    date: "25 July 2020",
    text: "Harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime",
  },
];

export const sidebarCategories = [9, 10, 11, 12, 13, 14, 15, 16].map((n) => ({
  image: `/img/category/${n}.png`,
  tag: { label: "Tech", color: "blue" as const, href: "/cat-tech" },
}));

export const sidebarAdImage = "/img/add/3.png";

const trendingGroup: PostSummary[] = [
  { id: "t1", title: "The FAA will test drone ", href: "#", image: "/img/post/5.png", date: "December 26, 2018" },
  { id: "t2", title: "Flight schedule and quarantine", href: "#", image: "/img/post/6.png", date: "December 26, 2018" },
  { id: "t3", title: "Indore bags cleanest city", href: "#", image: "/img/post/7.png", date: "December 26, 2018" },
];
export const sidebarTrendingSlides: PostSummary[][] = [trendingGroup, trendingGroup];

const recentPosts: PostSummary[] = [
  { id: "rec1", title: "Himachal Pradesh rules in order to allow tourists ", href: "#", image: "/img/post/list/1.png", date: "08.22.2020" },
  { id: "rec2", title: "Online registration, booking for Vaishno Devi ", href: "#", image: "/img/post/list/2.png", date: "08.22.2020" },
  { id: "rec3", title: "Detecting technologies in airports this year", href: "#", image: "/img/post/list/3.png", date: "08.22.2020" },
];
const popularPosts: PostSummary[] = [
  { id: "pop1", title: "Online registration, booking for Vaishno Devi ", href: "#", image: "/img/post/list/2.png", date: "08.22.2020" },
  { id: "pop2", title: "Detecting technologies in airports this year", href: "#", image: "/img/post/list/3.png", date: "08.22.2020" },
  { id: "pop3", title: "Detecting technologies in airports this year", href: "#", image: "/img/post/list/3.png", date: "08.22.2020" },
];
const commentPosts: PostSummary[] = [
  { id: "com1", title: "Online registration, booking for Vaishno Devi ", href: "#", image: "/img/post/list/2.png", date: "08.22.2020" },
  { id: "com2", title: "Online registration, booking for Vaishno Devi ", href: "#", image: "/img/post/list/2.png", date: "08.22.2020" },
  { id: "com3", title: "Detecting technologies in airports this year", href: "#", image: "/img/post/list/3.png", date: "08.22.2020" },
];

export const sidebarTabs = [
  { label: "Recent", posts: recentPosts },
  { label: "Populer", posts: popularPosts },
  { label: "Comment", posts: commentPosts },
];
