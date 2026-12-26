import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export const WhatsAppFloat: React.FC = () => {
  const { t } = useLanguage();
  const message = encodeURIComponent('Namaste Pandit Mayur Bhatt, I would like to enquire about booking a puja.');

  return (
    <a
      href={`https://wa.me/447700900123?text=${message}`}
      target="_blank"
      rel="noreferrer"
      aria-label={t.common.whatsappFloat}
      className="no-print fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-sage hover:opacity-95 text-white px-4 py-3 shadow-soft border border-white/30 transition-all"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="text-sm font-medium hidden sm:inline">{t.common.whatsappFloat}</span>
    </a>
  );
};
