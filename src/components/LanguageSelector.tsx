import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { LANGUAGE_META } from '../i18n/translations';
import { Language } from '../types';

const LANG_ORDER: Language[] = ['en-GB', 'hi', 'gu'];

export const LanguageSelector: React.FC<{ variant?: 'desktop' | 'mobile' | 'topbar' }> = ({
  variant = 'desktop',
}) => {
  const { language, setLanguage, t } = useLanguage();

  if (variant === 'topbar') {
    return (
      <div
        className="inline-flex items-center gap-0.5 rounded-full bg-white/15 border border-gold/40 p-0.5"
        role="group"
        aria-label={t.nav.language}
      >
        {LANG_ORDER.map((code) => {
          const meta = LANGUAGE_META[code];
          const active = language === code;
          return (
            <button
              key={code}
              type="button"
              onClick={() => setLanguage(code)}
              title={meta.label}
              aria-pressed={active}
              className={`px-2.5 py-0.5 rounded-full text-[11px] sm:text-xs font-medium transition-colors whitespace-nowrap ${
                active
                  ? 'bg-saffron text-white shadow-sm'
                  : 'text-ivory/90 hover:text-white hover:bg-white/10'
              }`}
            >
              {meta.nativeLabel}
            </button>
          );
        })}
      </div>
    );
  }

  if (variant === 'mobile') {
    return (
      <div className="pt-3 border-t border-ivory-border">
        <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-ink-muted mb-2.5">
          <Globe className="w-3.5 h-3.5 text-gold" />
          <span>{t.nav.language}</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {LANG_ORDER.map((code) => {
            const meta = LANGUAGE_META[code];
            const active = language === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => setLanguage(code)}
                className={`py-2 px-2 rounded-lg text-sm font-medium border transition-colors ${
                  active
                    ? 'bg-maroon text-white border-maroon'
                    : 'bg-surface text-ink border-ivory-border hover:border-gold'
                }`}
                aria-pressed={active}
              >
                {meta.nativeLabel}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div
      className="inline-flex items-center rounded-full border border-ivory-border bg-surface p-0.5 shadow-sm"
      role="group"
      aria-label={t.nav.language}
    >
      {LANG_ORDER.map((code) => {
        const meta = LANGUAGE_META[code];
        const active = language === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLanguage(code)}
            title={meta.label}
            aria-pressed={active}
            className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
              active
                ? 'bg-maroon text-white'
                : 'text-ink-light hover:text-maroon hover:bg-ivory'
            }`}
          >
            {meta.nativeLabel}
          </button>
        );
      })}
    </div>
  );
};
