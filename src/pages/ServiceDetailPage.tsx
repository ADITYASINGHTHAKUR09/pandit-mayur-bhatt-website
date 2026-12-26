import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Globe, MessageCircle, Sparkles } from 'lucide-react';
import { useLanguage, useSeo } from '../i18n/LanguageContext';
import { PUJA_SERVICES } from '../data/services';
import { ServiceCard } from '../components/ServiceCard';

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams();
  const { language, t } = useLanguage();
  const service = PUJA_SERVICES.find((s) => s.slug === slug) ?? PUJA_SERVICES[0];
  const others = PUJA_SERVICES.filter((s) => s.id !== service.id).slice(0, 3);

  useSeo(
    `${service.name[language]} — ${t.brand.name}`,
    service.shortDescription[language]
  );

  const waText = encodeURIComponent(
    `Namaste Pandit Mayur Bhatt, I would like to enquire about ${service.name['en-GB']}.`
  );

  return (
    <div className="bg-ivory">
      <section className="bg-surface border-b border-ivory-border py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm text-ink-muted hover:text-maroon transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.serviceDetail.backToServices}</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-gold/40 shadow-soft bg-ivory-deep">
                <img
                  src={service.image}
                  alt={service.name[language]}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block bg-saffron-soft text-maroon border border-gold/50 text-xs font-medium px-3 py-1 rounded-full">
                {t.servicesSection.categories[service.category]}
              </span>

              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-maroon leading-tight">
                {service.name[language]}
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-ink-light">
                {service.fullDescription[language]}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                <div className="bg-ivory rounded-xl border border-ivory-border p-3.5">
                  <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-ink-muted">
                    <Clock className="w-3.5 h-3.5 text-gold" />
                    <span>{t.serviceDetail.durationLabel}</span>
                  </div>
                  <div className="text-sm font-semibold text-maroon mt-1">
                    {service.durationHours}
                  </div>
                </div>
                <div className="bg-ivory rounded-xl border border-ivory-border p-3.5">
                  <div className="text-[11px] uppercase tracking-wider text-ink-muted">
                    {t.serviceDetail.dakshinaLabel}
                  </div>
                  <div className="text-lg font-serif font-semibold text-maroon mt-0.5">
                    £{service.suggestedDakshina}
                  </div>
                </div>
                <div className="bg-ivory rounded-xl border border-ivory-border p-3.5 col-span-2 sm:col-span-1">
                  <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-ink-muted">
                    <Globe className="w-3.5 h-3.5 text-gold" />
                    <span>{t.serviceDetail.languagesLabel}</span>
                  </div>
                  <div className="text-xs font-medium text-maroon mt-1">
                    {t.serviceDetail.languagesValue}
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-3">
                <Link
                  to={`/book?service=${service.slug}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-saffron hover:bg-saffron-dark text-white font-medium px-7 py-3.5 shadow-sm transition-colors"
                >
                  <span>{t.serviceDetail.bookThisCeremony}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`https://wa.me/447700900123?text=${waText}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-sage hover:opacity-95 text-white font-medium px-6 py-3.5 transition-opacity"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.serviceDetail.whatsappEnquiry}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Details Body */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="bg-surface rounded-2xl border border-ivory-border p-7 shadow-card">
            <h2 className="font-serif text-2xl font-semibold text-maroon mb-3">
              {t.serviceDetail.sacredSignificance}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-ink-light">
              {service.significance[language]}
            </p>
          </div>

          <div className="bg-surface rounded-2xl border border-ivory-border p-7 shadow-card">
            <h2 className="font-serif text-2xl font-semibold text-maroon mb-4">
              {t.serviceDetail.whatsIncluded}
            </h2>
            <ul className="space-y-3">
              {service.includes[language].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-light">
                  <CheckCircle2 className="w-4 h-4 text-sage shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-saffron-soft rounded-2xl border border-gold/50 p-7">
            <div className="flex items-center gap-2 text-maroon mb-3">
              <Sparkles className="w-5 h-5 text-saffron" />
              <h2 className="font-serif text-2xl font-semibold">
                {t.serviceDetail.samagriGuidance}
              </h2>
            </div>
            <p className="text-sm sm:text-base leading-relaxed text-ink-light mb-5">
              {service.samagriNote[language]}
            </p>
            <div className="pt-4 border-t border-gold/40 flex items-center justify-between text-sm">
              <span className="text-ink-muted">{t.serviceDetail.depositLabel}</span>
              <span className="font-semibold text-maroon">£{service.depositAmount}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Other Ceremonies */}
      <section className="py-16 bg-surface border-t border-ivory-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-maroon text-center mb-10">
            {t.serviceDetail.otherServices}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {others.map((other) => (
              <ServiceCard key={other.id} service={other} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
