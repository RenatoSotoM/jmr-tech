import { CONTACT } from "../data/contact";
import { InstagramIcon } from "./InstagramIcon";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer
      id="contacto"
      className="border-t border-slate-800/70 px-5 py-8 text-center text-xs text-slate-500"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 sm:flex-row">
        <span>© {CURRENT_YEAR} JMR Tech · Desarrollo web para pymes en Chile</span>
        <a
          href={CONTACT.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 transition hover:text-white"
          style={{ color: "var(--accent)" }}
        >
          <InstagramIcon className="h-3.5 w-3.5" />
          <span>{CONTACT.instagramHandle}</span>
        </a>
      </div>
    </footer>
  );
}
