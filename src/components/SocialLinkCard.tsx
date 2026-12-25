import type { CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Language, SocialLinkItem } from '../data/socialLinks';
import type { UiCopy } from '../data/i18n';
import {
  PLATFORM_3D_THEME,
  SPRITE_BACKGROUND_SIZE,
  SPRITE_SHEET_URL,
  getSpritePosition,
} from '../data/spriteTheme';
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

  const theme = PLATFORM_3D_THEME[item.id];
  const spritePosition = getSpritePosition(theme.col, theme.row);

  const cardStyle = {
    '--card-border-hover': theme.borderHover,
    '--card-glow-hover': theme.glowHover,
  } as CSSProperties;

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={copy.visitPlatform(name)}
      data-sprite-pos={spritePosition}
      style={cardStyle}
      className="social-3d-card group flex h-full min-h-[126px] flex-col justify-between gap-4 rounded-2xl p-5 text-start"
    >
      {/* Platform-specific 3D sprite-sheet background section */}
      <span
        aria-hidden="true"
        className="social-3d-bg"
        style={{
          backgroundImage: `url('${SPRITE_SHEET_URL}')`,
          backgroundSize: SPRITE_BACKGROUND_SIZE,
          backgroundPosition: spritePosition,
        }}
      />
      {/* Readability scrim & subtle glass light sweep */}
      <span aria-hidden="true" className="social-3d-scrim" />
      <span aria-hidden="true" className="social-3d-sheen" />

      {/* Real HTML content layered crisply above the 3D background */}
      <div className="relative z-10 flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3.5">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border backdrop-blur-sm transition-transform duration-200 group-hover:scale-105"
            style={{
              backgroundColor: theme.iconBg,
              borderColor: theme.iconBorder,
              color: theme.iconColor,
            }}
          >
            <PlatformIcon id={item.id} className="h-5 w-5" />
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold text-white">{name}</h3>
            <p
              className="truncate text-xs font-medium"
              dir={isLatinHandle ? 'ltr' : undefined}
              style={{ color: theme.handleColor }}
            >
              {subLabel}
            </p>
          </div>
        </div>

        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] text-slate-300 transition-all group-hover:bg-white/[0.12] group-hover:text-white">
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>

      <p className="relative z-10 text-[13px] leading-relaxed text-slate-200/90">{description}</p>
    </a>
  );
}
