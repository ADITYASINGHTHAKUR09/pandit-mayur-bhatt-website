import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { PujaService } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface ServiceCardProps {
  service: PujaService;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const { language, t } = useLanguage();

  return (
    <article className="sacred-card bg-surface rounded-2xl border border-ivory-border overflow-hidden flex flex-col h-full shadow-card">
      <div className="relative aspect-[4/3] overflow-hidden bg-ivory-deep">
        {service.image ? (
          <img
            src={service.image}
            alt={service.name[language]}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-ivory to-ivory-deep border-b border-ivory-border text-maroon/70">
            <span className="font-serif text-5xl text-gold mb-2" aria-hidden="true">ॐ</span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-ink-muted">
              {t.brand.name}
            </span>
          </div>
        )}
        <span className="absolute top-3 left-3 bg-surface/95 text-maroon text-xs font-medium px-3 py-1 rounded-full border border-gold/40">
          {t.servicesSection.categories[service.category]}
        </span>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-2 text-xs text-ink-muted mb-2.5">
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-gold" />
            {service.durationHours}
          </span>
        </div>

        <h3 className="font-serif text-2xl font-semibold text-maroon leading-snug mb-2">
          {service.name[language]}
        </h3>

        <p className="text-sm leading-relaxed text-ink-light mb-6 flex-1">
          {service.shortDescription[language]}
        </p>

        <div className="pt-4 border-t border-ivory-border flex items-center justify-between gap-3">
          <Link
            to={`/services/${service.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-maroon hover:text-saffron transition-colors"
          >
            <span>{t.servicesSection.learnMore}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            to={`/book?service=${service.slug}`}
            className="inline-flex items-center justify-center rounded-full bg-saffron hover:bg-saffron-dark text-white text-sm font-medium px-4 py-2 transition-colors"
          >
            {t.servicesSection.bookNow}
          </Link>
        </div>
      </div>
    </article>
  );
};
