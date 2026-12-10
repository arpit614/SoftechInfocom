import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const KEY = 'si-cookie-consent';
export const OPEN_COOKIE_SETTINGS = 'si:open-cookie-settings';

const CATEGORIES = [
  { id: 'essential', label: 'Essential', text: 'Required for basic website functionality and security.', locked: true },
  { id: 'analytics', label: 'Analytics', text: 'Help us understand website traffic and visitor interactions.' },
  { id: 'preferences', label: 'Preferences', text: 'Help remember user preferences and settings.' },
  { id: 'marketing', label: 'Marketing', text: 'Measure marketing performance or provide relevant content.' },
];

/** Read the stored consent anywhere (for example before loading analytics). */
export function getConsent() {
  try {
    return JSON.parse(localStorage.getItem(KEY));
  } catch {
    return null;
  }
}

const btn = 'h-11 flex-1 border border-ink px-4 text-sm font-semibold transition-colors';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [prefs, setPrefs] = useState({ essential: true, analytics: false, preferences: false, marketing: false });

  useEffect(() => {
    const saved = getConsent();
    if (saved) setPrefs(saved);
    else {
      const t = setTimeout(() => setVisible(true), 1800);
      return () => clearTimeout(t);
    }
  }, []);

  useEffect(() => {
    const open = () => {
      setExpanded(true);
      setVisible(true);
    };
    window.addEventListener(OPEN_COOKIE_SETTINGS, open);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS, open);
  }, []);

  const save = (value) => {
    const v = { ...value, essential: true, savedAt: new Date().toISOString() };
    localStorage.setItem(KEY, JSON.stringify(v));
    setPrefs(v);
    setVisible(false);
    setExpanded(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      className="fixed inset-x-3 bottom-3 z-[90] border border-ink bg-white p-6 shadow-[0_12px_40px_-12px_rgb(11_27_63/0.35)] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[420px]"
    >
      <p className="text-lg font-semibold text-ink">Cookies on this website</p>
      <p className="mt-2 text-[15px]">
        We use cookies to improve functionality and understand website traffic. Read our{' '}
        <Link to="/cookie-policy" className="font-semibold text-ink underline underline-offset-4 hover:text-blue">
          Cookie Policy
        </Link>
        .
      </p>

      {expanded && (
        <div className="mt-5 border-t border-rule">
          {CATEGORIES.map((c) => (
            <label key={c.id} className="flex items-start gap-3 border-b border-rule py-3">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 accent-ink"
                checked={c.locked || !!prefs[c.id]}
                disabled={c.locked}
                onChange={(e) => setPrefs((p) => ({ ...p, [c.id]: e.target.checked }))}
              />
              <span>
                <span className="block text-sm font-semibold text-ink">
                  {c.label}
                  {c.locked && <span className="ml-2 font-normal text-muted">Always on</span>}
                </span>
                <span className="block text-sm">{c.text}</span>
              </span>
            </label>
          ))}
        </div>
      )}

      <div className="mt-5 flex flex-wrap gap-2">
        {expanded ? (
          <button type="button" onClick={() => save(prefs)} className={`${btn} text-ink hover:bg-ink hover:text-white`}>
            Save choices
          </button>
        ) : (
          <button type="button" onClick={() => setExpanded(true)} className={`${btn} text-ink hover:bg-ink hover:text-white`}>
            Customise
          </button>
        )}
        <button
          type="button"
          onClick={() => save({ analytics: false, preferences: false, marketing: false })}
          className={`${btn} text-ink hover:bg-ink hover:text-white`}
        >
          Reject
        </button>
        <button
          type="button"
          onClick={() => save({ analytics: true, preferences: true, marketing: true })}
          className={`${btn} bg-ink text-white hover:border-blue hover:bg-blue`}
        >
          Accept all
        </button>
      </div>
    </div>
  );
}
