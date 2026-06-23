import Link from "next/link";
import { PostCard } from "@/components/ui/PostCard";
import { Tag } from "@/components/ui/Tag";
import { Icon } from "@/components/ui/Icon";
import { PlayButton } from "@/components/ui/PlayButton";
import { CommentForm } from "@/components/ui/CommentForm";
import { AuthorBio } from "@/components/sections/AuthorBio";
import { CommentList } from "@/components/sections/CommentList";
import { socialLinks } from "@/lib/data/nav";
import {
  adImage,
  articleIntroParagraph,
  authorBio,
  blockquoteText,
  bodyParagraph,
  comments,
  heroPost,
  inlineImages,
  postTags,
  relatedPosts,
  secondHeading,
  videoSectionImage,
  videoSectionUrl,
} from "@/lib/data/blog-details";

const socialBg: Record<string, string> = {
  facebook: "bg-[#3b5998]",
  twitter: "bg-[#55acee]",
  youtube: "bg-[#d42428]",
  instagram: "bg-[#6c27b3]",
  google: "bg-[#dc4e41]",
};

function InlineImagesRow({ className }: { className?: string }) {
  return (
    <div className={`flex flex-wrap -mx-[15px] ${className ?? ""}`}>
      {inlineImages.map((img) => (
        <div className="w-full px-[15px] sm:w-1/2" key={img}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img} alt="img" className="mb-[15px] w-full sm:mb-0" />
        </div>
      ))}
    </div>
  );
}

interface BlogDetailsArticleProps {
  /** "hero" (blog-details): hero image with overlay + meta/title, inline images after blockquote.
   *  "no-hero" (blog-details-2): no hero image, just meta/title block, inline images right after intro paragraph. */
  variant: "hero" | "no-hero";
}

export function BlogDetailsArticle({ variant }: BlogDetailsArticleProps) {
  const isHero = variant === "hero";

  return (
    <div className="blog-details-page-inner">
      <div className="m-0">
        {isHero ? (
          <PostCard
            variant="overlay"
            href={heroPost.href}
            image={heroPost.image}
            title={heroPost.title}
            date={heroPost.date}
            author={heroPost.author}
            tag={heroPost.tag}
          />
        ) : (
          <div className="mb-0">
            <div className="post-meta-single mb-2 flex flex-wrap items-center gap-3">
              <Tag {...heroPost.tag} />
              <p className="m-0 text-sm text-heading">
                <Icon name="fa-clock-o" className="mr-[5px]" />
                {heroPost.date}
              </p>
              <span className="text-sm text-heading">
                <Icon name="fa-user" className="mr-[5px]" />
                {heroPost.author}
              </span>
            </div>
            <h5 className="mt-0">{heroPost.title}</h5>
          </div>
        )}

        <div className={isHero ? "my-[35px]" : "mt-0 mb-[35px]"}>
          <p className="mt-[21px] text-[15px] text-[#696969] first:mt-0">{articleIntroParagraph}</p>

          {!isHero && <InlineImagesRow className="mb-4" />}

          <blockquote className="relative bg-[#f2f8fe] px-[48px] py-[14px] pl-[140px] sm:px-5 sm:py-5 sm:pl-5">
            <Icon
              name="fa-quote-right"
              className="absolute left-[40px] top-1/2 -translate-y-1/2 text-[70px] sm:left-[40px] sm:top-[30px] sm:translate-y-0 sm:text-[50px] sm:opacity-10"
            />
            <p className="mb-0 sm:m-0">{blockquoteText}</p>
          </blockquote>
        </div>

        <p className="mb-[35px]">{bodyParagraph}</p>

        <div className="add-area mb-[35px]">
          <Link href="#">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {/* <img src={adImage} alt="advertisement" className="w-full" /> */}
          </Link>
        </div>

        <h5 className="mt-[35px] mb-[15px]">{secondHeading}</h5>
        <p className="mb-[35px]">{bodyParagraph}</p>

        {isHero && <InlineImagesRow className="mb-[35px]" />}

        <div className="video-area">
          <h5 className="mt-[35px] mb-[15px]">{secondHeading}</h5>
          <div className="mb-4">
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={videoSectionImage} alt="image" className="w-full" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <PlayButton videoUrl={videoSectionUrl} size="large" color="yellow" />
              </div>
            </div>
          </div>
        </div>

        <p className="mb-[35px]">{bodyParagraph}</p>

        <div className="mt-[31px] text-lg text-[#696969]">
          <div className="flex flex-wrap -mx-[15px]">
            <div className="w-full px-[15px] lg:w-5/12">
              <div>
                <span className="mr-2 font-medium text-heading">Tags:</span>
                {postTags.map((t) => (
                  <a href="#" key={t} className="mr-1 hover:text-main">
                    {t}
                  </a>
                ))}
              </div>
            </div>
            <div className="w-full px-[15px] lg:w-7/12 md:text-right">
              <div>
                <span className="mr-2 font-medium text-heading">Share:</span>
                <ul className="m-0 inline list-none p-0">
                  {socialLinks.map((s) => (
                    <li key={s.label} className="mx-[2px] inline-block">
                      <a
                        href={s.href}
                        aria-label={s.label}
                        className={`inline-block h-8 w-8 rounded-full text-center leading-[33px] text-white ${socialBg[s.brand]}`}
                      >
                        <Icon name={s.icon} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <AuthorBio className="mt-[70px]" name={authorBio.name} avatar={authorBio.avatar} bio={authorBio.bio} />
      </div>

      <div className="mt-[70px]">
        <div className="relative pb-0">
          <h5 className="mb-0 inline-block text-[20px]">Related Post</h5>
        </div>
        <div className="mt-[28px] flex flex-wrap justify-center -mx-[15px]">
          {relatedPosts.map((post) => (
            <div className="w-full px-[15px] md:w-1/2 lg:w-1/3" key={post.id}>
              <PostCard
                href={post.href}
                image={post.image}
                title={post.title}
                date={post.date}
                author={post.author}
                thumbTag={post.tag}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-[67px]">
        <div className="relative pb-[34px]">
          <h4 className="mb-0">3 Comments</h4>
        </div>
        <CommentList comments={comments} />
      </div>

      <div className="mt-[70px]">
        <div className="relative pb-[34px]">
          <h4 className="mb-0">Leave A Comment</h4>
        </div>
        <CommentForm />
      </div>
    </div>
  );
}
