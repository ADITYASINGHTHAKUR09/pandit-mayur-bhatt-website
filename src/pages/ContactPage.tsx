import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Instagram,
  Youtube,
  Facebook,
  Star,
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';
import { useLanguage, useSeo } from '../i18n/LanguageContext';
import { SITE_CONFIG } from '../data/siteConfig';
import { LotusDivider } from '../components/SacredMotifs';

export const ContactPage: React.FC = () => {
  const { t } = useLanguage();
  useSeo(t.seo.contactTitle, t.seo.contactDesc);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, value: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="bg-ivory pb-20">
      <section className="bg-surface border-b border-ivory-border py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron mb-2">
            {t.contact.eyebrow}
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-maroon mb-3">
            {t.contact.title}
          </h1>
          <LotusDivider className="mb-4" />
          <p className="text-base sm:text-lg text-ink-light max-w-2xl mx-auto">
            {t.contact.subtitle}
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Contact Details */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-surface rounded-3xl border border-ivory-border shadow-card p-7 space-y-5">
            {[
              {
                icon: Phone,
                label: t.contact.phoneLabel,
                value: '+44 7466 606713',
                href: 'tel:+447466606713',
              },
              {
                icon: MessageCircle,
                label: t.contact.whatsappLabel,
                value: '+44 7466 606713',
                href: 'https://wa.me/447466606713',
              },
              {
                icon: Mail,
                label: t.contact.emailLabel,
                value: SITE_CONFIG.email,
                href: `mailto:${SITE_CONFIG.email}`,
              },
              {
                icon: MapPin,
                label: t.contact.locationLabel,
                value: t.contact.locationValue,
              },
              {
                icon: Clock,
                label: t.contact.hoursLabel,
                value: t.contact.hoursValue,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-saffron-soft border border-gold/40 flex items-center justify-center text-maroon shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-ink-muted">
                      {item.label}
                    </div>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                        className="text-sm font-semibold text-maroon hover:text-saffron transition-colors break-all"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <div className="text-sm font-medium text-ink">{item.value}</div>
                    )}
                  </div>
                </div>
              );
            })}

            <div className="pt-4 border-t border-ivory-border">
              <a
                href="https://wa.me/447466606713"
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-sage hover:opacity-95 text-white font-medium py-3 transition-opacity"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.contact.whatsappCta}</span>
              </a>
            </div>
          </div>

          <div className="bg-surface rounded-3xl border border-ivory-border shadow-card p-6">
            <h2 className="font-serif text-xl font-semibold text-maroon mb-4">
              {t.contact.socialTitle}
            </h2>
            <div className="space-y-2.5">
              {SITE_CONFIG.socials.map((social) => {
                const Icon =
                  social.id === 'instagram'
                    ? Instagram
                    : social.id === 'youtube'
                    ? Youtube
                    : social.id === 'facebook'
                    ? Facebook
                    : social.id === 'google'
                    ? Star
                    : MessageCircle;
                const isCopied = copiedId === social.id;
                const isWa = social.id === 'whatsapp';
                return (
                  <div
                    key={social.id}
                    className="flex items-center justify-between gap-3 rounded-2xl bg-ivory border border-ivory-border px-4 py-3 hover:border-gold/70 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                          isWa ? 'bg-sage text-white' : 'bg-saffron-soft text-maroon border border-gold/40'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-maroon">{social.platform}</div>
                        <div className="text-xs text-ink-light truncate">{social.handle}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCopy(social.id, social.handle)}
                        className="inline-flex items-center gap-1 rounded-full bg-surface border border-ivory-border px-2.5 py-1.5 text-[11px] font-medium text-maroon hover:border-saffron transition-colors"
                        title={`Copy ${social.platform} handle`}
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3 h-3 text-sage" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${social.platform}`}
                        className="p-1.5 rounded-full bg-surface border border-ivory-border text-maroon hover:border-saffron hover:text-saffron transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Message Form */}
        <div className="lg:col-span-7 bg-surface rounded-3xl border border-ivory-border shadow-card p-7 sm:p-9">
          <h2 className="font-serif text-3xl font-semibold text-maroon mb-5">
            {t.contact.formTitle}
          </h2>

          {sent && (
            <div className="mb-6 rounded-2xl bg-sage-soft border border-sage/40 p-4 flex items-center gap-3 text-sm text-ink">
              <CheckCircle2 className="w-5 h-5 text-sage shrink-0" />
              <span>{t.contact.sentSuccess}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="c-name" className="block text-sm font-medium text-maroon mb-2">
                {t.booking.fullName}
              </label>
              <input
                id="c-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.booking.fullNamePlaceholder}
                className="w-full rounded-xl border border-ivory-border bg-ivory px-4 py-3 text-ink focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/20"
              />
            </div>

            <div>
              <label htmlFor="c-email" className="block text-sm font-medium text-maroon mb-2">
                {t.booking.email}
              </label>
              <input
                id="c-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.booking.emailPlaceholder}
                className="w-full rounded-xl border border-ivory-border bg-ivory px-4 py-3 text-ink focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/20"
              />
            </div>

            <div>
              <label htmlFor="c-msg" className="block text-sm font-medium text-maroon mb-2">
                {t.contact.messageLabel}
              </label>
              <textarea
                id="c-msg"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.contact.messagePlaceholder}
                className="w-full rounded-xl border border-ivory-border bg-ivory px-4 py-3 text-ink focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/20"
              />
            </div>

            <button
              type="submit"
              className="rounded-full bg-saffron hover:bg-saffron-dark text-white font-semibold px-8 py-3.5 transition-colors"
            >
              {t.contact.sendButton}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
