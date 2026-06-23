import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 - Page Not Found | NextPage",
};

export default function ErrorPage() {
  return (
    <div className="blog-page-area">
      <div className="container">
        <div className="relative py-[230px] text-center">
          <h2 className="absolute left-1/2 top-1/2 z-[-1] -translate-x-1/2 -translate-y-1/2 text-[320px] font-extrabold leading-none text-[#e6f2fd]">
            404
          </h2>
          <h3 className="relative mb-[30px]">Sorry, This Page Doesn&apos;t Exist.</h3>
          <Link
            href="/"
            className="relative inline-block overflow-hidden rounded bg-main px-6 py-3 text-white hover:bg-[#283f62]"
          >
            Back To Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
