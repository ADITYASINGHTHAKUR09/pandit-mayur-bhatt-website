export type Language = 'en-GB' | 'hi' | 'gu';

export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export type PaymentMethod = 'card_deposit' | 'bank_transfer' | 'dakshina_on_day';

export type PaymentStatus = 'paid_deposit' | 'awaiting_transfer' | 'due_on_day' | 'paid_full';

export type ServiceCategory = 'all' | 'home' | 'life_events' | 'weddings' | 'spiritual';

export interface LocalizedText {
  'en-GB': string;
  hi: string;
  gu: string;
}

export interface PujaService {
  id: string;
  slug: string;
  category: Exclude<ServiceCategory, 'all'>;
  image: string;
  durationHours: string;
  suggestedDakshina: number;
  depositAmount: number;
  featured?: boolean;
  name: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  significance: LocalizedText;
  includes: {
    'en-GB': string[];
    hi: string[];
    gu: string[];
  };
  samagriNote: LocalizedText;
}

export interface BookingRecord {
  id: string;
  reference: string;
  serviceId: string;
  serviceName: string;
  customerName: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  venueAddress: string;
  languagePreference: Language;
  guestsCount: string;
  notes: string;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  amountDeposit: number;
  amountTotal: number;
  status: BookingStatus;
  createdAt: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  location: LocalizedText;
  rating: number;
  date: string;
  ceremony: LocalizedText;
  text: LocalizedText;
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}
