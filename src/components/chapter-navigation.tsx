const chapters = [
  { label: "00 / Zuhören", href: "#zuhoeren" },
  { label: "01 / Material und Gedanken", href: "#perspektiven" },
  { label: "02 / Zusammenhänge", href: "#verdichten" },
  { label: "03 / Haltung", href: "#gestalten" },
  { label: "04 / Das Wesentliche", href: "#schaerfen" },
  { label: "05 / Showcase", href: "#showcase" },
  { label: "06 / Geplanter Showcase", href: "#arbeit" },
  { label: "07 / Der Anfang", href: "#kontakt" },
];

export function ChapterNavigation() {
  return (
    <nav className="chapter-navigation" aria-label="Kapitel-Navigation">
      <ul className="chapter-navigation-links">
        <li className="chapter-navigation-home"><a href="#anfang">Studio für Webdesign</a></li>
        {chapters.map((chapter) => (
          <li key={chapter.href}><a href={chapter.href}>{chapter.label}</a></li>
        ))}
      </ul>
    </nav>
  );
}
