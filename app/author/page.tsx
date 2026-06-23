import Link from "next/link";
import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/PageBanner";
import { PostCard } from "@/components/ui/PostCard";
import { Pagination } from "@/components/ui/Pagination";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Tag } from "@/components/ui/Tag";
import { Icon } from "@/components/ui/Icon";
import { BlogSidebar } from "@/components/sections/BlogSidebar";
import { socialLinks } from "@/lib/data/nav";
import {
  adImage,
  articlesByAuthor,
  articlesByAuthor2,
  authorProfile,
  gridPosts,
  sidebarAdImage,
  sidebarCategories,
  sidebarTabs,
  sidebarTrendingSlides,
  type AuthorArticle,
} from "@/lib/data/author";

export const metadata: Metadata = {
  title: "Author - NewsToday - World's Leading News Portal",
};

function ArticleByAuthor({ href, image, tag, title, author, date, excerpt }: AuthorArticle) {
  return (
    <div className="mb-[30px] flex flex-wrap sm:flex-nowrap">
      <div className="mb-[15px] mr-0 w-full shrink-0 sm:mb-0 sm:mr-5 sm:w-auto">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt={title} className="w-full rounded-[5px] sm:w-[260px]" />
      </div>
      <div className="min-w-0 self-center">
        <div className="post-meta-single">
          <Tag {...tag} />
        </div>
        <h6 className="mb-0 mt-2 text-[18px] leading-[1.338]">
          <Link href={href} className="text-heading hover:text-main">
            {title}
          </Link>
        </h6>
        <div className="post-meta-single flex items-center gap-4 py-2 text-sm text-heading">
          <span>by {author} </span>
          <span>{date}</span>
        </div>
        <p className="mb-0 text-paragraph">{excerpt}</p>
      </div>
    </div>
  );
}

export default function AuthorPage() {
  return (
    <>
      <PageBanner title="Author" crumb="Author" />

      <div className="pb-[80px]">
        <div className="container">
          <div className="flex flex-wrap -mx-[15px]">
            <div className="w-full px-[15px] pt-[50px] lg:w-3/4">
              <div className="flex flex-wrap items-center sm:flex-nowrap">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={authorProfile.image}
                  alt={authorProfile.name}
                  className="mx-auto sm:mx-0 sm:mr-[29px] sm:shrink-0"
                />
                <div className="mt-4 text-center sm:mt-0 sm:text-left">
                  <h4 className="mb-0">{authorProfile.name}</h4>
                  <strong className="mb-3 block">{authorProfile.website}</strong>
                  <p className="mb-0 text-[15px] text-[#696969]">{authorProfile.bio}</p>
                  <ul className="m-0 mt-4 list-none p-0">
                    {socialLinks.slice(0, 4).map((s) => (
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
              </div>

              <SectionTitle title="Articles By This Author" className="pt-[80px]" />

              {articlesByAuthor.map((a) => (
                <ArticleByAuthor key={a.id} {...a} />
              ))}

              <div className="mb-4">
                <Link href="#">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {/* <img className="w-full" src={adImage} alt="advertisement" /> */}
                </Link>
              </div>

              <div className="flex flex-wrap -mx-[15px] pt-2">
                {gridPosts.map((post) => (
                  <div className="w-full px-[15px] md:w-1/2 lg:w-1/3" key={post.id}>
                    <PostCard
                      variant="plain"
                      href={post.href}
                      image={post.image}
                      title={post.title}
                      date={post.date}
                      author={post.author}
                      thumbTag={post.tag}
                      metaPosition="below"
                    />
                  </div>
                ))}
              </div>

              {articlesByAuthor2.map((a) => (
                <ArticleByAuthor key={a.id} {...a} />
              ))}
            </div>

            <BlogSidebar
              className="w-full px-[15px] pt-[50px] lg:w-1/4"
              categories={sidebarCategories}
              adImage={sidebarAdImage}
              trendingSlides={sidebarTrendingSlides}
              tabs={sidebarTabs}
            />
          </div>
        </div>
      </div>
    </>
  );
}
