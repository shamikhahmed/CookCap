'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { APP_VERSION } from '@/lib/version';
import { fadeTransition } from '@/lib/motion';

const KEY = 'cookcap-whats-new';

const NOTES: Record<string, string[]> = {
  '3.8.0': [
    'Allergy warnings now read every ingredient list, not only the tags',
    'Calories match the food: hundreds of recipes corrected',
    'A new cover, and calmer screens throughout',
  ],
  '3.7.8': [
    'The cookbook opens even with no connection',
    'Chapter tabs are easier to read',
    'A small note tells you when you’re offline, then gets out of the way',
  ],
  '3.7.7': [
    'Sheets no longer hide behind the page bar',
    'Jump straight to any page number',
    'Easier-to-read cover text',
  ],
  '3.7.6': [
    'Header and page bar are easier to read at night',
    'Clearer labels on the cover and recipe photos',
  ],
  '3.7.5': [
    'HIG chrome — floating glass page bar, copper tint tokens, quieter sheets',
    'Smoother iPhone sheets — scroll stays put when drawers open',
  ],
  '3.7.3': [
    'Accessibility — copper buttons and labels meet WCAG AA on parchment and gradients',
  ],
  '3.7.2': [
    'Accessibility — dresser onboarding header readable on every skin (WCAG AA)',
  ],
  '3.7.1': [
    'Accessibility — copper buttons and dresser chrome meet WCAG AA contrast',
  ],
  '3.7.0': [
    'Night paper — Editorial dark mode: warm near-black pages, cream ink, muted gold rules',
    'Appearance Dark / Auto now work on the default Editorial skin (not only Modern)',
  ],
  '3.4.1': [
    'Micro moments — heart glow, star sweep, step strike, fly-to-cart',
    'Servings roll · quick-facts settle in · buttons press soft',
  ],
  '3.4.0': [
    'Bigger type · easier taps (44px targets)',
    'Clearer recipe heroes · paper tabs no longer clip',
    'Cover hinge + page flip polish',
  ],
  '3.3.2': [
    'Cover opens like a real book — leather hinge, inside paper, page fan at the edge',
  ],
  '3.3.1': [
    'Dresser feels alive — lamp breathe, dust motes, soft tilt toward the cursor',
    'Drawers pull like wood — break-free glide out, firm thunk close',
  ],
  '3.3.0': [
    'Safer updates — no more blank “client exception” after a deploy',
    'Designed error + missing-page screens',
    'Deeper book shadow · motion tokens from the animation bible',
  ],
  '3.2.1': [
    'Even paper wash — dark skins no more grey/black page split',
    'Warm walnut paper matches wooden desk',
  ],
  '3.2.0': [
    'Wooden reading table — book sits on real wood, not cream desk',
    'Paper tabs stuck to wood · phone wood frame',
    'World table restored — ~790 recipes across family + world chapters',
  ],
  '3.1.0': [
    'Page nav — home, ±5 jump, scrub slider, go-to page #',
  ],
  '3.0.1': ['Honest heroes — guacamole shows guacamole'],
  '3.0.0': [
    'Occasions + week templates',
    'Smart search (“30 min yogurt”) + swap ideas',
    'Print · guest PIN · merge backup · pickles',
  ],
  '2.7.0': ['Cook ritual (mise + glove)', 'Backup restore'],
};

/**
 * One-shot “what’s new” after version change.
 * Compact corner toast — never covers recipe hero/title.
 * Gated on localStorage last-seen version; dismiss persists.
 */
export function WhatsNewSheet() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const bullets = NOTES[APP_VERSION] ?? [`CookCap ${APP_VERSION} is ready.`];

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY) === APP_VERSION) return;
      /* Defer so first paint shows the book, not the toast. */
      const t = window.setTimeout(() => setOpen(true), reduce ? 80 : 700);
      return () => window.clearTimeout(t);
    } catch {
      /* ignore */
    }
  }, [reduce]);

  useEffect(() => {
    const openSheet = () => setOpen(true);
    window.addEventListener('cookcap-open-whats-new', openSheet);
    return () => window.removeEventListener('cookcap-open-whats-new', openSheet);
  }, []);

  const dismiss = () => {
    try {
      localStorage.setItem(KEY, APP_VERSION);
    } catch {
      /* ignore */
    }
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="whats-new-title"
            initial={{ opacity: 0, y: reduce ? 0 : -8, scale: reduce ? 1 : 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduce ? 0 : -6 }}
            transition={fadeTransition(reduce, 200)}
            data-overlay="whats-new"
            className="fixed top-[max(4.75rem,calc(env(safe-area-inset-top)+3.75rem))] right-[max(0.75rem,env(safe-area-inset-right))] z-[94] w-[min(17.5rem,calc(100vw-1.5rem))] rounded-xl border border-[color:var(--color-line)] bg-[color:var(--color-paper-raised)] p-3.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[var(--shadow-lg)]"
          >
            <h2
              id="whats-new-title"
              className="font-serif text-lg text-[color:var(--color-ink)]"
            >
              What’s new
            </h2>
            <p className="mt-0.5 text-[length:var(--t-caption)] text-[color:var(--color-ink-faint)]">
              CookCap {APP_VERSION}
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-snug text-[color:var(--color-ink-soft)]">
              {bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <button
              type="button"
              onClick={dismiss}
              className="mt-3 min-h-11 w-full rounded-full bg-[color:var(--color-accent)] text-sm font-medium text-white"
            >
              Got it
            </button>
          </motion.div>
      )}
    </AnimatePresence>
  );
}
