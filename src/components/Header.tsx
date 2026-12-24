import { Globe } from 'lucide-react';
import type { Language } from '../data/socialLinks';

interface HeaderProps {
  brandName: string;
  language: Language;
  languageSwitchLabel: string;
  onSelectLanguage: (lang: Language) => void;
}

export function Header({
  brandName,
  language,
  languageSwitchLabel,
  onSelectLanguage,
}: HeaderProps) {
  return (
    <header className="relative z-10 w-full">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-6 sm:px-8 lg:px-10">
        <a
          href="#top"
          className="text-base font-semibold tracking-tight text-slate-100 whitespace-nowrap shrink-0 transition-colors hover:text-blue-300 sm:text-lg"
          style={{
            fontFamily: language === 'ar' ? 'var(--font-arabic)' : 'var(--font-display)',
          }}
        >
          {brandName}
        </a>

        <div
          role="group"
          aria-label={languageSwitchLabel}
          className="flex items-center gap-1 rounded-xl border border-blue-200/15 bg-slate-950/60 p-1 backdrop-blur-md shrink-0"
        >
          <Globe className="ms-2 me-1 hidden h-3.5 w-3.5 text-blue-300/80 sm:block" aria-hidden="true" />
          <button
            type="button"
            onClick={() => onSelectLanguage('en')}
            aria-pressed={language === 'en'}
            className={`min-h-11 rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer sm:min-h-8 sm:px-3 sm:py-1.5 ${
              language === 'en'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-300 hover:bg-white/5 hover:text-white'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => onSelectLanguage('ar')}
            aria-pressed={language === 'ar'}
            className={`min-h-11 rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer sm:min-h-8 sm:px-3 sm:py-1.5 ${
              language === 'ar'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-300 hover:bg-white/5 hover:text-white'
            }`}
          >
            العربية
          </button>
        </div>
      </div>
    </header>
  );
}
