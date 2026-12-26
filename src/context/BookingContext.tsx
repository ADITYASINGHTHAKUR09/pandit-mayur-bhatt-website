import React, { createContext, useContext, useEffect, useState } from 'react';
import { BookingRecord, BookingStatus, PaymentStatus } from '../types';

const BOOKINGS_STORAGE_KEY = 'pmb_bookings_v1';

const SEED_BOOKINGS: BookingRecord[] = [
  {
    id: 'bk-1001',
    reference: 'PMB-2026-1041',
    serviceId: 'griha-pravesh',
    serviceName: 'Griha Pravesh & Vastu Puja',
    customerName: 'Kiran & Dev Patel',
    email: 'kiran.patel@example.co.uk',
    phone: '+44 7700 900241',
    preferredDate: '2027-01-14',
    preferredTime: '09:30',
    venueAddress: '28 Kenton Road, Harrow, HA3 8AG',
    languagePreference: 'gu',
    guestsCount: '25',
    notes: 'Please advise on Makar Sankranti morning muhurat.',
    paymentMethod: 'card_deposit',
    paymentStatus: 'paid_deposit',
    amountDeposit: 75,
    amountTotal: 251,
    status: 'confirmed',
    createdAt: '2026-12-20T10:15:00Z',
  },
  {
    id: 'bk-1002',
    reference: 'PMB-2026-1042',
    serviceId: 'satyanarayan-katha',
    serviceName: 'Satyanarayan Puja & Katha',
    customerName: 'Asha Verma',
    email: 'asha.verma@example.co.uk',
    phone: '+44 7700 900512',
    preferredDate: '2027-01-22',
    preferredTime: '17:00',
    venueAddress: '14 Belgrave Gate, Leicester, LE1 3GP',
    languagePreference: 'hi',
    guestsCount: '18',
    notes: 'Purnima family gathering with grandparents.',
    paymentMethod: 'bank_transfer',
    paymentStatus: 'awaiting_transfer',
    amountDeposit: 51,
    amountTotal: 181,
    status: 'pending',
    createdAt: '2026-12-22T14:40:00Z',
  },
  {
    id: 'bk-1003',
    reference: 'PMB-2026-1043',
    serviceId: 'vedic-wedding',
    serviceName: 'Hindu Vedic Wedding (Vivah Sanskar)',
    customerName: 'Neha & Arjun Mehta',
    email: 'neha.mehta@example.co.uk',
    phone: '+44 7700 900819',
    preferredDate: '2027-04-18',
    preferredTime: '10:30',
    venueAddress: 'Oshwal Centre, Potters Bar, EN6 4DG',
    languagePreference: 'en-GB',
    guestsCount: '180',
    notes: 'Mix of Gujarati and English guests; printed ceremony booklet requested.',
    paymentMethod: 'card_deposit',
    paymentStatus: 'paid_deposit',
    amountDeposit: 150,
    amountTotal: 651,
    status: 'confirmed',
    createdAt: '2026-12-24T09:05:00Z',
  },
];

interface BookingContextValue {
  bookings: BookingRecord[];
  addBooking: (booking: Omit<BookingRecord, 'id' | 'reference' | 'createdAt' | 'status' | 'paymentStatus'>) => BookingRecord;
  updateBookingStatus: (id: string, status: BookingStatus) => void;
  updatePaymentStatus: (id: string, paymentStatus: PaymentStatus) => void;
  deleteBooking: (id: string) => void;
}

const BookingContext = createContext<BookingContextValue | undefined>(undefined);

function loadBookings(): BookingRecord[] {
  try {
    const raw = localStorage.getItem(BOOKINGS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Fallback to seed bookings
  }
  return SEED_BOOKINGS;
}

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [bookings, setBookings] = useState<BookingRecord[]>(loadBookings);

  useEffect(() => {
    try {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage errors
    }
  }, [bookings]);

  const addBooking: BookingContextValue['addBooking'] = (data) => {
    const seq = 1044 + bookings.length;
    const paymentStatus: PaymentStatus =
      data.paymentMethod === 'card_deposit'
        ? 'paid_deposit'
        : data.paymentMethod === 'bank_transfer'
        ? 'awaiting_transfer'
        : 'due_on_day';

    const newRecord: BookingRecord = {
      ...data,
      id: `bk-${Date.now()}`,
      reference: `PMB-2026-${seq}`,
      status: 'pending',
      paymentStatus,
      createdAt: new Date().toISOString(),
    };

    setBookings((prev) => [newRecord, ...prev]);
    return newRecord;
  };

  const updateBookingStatus = (id: string, status: BookingStatus) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
  };

  const updatePaymentStatus = (id: string, paymentStatus: PaymentStatus) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, paymentStatus } : b)));
  };

  const deleteBooking = (id: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
  };

  return (
    <BookingContext.Provider
      value={{
        bookings,
        addBooking,
        updateBookingStatus,
        updatePaymentStatus,
        deleteBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export function useBookings(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error('useBookings must be used within a BookingProvider');
  }
  return ctx;
}
