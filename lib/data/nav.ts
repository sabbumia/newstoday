import type { NavItem, SocialLink } from "@/types/post";

export const mainNav: NavItem[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Category",
    href: "#",
    children: [
      { label: "Tech", href: "/cat-tech" },
      { label: "Sports", href: "/cat-sports" },
      { label: "Lifestyle", href: "/cat-lifestyle" },
      { label: "Fashion", href: "/cat-fashion" },
      { label: "Food", href: "/cat-food", badge: "New" },
    ],
  },
  {
    label: "Pages",
    href: "#",
    children: [
      { label: "Upcoming", href: "/error" },
      // { label: "Error", href: "/error" },
      // { label: "Author", href: "/author" },
      // { label: "Blog", href: "/blog" },
      // { label: "Blog Details", href: "/blog-details" },
    ],
  },
  {
    label: "Blog",
    href: "#",
    children: [
      { label: "Blog", href: "/blog" },
      { label: "Blog Left Sidebar", href: "/blog-left-sidebar" },
      { label: "Blog Details", href: "/blog-details" },
      { label: "Blog Details 2", href: "/blog-details-2" },
    ],
  },
];

export const topbarLinks = [
  { label: "Author", href: "#" },
  { label: "Advertisment", href: "#" },
  { label: "Member", href: "#" },
  { label: "Sitemap", href: "#" },
];

export const socialLinks: SocialLink[] = [
  { label: "Facebook", href: "#", icon: "fa-facebook", brand: "facebook" },
  { label: "Twitter", href: "#", icon: "fa-twitter", brand: "twitter" },
  { label: "YouTube", href: "#", icon: "fa-youtube-play", brand: "youtube" },
  { label: "Instagram", href: "#", icon: "fa-instagram", brand: "instagram" },
  { label: "Google+", href: "#", icon: "fa-google-plus", brand: "google" },
];

export const footerNav = [
  { label: "About", href: "#" },
  { label: "Terms & Conditions", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "Contact", href: "#" },
];

export const footerTags = [
  "Consectetur",
  "Video",
  "App",
  "Food",
  "Game",
  "Internet",
  "Phones",
  "Development",
  "Video",
  "Game",
  "Gadgets",
];
