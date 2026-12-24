import { ArrowUpRight } from 'lucide-react';
import type { Language, SocialLinkItem } from '../data/socialLinks';
import type { UiCopy } from '../data/i18n';
import { formatDisplayHost } from '../utils/links';
import { PlatformIcon } from './PlatformIcon';

interface SocialLinkCardProps {
  item: SocialLinkItem;
  language: Language;
  copy: UiCopy;
}

export function SocialLinkCard({ item, language, copy }: SocialLinkCardProps) {
  const name = language === 'ar' ? item.nameAr : item.nameEn;
  const description = language === 'ar' ? item.descriptionAr : item.descriptionEn;
  const host = formatDisplayHost(item.url);
  const localizedHandle = language === 'ar' && item.handleAr ? item.handleAr : item.handle.trim();
  const subLabel = localizedHandle || host;
  const isLatinHandle = subLabel.startsWith('@') || (!localizedHandle && Boolean(host));

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={copy.visitPlatform(name)}
      className="glass-card group flex h-full min-h-[126px] flex-col justify-between gap-4 rounded-2xl p-5 text-start"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-200/14 bg-blue-500/10 text-blue-200 transition-colors group-hover:border-blue-300/35 group-hover:bg-blue-500/20 group-hover:text-white">
            <PlatformIcon id={item.id} className="h-5 w-5" />
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold text-white">{name}</h3>
            <p
              className="truncate text-xs text-blue-300/85"
              dir={isLatinHandle ? 'ltr' : undefined}
            >
              {subLabel}
            </p>
          </div>
        </div>

        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-all group-hover:bg-blue-500/15 group-hover:text-blue-200">
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>

      <p className="text-[13px] leading-relaxed text-slate-300/90">{description}</p>
    </a>
  );
}
