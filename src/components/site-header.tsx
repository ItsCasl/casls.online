import Link from "next/link";

import { site } from "@/content/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label={`${site.name} Startseite`}>
        {site.name}
      </Link>
      <a className="context-link" href={site.links.dataAndStrategy}>
        Daten &amp; Strategie bei casls.de
      </a>
    </header>
  );
}
