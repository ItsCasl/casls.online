import Link from "next/link";
import { Arrow } from "@/components/arrow";
import { site } from "@/content/site";

export function Wordmark() {
  return <span className="wordmark-text">casls<span className="wordmark-dot">.</span>online</span>;
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="wordmark" href="/" aria-label={site.name + " — Startseite"}>
        <Wordmark />
      </Link>
      <nav aria-label="Hauptnavigation">
        {site.navigation.map((item) => (
          <a key={item.href} href={item.href} className={item.className}>
            {item.label}{item.className === "nav-contact" && <Arrow />}
          </a>
        ))}
      </nav>
    </header>
  );
}
