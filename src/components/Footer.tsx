import { CONTACT, NAV_LINKS } from "../data/contact";

interface FooterProps {
  hasPromo: boolean;
}

export function Footer({ hasPromo }: FooterProps) {
  const links = NAV_LINKS.map((link) =>
    link.href === "#planes"
      ? { ...link, label: hasPromo ? "Promociones" : "Planes" }
      : link
  );

  return (
    <footer className="border-t border-[#e2e8f0] px-4 py-7 text-xs text-slate-500 sm:px-5 dark:border-slate-800/70 dark:text-slate-400">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <span className="font-medium text-[#334155] dark:text-slate-300">
          © 2026 JMR Tech ·{" "}
          <a
            href={CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-600 hover:underline dark:text-cyan-400"
          >
            {CONTACT.instagramHandle}
          </a>
        </span>

        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition hover:text-sky-600 dark:hover:text-cyan-400"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
