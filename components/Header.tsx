"use client";

import { Menu, X, Phone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { navLinks, site } from '@/lib/site';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-white/95 backdrop-blur transition-shadow ${
        scrolled || isMenuOpen ? 'shadow-[0_1px_0_rgb(21_24_29/0.08),0_8px_24px_-12px_rgb(16_27_51/0.25)]' : ''
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center sm:h-20 justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <a href="#home" className="shrink-0" aria-label={`${site.name}, home`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/svg/dekker-horizontal-color.svg"
            alt={site.name}
            width={320}
            height={64}
            className="h-9 w-auto sm:h-12"
          />
        </a>

        <nav className="hidden items-center gap-6 md:flex lg:gap-9" aria-label="Main">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-display text-[1.05rem] font-semibold text-ink transition-colors hover:text-dekker-600"
            >
              {link.name}
            </a>
          ))}
          <a href={site.phoneHref} className="btn whitespace-nowrap bg-dekker-600 text-white hover:bg-dekker-800">
            <Phone size={16} strokeWidth={2.2} />
            <span className="lg:hidden">Call</span>
            <span className="hidden lg:inline">{site.phoneDisplay}</span>
          </a>
        </nav>

        <button
          onClick={() => setIsMenuOpen((o) => !o)}
          className="-mr-2 p-2 text-ink md:hidden"
          aria-expanded={isMenuOpen}
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {isMenuOpen ? <X size={28} strokeWidth={1.75} /> : <Menu size={28} strokeWidth={1.75} />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="absolute w-full border-t border-ink/10 bg-white md:hidden">
          <nav className="space-y-1 px-4 pb-8 pt-3" aria-label="Mobile">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="block border-b border-ink/5 py-4 font-display text-xl font-semibold text-ink"
              >
                {link.name}
              </a>
            ))}
            <a href={site.phoneHref} className="btn mt-6 w-full bg-dekker-600 text-white">
              <Phone size={16} strokeWidth={2.2} />
              Call {site.phoneDisplay}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
