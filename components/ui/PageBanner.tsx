import Link from "next/link";

interface PageBannerProps {
  title: string;
  crumb: string;
}

export function PageBanner({ title, crumb }: PageBannerProps) {
  return (
    <div className="bg-[#e6f2fd] pb-[22px] pt-[25px]">
      <div className="container">
        <div className="breadcrumb-inner">
          <h3 className="page-title mb-[5px]">{title}</h3>
          <ul className="page-list m-0 list-none p-0">
            <li className="relative mr-[9px] inline-block pr-[11px] text-base text-[#565872] after:absolute after:right-0 after:top-[-4px] after:content-['/']">
              <Link href="/" className="text-main hover:text-[#565872]">
                Home
              </Link>
            </li>
            <li className="inline-block text-base text-[#565872]">{crumb}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
