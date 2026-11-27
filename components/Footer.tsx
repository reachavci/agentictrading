import { footer } from "@/content/site";
import { Logo } from "./Header";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8 sm:py-16">
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:max-w-[720px]">
          {footer.columns.map((col) => (
            <div key={col.title}>
              <h2 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">{col.title}</h2>
              <ul className="mt-4 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="rounded-md text-[15px] text-ink transition-colors hover:text-accent">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <Logo className="text-[17px]" />
            <span className="text-sm text-ink-muted">{footer.tagline}</span>
          </div>
          {/* The year is worked out when the page is built, so it updates on every deploy */}
          <p className="text-sm text-ink-muted">
            © {new Date().getFullYear()} {footer.copyrightName}
          </p>
        </div>
      </div>
    </footer>
  );
}
