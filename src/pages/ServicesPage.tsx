import React, { useState } from 'react';
import { useLanguage, useSeo } from '../i18n/LanguageContext';
import { PUJA_SERVICES } from '../data/services';
import { ServiceCategory } from '../types';
import { ServiceCard } from '../components/ServiceCard';
import { LotusDivider } from '../components/SacredMotifs';

const CATEGORIES: ServiceCategory[] = ['all', 'home', 'life_events', 'weddings', 'spiritual'];

export const ServicesPage: React.FC = () => {
  const { t } = useLanguage();
  useSeo(t.seo.servicesTitle, t.seo.servicesDesc);
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('all');

  const filtered =
    selectedCategory === 'all'
      ? PUJA_SERVICES
      : PUJA_SERVICES.filter((s) => s.category === selectedCategory);

  return (
    <div className="bg-ivory min-h-[75vh]">
      <section className="border-b border-ivory-border py-16 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron mb-2">
            {t.servicesSection.eyebrow}
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-maroon mb-4">
            {t.servicesSection.title}
          </h1>
          <LotusDivider className="mb-4" />
          <p className="text-base sm:text-lg text-ink-light max-w-2xl mx-auto">
            {t.servicesSection.subtitle}
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mt-9">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-medium border transition-colors ${
                    active
                      ? 'bg-maroon text-white border-maroon'
                      : 'bg-ivory text-ink-light border-ivory-border hover:border-gold hover:text-maroon'
                  }`}
                >
                  {t.servicesSection.categories[cat]}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-mandala-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
