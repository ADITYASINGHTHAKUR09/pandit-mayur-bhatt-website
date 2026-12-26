import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, Star, BookOpen, Languages, Sparkles, CheckCircle2, MapPin, MessageCircle, ExternalLink } from 'lucide-react';
import { useLanguage, useSeo } from '../i18n/LanguageContext';
import { PUJA_SERVICES } from '../data/services';
import { GOOGLE_REVIEWS } from '../data/reviews';
import { FAQ_ITEMS } from '../data/faqs';
import { SITE_CONFIG } from '../data/siteConfig';
import { ServiceCard } from '../components/ServiceCard';
import { DiyaIcon, LotusDivider, SubtleMandalaWatermark } from '../components/SacredMotifs';

export const HomePage: React.FC = () => {
  const { language, t } = useLanguage();
  useSeo(t.seo.homeTitle, t.seo.homeDesc);
  const [openFaq, setOpenFaq] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <div className="bg-ivory">
      {/* Editorial Hero Section */}
      <section className="relative overflow-hidden border-b border-ivory-border">
        <SubtleMandalaWatermark className="absolute -top-24 -left-24 w-[420px] h-[420px] opacity-[0.07]" />
        <SubtleMandalaWatermark className="absolute -bottom-32 -right-28 w-[380px] h-[380px] opacity-[0.06]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-surface border border-gold/50 px-4 py-1.5 text-xs font-medium text-maroon shadow-sm">
                <DiyaIcon className="w-4 h-4 text-maroon" />
                <span>{t.hero.eyebrow}</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold text-maroon leading-[1.12] tracking-tight">
                {t.hero.title}
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-ink-light max-w-xl">
                {t.hero.subtitle}
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                <Link
                  to="/book"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-saffron hover:bg-saffron-dark text-white font-medium text-base px-7 py-3.5 shadow-sm transition-colors"
                >
                  <span>{t.hero.bookCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-surface hover:bg-maroon-soft text-maroon border border-gold/70 font-medium text-base px-7 py-3.5 transition-colors"
                >
                  <span>{t.hero.exploreCta}</span>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="pt-6 mt-6 border-t border-ivory-border grid grid-cols-3 gap-4 max-w-lg">
                <div>
                  <div className="font-serif text-2xl sm:text-3xl font-semibold text-maroon">
                    {t.hero.trustYears}
                  </div>
                  <div className="text-xs text-ink-muted mt-0.5">{t.hero.trustYearsLabel}</div>
                </div>
                <div>
                  <div className="font-serif text-2xl sm:text-3xl font-semibold text-maroon">
                    {t.hero.trustFamilies}
                  </div>
                  <div className="text-xs text-ink-muted mt-0.5">{t.hero.trustFamiliesLabel}</div>
                </div>
                <div>
                  <div className="font-serif text-xl sm:text-2xl font-semibold text-maroon pt-1">
                    {t.hero.trustLanguages}
                  </div>
                  <div className="text-xs text-ink-muted mt-0.5">{t.hero.trustLanguagesLabel}</div>
                </div>
              </div>
            </div>

            {/* Hero Editorial Photograph */}
            <div className="lg:col-span-6">
              <div className="relative">
                {/* Subtle Antique Gold Offset Frame */}
                <div
                  className="hidden sm:block absolute -inset-3 rounded-[2rem] border border-gold/45 bg-gold-soft/40 -rotate-1"
                  aria-hidden="true"
                />
                <figure className="relative bg-surface p-2.5 sm:p-3 rounded-[1.75rem] border border-ivory-border shadow-soft overflow-hidden">
                  <div className="aspect-[4/3] rounded-[1.25rem] overflow-hidden bg-ivory-deep">
                    <img
                      src="./images/hero-ceremony.jpg"
                      alt={t.hero.imageCaption}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="flex items-center justify-between gap-2 px-3 pt-3 pb-1 text-xs text-ink-muted">
                    <span className="font-medium text-maroon">{t.hero.imageCaption}</span>
                    <span className="text-gold font-serif text-sm">{t.brand.sanskritLine}</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome & Sacred Pillars */}
      <section className="bg-surface border-b border-ivory-border py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron mb-2">
              {t.welcome.eyebrow}
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-maroon mb-4">
              {t.welcome.title}
            </h2>
            <LotusDivider className="mb-5" />
            <p className="text-base leading-relaxed text-ink-light">{t.welcome.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {t.welcome.pillars.map((pillar, idx) => {
              const Icon = idx === 0 ? BookOpen : idx === 1 ? Languages : Sparkles;
              return (
                <div
                  key={pillar.title}
                  className="bg-ivory rounded-2xl border border-ivory-border p-7 text-center"
                >
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-saffron-soft border border-gold/50 flex items-center justify-center text-maroon">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-maroon mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-light">{pillar.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Puja Services Section */}
      <section className="py-20 bg-ivory bg-mandala-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron mb-2">
              {t.servicesSection.eyebrow}
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-maroon mb-3">
              {t.servicesSection.title}
            </h2>
            <LotusDivider className="mb-4" />
            <p className="text-base text-ink-light">{t.servicesSection.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PUJA_SERVICES.filter((s) => s.featured !== false).map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full bg-surface hover:bg-maroon-soft border border-gold/70 text-maroon font-medium text-sm px-7 py-3 transition-colors"
            >
              <span>{t.servicesSection.viewAll} ({PUJA_SERVICES.length})</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* About Pandit Ji Highlight */}
      <section className="bg-surface border-y border-ivory-border py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="bg-ivory p-3 rounded-[1.75rem] border border-gold/50 shadow-soft max-w-md mx-auto">
                <div className="aspect-[3/4] rounded-[1.25rem] overflow-hidden bg-ivory-deep">
                  <img
                    src="./images/pandit-portrait.jpg"
                    alt={t.brand.name}
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="text-center pt-3 pb-1">
                  <p className="font-serif text-lg text-maroon font-medium">॥ सर्वे भवन्तु सुखिनः ॥</p>
                  <p className="text-[11px] text-ink-muted">May all beings be peaceful and happy</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron">
                {t.about.eyebrow}
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-maroon">
                {t.about.title}
              </h2>
              <p className="text-lg font-medium text-ink leading-relaxed">{t.about.lead}</p>
              <p className="text-base text-ink-light leading-relaxed">{t.about.p1}</p>

              <blockquote className="bg-ivory border-l-4 border-saffron rounded-r-xl p-5 my-4 italic font-serif text-xl text-maroon">
                {t.about.philosophyQuote}
              </blockquote>

              <div className="grid grid-cols-2 gap-4 pt-2">
                {t.about.credentials.map((cred) => (
                  <div
                    key={cred.title}
                    className="bg-ivory rounded-xl border border-ivory-border px-4 py-3"
                  >
                    <div className="text-[11px] uppercase tracking-wider text-ink-muted">
                      {cred.title}
                    </div>
                    <div className="text-sm font-semibold text-maroon mt-0.5">{cred.value}</div>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-maroon hover:text-saffron transition-colors"
                >
                  <span>{t.about.readMore}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron mb-2">
              {t.howItWorks.eyebrow}
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-maroon mb-3">
              {t.howItWorks.title}
            </h2>
            <LotusDivider />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {t.howItWorks.steps.map((step) => (
              <div
                key={step.number}
                className="bg-surface rounded-2xl border border-ivory-border p-7 shadow-card relative"
              >
                <div className="font-serif text-4xl font-semibold text-gold/80 mb-3">
                  {step.number}
                </div>
                <h3 className="font-serif text-2xl font-semibold text-maroon mb-2">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-light">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Google Reviews Section */}
      <section className="bg-surface border-y border-ivory-border py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron mb-2">
                {t.reviews.eyebrow}
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-maroon">
                {t.reviews.title}
              </h2>
              <p className="text-base text-ink-light mt-2">{t.reviews.subtitle}</p>
            </div>

            <a
              href={SITE_CONFIG.googleProfileUrl}
              target="_blank"
              rel="noreferrer"
              className="bg-ivory border border-gold/50 hover:border-saffron transition-colors rounded-2xl px-5 py-3.5 inline-flex items-center gap-4 shrink-0"
            >
              <div>
                <div className="flex items-center gap-1 text-saffron">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-saffron text-saffron" />
                  ))}
                </div>
                <div className="text-xs text-ink-muted mt-1">{t.reviews.basedOn}</div>
              </div>
              <div className="border-l border-ivory-border pl-4 text-right">
                <div className="font-serif text-2xl font-semibold text-maroon leading-none">
                  {t.reviews.ratingText}
                </div>
                <div className="text-[11px] font-medium text-sage mt-1">
                  {t.reviews.googleBadge}
                </div>
              </div>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {GOOGLE_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="bg-ivory rounded-2xl border border-ivory-border p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-saffron text-saffron" />
                      ))}
                    </div>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-surface border border-gold/40 text-maroon">
                      {review.ceremony[language]}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base leading-relaxed text-ink italic">
                    “{review.text[language]}”
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-4 mt-5 border-t border-ivory-border text-xs">
                  <div>
                    <div className="font-semibold text-maroon flex items-center gap-1.5">
                      <span>{review.author}</span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-sage" />
                    </div>
                    <div className="text-ink-muted">{review.location[language]}</div>
                  </div>
                  <span className="text-ink-muted">{review.date}</span>
                </div>
              </article>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 mt-10">
            <a
              href={SITE_CONFIG.googleProfileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-surface hover:bg-maroon-soft border border-gold/70 text-maroon text-sm font-medium px-6 py-2.5 transition-colors"
            >
              <span>Read all Google reviews</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={SITE_CONFIG.googleProfileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-saffron hover:bg-saffron-dark text-white text-sm font-medium px-6 py-2.5 transition-colors"
            >
              <Star className="w-3.5 h-3.5" />
              <span>{t.reviews.leaveReview}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Areas Covered Section */}
      <section className="py-16 bg-ivory border-b border-ivory-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron mb-2">
            Service Coverage
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-maroon mb-3">
            Available Across London &amp; the UK
          </h2>
          <LotusDivider className="mb-5" />
          <p className="text-base text-ink-light max-w-2xl mx-auto mb-7">
            Serving families across Greater London, Hertfordshire, Buckinghamshire, and surrounding
            counties—with UK-wide travel gladly arranged for weddings and special ceremonies.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8">
            {[
              'London',
              'Harrow',
              'Wembley',
              'Watford',
              'Hertfordshire',
              'Buckinghamshire',
              'Milton Keynes',
              'Amersham',
              'Chesham',
              'Leicester',
              'UK-Wide by Arrangement',
            ].map((area) => (
              <span
                key={area}
                className="inline-flex items-center gap-1.5 rounded-full bg-surface border border-gold/45 px-4 py-1.5 text-sm text-maroon font-medium shadow-sm"
              >
                <MapPin className="w-3.5 h-3.5 text-saffron" />
                <span>{area}</span>
              </span>
            ))}
          </div>

          <a
            href={`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
              'Namaste Pandit Mayur Bhatt, I would like to check availability for my postcode.'
            )}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-sage hover:opacity-95 text-white font-medium text-sm px-6 py-3 transition-opacity"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send Your Postcode to Check Availability</span>
          </a>
        </div>
      </section>

      {/* Photo Gallery Section */}
      <section className="py-18 py-20 bg-surface border-b border-ivory-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron mb-2">
              Ceremony Gallery
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-maroon mb-3">
              Moments from Sacred Ceremonies
            </h2>
            <LotusDivider />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                src: './images/pandit-portrait.jpg',
                caption: 'Floral Ganesha Mandap · Pandit Mayur Bhatt',
              },
              {
                src: './images/real/rudrabhishek-shiva.jpg',
                caption: 'Rudrabhishek · Sacred Shiva Lingam Altar',
              },
              {
                src: './images/real/satyanarayan-setup.jpg',
                caption: 'Satyanarayan Puja & Katha Setup',
              },
              {
                src: './images/real/ganesh-festival-altar.jpg',
                caption: 'Festival Ganesh & Lakshmi Altar',
              },
              {
                src: './images/pandit-mandap-alt.jpg',
                caption: 'Wedding Mandap Welcome · Namaste',
              },
              {
                src: './images/real/mahamrityunjaya-panchdev.jpg',
                caption: 'Mahamrityunjaya & Panchdevta Pujan',
              },
              {
                src: './images/real/havan-fire.jpg',
                caption: 'Sacred Vedic Havan & Fire Ritual',
              },
              {
                src: './images/real/engagement-supari.jpg',
                caption: 'Engagement · Sacred Supari Ritual',
              },
            ].map((item) => (
              <figure
                key={item.src}
                className="bg-ivory p-2.5 rounded-2xl border border-ivory-border shadow-card flex flex-col"
              >
                <div className="aspect-[4/5] rounded-xl overflow-hidden bg-ivory-deep">
                  <img
                    src={item.src}
                    alt={item.caption}
                    className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <figcaption className="text-xs text-center font-medium text-maroon pt-3 pb-1 px-1">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-ivory">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron mb-2">
              {t.faq.eyebrow}
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-maroon mb-3">
              {t.faq.title}
            </h2>
            <LotusDivider className="mb-3" />
            <p className="text-base text-ink-light">{t.faq.subtitle}</p>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaq === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-surface rounded-2xl border border-ivory-border overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : item.id)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-ivory/60 transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif text-xl font-semibold text-maroon">
                      {item.question[language]}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-gold shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm sm:text-base leading-relaxed text-ink-light border-t border-ivory-border/60">
                      {item.answer[language]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Warm Closing CTA */}
      <section className="py-16 bg-saffron-soft border-t border-gold/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-serif text-lg text-maroon mb-2">{t.brand.sanskritLine}</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-maroon mb-4">
            {t.booking.title}
          </h2>
          <p className="text-base text-ink-light max-w-2xl mx-auto mb-8">
            {t.booking.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3.5">
            <Link
              to="/book"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-maroon hover:bg-maroon-dark text-white font-medium text-base px-8 py-3.5 transition-colors"
            >
              <span>{t.hero.bookCta}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full bg-surface hover:bg-ivory text-maroon border border-gold/70 font-medium text-base px-8 py-3.5 transition-colors"
            >
              {t.contact.whatsappCta}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
