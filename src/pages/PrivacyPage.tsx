import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { useLanguage, useSeo } from '../i18n/LanguageContext';
import { SITE_CONFIG } from '../data/siteConfig';
import { LotusDivider } from '../components/SacredMotifs';

export const PrivacyPage: React.FC = () => {
  const { t } = useLanguage();
  useSeo(`Privacy Policy — ${t.brand.name}`, 'Privacy policy for Pandit Mayur Bhatt Hindu priest services.');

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
            <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-sage-soft border border-sage/30 flex items-center justify-center text-sage">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h1 className="font-serif text-4xl font-semibold text-maroon mb-2">Privacy Policy</h1>
            <LotusDivider className="mb-2" />
            <p className="text-xs text-ink-muted">Last updated: December 2026</p>
          </div>

          <section className="space-y-2 text-sm sm:text-base leading-relaxed text-ink-light">
            <h2 className="font-serif text-2xl font-semibold text-maroon">1. Information We Collect</h2>
            <p>
              When you submit a puja booking request or enquiry, we may collect your name, email address,
              telephone or WhatsApp number, ceremony date, venue postcode/address, language preference, and
              any family notes you voluntarily share so Pandit Mayur Bhatt can prepare your ceremony.
            </p>
          </section>

          <section className="space-y-2 text-sm sm:text-base leading-relaxed text-ink-light">
            <h2 className="font-serif text-2xl font-semibold text-maroon">2. How We Use Your Details</h2>
            <p>
              Your details are used strictly to confirm auspicious muhurat timings, send samagri checklists,
              coordinate ceremony logistics, and respond to your enquiries. We never sell or share your
              personal information with third-party marketers.
            </p>
          </section>

          <section className="space-y-2 text-sm sm:text-base leading-relaxed text-ink-light">
            <h2 className="font-serif text-2xl font-semibold text-maroon">3. Cookies &amp; Preferences</h2>
            <p>
              This website stores your selected display language (English, Hindi, or Gujarati) and cookie
              consent choice locally in your browser so your browsing experience remains consistent.
            </p>
          </section>

          <section className="space-y-2 text-sm sm:text-base leading-relaxed text-ink-light">
            <h2 className="font-serif text-2xl font-semibold text-maroon">4. Payments</h2>
            <p>
              No debit or credit card details are stored on this website. Any agreed deposit or dakshina
              payments are arranged securely via bank transfer, in person, or a PCI-compliant payment provider.
            </p>
          </section>

          <section className="space-y-2 text-sm sm:text-base leading-relaxed text-ink-light">
            <h2 className="font-serif text-2xl font-semibold text-maroon">5. Your Rights &amp; Contact</h2>
            <p>
              Under UK GDPR, you may request access to, correction of, or deletion of your personal data at
              any time by emailing{' '}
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
