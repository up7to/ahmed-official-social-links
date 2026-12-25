import { useState } from 'react';
import { Check, Copy, QrCode, Share2 } from 'lucide-react';
import type { Language, ProfileConfig } from '../data/socialLinks';
import type { UiCopy } from '../data/i18n';
import defaultAvatar from '../assets/images/profile_avatar_1798146970451.jpg';

interface ProfilePanelProps {
  profile: ProfileConfig;
  language: Language;
  copy: UiCopy;
  activeCount: number;
  isCopied: boolean;
  onCopyLink: () => void;
  onShare: () => void;
  onOpenQr: () => void;
}

export function ProfilePanel({
  profile,
  language,
  copy,
  activeCount,
  isCopied,
  onCopyLink,
  onShare,
  onOpenQr,
}: ProfilePanelProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const displayName = language === 'ar' ? profile.nameAr : profile.nameEn;
  const displaySubtitle = language === 'ar' ? profile.subtitleAr : profile.subtitleEn;
  const displayBio = language === 'ar' ? profile.bioAr : profile.bioEn;
  const isPlaceholder = !profile.avatarUrl.trim() || imageFailed;
  const resolvedAvatar = profile.avatarUrl.trim() || defaultAvatar;

  return (
    <section
      aria-labelledby="profile-heading"
      className="glass-panel flex flex-col justify-between rounded-3xl p-6 sm:p-7"
    >
      <div className="flex flex-col items-start gap-5">
        <div className="flex flex-col items-start gap-2">
          <div className="relative h-28 w-28 overflow-hidden rounded-2xl border border-blue-300/30 bg-[#040916] shadow-lg sm:h-32 sm:w-32">
            {!imageFailed ? (
              <img
                src={resolvedAvatar}
                alt={
                  isPlaceholder
                    ? copy.avatarPlaceholderAlt(displayName)
                    : copy.avatarAlt(displayName)
                }
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0e2046] to-[#040812] text-2xl font-semibold tracking-tight text-blue-200"
              >
                {profile.initials}
              </div>
            )}
          </div>
          {isPlaceholder ? (
            <span className="text-[11px] text-slate-400">
              {copy.avatarPlaceholderLabel}
            </span>
          ) : null}
        </div>

        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-blue-300/90">
            <span>{displaySubtitle}</span>
            <span aria-hidden="true" className="text-slate-500">
              ·
            </span>
            <span className="tabular-nums text-slate-300">
              {copy.platformCountMeta(activeCount)}
            </span>
          </div>

          <h1
            id="profile-heading"
            className="text-3xl font-semibold tracking-tight text-white sm:text-[2.15rem] sm:leading-[1.12]"
          >
            {displayName}
          </h1>

          <p className="max-w-[56ch] text-[15px] leading-relaxed text-slate-300">
            {displayBio}
          </p>
        </div>
      </div>

      <div className="my-6 h-px w-full bg-gradient-to-r from-blue-200/18 via-blue-200/8 to-transparent rtl:bg-gradient-to-l" />

      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={onCopyLink}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-blue-500 active:bg-blue-700 cursor-pointer"
        >
          {isCopied ? (
            <>
              <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{copy.copied}</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{copy.copyLink}</span>
            </>
          )}
        </button>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onShare}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-blue-200/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-100 whitespace-nowrap transition-colors hover:border-blue-300/35 hover:bg-white/[0.08] cursor-pointer"
          >
            <Share2 className="h-4 w-4 shrink-0 text-blue-300" aria-hidden="true" />
            <span>{copy.share}</span>
          </button>

          <button
            type="button"
            onClick={onOpenQr}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-blue-200/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-100 whitespace-nowrap transition-colors hover:border-blue-300/35 hover:bg-white/[0.08] cursor-pointer"
          >
            <QrCode className="h-4 w-4 shrink-0 text-blue-300" aria-hidden="true" />
            <span>{copy.showQr}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
