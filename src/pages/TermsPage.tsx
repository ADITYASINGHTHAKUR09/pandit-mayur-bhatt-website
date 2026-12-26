import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ScrollText } from 'lucide-react';
import { useLanguage, useSeo } from '../i18n/LanguageContext';
import { SITE_CONFIG } from '../data/siteConfig';
import { LotusDivider } from '../components/SacredMotifs';

export const TermsPage: React.FC = () => {
  const { t } = useLanguage();
  useSeo(`Terms & Conditions — ${t.brand.name}`, 'Terms and conditions for booking Hindu ceremonies with Pandit Mayur Bhatt.');

  return (
    <div className="bg-ivory py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-ink-muted hover:text-maroon transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.nav.home}</span>
        </Link>

        <div className="bg-surface rounded-3xl border border-ivory-border shadow-card p-8 sm:p-10 space-y-6">
          <div className="text-center mb-6">
            <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-saffron-soft border border-gold/40 flex items-center justify-center text-maroon">
              <ScrollText className="w-6 h-6" />
            </div>
            <h1 className="font-serif text-4xl font-semibold text-maroon mb-2">Terms &amp; Conditions</h1>
            <LotusDivider className="mb-2" />
            <p className="text-xs text-ink-muted">Last updated: December 2026</p>
          </div>

          <section className="space-y-2 text-sm sm:text-base leading-relaxed text-ink-light">
            <h2 className="font-serif text-2xl font-semibold text-maroon">1. Bookings &amp; Confirmation</h2>
            <p>
              Submitting an online request or WhatsApp message does not automatically reserve a date. A booking
              is confirmed once Pandit Mayur Bhatt agrees the ceremony details, muhurat timing, travel costs
              (if outside core areas), dakshina, and any requested deposit.
            </p>
          </section>

          <section className="space-y-2 text-sm sm:text-base leading-relaxed text-ink-light">
            <h2 className="font-serif text-2xl font-semibold text-maroon">2. Dakshina, Travel &amp; Samagri</h2>
            <p>
              Suggested dakshina amounts displayed on the website serve as guidance. Travel outside Greater
              London and optional samagri arrangements are discussed transparently before confirmation.
            </p>
          </section>

          <section className="space-y-2 text-sm sm:text-base leading-relaxed text-ink-light">
            <h2 className="font-serif text-2xl font-semibold text-maroon">3. Venue Safety, Havan &amp; Smoke Alarms</h2>
            <p>
              For ceremonies involving a sacred fire (Havan / Yagya), the host or venue is responsible for
              confirming venue permissions, ventilation, and smoke-alarm safety prior to the ceremony.
              Low-smoke indoor havan options are gladly available upon request.
            </p>
          </section>

          <section className="space-y-2 text-sm sm:text-base leading-relaxed text-ink-light">
            <h2 className="font-serif text-2xl font-semibold text-maroon">4. Changes &amp; Cancellations</h2>
            <p>
              Please notify us as early as possible if your date or timing changes. We will always do our best
              to accommodate rescheduling peacefully based on availability.
            </p>
          </section>

          <section className="space-y-2 text-sm sm:text-base leading-relaxed text-ink-light">
            <h2 className="font-serif text-2xl font-semibold text-maroon">5. Enquiries</h2>
            <p>
              For questions about these terms, please contact{' '}
              <a href={`mailto:${SITE_CONFIG.email}`} className="text-maroon font-medium underline">
                {SITE_CONFIG.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
