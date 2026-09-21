import Link from "next/link";

import { Arrow } from "@/components/arrow";
import { BrandLogo } from "@/components/site-header";
import { site } from "@/content/site";

export function SiteFooter({ isHome = false }: { isHome?: boolean }) {
  const homeHref = isHome ? "#anfang" : "/";
  const homeLabel = isHome ? site.footer.backToTop : "Zur Startseite";

  return (
    <footer className="site-footer section-pad">
      <div className="footer-brand">
        <Link href={homeHref} aria-label={homeLabel}><BrandLogo /></Link>
        <p>{site.footer.signature}</p>
      </div>
      <div className="footer-links">
        <a className="text-link" href={site.links.dataAndStrategy}>
          {site.footer.connection}<span>casls.de</span><Arrow />
        </a>
        <nav className="footer-legal" aria-label="Rechtliches">
          <Link href="/impressum">Impressum</Link>
          <Link href="/datenschutz">Datenschutz</Link>
          <span>© Casls</span>
        </nav>
      </div>
      <Link className="back-top" href={homeHref} aria-label={homeLabel}><Arrow /></Link>
    </footer>
  );
}
