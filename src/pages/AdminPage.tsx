import React, { useMemo, useState } from 'react';
import {
  CalendarCheck,
  Clock,
  Download,
  IndianRupee,
  Search,
  ShieldCheck,
  Trash2,
  Check,
  X,
  CheckCheck,
} from 'lucide-react';
import { useLanguage, useSeo } from '../i18n/LanguageContext';
import { LANGUAGE_META } from '../i18n/translations';
import { useBookings } from '../context/BookingContext';
import { PUJA_SERVICES } from '../data/services';
import { BookingStatus } from '../types';

type AdminTab = 'bookings' | 'services' | 'payments';

export const AdminPage: React.FC = () => {
  const { language, t } = useLanguage();
  const { bookings, updateBookingStatus, deleteBooking } = useBookings();
  useSeo(t.seo.adminTitle, t.seo.adminDesc);

  const [tab, setTab] = useState<AdminTab>('bookings');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | BookingStatus>('all');

  const stats = useMemo(() => {
    const total = bookings.length;
    const pending = bookings.filter((b) => b.status === 'pending').length;
    const confirmed = bookings.filter((b) => b.status === 'confirmed' || b.status === 'completed').length;
    const revenue = bookings
      .filter((b) => b.status !== 'cancelled')
      .reduce((sum, b) => sum + b.amountTotal, 0);
    return { total, pending, confirmed, revenue };
  }, [bookings]);

  const filtered = useMemo(() => {
    return bookings.filter((b) => {
      const matchesStatus = statusFilter === 'all' || b.status === statusFilter;
      const q = search.trim().toLowerCase();
      const matchesQuery =
        !q ||
        b.customerName.toLowerCase().includes(q) ||
        b.reference.toLowerCase().includes(q) ||
        b.serviceName.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [bookings, search, statusFilter]);

  const exportCsv = () => {
    const header = ['Reference', 'Devotee', 'Email', 'Phone', 'Ceremony', 'Date', 'Time', 'Language', 'Status', 'Payment Status', 'Total GBP'];
    const rows = bookings.map((b) => [
      b.reference,
      `"${b.customerName.replace(/"/g, '""')}"`,
      b.email,
      b.phone,
      `"${b.serviceName.replace(/"/g, '""')}"`,
      b.preferredDate,
      b.preferredTime,
      b.languagePreference,
      b.status,
      b.paymentStatus,
      b.amountTotal,
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'pandit-mayur-bhatt-bookings.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const statusBadge = (status: BookingStatus) => {
    switch (status) {
      case 'confirmed':
        return 'bg-sage-soft text-sage border-sage/30';
      case 'completed':
        return 'bg-gold-soft text-ink border-gold/40';
      case 'cancelled':
        return 'bg-maroon-soft text-maroon border-maroon/30';
      default:
        return 'bg-saffron-soft text-maroon border-saffron/40';
    }
  };

  return (
    <div className="bg-ivory min-h-[80vh] pb-20">
      {/* Header */}
      <section className="bg-surface border-b border-ivory-border py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron mb-1">
              {t.admin.eyebrow}
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-maroon">
              {t.admin.title}
            </h1>
            <p className="text-sm text-ink-light mt-1">{t.admin.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-maroon hover:bg-maroon-dark text-white text-sm font-medium px-5 py-2.5 transition-colors shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>{t.admin.exportCsv}</span>
          </button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
        {/* Local Demo Banner */}
        <div className="rounded-2xl bg-saffron-soft border border-gold/50 px-5 py-3 text-xs sm:text-sm text-maroon">
          {t.admin.demoBanner}
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { label: t.admin.stats.totalBookings, value: stats.total, icon: CalendarCheck },
            { label: t.admin.stats.pending, value: stats.pending, icon: Clock },
            { label: t.admin.stats.confirmed, value: stats.confirmed, icon: CheckCheck },
            { label: t.admin.stats.revenue, value: `£${stats.revenue}`, icon: IndianRupee },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-surface rounded-2xl border border-ivory-border p-5 shadow-card flex items-center justify-between"
              >
                <div>
                  <div className="text-xs uppercase tracking-wider text-ink-muted">
                    {stat.label}
                  </div>
                  <div className="font-serif text-3xl font-semibold text-maroon mt-1">
                    {stat.value}
                  </div>
                </div>
                <div className="w-11 h-11 rounded-full bg-ivory border border-gold/40 flex items-center justify-center text-saffron">
                  <Icon className="w-5 h-5" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-ivory-border pb-3">
          {(['bookings', 'services', 'payments'] as AdminTab[]).map((key) => {
            const active = tab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`px-5 py-2 rounded-full text-sm font-medium border transition-colors ${
                  active
                    ? 'bg-maroon text-white border-maroon'
                    : 'bg-surface text-ink-light border-ivory-border hover:border-gold'
                }`}
              >
                {t.admin.tabs[key]}
              </button>
            );
          })}
        </div>

        {/* Bookings Tab */}
        {tab === 'bookings' && (
          <div className="bg-surface rounded-3xl border border-ivory-border shadow-card overflow-hidden">
            <div className="p-5 border-b border-ivory-border flex flex-col sm:flex-row gap-3 justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t.admin.searchPlaceholder}
                  className="w-full pl-10 pr-4 py-2 rounded-full border border-ivory-border bg-ivory text-sm text-ink focus:outline-none focus:border-saffron"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as 'all' | BookingStatus)}
                className="rounded-full border border-ivory-border bg-ivory px-4 py-2 text-sm text-ink focus:outline-none focus:border-saffron"
              >
                <option value="all">{t.admin.filterAll}</option>
                <option value="pending">{t.admin.statusLabels.pending}</option>
                <option value="confirmed">{t.admin.statusLabels.confirmed}</option>
                <option value="completed">{t.admin.statusLabels.completed}</option>
                <option value="cancelled">{t.admin.statusLabels.cancelled}</option>
              </select>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-ivory border-b border-ivory-border text-xs uppercase tracking-wider text-ink-muted">
                    <th className="py-3.5 px-4">{t.admin.table.reference}</th>
                    <th className="py-3.5 px-4">{t.admin.table.devotee}</th>
                    <th className="py-3.5 px-4">{t.admin.table.ceremony}</th>
                    <th className="py-3.5 px-4">{t.admin.table.date}</th>
                    <th className="py-3.5 px-4">{t.admin.table.language}</th>
                    <th className="py-3.5 px-4">{t.admin.table.payment}</th>
                    <th className="py-3.5 px-4">{t.admin.table.status}</th>
                    <th className="py-3.5 px-4 text-right">{t.admin.table.actions}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ivory-border/70">
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="py-12 text-center text-ink-muted">
                        {t.admin.emptyBookings}
                      </td>
                    </tr>
                  ) : (
                    filtered.map((b) => (
                      <tr key={b.id} className="hover:bg-ivory/40">
                        <td className="py-4 px-4 font-medium text-maroon whitespace-nowrap">
                          {b.reference}
                        </td>
                        <td className="py-4 px-4">
                          <div className="font-medium text-ink">{b.customerName}</div>
                          <div className="text-xs text-ink-muted">{b.phone}</div>
                        </td>
                        <td className="py-4 px-4 text-ink-light">{b.serviceName}</td>
                        <td className="py-4 px-4 whitespace-nowrap text-ink-light">
                          <div>{b.preferredDate}</div>
                          <div className="text-xs text-ink-muted">{b.preferredTime}</div>
                        </td>
                        <td className="py-4 px-4 whitespace-nowrap">
                          {LANGUAGE_META[b.languagePreference].nativeLabel}
                        </td>
                        <td className="py-4 px-4 whitespace-nowrap">
                          <div className="font-medium text-maroon">£{b.amountTotal}</div>
                          <div className="text-xs text-ink-muted">
                            {t.admin.paymentStatusLabels[b.paymentStatus]}
                          </div>
                        </td>
                        <td className="py-4 px-4 whitespace-nowrap">
                          <span
                            className={`inline-block px-2.5 py-1 rounded-full text-xs font-medium border ${statusBadge(
                              b.status
                            )}`}
                          >
                            {t.admin.statusLabels[b.status]}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            {b.status !== 'confirmed' && (
                              <button
                                type="button"
                                onClick={() => updateBookingStatus(b.id, 'confirmed')}
                                title={t.admin.markConfirmed}
                                className="p-1.5 rounded-lg border border-sage/40 bg-sage-soft text-sage hover:opacity-80"
                              >
                                <Check className="w-3.5 h-3.5" />
                              </button>
                            )}
                            {b.status !== 'completed' && (
                              <button
                                type="button"
                                onClick={() => updateBookingStatus(b.id, 'completed')}
                                title={t.admin.markCompleted}
                                className="p-1.5 rounded-lg border border-gold/50 bg-gold-soft text-ink hover:opacity-80"
                              >
                                <CheckCheck className="w-3.5 h-3.5" />
                              </button>
                            )}
                            {b.status !== 'cancelled' && (
                              <button
                                type="button"
                                onClick={() => updateBookingStatus(b.id, 'cancelled')}
                                title={t.admin.markCancelled}
                                className="p-1.5 rounded-lg border border-saffron/40 bg-saffron-soft text-maroon hover:opacity-80"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => deleteBooking(b.id)}
                              title={t.admin.deleteBooking}
                              className="p-1.5 rounded-lg border border-maroon/20 bg-maroon-soft text-maroon hover:opacity-80"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Services Overview Tab */}
        {tab === 'services' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PUJA_SERVICES.map((service) => (
              <div
                key={service.id}
                className="bg-surface rounded-2xl border border-ivory-border p-5 flex gap-4 shadow-card"
              >
                <img
                  src={service.image}
                  alt={service.name[language]}
                  className="w-20 h-20 rounded-xl object-cover shrink-0 border border-gold/40"
                />
                <div className="min-w-0">
                  <div className="text-[11px] uppercase tracking-wider text-saffron font-medium">
                    {t.servicesSection.categories[service.category]}
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-maroon truncate">
                    {service.name[language]}
                  </h3>
                  <div className="text-xs text-ink-muted mt-1">{service.durationHours}</div>
                  <div className="text-sm font-semibold text-ink mt-1">
                    £{service.suggestedDakshina} · Deposit £{service.depositAmount}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Payments & Security Tab */}
        {tab === 'payments' && (
          <div className="bg-surface rounded-3xl border border-ivory-border p-7 shadow-card space-y-5">
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-full bg-sage-soft border border-sage/30 flex items-center justify-center text-sage shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-semibold text-maroon">
                  {t.admin.tabs.payments}
                </h2>
                <p className="text-sm text-ink-light mt-1">{t.admin.paymentSecurityNote}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="bg-ivory rounded-2xl border border-ivory-border p-5">
                <div className="text-xs uppercase tracking-wider text-ink-muted">Card / Apple Pay</div>
                <div className="font-serif text-xl font-semibold text-maroon mt-1">
                  Stripe Checkout Ready
                </div>
                <p className="text-xs text-ink-light mt-1.5">
                  Tokenised deposits via HTTPS; zero raw card storage in the browser.
                </p>
              </div>
              <div className="bg-ivory rounded-2xl border border-ivory-border p-5">
                <div className="text-xs uppercase tracking-wider text-ink-muted">Bank Transfer</div>
                <div className="font-serif text-xl font-semibold text-maroon mt-1">
                  UK BACS Workflow
                </div>
                <p className="text-xs text-ink-light mt-1.5">
                  Unique booking reference (PMB-2026-XXXX) generated automatically for reconciliation.
                </p>
              </div>
              <div className="bg-ivory rounded-2xl border border-ivory-border p-5">
                <div className="text-xs uppercase tracking-wider text-ink-muted">In-Person</div>
                <div className="font-serif text-xl font-semibold text-maroon mt-1">
                  Dakshina on Day
                </div>
                <p className="text-xs text-ink-light mt-1.5">
                  Traditional offering tracked transparently alongside confirmed calendar entries.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
