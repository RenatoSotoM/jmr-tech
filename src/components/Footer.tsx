import { CONTACT } from "../data/contact";

interface FooterProps {
  hasPromo: boolean;
  onOpenFaq: () => void;
}

export function Footer({ hasPromo, onOpenFaq }: FooterProps) {
  const anchorLinks = [
    { label: hasPromo ? "Promociones" : "Planes", href: "#planes" },
    { label: "Simulador", href: "#simulador" },
    { label: "Nosotros", href: "#nosotros" },
    { label: "Condiciones", href: "#condiciones" },
  ];

  return (
    <footer className="border-t border-[#c5d4e6] bg-[#dde6f0] px-4 py-7 text-xs text-[#3b5573] sm:px-5 dark:border-[#2a4361] dark:bg-[#101c2b] dark:text-[#b8cbe0]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <span className="font-medium text-[#0f2238] dark:text-[#e8eef5]">
          © 2026 JMR Tech ·{" "}
          <a
            href={CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 hover:text-sky-600 hover:underline dark:text-sky-400 dark:hover:text-blue-400"
          >
            {CONTACT.instagramHandle}
          </a>
        </span>

        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {anchorLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition hover:text-blue-700 dark:hover:text-sky-400"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenFaq}
            className="cursor-pointer transition hover:text-blue-700 dark:hover:text-sky-400"
          >
            FAQ
          </button>
        </nav>
      </div>
    </footer>
  );
}
