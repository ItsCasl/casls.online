import Image from "next/image";
import Link from "next/link";

import { ChapterNavigation } from "@/components/chapter-navigation";
import { site } from "@/content/site";

export function BrandLogo() {
  return (
    <Image
      className="brand-logo-image"
      src="/casls-logo.png"
      alt=""
      width={600}
      height={402}
      priority
      sizes="(max-width: 600px) 104px, 132px"
    />
  );
}

export function SiteHeader() {
  return (
    <header className="site-header section-pad">
      <Link className="brand-logo" href="/" aria-label={`${site.name} — Startseite`}>
        <BrandLogo />
      </Link>
      <ChapterNavigation />
      <a className="header-connection" href={site.links.dataAndStrategy}>
        {site.header.dataAndStrategy}<span aria-hidden="true">↗</span>
      </a>
    </header>
  );
}
