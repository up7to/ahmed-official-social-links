import type { Language } from './socialLinks';

export interface UiCopy {
  pageTitle: string;
  metaDescription: string;
  channelsHeading: string;
  channelsSummary: (count: number) => string;
  platformCountMeta: (count: number) => string;
  copyLink: string;
  copied: string;
  copyFailed: string;
  share: string;
  sharedNotice: string;
  shareFallbackCopied: string;
  showQr: string;
  qrTitle: string;
  qrSubtitle: string;
  qrDownload: string;
  qrDownloaded: string;
  qrError: string;
  close: string;
  visitPlatform: (name: string) => string;
  openInNewTab: string;
  emptyLinksHeading: string;
  emptyLinksBody: string;
  avatarAlt: (name: string) => string;
  avatarPlaceholderAlt: (name: string) => string;
  avatarPlaceholderLabel: string;
  languageSwitchLabel: string;
  copyrightLabel: (year: number, owner: string) => string;
  skipToLinks: string;
  primaryChannelsLabel: string;
}

export const uiCopy: Record<Language, UiCopy> = {
  en: {
    pageTitle: 'Ahmed ABO IBRAHIM – Official Social Links',
    metaDescription:
      'Connect with Ahmed ABO IBRAHIM across official social channels including Facebook, Instagram, YouTube, WhatsApp, Telegram, and X.',
    channelsHeading: 'Official Channels',
    channelsSummary: (count) => `${count} verified platforms ready to connect`,
    platformCountMeta: (count) => `${count} Active Platforms`,
    copyLink: 'Copy link',
    copied: 'Link copied',
    copyFailed: 'Could not copy link',
    share: 'Share',
    sharedNotice: 'Page shared',
    shareFallbackCopied: 'Share menu unavailable — link copied instead',
    showQr: 'QR code',
    qrTitle: 'Scan to open',
    qrSubtitle: 'Point any phone camera at this code to visit this page immediately.',
    qrDownload: 'Download PNG',
    qrDownloaded: 'QR code saved',
    qrError: 'Unable to generate QR code right now.',
    close: 'Close',
    visitPlatform: (name) => `Open ${name} profile (opens in a new tab)`,
    openInNewTab: 'Visit',
    emptyLinksHeading: 'No active links yet',
    emptyLinksBody: 'Enable a platform with a valid URL in src/data/socialLinks.ts to display it here.',
    avatarAlt: (name) => `${name} profile image`,
    avatarPlaceholderAlt: (name) => `${name} profile image placeholder`,
    avatarPlaceholderLabel: 'Placeholder avatar',
    languageSwitchLabel: 'Switch language',
    copyrightLabel: (year, owner) => `© ${year} ${owner}.`,
    skipToLinks: 'Skip to social links',
    primaryChannelsLabel: 'Official social media links',
  },
  ar: {
    pageTitle: 'أحمد أبو إبراهيم – الروابط الاجتماعية الرسمية',
    metaDescription:
      'تواصل مع أحمد أبو إبراهيم عبر حساباته الرسمية على فيسبوك، إنستغرام، يوتيوب، واتساب، تيليجرام، وإكس.',
    channelsHeading: 'الحسابات الرسمية',
    channelsSummary: (count) => `${count} منصات رسمية متاحة للتواصل المباشر`,
    platformCountMeta: (count) => `${count} منصات مفعّلة`,
    copyLink: 'نسخ الرابط',
    copied: 'تم نسخ الرابط',
    copyFailed: 'تعذّر نسخ الرابط',
    share: 'مشاركة',
    sharedNotice: 'تمت المشاركة',
    shareFallbackCopied: 'المشاركة غير متوفرة هنا — تم نسخ الرابط بدلاً من ذلك',
    showQr: 'رمز QR',
    qrTitle: 'امسح الرمز للفتح',
    qrSubtitle: 'وجّه كاميرا هاتفك نحو الرمز لفتح هذه الصفحة مباشرة.',
    qrDownload: 'تحميل PNG',
    qrDownloaded: 'تم حفظ رمز QR',
    qrError: 'تعذّر إنشاء رمز QR في الوقت الحالي.',
    close: 'إغلاق',
    visitPlatform: (name) => `فتح حساب ${name} (يُفتح في علامة تبويب جديدة)`,
    openInNewTab: 'زيارة',
    emptyLinksHeading: 'لا توجد روابط مفعّلة حالياً',
    emptyLinksBody: 'قم بتفعيل أي منصة مع رابط صالح في ملف src/data/socialLinks.ts لعرضها هنا.',
    avatarAlt: (name) => `صورة الملف الشخصي لـ ${name}`,
    avatarPlaceholderAlt: (name) => `صورة رمزية مؤقتة لملف ${name}`,
    avatarPlaceholderLabel: 'صورة رمزية مؤقتة',
    languageSwitchLabel: 'تبديل اللغة',
    copyrightLabel: (year, owner) => `© ${year} ${owner}.`,
    skipToLinks: 'الانتقال إلى الروابط الاجتماعية',
    primaryChannelsLabel: 'روابط التواصل الاجتماعي الرسمية',
  },
};
