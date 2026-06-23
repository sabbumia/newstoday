export type TagColor =
  | "blue"
  | "light-blue"
  | "orange"
  | "purple"
  | "red"
  | "green"
  | "light-green"
  | "yellow";

export interface PostTag {
  label: string;
  color: TagColor;
  href: string;
}

export interface PostSummary {
  id: string;
  title: string;
  href: string;
  image: string;
  date: string;
  author?: string;
  excerpt?: string;
  tag?: PostTag;
}

export interface VideoPostSummary extends PostSummary {
  videoUrl: string;
}

export interface NavSubItem {
  label: string;
  href: string;
  badge?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavSubItem[];
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
  brand: "facebook" | "twitter" | "youtube" | "instagram" | "google";
}
