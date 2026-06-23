/**
 * lib/admin/data.ts
 * Comprehensive dummy data for the admin panel.
 * All data is realistic and production-quality.
 */

// ─── Stats ────────────────────────────────────────────────────────────────────

export const statsCards = [
  { label: "Total Users",       value: "84,291",  change: +12.4, icon: "👥", color: "indigo",  suffix: "" },
  { label: "Active Users",      value: "61,847",  change: +8.7,  icon: "✅", color: "emerald", suffix: "" },
  { label: "Total Articles",    value: "12,540",  change: +5.3,  icon: "📰", color: "violet",  suffix: "" },
  { label: "Published",         value: "9,812",   change: +3.1,  icon: "🟢", color: "sky",     suffix: "" },
  { label: "Drafts",            value: "1,406",   change: -2.4,  icon: "📝", color: "amber",   suffix: "" },
  { label: "Total Views",       value: "4.2M",    change: +22.8, icon: "👁",  color: "rose",    suffix: "" },
  { label: "Comments",          value: "38,190",  change: +14.2, icon: "💬", color: "orange",  suffix: "" },
  { label: "Categories",        value: "24",      change: 0,     icon: "🗂",  color: "teal",    suffix: "" },
];

// ─── Chart Data ───────────────────────────────────────────────────────────────

export const monthlyTraffic = [
  { month: "Jan", views: 320000, users: 41000, articles: 820 },
  { month: "Feb", views: 290000, users: 38000, articles: 740 },
  { month: "Mar", views: 410000, users: 52000, articles: 980 },
  { month: "Apr", views: 480000, users: 61000, articles: 1100 },
  { month: "May", views: 520000, users: 65000, articles: 1250 },
  { month: "Jun", views: 580000, users: 72000, articles: 1380 },
  { month: "Jul", views: 620000, users: 78000, articles: 1420 },
  { month: "Aug", views: 590000, users: 74000, articles: 1360 },
  { month: "Sep", views: 670000, users: 83000, articles: 1540 },
  { month: "Oct", views: 710000, users: 86000, articles: 1620 },
  { month: "Nov", views: 760000, users: 91000, articles: 1720 },
  { month: "Dec", views: 820000, users: 98000, articles: 1890 },
];

export const deviceData = [
  { name: "Desktop", value: 42, color: "#6366f1" },
  { name: "Mobile",  value: 38, color: "#8b5cf6" },
  { name: "Tablet",  value: 14, color: "#0ea5e9" },
  { name: "Other",   value: 6,  color: "#94a3b8" },
];

export const categoryPerformance = [
  { name: "Technology", articles: 2840, views: 1200000, comments: 9200 },
  { name: "Sports",     articles: 2100, views: 980000,  comments: 7100 },
  { name: "Business",   articles: 1820, views: 840000,  comments: 5400 },
  { name: "Health",     articles: 1540, views: 720000,  comments: 4800 },
  { name: "Fashion",    articles: 1200, views: 560000,  comments: 3600 },
  { name: "Food",       articles: 980,  views: 420000,  comments: 2900 },
  { name: "Lifestyle",  articles: 860,  views: 380000,  comments: 2400 },
  { name: "General",    articles: 760,  views: 310000,  comments: 1980 },
];

export const geoData = [
  { country: "United States", visitors: 28400, flag: "🇺🇸", percent: 34 },
  { country: "United Kingdom", visitors: 12800, flag: "🇬🇧", percent: 15 },
  { country: "Canada",         visitors: 8600,  flag: "🇨🇦", percent: 10 },
  { country: "Australia",      visitors: 7200,  flag: "🇦🇺", percent: 9  },
  { country: "Germany",        visitors: 5900,  flag: "🇩🇪", percent: 7  },
  { country: "India",          visitors: 5400,  flag: "🇮🇳", percent: 6  },
  { country: "France",         visitors: 4100,  flag: "🇫🇷", percent: 5  },
  { country: "Other",          visitors: 11600, flag: "🌍", percent: 14 },
];

export const weeklyEngagement = [
  { day: "Mon", comments: 420, shares: 280, likes: 1240 },
  { day: "Tue", comments: 380, shares: 310, likes: 1080 },
  { day: "Wed", comments: 510, shares: 390, likes: 1560 },
  { day: "Thu", comments: 460, shares: 340, likes: 1380 },
  { day: "Fri", comments: 540, shares: 420, likes: 1640 },
  { day: "Sat", comments: 310, shares: 220, likes: 920  },
  { day: "Sun", comments: 280, shares: 190, likes: 840  },
];

// ─── News Articles ────────────────────────────────────────────────────────────

export type NewsStatus = "published" | "draft" | "scheduled" | "archived";

export interface NewsArticle {
  id:         number;
  title:      string;
  category:   string;
  author:     string;
  status:     NewsStatus;
  views:      number;
  comments:   number;
  date:       string;
  featured:   boolean;
  tags:       string[];
}

export const newsArticles: NewsArticle[] = [
  { id: 1,  title: "OpenAI Unveils GPT-5 with Unprecedented Reasoning Capabilities", category: "Technology", author: "Sazzad Hossain",   status: "published",  views: 84200, comments: 342, date: "2026-06-22", featured: true,  tags: ["AI", "OpenAI", "GPT"] },
  { id: 2,  title: "Global Markets Rally After Fed Signals Rate Cut Pause",           category: "Business",   author: "Michael Chen",    status: "published",  views: 61800, comments: 218, date: "2026-06-21", featured: false, tags: ["Finance", "Markets"] },
  { id: 3,  title: "Champions League Final: Real Madrid vs Manchester City Preview",  category: "Sports",     author: "James Williams",  status: "published",  views: 92400, comments: 487, date: "2026-06-20", featured: true,  tags: ["Football", "Champions League"] },
  { id: 4,  title: "Revolutionary Gene Therapy Shows 94% Success Rate in Trials",    category: "Health",     author: "Dr. Emily Ross",  status: "published",  views: 48600, comments: 163, date: "2026-06-20", featured: false, tags: ["Health", "Medicine"] },
  { id: 5,  title: "Apple WWDC 2026: Every Major Announcement Summarized",           category: "Technology", author: "David Park",      status: "published",  views: 118000, comments: 624, date: "2026-06-19", featured: true, tags: ["Apple", "WWDC", "iOS"] },
  { id: 6,  title: "Paris Fashion Week 2026: Bold Colors and Sustainable Materials", category: "Fashion",    author: "Isabella Moore",  status: "published",  views: 38400, comments: 142, date: "2026-06-18", featured: false, tags: ["Fashion", "Paris"] },
  { id: 7,  title: "Elon Musk's Tesla Unveils $15,000 Cybertruck Economy Edition",   category: "Business",   author: "Robert Davis",    status: "scheduled",  views: 0,     comments: 0,   date: "2026-06-25", featured: false, tags: ["Tesla", "Electric Vehicles"] },
  { id: 8,  title: "Mediterranean Diet Reduces Alzheimer's Risk by 35%, Study Finds",category: "Health",     author: "Dr. Emily Ross",  status: "published",  views: 52800, comments: 196, date: "2026-06-17", featured: false, tags: ["Diet", "Alzheimer's"] },
  { id: 9,  title: "Bitcoin Crosses $150,000 as Institutional Demand Surges",        category: "Business",   author: "Michael Chen",    status: "draft",      views: 0,     comments: 0,   date: "2026-06-23", featured: false, tags: ["Bitcoin", "Crypto"] },
  { id: 10, title: "NASA's Artemis IV: First Permanent Lunar Base Construction Begins",category: "Technology",author: "Sazzad Hossain",  status: "published",  views: 74200, comments: 311, date: "2026-06-16", featured: true,  tags: ["NASA", "Space", "Moon"] },
  { id: 11, title: "World Cup 2026 Qualifier: Brazil vs Argentina — Match Report",   category: "Sports",     author: "James Williams",  status: "published",  views: 108000, comments: 542, date: "2026-06-15", featured: true, tags: ["Football", "World Cup"] },
  { id: 12, title: "Best Restaurants in New York: The Ultimate 2026 Guide",          category: "Food",       author: "Charlotte King",  status: "published",  views: 29400, comments: 88,  date: "2026-06-14", featured: false, tags: ["Food", "NYC", "Restaurants"] },
  { id: 13, title: "Remote Work 2026: Companies That Went Fully Distributed",        category: "Business",   author: "Robert Davis",    status: "draft",      views: 0,     comments: 0,   date: "2026-06-23", featured: false, tags: ["Remote Work", "Productivity"] },
  { id: 14, title: "10 Mindfulness Techniques Backed by Modern Neuroscience",        category: "Lifestyle",  author: "Olivia Carter",   status: "published",  views: 41200, comments: 124, date: "2026-06-13", featured: false, tags: ["Mindfulness", "Wellness"] },
  { id: 15, title: "Electric Vehicle Sales Overtake Gas Cars for First Time in US",  category: "Technology", author: "David Park",      status: "published",  views: 86400, comments: 428, date: "2026-06-12", featured: false, tags: ["EV", "Automotive"] },
  { id: 16, title: "Spring/Summer 2026 Trends: What Designers Are Betting On",       category: "Fashion",    author: "Isabella Moore",  status: "draft",      views: 0,     comments: 0,   date: "2026-06-24", featured: false, tags: ["Fashion", "Trends"] },
  { id: 17, title: "Tour de France 2026: Pogačar Dominates Mountain Stage",          category: "Sports",     author: "James Williams",  status: "published",  views: 54600, comments: 217, date: "2026-06-11", featured: false, tags: ["Cycling", "Tour de France"] },
  { id: 18, title: "The Future of Quantum Computing: Where We Are in 2026",          category: "Technology", author: "Sazzad Hossain",   status: "archived",   views: 34800, comments: 89,  date: "2026-05-30", featured: false, tags: ["Quantum", "Computing"] },
  { id: 19, title: "Budget Travel: 12 Hidden Gems That Cost Less Than $50/Day",      category: "Lifestyle",  author: "Olivia Carter",   status: "published",  views: 62800, comments: 241, date: "2026-06-10", featured: false, tags: ["Travel", "Budget"] },
  { id: 20, title: "The Science of Sleep: Why 7–9 Hours Is Non-Negotiable",          category: "Health",     author: "Dr. Emily Ross",  status: "scheduled",  views: 0,     comments: 0,   date: "2026-06-26", featured: false, tags: ["Sleep", "Health"] },
];

// ─── Users ────────────────────────────────────────────────────────────────────

export type UserRole   = "admin" | "editor" | "moderator" | "user";
export type UserStatus = "active" | "suspended" | "pending" | "banned";

export interface AdminUser {
  id:         number;
  name:       string;
  email:      string;
  role:       UserRole;
  status:     UserStatus;
  articles:   number;
  comments:   number;
  joined:     string;
  lastActive: string;
  avatar:     string;
  verified:   boolean;
  country:    string;
}

export const users: AdminUser[] = [
  { id: 1,  name: "Sazzad Hossain",   email: "sazzad@newstoday.com",      role: "admin",     status: "active",    articles: 284, comments: 1240, joined: "2022-01-15", lastActive: "2 min ago",   avatar: "SH", verified: true,  country: "US" },
  { id: 2,  name: "Michael Chen",    email: "michael@newstoday.com",     role: "editor",    status: "active",    articles: 196, comments: 842,  joined: "2022-03-22", lastActive: "1 hr ago",    avatar: "MC", verified: true,  country: "CA" },
  { id: 3,  name: "Dr. Emily Ross",  email: "emily@newstoday.com",       role: "editor",    status: "active",    articles: 142, comments: 612,  joined: "2022-06-10", lastActive: "3 hrs ago",   avatar: "ER", verified: true,  country: "UK" },
  { id: 4,  name: "James Williams",  email: "james@newstoday.com",       role: "editor",    status: "active",    articles: 318, comments: 1480, joined: "2022-02-08", lastActive: "30 min ago",  avatar: "JW", verified: true,  country: "AU" },
  { id: 5,  name: "David Park",      email: "david@newstoday.com",       role: "moderator", status: "active",    articles: 88,  comments: 2840, joined: "2022-09-14", lastActive: "5 min ago",   avatar: "DP", verified: true,  country: "US" },
  { id: 6,  name: "Isabella Moore",  email: "isabella@newstoday.com",    role: "editor",    status: "active",    articles: 124, comments: 520,  joined: "2023-01-20", lastActive: "2 hrs ago",   avatar: "IM", verified: true,  country: "FR" },
  { id: 7,  name: "Charlotte King",  email: "charlotte@newstoday.com",   role: "editor",    status: "active",    articles: 96,  comments: 384,  joined: "2023-03-05", lastActive: "4 hrs ago",   avatar: "CK", verified: true,  country: "UK" },
  { id: 8,  name: "Robert Davis",    email: "robert@newstoday.com",      role: "moderator", status: "active",    articles: 62,  comments: 1920, joined: "2022-11-18", lastActive: "20 min ago",  avatar: "RD", verified: true,  country: "DE" },
  { id: 9,  name: "Olivia Carter",   email: "olivia@newstoday.com",      role: "editor",    status: "active",    articles: 108, comments: 468,  joined: "2023-05-22", lastActive: "6 hrs ago",   avatar: "OC", verified: true,  country: "US" },
  { id: 10, name: "Alex Thompson",   email: "alex.t@gmail.com",         role: "user",      status: "active",    articles: 0,   comments: 284,  joined: "2024-01-10", lastActive: "1 day ago",   avatar: "AT", verified: true,  country: "US" },
  { id: 11, name: "Priya Sharma",    email: "priya.sharma@yahoo.com",   role: "user",      status: "active",    articles: 0,   comments: 142,  joined: "2024-02-14", lastActive: "3 days ago",  avatar: "PS", verified: true,  country: "IN" },
  { id: 12, name: "Lucas Müller",    email: "lucas.m@outlook.com",      role: "user",      status: "suspended", articles: 0,   comments: 38,   joined: "2024-03-01", lastActive: "2 weeks ago", avatar: "LM", verified: false, country: "DE" },
  { id: 13, name: "Aisha Rahman",    email: "aisha.r@gmail.com",        role: "user",      status: "active",    articles: 0,   comments: 96,   joined: "2024-04-18", lastActive: "5 hrs ago",   avatar: "AR", verified: true,  country: "BD" },
  { id: 14, name: "Carlos Mendez",   email: "carlos.m@gmail.com",       role: "user",      status: "pending",   articles: 0,   comments: 12,   joined: "2026-06-20", lastActive: "1 hr ago",    avatar: "CM", verified: false, country: "MX" },
  { id: 15, name: "Yuki Tanaka",     email: "yuki.t@gmail.com",         role: "user",      status: "active",    articles: 0,   comments: 64,   joined: "2024-07-12", lastActive: "2 days ago",  avatar: "YT", verified: true,  country: "JP" },
  { id: 16, name: "Sophie Laurent",  email: "sophie.l@gmail.com",       role: "user",      status: "banned",    articles: 0,   comments: 8,    joined: "2024-08-05", lastActive: "1 month ago", avatar: "SL", verified: false, country: "FR" },
  { id: 17, name: "Noah Anderson",   email: "noah.a@gmail.com",         role: "user",      status: "active",    articles: 0,   comments: 218,  joined: "2024-06-30", lastActive: "12 hrs ago",  avatar: "NA", verified: true,  country: "US" },
  { id: 18, name: "Emma Wilson",     email: "emma.w@outlook.com",       role: "moderator", status: "active",    articles: 0,   comments: 1640, joined: "2023-08-20", lastActive: "1 hr ago",    avatar: "EW", verified: true,  country: "CA" },
  { id: 19, name: "Liam O'Brien",    email: "liam.ob@gmail.com",        role: "user",      status: "active",    articles: 0,   comments: 48,   joined: "2025-01-15", lastActive: "3 days ago",  avatar: "LO", verified: true,  country: "IE" },
  { id: 20, name: "Amara Okafor",    email: "amara.ok@gmail.com",       role: "user",      status: "active",    articles: 0,   comments: 32,   joined: "2025-03-22", lastActive: "4 days ago",  avatar: "AO", verified: true,  country: "NG" },
];

// ─── Categories ───────────────────────────────────────────────────────────────

export interface AdminCategory {
  id:          number;
  name:        string;
  slug:        string;
  description: string;
  articles:    number;
  views:       number;
  color:       string;
  icon:        string;
  trending:    boolean;
}

export const categories: AdminCategory[] = [
  { id: 1, name: "Technology", slug: "technology", description: "Latest in tech, gadgets, AI, and innovation.",      articles: 2840, views: 1200000, color: "#6366f1", icon: "💻", trending: true  },
  { id: 2, name: "Sports",     slug: "sports",     description: "Sports news, scores, and analysis worldwide.",      articles: 2100, views: 980000,  color: "#10b981", icon: "⚽", trending: true  },
  { id: 3, name: "Business",   slug: "business",   description: "Markets, economy, and entrepreneurship.",           articles: 1820, views: 840000,  color: "#f59e0b", icon: "📈", trending: false },
  { id: 4, name: "Health",     slug: "health",     description: "Medical breakthroughs, wellness, and nutrition.",   articles: 1540, views: 720000,  color: "#0ea5e9", icon: "🏥", trending: false },
  { id: 5, name: "Fashion",    slug: "fashion",    description: "Style trends, designers, and fashion weeks.",       articles: 1200, views: 560000,  color: "#ec4899", icon: "👗", trending: false },
  { id: 6, name: "Food",       slug: "food",       description: "Recipes, restaurant reviews, and culinary arts.",   articles: 980,  views: 420000,  color: "#f97316", icon: "🍽", trending: false },
  { id: 7, name: "Lifestyle",  slug: "lifestyle",  description: "Travel, relationships, personal development.",      articles: 860,  views: 380000,  color: "#8b5cf6", icon: "✨", trending: false },
  { id: 8, name: "General",    slug: "general",    description: "World news, politics, and breaking stories.",       articles: 760,  views: 310000,  color: "#64748b", icon: "🌐", trending: false },
];

// ─── Comments ─────────────────────────────────────────────────────────────────

export type CommentStatus = "approved" | "pending" | "rejected" | "spam";

export interface AdminComment {
  id:        number;
  author:    string;
  email:     string;
  content:   string;
  article:   string;
  category:  string;
  status:    CommentStatus;
  date:      string;
  reported:  boolean;
  likes:     number;
}

export const comments: AdminComment[] = [
  { id: 1,  author: "Alex Thompson",  email: "alex.t@gmail.com",       content: "This is a game-changer for the AI industry. GPT-5 is clearly in a different league.",              article: "OpenAI Unveils GPT-5",                      category: "Technology", status: "approved", date: "2026-06-22 14:32", reported: false, likes: 48 },
  { id: 2,  author: "Priya Sharma",   email: "priya.sharma@yahoo.com", content: "Excellent analysis! The Fed's decision will have ripple effects throughout emerging markets.",       article: "Global Markets Rally After Fed",             category: "Business",   status: "approved", date: "2026-06-21 09:18", reported: false, likes: 32 },
  { id: 3,  author: "Lucas Müller",   email: "lucas.m@outlook.com",    content: "Complete propaganda. The data is cherry-picked and the conclusions are misleading.",                 article: "Electric Vehicle Sales Overtake",            category: "Technology", status: "pending",  date: "2026-06-22 18:44", reported: true,  likes: 2  },
  { id: 4,  author: "Aisha Rahman",   email: "aisha.r@gmail.com",      content: "I've been following this team all season. They absolutely deserve the final spot!",                  article: "Champions League Final Preview",             category: "Sports",     status: "approved", date: "2026-06-20 21:15", reported: false, likes: 67 },
  { id: 5,  author: "Carlos Mendez",  email: "carlos.m@gmail.com",     content: "BUY CHEAP FOLLOWERS!!! CLICK HERE NOW!!!",                                                          article: "Bitcoin Crosses $150,000",                  category: "Business",   status: "spam",     date: "2026-06-23 01:22", reported: true,  likes: 0  },
  { id: 6,  author: "Yuki Tanaka",    email: "yuki.t@gmail.com",       content: "The gene therapy results are incredible. This could be a turning point for countless patients.",     article: "Revolutionary Gene Therapy",                category: "Health",     status: "approved", date: "2026-06-20 16:40", reported: false, likes: 41 },
  { id: 7,  author: "Noah Anderson",  email: "noah.a@gmail.com",       content: "The WWDC announcements were disappointing tbh. Expected much more from Apple this year.",            article: "Apple WWDC 2026 Announcements",              category: "Technology", status: "approved", date: "2026-06-19 22:08", reported: false, likes: 28 },
  { id: 8,  author: "Emma Wilson",    email: "emma.w@outlook.com",      content: "Completely disagree with the author's take. This is irresponsible journalism.",                    article: "Remote Work 2026",                          category: "Business",   status: "rejected", date: "2026-06-23 10:14", reported: false, likes: 4  },
  { id: 9,  author: "Sophie Laurent", email: "sophie.l@gmail.com",      content: "The Mediterranean diet advice is solid. I've been following it for 2 years and feel amazing.",     article: "Mediterranean Diet Reduces Alzheimer's",    category: "Health",     status: "approved", date: "2026-06-17 13:52", reported: false, likes: 58 },
  { id: 10, author: "Liam O'Brien",    email: "liam.ob@gmail.com",       content: "Pogačar is simply the best in the world right now. No one can challenge him.",                    article: "Tour de France 2026 Stage Report",          category: "Sports",     status: "approved", date: "2026-06-11 19:36", reported: false, likes: 34 },
  { id: 11, author: "Amara Okafor",   email: "amara.ok@gmail.com",      content: "EARN $5000 WEEKLY FROM HOME! Limited spots available. DM me now!",                                article: "Budget Travel Guide",                       category: "Lifestyle",  status: "spam",     date: "2026-06-10 07:28", reported: true,  likes: 0  },
  { id: 12, author: "Alex Thompson",  email: "alex.t@gmail.com",        content: "NASA's lunar base is one of the most ambitious projects of our generation.",                       article: "NASA Artemis IV Lunar Base",                category: "Technology", status: "pending",  date: "2026-06-16 11:44", reported: false, likes: 22 },
  { id: 13, author: "Priya Sharma",   email: "priya.sharma@yahoo.com",  content: "Great match review! Brazil looked unstoppable but Argentina's defense was solid.",                 article: "World Cup 2026 Qualifier",                  category: "Sports",     status: "approved", date: "2026-06-15 23:10", reported: false, likes: 45 },
  { id: 14, author: "Yuki Tanaka",    email: "yuki.t@gmail.com",        content: "The Paris fashion week coverage was superb. Love the sustainable focus this season.",              article: "Paris Fashion Week 2026",                   category: "Fashion",    status: "approved", date: "2026-06-18 15:28", reported: false, likes: 31 },
  { id: 15, author: "Noah Anderson",  email: "noah.a@gmail.com",        content: "Another click-bait article. The actual data doesn't support the headline at all.",                 article: "Bitcoin Crosses $150,000",                  category: "Business",   status: "pending",  date: "2026-06-22 20:56", reported: true,  likes: 8  },
];

// ─── Activities ───────────────────────────────────────────────────────────────

export interface Activity {
  id:      number;
  action:  string;
  user:    string;
  target:  string;
  time:    string;
  type:    "create" | "edit" | "delete" | "comment" | "login" | "publish" | "report";
}

export const recentActivities: Activity[] = [
  { id: 1,  action: "Published article",  user: "Sazzad Hossain",  target: "OpenAI Unveils GPT-5",             time: "2 min ago",   type: "publish"  },
  { id: 2,  action: "Left a comment",     user: "Alex Thompson",  target: "Champions League Final Preview",   time: "8 min ago",   type: "comment"  },
  { id: 3,  action: "Reported comment",   user: "Lucas Müller",   target: "Comment #12",                     time: "15 min ago",  type: "report"   },
  { id: 4,  action: "Created new draft",  user: "Michael Chen",   target: "Bitcoin Crosses $150,000",         time: "24 min ago",  type: "create"   },
  { id: 5,  action: "Signed in",          user: "David Park",     target: "Admin Panel",                     time: "32 min ago",  type: "login"    },
  { id: 6,  action: "Edited article",     user: "James Williams", target: "World Cup 2026 Qualifier",         time: "1 hr ago",    type: "edit"     },
  { id: 7,  action: "Deleted comment",    user: "Emma Wilson",    target: "Spam comment #47",                 time: "1.5 hrs ago", type: "delete"   },
  { id: 8,  action: "Published article",  user: "Dr. Emily Ross", target: "Mediterranean Diet Research",      time: "2 hrs ago",   type: "publish"  },
  { id: 9,  action: "Created new user",   user: "Sazzad Hossain",  target: "Amara Okafor",                    time: "3 hrs ago",   type: "create"   },
  { id: 10, action: "Approved comment",   user: "Robert Davis",   target: "Comment on Tour de France",       time: "3.5 hrs ago", type: "comment"  },
];

// ─── Notifications ────────────────────────────────────────────────────────────

export interface AdminNotification {
  id:       number;
  title:    string;
  message:  string;
  type:     "info" | "warning" | "success" | "error";
  sent:     string;
  targets:  string;
  status:   "sent" | "draft" | "scheduled";
  opens:    number;
  clicks:   number;
}

export const notifications: AdminNotification[] = [
  { id: 1,  title: "Weekend Newsletter",             message: "Check out this week's top stories across all categories.",                type: "info",    sent: "2026-06-22 09:00", targets: "All Users",    status: "sent",      opens: 42180, clicks: 8940  },
  { id: 2,  title: "Breaking: GPT-5 Released",       message: "OpenAI just dropped GPT-5. Read our full coverage now.",                 type: "info",    sent: "2026-06-22 14:00", targets: "Tech Fans",    status: "sent",      opens: 31240, clicks: 12480 },
  { id: 3,  title: "System Maintenance",             message: "The site will be down for maintenance on June 25, 2–4 AM UTC.",          type: "warning", sent: "2026-06-21 18:00", targets: "All Users",    status: "sent",      opens: 28600, clicks: 4200  },
  { id: 4,  title: "Champions League Final Preview", message: "Don't miss our exclusive preview of the biggest match of the year.",     type: "info",    sent: "2026-06-20 16:00", targets: "Sports Fans",  status: "sent",      opens: 24800, clicks: 9600  },
  { id: 5,  title: "New Features Available",         message: "We've added dark mode, audio articles, and more. Explore now!",         type: "success", sent: "2026-06-18 12:00", targets: "All Users",    status: "sent",      opens: 36400, clicks: 14800 },
  { id: 6,  title: "Monthly Digest — June 2026",     message: "Your personalised monthly roundup is ready.",                           type: "info",    sent: "2026-07-01 09:00", targets: "Subscribers",  status: "scheduled", opens: 0,     clicks: 0     },
  { id: 7,  title: "Comment Replied",                message: "Someone replied to your comment on the GPT-5 article.",                 type: "info",    sent: "",                  targets: "Draft",        status: "draft",     opens: 0,     clicks: 0     },
  { id: 8,  title: "Account Suspended",              message: "Your account has been temporarily suspended. Contact support.",         type: "error",   sent: "2026-06-22 10:30", targets: "Suspended",    status: "sent",      opens: 12,    clicks: 8     },
];

// ─── Top Performing Articles ──────────────────────────────────────────────────

export const topArticles = [
  { title: "Apple WWDC 2026: Every Major Announcement",         views: 118000, growth: 28 },
  { title: "World Cup 2026 Qualifier: Brazil vs Argentina",     views: 108000, growth: 42 },
  { title: "Champions League Final: Real Madrid vs Man City",   views: 92400,  growth: 35 },
  { title: "NASA Artemis IV: Lunar Base Construction Begins",   views: 74400,  growth: 18 },
  { title: "Electric Vehicle Sales Overtake Gas Cars in US",    views: 86400,  growth: 24 },
];

// ─── Quick Stats ──────────────────────────────────────────────────────────────

export const quickStats = {
  publishedToday:   8,
  pendingComments:  14,
  newSignups:       127,
  reportedContent:  3,
};
