import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { CONTACT_EMAIL, LEGAL_DOCS, LEGAL_UPDATED, LIVE_SITE_URL, OPERATOR_NAME, type LegalDoc } from '../utils/legal';

// English only (the owner's choice); each page is linkable as #privacy, #terms, #cookies
interface LegalPageProps {
  doc: LegalDoc | null;
  onClose: () => void;
}

type Section = { h: string; body: React.ReactNode[] };

const TITLES: Record<LegalDoc, string> = {
  privacy: 'Privacy Policy',
  terms: 'Terms and Conditions',
  cookies: 'Cookie Policy'
};

const mail = <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;

const PRIVACY: Section[] = [
  {
    h: 'Who we are',
    body: [
      <>"Today's Vegetable Prices" (අද එළවළු මිල) at {LIVE_SITE_URL} and its mobile app (the "Service") is run by {OPERATOR_NAME}, an individual based in Sri Lanka. Contact: {mail}.</>,
      'This policy explains what personal data the Service handles, why, and your rights under the Personal Data Protection Act, No. 9 of 2022 of Sri Lanka.'
    ]
  },
  {
    h: 'Using the Service without an account',
    body: [
      'You can see prices, weather and crop guides without giving us any personal data. We do not use analytics, advertising or tracking tools, and we do not build profiles of visitors.'
    ]
  },
  {
    h: 'Your location (weather forecast)',
    body: [
      'If you allow location access, your device gives the Service your coordinates. Your browser or app sends them to Open-Meteo (to get the forecast) and BigDataCloud (to find the place name). If you search for a place instead, the text you type is sent to Open-Meteo.',
      'The place you choose is saved only on your device (browser storage, or app storage on the phone) so the forecast opens there next time. It is not sent to us. You can refuse or withdraw location access at any time in your browser or phone settings, and clear the saved place by clearing site data.'
    ]
  },
  {
    h: 'Accounts',
    body: [
      'Accounts are only offered where sign-in is switched on. If you create one, we keep your name, email address and password. The password is stored only as a secure hash, never in readable form. If you sign in with Google, we receive your name, email address and profile picture from Google.',
      'For each signed-in session we record the IP address and the browser or device type, to keep accounts secure and prevent abuse.',
      'We use this data only to run your account. We do not sell it, rent it or use it for advertising.'
    ]
  },
  {
    h: 'Services that receive data',
    body: [
      'To run the Service, some data is processed by these providers, under their own privacy policies. Some of them are outside Sri Lanka.',
      <ul>
        <li>Netlify (website hosting): receives your IP address and request details when you load the site.</li>
        <li>MongoDB Atlas (database): stores account data.</li>
        <li>Google: fonts (fonts.googleapis.com) and, if you choose it, Google sign-in. Loading the fonts lets Google see your IP address.</li>
        <li>Unsplash (vegetable photos): your browser loads photos from images.unsplash.com, which sees your IP address.</li>
        <li>Open-Meteo and BigDataCloud: weather and place names, as described above.</li>
      </ul>
    ]
  },
  {
    h: 'How long we keep data',
    body: [
      'Account data is kept until you ask us to delete your account. A sign-in session ends when you sign out, or after 30 days without use. Data saved on your device stays until you clear it.'
    ]
  },
  {
    h: 'Your rights',
    body: [
      <>You can ask to see, correct or delete your personal data, withdraw your consent, or object to how we use it. Email {mail} and we will reply within the time the law requires. If you are not satisfied, you can complain to the Data Protection Authority of Sri Lanka.</>
    ]
  },
  {
    h: 'Children',
    body: ['If you are under 18, please get permission from a parent or guardian before creating an account.']
  },
  {
    h: 'Security',
    body: ['The Service uses HTTPS. Passwords are hashed. No system is completely secure, so please use a password you do not use anywhere else.']
  },
  {
    h: 'Changes',
    body: ['If we change this policy, we will update it here and change the date at the top.']
  }
];

const TERMS: Section[] = [
  {
    h: 'About these terms',
    body: [
      <>These terms apply when you use "Today's Vegetable Prices" (the "Service"), run by {OPERATOR_NAME}, Sri Lanka ({mail}). By using the Service you agree to them. If you do not agree, please do not use it.</>
    ]
  },
  {
    h: 'Prices are for information only',
    body: [
      'Wholesale prices are collected automatically from information published by the Dambulla Dedicated Economic Centre and by HARTI (through GoviSaviya). They can be late, incomplete or wrong, and markets change during the day. Retail prices are our own estimate (wholesale price × 1.25), not prices reported by shops.',
      'The Service is independent. It is not run by, connected to or endorsed by these organisations or by any government body. Always check prices at the market before you buy or sell.'
    ]
  },
  {
    h: 'Price forecasts',
    body: [
      'Price forecasts are estimates made by a statistical model from past Dambulla wholesale prices. They are not advice to buy, sell, plant or store, and they are not a guarantee. Real prices often fall outside the range shown, and sudden events such as floods, import bans or fuel price changes cannot be predicted. We are not responsible for any loss from decisions based on a forecast.'
    ]
  },
  {
    h: 'Weather forecasts',
    body: [
      <>Forecasts come from <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo</a> and can be wrong. Do not rely on them for safety. For official weather warnings, follow the Department of Meteorology and the Disaster Management Centre of Sri Lanka.</>
    ]
  },
  {
    h: 'Crop guides',
    body: [
      'Crop guides are short summaries of Department of Agriculture recommendations, with a link to the original. They are general guidance only. Follow the label of any product you use, and ask your area Agriculture Instructor for advice on your own field. We are not responsible for crop losses.'
    ]
  },
  {
    h: 'Accounts',
    body: [
      'If you create an account, give accurate details and keep your password secret. You are responsible for what happens under your account. We may suspend accounts that are used to misuse the Service.'
    ]
  },
  {
    h: 'Fair use',
    body: [
      'Do not use the Service for anything unlawful, and do not try to disrupt it, overload it, or get into parts of it you are not meant to access.'
    ]
  },
  {
    h: 'Content and ownership',
    body: [
      'The design, code and text of the Service belong to its operator. Price information belongs to the organisations that publish it. Vegetable photos come from Unsplash under the Unsplash License. Weather data is from Open-Meteo under the CC BY 4.0 licence.'
    ]
  },
  {
    h: 'Payments and refunds',
    body: [
      'The Service is free. We do not sell anything and take no payments, so there is nothing to refund. If paid features are ever added, a refund policy will be published before they launch.'
    ]
  },
  {
    h: 'No warranty and limits of liability',
    body: [
      'The Service is provided "as is", without any promise that it will be accurate, complete or always available. As far as the law of Sri Lanka allows, we are not liable for any loss or damage from using the Service or relying on its information. Nothing in these terms limits liability that cannot be limited by law.'
    ]
  },
  {
    h: 'Changes and governing law',
    body: [
      'We may update these terms. The date at the top shows the latest version. These terms are governed by the laws of Sri Lanka, and the courts of Sri Lanka will deal with any dispute.'
    ]
  }
];

const COOKIES: Section[] = [
  {
    h: 'Summary',
    body: [
      'We do not use advertising or analytics cookies, and we do not track you across websites. We only store what the Service needs to work. That is why there is no cookie banner: storage that is strictly necessary for a service you asked for does not need consent.'
    ]
  },
  {
    h: 'What we store',
    body: [
      <ul>
        <li><strong>better-auth.session_token</strong> (cookie): keeps you signed in. It is set only when you sign in, and lasts up to 30 days or until you sign out. Short-lived helper cookies may also be set while you sign in with Google, to protect the sign-in from attacks.</li>
        <li><strong>weather_location</strong> (browser storage): the place you chose for the weather forecast, so it opens there next time. It stays on your device until you clear it.</li>
        <li>In the mobile app, the same two items are kept in the phone's app storage (the session in secure storage).</li>
      </ul>
    ]
  },
  {
    h: 'Other websites',
    body: [
      'Your browser loads fonts from Google and photos from Unsplash. We do not set cookies for them. Their own policies apply.'
    ]
  },
  {
    h: 'Your choices',
    body: [
      'You can delete cookies and site data in your browser settings at any time. If you do, you will be signed out and the saved weather place will be forgotten.',
      'If we ever add analytics or advertising, we will ask for your consent first and update this policy.'
    ]
  }
];

const CONTENT: Record<LegalDoc, Section[]> = { privacy: PRIVACY, terms: TERMS, cookies: COOKIES };

export const LegalPage: React.FC<LegalPageProps> = ({ doc, onClose }) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (doc) closeRef.current?.focus(); }, [doc]);
  if (!doc) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-start justify-center p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-title"
        lang="en"
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-slate-900 rounded-3xl max-w-3xl w-full my-8 p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800 relative font-sans"
      >
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close"
          className="absolute top-5 right-5 p-1 rounded-lg text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <nav aria-label="Legal pages" className="flex flex-wrap gap-2 mb-6 pr-10">
          {LEGAL_DOCS.map((d) => (
            <a
              key={d}
              href={`#${d}`}
              aria-current={d === doc ? 'page' : undefined}
              className={`px-3 py-1.5 rounded-xl text-sm font-bold border ${
                d === doc
                  ? 'bg-emerald-700 text-white border-emerald-700'
                  : 'text-emerald-800 dark:text-emerald-300 border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {TITLES[d]}
            </a>
          ))}
        </nav>

        <h2 id="legal-title" className="text-2xl font-black text-slate-900 dark:text-white">{TITLES[doc]}</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 mb-6">Last updated: {LEGAL_UPDATED}</p>

        <div className="space-y-6 text-sm leading-relaxed text-slate-700 dark:text-slate-300 [&_a]:text-emerald-800 dark:[&_a]:text-emerald-300 [&_a]:underline [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5">
          {CONTENT[doc].map((s) => (
            <section key={s.h}>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">{s.h}</h3>
              <div className="space-y-2">
                {s.body.map((b, i) => (typeof b === 'string' ? <p key={i}>{b}</p> : <div key={i}>{b}</div>))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};
