import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Cookie } from 'lucide-react';

const CONSENT_KEY = 'pmb_cookie_consent';

export const CookieBanner: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const choose = (value: 'accepted' | 'rejected') => {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch {
      // Ignore storage access errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      className="no-print fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-50 bg-surface border border-gold/60 rounded-2xl shadow-soft p-4"
    >
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-full bg-saffron-soft flex items-center justify-center text-maroon shrink-0 mt-0.5">
          <Cookie className="w-4 h-4" />
        </div>
        <div className="space-y-3 text-xs leading-relaxed text-ink-light">
          <p>
            <strong className="text-maroon font-semibold">Cookies &amp; Preferences:</strong> We use
            essential storage to remember your language selection. View our{' '}
            <Link to="/privacy" className="text-maroon underline hover:text-saffron">
              Privacy Policy
            </Link>
            .
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => choose('accepted')}
              className="rounded-full bg-maroon hover:bg-maroon-dark text-white font-medium px-4 py-1.5 transition-colors"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => choose('rejected')}
              className="rounded-full bg-ivory hover:bg-ivory-deep text-ink border border-ivory-border font-medium px-4 py-1.5 transition-colors"
            >
              Reject
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
