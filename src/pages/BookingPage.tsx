import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  CreditCard,
  Landmark,
  HeartHandshake,
  ShieldCheck,
  MessageCircle,
  Calendar,
  Clock,
  Globe,
} from 'lucide-react';
import { useLanguage, useSeo } from '../i18n/LanguageContext';
import { LANGUAGE_META } from '../i18n/translations';
import { PUJA_SERVICES } from '../data/services';
import { useBookings } from '../context/BookingContext';
import { BookingRecord, Language, PaymentMethod } from '../types';
import { LotusDivider } from '../components/SacredMotifs';

interface FormErrors {
  serviceId?: string;
  customerName?: string;
  email?: string;
  phone?: string;
  preferredDate?: string;
  venueAddress?: string;
}

export const BookingPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { language, t } = useLanguage();
  const { addBooking } = useBookings();
  useSeo(t.seo.bookingTitle, t.seo.bookingDesc);

  const initialSlug = searchParams.get('service');
  const initialService =
    PUJA_SERVICES.find((s) => s.slug === initialSlug)?.id ?? PUJA_SERVICES[0].id;

  const [serviceId, setServiceId] = useState(initialService);
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('10:00');
  const [venueAddress, setVenueAddress] = useState('');
  const [ceremonyLanguage, setCeremonyLanguage] = useState<Language>(language);
  const [guestsCount, setGuestsCount] = useState('25');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card_deposit');
  const [errors, setErrors] = useState<FormErrors>({});
  const [confirmed, setConfirmed] = useState<BookingRecord | null>(null);

  const selectedService = useMemo(
    () => PUJA_SERVICES.find((s) => s.id === serviceId) ?? PUJA_SERVICES[0],
    [serviceId]
  );

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!serviceId) next.serviceId = t.booking.validation.serviceRequired;
    if (!customerName.trim()) next.customerName = t.booking.validation.nameRequired;
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = t.booking.validation.emailInvalid;
    }
    if (!phone.trim() || phone.trim().length < 7) {
      next.phone = t.booking.validation.phoneRequired;
    }
    if (!preferredDate) next.preferredDate = t.booking.validation.dateRequired;
    if (!venueAddress.trim()) next.venueAddress = t.booking.validation.addressRequired;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const record = addBooking({
      serviceId: selectedService.id,
      serviceName: selectedService.name['en-GB'],
      customerName: customerName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      preferredDate,
      preferredTime,
      venueAddress: venueAddress.trim(),
      languagePreference: ceremonyLanguage,
      guestsCount,
      notes: notes.trim(),
      paymentMethod,
      amountDeposit: selectedService.depositAmount,
      amountTotal: selectedService.suggestedDakshina,
    });

    setConfirmed(record);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const paymentLabel = (method: PaymentMethod) => {
    if (method === 'card_deposit') return t.booking.paymentCard;
    if (method === 'bank_transfer') return t.booking.paymentBank;
    return t.booking.paymentCash;
  };

  if (confirmed) {
    const waMessage = encodeURIComponent(
      `Namaste Pandit Mayur Bhatt, my booking reference is ${confirmed.reference} for ${confirmed.serviceName} on ${confirmed.preferredDate}.`
    );
    return (
      <div className="bg-ivory py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-surface rounded-3xl border border-gold/50 shadow-soft p-8 sm:p-10 text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-sage-soft border border-sage/40 flex items-center justify-center text-sage mb-5">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron mb-2">
              {t.booking.confirmation.eyebrow}
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-maroon mb-3">
              {t.booking.confirmation.title}
            </h1>
            <p className="text-base text-ink-light max-w-xl mx-auto mb-8">
              {t.booking.confirmation.message}
            </p>

            {/* Reference Box */}
            <div className="bg-ivory rounded-2xl border border-ivory-border p-5 mb-8 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
              <div>
                <div className="text-xs uppercase tracking-wider text-ink-muted">
                  {t.booking.confirmation.referenceLabel}
                </div>
                <div className="font-serif text-2xl font-semibold text-maroon mt-0.5">
                  {confirmed.reference}
                </div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-ink-muted">
                  {t.booking.confirmation.statusLabel}
                </div>
                <span className="inline-flex items-center mt-1.5 px-3 py-1 rounded-full bg-saffron-soft text-maroon border border-saffron/40 text-xs font-semibold">
                  {t.booking.confirmation.pendingStatus}
                </span>
              </div>
            </div>

            {/* Summary */}
            <div className="text-left bg-ivory/60 rounded-2xl border border-ivory-border p-6 mb-8 space-y-3 text-sm">
              <h2 className="font-serif text-2xl font-semibold text-maroon mb-3">
                {t.booking.confirmation.summaryHeading}
              </h2>
              <div className="flex justify-between gap-4 border-b border-ivory-border/70 pb-2">
                <span className="text-ink-muted">{t.booking.selectedCeremony}</span>
                <span className="font-semibold text-maroon text-right">
                  {selectedService.name[language]}
                </span>
              </div>
              <div className="flex justify-between gap-4 border-b border-ivory-border/70 pb-2">
                <span className="text-ink-muted">{t.booking.confirmation.date}</span>
                <span className="font-medium text-ink">{confirmed.preferredDate}</span>
              </div>
              <div className="flex justify-between gap-4 border-b border-ivory-border/70 pb-2">
                <span className="text-ink-muted">{t.booking.confirmation.time}</span>
                <span className="font-medium text-ink">{confirmed.preferredTime}</span>
              </div>
              <div className="flex justify-between gap-4 border-b border-ivory-border/70 pb-2">
                <span className="text-ink-muted">{t.booking.confirmation.language}</span>
                <span className="font-medium text-ink">
                  {LANGUAGE_META[confirmed.languagePreference].nativeLabel}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-ink-muted">{t.booking.confirmation.paymentMethod}</span>
                <span className="font-medium text-ink text-right">
                  {paymentLabel(confirmed.paymentMethod)}
                </span>
              </div>
            </div>

            {/* Next Steps */}
            <div className="text-left mb-8">
              <h3 className="font-serif text-xl font-semibold text-maroon mb-3">
                {t.booking.confirmation.nextStepsTitle}
              </h3>
              <ul className="space-y-2.5">
                {t.booking.confirmation.nextSteps.map((step, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-ink-light">
                    <span className="w-5 h-5 rounded-full bg-saffron-soft text-maroon text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <a
                href={`https://wa.me/447466606713?text=${waMessage}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-sage hover:opacity-95 text-white font-medium px-6 py-3 transition-opacity"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.booking.confirmation.whatsappConfirm}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setConfirmed(null);
                  setCustomerName('');
                  setEmail('');
                  setPhone('');
                  setVenueAddress('');
                  setNotes('');
                }}
                className="inline-flex items-center justify-center rounded-full bg-surface border border-gold/60 text-maroon hover:bg-ivory font-medium px-6 py-3 transition-colors"
              >
                {t.booking.confirmation.bookAnother}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-ivory pb-20">
      <section className="bg-surface border-b border-ivory-border py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron mb-2">
            {t.booking.eyebrow}
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-maroon mb-3">
            {t.booking.title}
          </h1>
          <LotusDivider className="mb-4" />
          <p className="text-base sm:text-lg text-ink-light max-w-2xl mx-auto">
            {t.booking.subtitle}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Fields */}
          <div className="lg:col-span-8 bg-surface rounded-3xl border border-ivory-border shadow-card p-6 sm:p-9 space-y-6">
            {/* Service */}
            <div>
              <label htmlFor="service" className="block text-sm font-medium text-maroon mb-2">
                {t.booking.selectService} *
              </label>
              <select
                id="service"
                value={serviceId}
                onChange={(e) => setServiceId(e.target.value)}
                className="w-full rounded-xl border border-ivory-border bg-ivory px-4 py-3 text-ink focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/20"
              >
                {PUJA_SERVICES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name[language]} — £{s.suggestedDakshina}
                  </option>
                ))}
              </select>
              {errors.serviceId && (
                <p className="text-xs text-maroon mt-1.5">{errors.serviceId}</p>
              )}
            </div>

            {/* Name & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="customerName" className="block text-sm font-medium text-maroon mb-2">
                  {t.booking.fullName} *
                </label>
                <input
                  id="customerName"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={t.booking.fullNamePlaceholder}
                  className="w-full rounded-xl border border-ivory-border bg-ivory px-4 py-3 text-ink placeholder:text-ink-muted/70 focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/20"
                />
                {errors.customerName && (
                  <p className="text-xs text-maroon mt-1.5">{errors.customerName}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-maroon mb-2">
                  {t.booking.email} *
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.booking.emailPlaceholder}
                  className="w-full rounded-xl border border-ivory-border bg-ivory px-4 py-3 text-ink placeholder:text-ink-muted/70 focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/20"
                />
                {errors.email && <p className="text-xs text-maroon mt-1.5">{errors.email}</p>}
              </div>
            </div>

            {/* Phone & Guests */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-maroon mb-2">
                  {t.booking.phone} *
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={t.booking.phonePlaceholder}
                  className="w-full rounded-xl border border-ivory-border bg-ivory px-4 py-3 text-ink placeholder:text-ink-muted/70 focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/20"
                />
                {errors.phone && <p className="text-xs text-maroon mt-1.5">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="guestsCount" className="block text-sm font-medium text-maroon mb-2">
                  {t.booking.guestsCount}
                </label>
                <input
                  id="guestsCount"
                  type="number"
                  min={1}
                  max={1000}
                  value={guestsCount}
                  onChange={(e) => setGuestsCount(e.target.value)}
                  className="w-full rounded-xl border border-ivory-border bg-ivory px-4 py-3 text-ink focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/20"
                />
              </div>
            </div>

            {/* Date, Time & Language */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <label htmlFor="preferredDate" className="block text-sm font-medium text-maroon mb-2">
                  {t.booking.preferredDate} *
                </label>
                <input
                  id="preferredDate"
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full rounded-xl border border-ivory-border bg-ivory px-4 py-3 text-ink focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/20"
                />
                {errors.preferredDate && (
                  <p className="text-xs text-maroon mt-1.5">{errors.preferredDate}</p>
                )}
              </div>

              <div>
                <label htmlFor="preferredTime" className="block text-sm font-medium text-maroon mb-2">
                  {t.booking.preferredTime}
                </label>
                <input
                  id="preferredTime"
                  type="time"
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full rounded-xl border border-ivory-border bg-ivory px-4 py-3 text-ink focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/20"
                />
              </div>

              <div>
                <label htmlFor="ceremonyLanguage" className="block text-sm font-medium text-maroon mb-2">
                  {t.booking.ceremonyLanguage}
                </label>
                <select
                  id="ceremonyLanguage"
                  value={ceremonyLanguage}
                  onChange={(e) => setCeremonyLanguage(e.target.value as Language)}
                  className="w-full rounded-xl border border-ivory-border bg-ivory px-4 py-3 text-ink focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/20"
                >
                  <option value="en-GB">English</option>
                  <option value="hi">हिन्दी (Hindi)</option>
                  <option value="gu">ગુજરાતી (Gujarati)</option>
                </select>
              </div>
            </div>

            {/* Venue */}
            <div>
              <label htmlFor="venueAddress" className="block text-sm font-medium text-maroon mb-2">
                {t.booking.venueAddress} *
              </label>
              <input
                id="venueAddress"
                type="text"
                value={venueAddress}
                onChange={(e) => setVenueAddress(e.target.value)}
                placeholder={t.booking.venueAddressPlaceholder}
                className="w-full rounded-xl border border-ivory-border bg-ivory px-4 py-3 text-ink placeholder:text-ink-muted/70 focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/20"
              />
              {errors.venueAddress && (
                <p className="text-xs text-maroon mt-1.5">{errors.venueAddress}</p>
              )}
            </div>

            {/* Notes */}
            <div>
              <label htmlFor="notes" className="block text-sm font-medium text-maroon mb-2">
                {t.booking.notes}
              </label>
              <textarea
                id="notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={t.booking.notesPlaceholder}
                className="w-full rounded-xl border border-ivory-border bg-ivory px-4 py-3 text-ink placeholder:text-ink-muted/70 focus:outline-none focus:border-saffron focus:ring-2 focus:ring-saffron/20"
              />
            </div>

            {/* Payment Preference */}
            <div className="pt-4 border-t border-ivory-border">
              <h2 className="font-serif text-2xl font-semibold text-maroon mb-1">
                {t.booking.paymentTitle}
              </h2>
              <p className="text-sm text-ink-muted mb-4">{t.booking.paymentSubtitle}</p>

              <div className="space-y-3">
                {[
                  {
                    id: 'card_deposit' as PaymentMethod,
                    title: t.booking.paymentCard,
                    desc: t.booking.paymentCardDesc,
                    icon: CreditCard,
                  },
                  {
                    id: 'bank_transfer' as PaymentMethod,
                    title: t.booking.paymentBank,
                    desc: t.booking.paymentBankDesc,
                    icon: Landmark,
                  },
                  {
                    id: 'dakshina_on_day' as PaymentMethod,
                    title: t.booking.paymentCash,
                    desc: t.booking.paymentCashDesc,
                    icon: HeartHandshake,
                  },
                ].map((opt) => {
                  const Icon = opt.icon;
                  const active = paymentMethod === opt.id;
                  return (
                    <label
                      key={opt.id}
                      className={`flex items-start gap-3.5 p-4 rounded-2xl border cursor-pointer transition-colors ${
                        active
                          ? 'bg-saffron-soft border-saffron'
                          : 'bg-ivory border-ivory-border hover:border-gold'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={active}
                        onChange={() => setPaymentMethod(opt.id)}
                        className="mt-1 accent-maroon"
                      />
                      <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${active ? 'text-maroon' : 'text-gold'}`} />
                      <div>
                        <div className="text-sm font-semibold text-maroon">{opt.title}</div>
                        <div className="text-xs text-ink-light mt-0.5 leading-relaxed">
                          {opt.desc}
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-saffron hover:bg-saffron-dark text-white font-semibold text-base py-4 shadow-sm transition-colors"
            >
              {t.booking.submitButton}
            </button>
          </div>

          {/* Sticky Summary */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
            <div className="bg-surface rounded-3xl border border-gold/50 shadow-card overflow-hidden">
              <div className="aspect-[16/10] bg-ivory-deep overflow-hidden">
                <img
                  src={selectedService.image}
                  alt={selectedService.name[language]}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 space-y-4">
                <div className="text-xs uppercase tracking-[0.16em] text-saffron font-semibold">
                  {t.booking.summaryTitle}
                </div>
                <h2 className="font-serif text-2xl font-semibold text-maroon leading-snug">
                  {selectedService.name[language]}
                </h2>

                <div className="space-y-2 text-xs text-ink-light">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-gold" />
                    <span>{selectedService.durationHours}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 text-gold" />
                    <span>{LANGUAGE_META[ceremonyLanguage].nativeLabel}</span>
                  </div>
                  {preferredDate && (
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-gold" />
                      <span>
                        {preferredDate} · {preferredTime}
                      </span>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-ivory-border space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-ink-muted">{t.booking.estimatedTotal}</span>
                    <span className="font-medium text-ink">
                      £{selectedService.suggestedDakshina}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-semibold text-maroon pt-1">
                    <span>{t.booking.depositDueNow}</span>
                    <span>
                      {paymentMethod === 'dakshina_on_day'
                        ? '£0'
                        : `£${selectedService.depositAmount}`}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2 bg-ivory rounded-xl p-3 text-xs text-ink-muted">
                  <ShieldCheck className="w-4 h-4 text-sage shrink-0 mt-0.5" />
                  <span>{t.booking.secureNote}</span>
                </div>
              </div>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
};
