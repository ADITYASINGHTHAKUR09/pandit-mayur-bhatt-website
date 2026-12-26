import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { useLanguage, useSeo } from '../i18n/LanguageContext';
import { LotusDivider, SubtleMandalaWatermark } from '../components/SacredMotifs';

export const AboutPage: React.FC = () => {
  const { t } = useLanguage();
  useSeo(t.seo.aboutTitle, t.seo.aboutDesc);

  return (
    <div className="bg-ivory">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-ivory-border py-16">
        <SubtleMandalaWatermark className="absolute -right-24 -top-24 w-96 h-96 opacity-[0.06]" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron mb-2">
            {t.about.eyebrow}
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-maroon mb-4">
            {t.about.title}
          </h1>
          <LotusDivider className="mb-5" />
          <p className="text-lg text-ink-light leading-relaxed">{t.about.lead}</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <div className="bg-ivory p-3 rounded-[1.75rem] border border-gold/50 shadow-soft">
                <div className="aspect-[3/4] rounded-[1.25rem] overflow-hidden bg-ivory-deep">
                  <img
                    src="./images/pandit-portrait.jpg"
                    alt={t.brand.name}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-base sm:text-lg leading-relaxed text-ink">{t.about.p1}</p>
              <p className="text-base sm:text-lg leading-relaxed text-ink-light">{t.about.p2}</p>

              <div className="bg-ivory rounded-2xl border border-gold/40 p-6">
                <h2 className="font-serif text-2xl font-semibold text-maroon mb-2">
                  {t.about.lineageTitle}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-ink-light">
                  {t.about.lineageText}
                </p>
              </div>

              <div className="bg-saffron-soft border-l-4 border-saffron rounded-r-2xl p-6">
                <div className="text-xs uppercase tracking-wider text-maroon/80 mb-1.5">
                  {t.about.philosophyTitle}
                </div>
                <blockquote className="font-serif text-2xl italic text-maroon leading-snug">
                  {t.about.philosophyQuote}
                </blockquote>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {t.about.credentials.map((cred) => (
                  <div
                    key={cred.title}
                    className="bg-ivory rounded-xl border border-ivory-border p-4"
                  >
                    <div className="text-xs uppercase tracking-wider text-ink-muted">
                      {cred.title}
                    </div>
                    <div className="font-medium text-maroon mt-1">{cred.value}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-4">
                <Link
                  to="/book"
                  className="inline-flex items-center gap-2 rounded-full bg-saffron hover:bg-saffron-dark text-white font-medium px-6 py-3 transition-colors"
                >
                  <span>{t.hero.bookCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="https://wa.me/447466606713"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-sage hover:opacity-95 text-white font-medium px-6 py-3 transition-opacity"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.contact.whatsappCta}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
