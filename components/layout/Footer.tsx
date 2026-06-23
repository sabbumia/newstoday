import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { PostListItem } from "@/components/ui/PostListItem";
import { footerNav, footerTags, socialLinks } from "@/lib/data/nav";

const popularNews = [
  {
    id: "1",
    title: "FIFA World Cup 2026: Argentina Beat Austria 2-0 as Messi Leads Argentina into Knockout Stage",
    date: "06.23.2026",
    image: "/img/post/list/1.png",
    href: "/blog-details"
  },
  {
    id: "2",
    title: "Iran–USA Conflict Update: Peace Talks Continue as New Agreements Aim to Ease Regional Tensions",
    date: "06.23.2026",
    image: "/img/post/list/2.png",
    href: "/blog-details"
  },
];

export function Footer() {
  return (
    <div className="footer-area bg-dark pt-[95px]">
      <div className="container">
        <div className="flex flex-wrap -mx-[15px]">
          <div className="mb-8 w-full px-[15px] sm:w-1/2 lg:w-1/4">
            <h5 className="widget-title mb-6 text-lg text-white">ABOUT US</h5>
            <p className="text-white/70">
              Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
              ipsum ultrices gravida. Risus commodo viverra maecenas accumsan lacus vel facilisis.
            </p>
            <ul className="m-0 mt-4 list-none p-0">
              {socialLinks.map((s) => (
                <li key={s.label} className="mx-[6px] inline-block first:ml-0">
                  <Link
                    href={s.href}
                    aria-label={s.label}
                    className={
                      "inline-block h-8 w-8 rounded-full text-center leading-[33px] text-white " +
                      {
                        facebook: "bg-[#3b5998]",
                        twitter: "bg-[#55acee]",
                        youtube: "bg-[#d42428]",
                        instagram: "bg-[#6c27b3]",
                        google: "bg-[#dc4e41]",
                      }[s.brand]
                    }
                  >
                    <Icon name={s.icon} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-8 w-full px-[15px] sm:w-1/2 lg:w-1/4">
            <h5 className="widget-title mb-6 text-lg text-white">TAGS</h5>
            <div className="flex flex-wrap gap-2">
              {footerTags.map((tag, i) => (
                <Link
                  key={`${tag}-${i}`}
                  href="#"
                  className="rounded border border-white/20 px-3 py-1 text-sm text-white/70 hover:border-main hover:text-main"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>

          <div className="mb-8 w-full px-[15px] sm:w-1/2 lg:w-1/4">
            <h5 className="widget-title mb-6 text-lg text-white">CONTACTS</h5>
            <ul className="m-0 list-none p-0">
              <li className="mb-3 text-white/70">
                <Icon name="fa-map-marker" className="mr-2 text-main" /> Uttara, Dhaka, Bangladesh
              </li>
              <li className="mb-3 text-white/70">
                <Icon name="fa-phone" className="mr-2 text-main" /> +088 01234 567 890
              </li>
              <li className="text-white/70">
                <Icon name="fa-envelope-o" className="mr-2 text-main" /> newstoday@gmail.com
              </li>
            </ul>
          </div>

          <div className="mb-8 w-full px-[15px] sm:w-1/2 lg:w-1/4">
            <h5 className="widget-title mb-6 text-lg text-white">POPULAR NEWS</h5>
            {popularNews.map((post) => (
              <PostListItem key={post.id} href={post.href} image={post.image} title={post.title} date={post.date} white />
            ))}
          </div>
        </div>

        <div className="footer-bottom border-t border-white/10 py-8 text-center">
          <ul className="m-0 mb-3 list-none p-0">
            {footerNav.map((link) => (
              <li key={link.label} className="mx-3 inline-block">
                <Link href={link.href} className="text-white/70 hover:text-main">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="m-0 text-white/70">Copyright ©2026 NewsToday</p>
        </div>
      </div>
    </div>
  );
}
