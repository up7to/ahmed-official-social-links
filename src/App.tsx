import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Info } from 'lucide-react';
import heroBackdrop from './assets/images/hero_backdrop_1798146969307.jpg';
import { profileConfig, socialLinks, type Language } from './data/socialLinks';
import { uiCopy } from './data/i18n';
import {
  buildSharePayload,
  copyTextToClipboard,
  getDirection,
  getEnabledLinks,
  parseStoredLanguage,
  resolveCanonicalUrl,
} from './utils/links';
import { Header } from './components/Header';
import { ProfilePanel } from './components/ProfilePanel';
import { SocialLinkCard } from './components/SocialLinkCard';
import { QrCodeModal } from './components/QrCodeModal';

const STORAGE_LANG_KEY = 'aai_social_language';

function readInitialLanguage(): Language {
  if (typeof window === 'undefined') return profileConfig.defaultLanguage;
  try {
    return parseStoredLanguage(
      window.localStorage.getItem(STORAGE_LANG_KEY),
      profileConfig.defaultLanguage
    );
  } catch {
    return profileConfig.defaultLanguage;
  }
}

function updateMetaTag(selector: string, attribute: 'content' | 'href', value: string) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute(attribute, value);
}

export default function App() {
  const [language, setLanguage] = useState<Language>(readInitialLanguage);
  const [isQrOpen, setIsQrOpen] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [toast, setToast] = useState<{ message: string; tone: 'success' | 'info' } | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const copy = uiCopy[language];
  const direction = getDirection(language);
  const displayName = language === 'ar' ? profileConfig.nameAr : profileConfig.nameEn;
  const displayBio = language === 'ar' ? profileConfig.bioAr : profileConfig.bioEn;

  const activeLinks = useMemo(() => getEnabledLinks(socialLinks), []);
  const canonicalUrl = useMemo(
    () => resolveCanonicalUrl(profileConfig.canonicalUrlOverride),
    []
  );

  const showToast = useCallback((message: string, tone: 'success' | 'info' = 'success') => {
    setToast({ message, tone });
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = direction;
    document.title = copy.pageTitle;
    updateMetaTag('meta[name="description"]', 'content', copy.metaDescription);
    updateMetaTag('meta[property="og:title"]', 'content', copy.pageTitle);
    updateMetaTag('meta[property="og:description"]', 'content', copy.metaDescription);
    updateMetaTag('meta[name="twitter:title"]', 'content', copy.pageTitle);
    updateMetaTag('meta[name="twitter:description"]', 'content', copy.metaDescription);
    updateMetaTag(
      'meta[property="og:locale"]',
      'content',
      language === 'ar' ? 'ar_AR' : 'en_US'
    );

    if (canonicalUrl) {
      let canonicalLink = document.querySelector('link[rel="canonical"]');
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute('href', canonicalUrl);

      let ogUrlMeta = document.querySelector('meta[property="og:url"]');
      if (!ogUrlMeta) {
        ogUrlMeta = document.createElement('meta');
        ogUrlMeta.setAttribute('property', 'og:url');
        document.head.appendChild(ogUrlMeta);
      }
      ogUrlMeta.setAttribute('content', canonicalUrl);
    }

    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, language);
    } catch {
      // Ignore storage quota/privacy mode failures.
    }
  }, [language, direction, copy, canonicalUrl]);

  const handleCopyLink = useCallback(async () => {
    const ok = await copyTextToClipboard(canonicalUrl);
    if (ok) {
      setIsCopied(true);
      showToast(copy.copied, 'success');
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setIsCopied(false), 2200);
    } else {
      showToast(copy.copyFailed, 'info');
    }
  }, [canonicalUrl, copy.copied, copy.copyFailed, showToast]);

  const handleShare = useCallback(async () => {
    const payload = buildSharePayload(language, displayName, displayBio, canonicalUrl);
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share(payload);
        showToast(copy.sharedNotice, 'success');
        return;
      } catch (err) {
        // Ignore user canceling the native share dialog.
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
      }
    }
    const ok = await copyTextToClipboard(canonicalUrl);
    if (ok) {
      setIsCopied(true);
      showToast(copy.shareFallbackCopied, 'info');
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setIsCopied(false), 2200);
    } else {
      showToast(copy.copyFailed, 'info');
    }
  }, [
    language,
    displayName,
    displayBio,
    canonicalUrl,
    copy.sharedNotice,
    copy.shareFallbackCopied,
    copy.copyFailed,
    showToast,
  ]);

  return (
    <div id="top" className="relative flex min-h-screen flex-col bg-[#03060e] text-slate-100">
      <a
        href="#social-links"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {copy.skipToLinks}
      </a>

      {/* Subtle architectural dark navy backdrop with contrast scrim */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <img
          src={heroBackdrop}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#040916]/65 via-[#030711]/82 to-[#02050c]" />
        <div className="absolute inset-x-0 top-0 h-[440px] bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.16),transparent_65%)]" />
      </div>

      <Header
        brandName={displayName}
        language={language}
        languageSwitchLabel={copy.languageSwitchLabel}
        onSelectLanguage={setLanguage}
      />

      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center px-5 pb-14 pt-4 sm:px-8 sm:pt-8 lg:px-10 lg:pb-20">
        <div className="grid w-full items-start gap-8 lg:grid-cols-[minmax(320px,380px)_1fr] lg:items-stretch lg:gap-10">
          <ProfilePanel
            profile={profileConfig}
            language={language}
            copy={copy}
            activeCount={activeLinks.length}
            isCopied={isCopied}
            onCopyLink={handleCopyLink}
            onShare={handleShare}
            onOpenQr={() => setIsQrOpen(true)}
          />

          <section
            id="social-links"
            aria-labelledby="channels-heading"
            className="flex h-full flex-col gap-5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
              <h2 id="channels-heading" className="text-2xl font-semibold tracking-tight text-white">
                {copy.channelsHeading}
              </h2>
              <p className="text-sm text-slate-400 tabular-nums">
                {copy.channelsSummary(activeLinks.length)}
              </p>
            </div>

            {activeLinks.length > 0 ? (
              <nav aria-label={copy.primaryChannelsLabel} className="flex-1">
                <ul className="grid h-full gap-4 sm:grid-cols-2">
                  {activeLinks.map((item) => (
                    <li key={item.id} className="min-w-0">
                      <SocialLinkCard item={item} language={language} copy={copy} />
                    </li>
                  ))}
                </ul>
              </nav>
            ) : (
              <div className="glass-panel rounded-2xl p-8 text-center">
                <h3 className="text-lg font-semibold text-white">{copy.emptyLinksHeading}</h3>
                <p className="mt-2 text-sm text-slate-300">{copy.emptyLinksBody}</p>
              </div>
            )}
          </section>
        </div>
      </main>

      <footer className="relative z-10 mt-auto border-t border-blue-200/10">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-5 py-6 text-xs text-slate-400 sm:flex-row sm:px-8 lg:px-10">
          <p dir="ltr">{copy.copyrightLabel(profileConfig.copyrightYear, profileConfig.copyrightOwner)}</p>
          <p>{language === 'ar' ? profileConfig.subtitleAr : profileConfig.subtitleEn}</p>
        </div>
      </footer>

      <QrCodeModal
        open={isQrOpen}
        url={canonicalUrl}
        displayName={displayName}
        copy={copy}
        onClose={() => setIsQrOpen(false)}
        onCopyLink={handleCopyLink}
        isCopied={isCopied}
        onDownloaded={() => showToast(copy.qrDownloaded, 'success')}
      />

      {/* Accessible status toast */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4"
      >
        {toast ? (
          <div className="glass-panel pointer-events-auto flex items-center gap-2.5 rounded-xl border border-blue-300/30 px-4 py-2.5 text-sm font-medium text-white shadow-xl">
            {toast.tone === 'success' ? (
              <Check className="h-4 w-4 shrink-0 text-blue-300" aria-hidden="true" />
            ) : (
              <Info className="h-4 w-4 shrink-0 text-blue-300" aria-hidden="true" />
            )}
            <span>{toast.message}</span>
          </div>
        ) : null}
      </div>
    </div>
  );
}
