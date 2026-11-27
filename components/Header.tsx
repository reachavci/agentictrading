"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { SITE_NAME, header, type NavEntry, type NavLink } from "@/content/site";
import { CloseIcon, MenuIcon } from "./icons";
import { primaryButton } from "./ui";

/** The ZINK wordmark: text with slightly wide letter-spacing. */
export function Logo({ className = "" }: { className?: string }) {
  return <span className={`font-semibold tracking-[0.14em] text-ink ${className}`}>{SITE_NAME}</span>;
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 6l4 4 4-4" />
    </svg>
  );
}

/**
 * Desktop dropdown (disclosure pattern): the button toggles a list of links.
 * Enter/Space/Down open it, Escape closes it and returns focus, Up/Down move between links,
 * and it closes when focus or the mouse leaves.
 */
function Dropdown({ label, items }: { label: string; items: NavLink[] }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const wrap = useRef<HTMLLIElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const links = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const focusLink = (i: number) => links.current[(i + items.length) % items.length]?.focus();

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape" && open) {
      e.preventDefault();
      setOpen(false);
      button.current?.focus();
      return;
    }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const current = links.current.findIndex((l) => l === document.activeElement);
      if (!open) {
        setOpen(true);
        requestAnimationFrame(() => focusLink(e.key === "ArrowDown" ? 0 : items.length - 1));
      } else {
        focusLink(current === -1 ? 0 : current + (e.key === "ArrowDown" ? 1 : -1));
      }
    }
  };

  return (
    <li
      ref={wrap}
      className="relative"
      onKeyDown={onKeyDown}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!wrap.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className={`flex items-center gap-1 rounded-md py-2 text-[15px] font-medium transition-colors ${open ? "text-ink" : "text-ink-secondary hover:text-ink"}`}
      >
        {label}
        <Chevron open={open} />
      </button>
      {/* pt-2 keeps the hover area continuous between the button and the panel */}
      <div id={id} hidden={!open} className="absolute left-1/2 top-full z-40 -translate-x-1/2 pt-2">
        <ul className="min-w-[220px] rounded-card border border-line bg-surface p-2 shadow-[0_16px_40px_-16px_rgba(14,26,20,0.25)]">
          {items.map((item, i) => (
            <li key={item.href}>
              <a
                ref={(el) => {
                  links.current[i] = el;
                }}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-[10px] px-3 py-2.5 text-[15px] font-medium text-ink transition-colors hover:bg-bg"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

const isGroup = (e: NavEntry): e is { label: string; items: NavLink[] } => "items" in e;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Hairline + blur once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className={`sticky top-0 z-30 border-b transition-colors duration-200 ${solid ? "border-line bg-bg/90 backdrop-blur-md" : "border-transparent bg-bg"}`}>
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-3 px-5 sm:px-8">
        <Link href="/" aria-label={`${SITE_NAME} home`} className="shrink-0 rounded-md text-[19px]">
          <Logo />
        </Link>

        {/* Desktop menu */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {header.nav.map((entry) =>
              isGroup(entry) ? (
                <Dropdown key={entry.label} label={entry.label} items={entry.items} />
              ) : (
                <li key={entry.href}>
                  <a href={entry.href} className="rounded-md py-2 text-[15px] font-medium text-ink-secondary transition-colors hover:text-ink">
                    {entry.label}
                  </a>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={header.ctaHref} className={`${primaryButton} h-10 whitespace-nowrap px-4 text-sm sm:px-5 sm:text-[15px]`}>
            {header.ctaLabel}
          </a>
          {/* Mobile menu button */}
          <button
            type="button"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-pill text-ink hover:bg-surface lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={header.menuLabel}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu: simple full-width list */}
      <nav id="mobile-menu" aria-label="Main" hidden={!open} className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-bg lg:hidden">
        <ul className="mx-auto max-w-[1200px] px-5 py-4 sm:px-8">
          {header.nav.map((entry) =>
            isGroup(entry) ? (
              <li key={entry.label} className="border-b border-line py-3">
                <p className="pb-1 font-mono text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">{entry.label}</p>
                <ul>
                  {entry.items.map((item) => (
                    <li key={item.href}>
                      <a href={item.href} onClick={() => setOpen(false)} className="block rounded-md py-2.5 text-[17px] font-medium text-ink">
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={entry.href} className="border-b border-line">
                <a href={entry.href} onClick={() => setOpen(false)} className="block rounded-md py-4 text-[17px] font-medium text-ink">
                  {entry.label}
                </a>
              </li>
            ),
          )}
        </ul>
      </nav>
    </header>
  );
}
