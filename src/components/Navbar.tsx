import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSelector } from './LanguageSelector';
import { OmSymbol } from './SacredMotifs';

export const Navbar: React.FC = () => {
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/about', label: t.nav.about },
    { to: '/services', label: t.nav.services },
    { to: '/contact', label: t.nav.contact },
  ];

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-ivory/95 backdrop-blur-sm border-b border-ivory-border">
      {/* Sacred top bar with always-visible language selector */}
      <div className="bg-maroon text-ivory/95 py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs tracking-wide">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-serif text-sm">{t.brand.sanskritLine}</span>
            <span className="hidden sm:inline text-gold">·</span>
            <span className="hidden sm:inline truncate">{t.brand.subtitle}</span>
          </div>
          <LanguageSelector variant="topbar" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group" onClick={closeMenu}>
            <div className="w-11 h-11 rounded-full bg-saffron-soft border border-gold/50 flex items-center justify-center text-maroon group-hover:bg-saffron/15 transition-colors">
              <OmSymbol className="w-7 h-7" />
            </div>
            <div className="leading-tight">
              <div className="font-serif text-2xl font-semibold text-maroon tracking-tight">
                {t.brand.name}
              </div>
              <div className="text-[11px] uppercase tracking-[0.14em] text-ink-muted hidden md:block">
                {t.brand.subtitle}
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors relative py-1 ${
                    isActive
                      ? 'text-maroon after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-saffron after:rounded-full'
                      : 'text-ink-light hover:text-maroon'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/book"
              className="inline-flex items-center justify-center rounded-full bg-saffron hover:bg-saffron-dark text-white font-medium text-sm px-5 py-2.5 shadow-sm transition-colors whitespace-nowrap"
            >
              {t.nav.bookPuja}
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              to="/book"
              onClick={closeMenu}
              className="hidden sm:inline-flex items-center rounded-full bg-saffron hover:bg-saffron-dark text-white font-medium text-xs px-4 py-2 transition-colors"
            >
              {t.nav.bookPuja}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="p-2 rounded-lg border border-ivory-border bg-surface text-maroon hover:bg-saffron-soft transition-colors"
              aria-label={mobileOpen ? t.common.closeMenu : t.common.openMenu}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-ivory-border bg-ivory px-4 pt-3 pb-6 shadow-soft">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-maroon-soft text-maroon'
                      : 'text-ink hover:bg-saffron-soft hover:text-maroon'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4">
            <Link
              to="/book"
              onClick={closeMenu}
              className="w-full inline-flex items-center justify-center rounded-full bg-saffron hover:bg-saffron-dark text-white font-medium text-base px-5 py-3 shadow-sm transition-colors"
            >
              {t.nav.bookPuja}
            </Link>
          </div>

          <div className="mt-4">
            <LanguageSelector variant="mobile" />
          </div>
        </div>
      )}
    </header>
  );
};
