import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, MessageCircle, Instagram, Youtube, Facebook, Star, Check, Copy } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { PUJA_SERVICES } from '../data/services';
import { SITE_CONFIG } from '../data/siteConfig';
import { LotusDivider, OmSymbol } from './SacredMotifs';

export const Footer: React.FC = () => {
  const { language, t } = useLanguage();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, value: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  const iconFor = (id: string) => {
    if (id === 'instagram') return Instagram;
    if (id === 'youtube') return Youtube;
    if (id === 'facebook') return Facebook;
    if (id === 'google') return Star;
    return MessageCircle;
  };

  return (
    <footer className="bg-ivory-deep border-t border-ivory-border text-ink no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-surface border border-gold/60 flex items-center justify-center text-maroon">
                <OmSymbol className="w-6 h-6" />
              </div>
              <div>
                <div className="font-serif text-xl font-semibold text-maroon leading-none">
                  {t.brand.name}
                </div>
                <div className="text-[11px] text-ink-muted mt-1">{t.brand.subtitle}</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-ink-light mb-5">{t.footer.tagline}</p>
            <div className="space-y-2">
              {SITE_CONFIG.socials.map((social) => {
                const Icon = iconFor(social.id);
                const isCopied = copiedId === social.id;
                const isWa = social.id === 'whatsapp';
                return (
                  <div
                    key={social.id}
                    className="flex items-center justify-between gap-2 rounded-xl bg-surface border border-ivory-border px-3 py-2 text-xs hover:border-gold/70 transition-colors"
                  >
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2.5 min-w-0 text-ink hover:text-maroon transition-colors"
                    >
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                          isWa ? 'bg-sage text-white' : 'bg-saffron-soft text-maroon'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </span>
                      <span className="truncate">
                        <span className="font-semibold text-maroon mr-1.5">{social.platform}:</span>
                        <span className="text-ink-light">{social.handle}</span>
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(social.id, social.handle)}
                      title={`Copy ${social.platform} handle`}
                      aria-label={`Copy ${social.platform} handle`}
                      className="p-1.5 rounded-lg text-ink-muted hover:text-maroon hover:bg-ivory transition-colors shrink-0"
                    >
                      {isCopied ? (
                        <Check className="w-3.5 h-3.5 text-sage" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-maroon mb-4">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm text-ink-light">
              <li>
                <Link to="/" className="hover:text-maroon transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-maroon transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-maroon transition-colors">
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link to="/book" className="hover:text-maroon transition-colors">
                  {t.nav.bookPuja}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-maroon transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Pujas */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-maroon mb-4">
              {t.footer.sacredServices}
            </h3>
            <ul className="space-y-2.5 text-sm text-ink-light">
              {PUJA_SERVICES.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="hover:text-maroon transition-colors"
                  >
                    {service.name[language]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-maroon mb-4">
              {t.footer.connect}
            </h3>
            <ul className="space-y-3 text-sm text-ink-light">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-saffron shrink-0 mt-0.5" />
                <a href="tel:+447466606713" className="hover:text-maroon">
                  +44 7466 606713
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-saffron shrink-0 mt-0.5" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-maroon break-all">
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-saffron shrink-0 mt-0.5" />
                <span>{t.contact.locationValue}</span>
              </li>
            </ul>
          </div>
        </div>

        <LotusDivider className="my-10" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-muted">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1">
            <p>{t.footer.copyright}</p>
            <Link to="/privacy" className="hover:text-maroon underline underline-offset-2">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-maroon underline underline-offset-2">
              Terms &amp; Conditions
            </Link>
          </div>
          <p className="text-maroon/80 font-medium">{t.footer.blessing}</p>
        </div>

        <p className="text-center text-xs text-ink-muted mt-4">
          Built by <span className="font-semibold tracking-wide text-maroon">ADITYASINGH THAKUR</span>
        </p>
      </div>
    </footer>
  );
};
