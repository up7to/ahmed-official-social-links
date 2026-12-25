/**
 * Central Editable Configuration File — Ahmed ABO IBRAHIM
 * --------------------------------------------------------------------------
 * Edit this file to update your display name, bio, profile image, website URL,
 * or to enable / disable social platforms.
 *
 * Only platforms with `enabled: true` AND a valid `http://` or `https://` URL
 * are shown on the website.
 *
 * ملف الإعدادات المركزي القابل للتعديل — أحمد أبو إبراهيم
 * يمكنك تعديل الاسم، النبذة، صورة الملف الشخصي، رابط الموقع، أو تفعيل/إخفاء أي منصة من هنا.
 * تظهر فقط الروابط التي تكون قيمتها `enabled: true` وتحتوي على رابط صالح.
 */

export type Language = 'en' | 'ar';

export type SocialPlatformId =
  | 'facebook'
  | 'instagram'
  | 'youtube'
  | 'whatsapp'
  | 'telegram'
  | 'x'
  | 'tiktok'
  | 'snapchat'
  | 'linkedin';

export interface ProfileConfig {
  /** Full name displayed in English (LTR) mode. */
  nameEn: string;
  /** Full name displayed in Arabic (RTL) mode. */
  nameAr: string;
  /**
   * Optional subtitle shown beside the wordmark metadata line (unboxed).
   */
  subtitleEn: string;
  subtitleAr: string;
  /**
   * Short editable bio. Update these strings anytime.
   * نبذة تعريفية قصيرة قابلة للتعديل.
   */
  bioEn: string;
  bioAr: string;
  /**
   * Optional profile photo path or URL.
   * Leave empty ('') to use the built-in dark navy monogram avatar placeholder.
   * Example after placing a photo at public/profile.jpg: './profile.jpg'
   * Example with a hosted image URL: 'https://example.com/your-photo.jpg'
   */
  avatarUrl: string;
  /** Monogram initials used if no image is available or if an image fails to load. */
  initials: string;
  /** Default site language on a visitor's first load ('en' or 'ar'). */
  defaultLanguage: Language;
  /**
   * Optional fixed website URL for sharing, copying, and QR codes.
   * Leave empty ('') to automatically use the live browser URL.
   * Example for GitHub Pages: 'https://USERNAME.github.io/REPO_NAME/'
   */
  canonicalUrlOverride: string;
  /** Footer copyright owner name and year. */
  copyrightYear: number;
  copyrightOwner: string;
}

export interface SocialLinkItem {
  /** Unique platform identifier (controls which official icon is rendered). */
  id: SocialPlatformId;
  /** Platform display name in English. */
  nameEn: string;
  /** Platform display name in Arabic. */
  nameAr: string;
  /** Handle or short label displayed beneath the platform name in English (and Arabic fallback for @handles). */
  handle: string;
  /** Optional Arabic label for non-@ handles (e.g. "الحساب الرسمي", "محادثة مباشرة"). */
  handleAr?: string;
  /** Direct social profile URL. Leave empty ('') when disabled. */
  url: string;
  /** Set to true to display this platform, false to hide it. */
  enabled: boolean;
  /** Short one-line description in English. */
  descriptionEn: string;
  /** Short one-line description in Arabic. */
  descriptionAr: string;
}

export const profileConfig: ProfileConfig = {
  nameEn: 'Ahmed ABO IBRAHIM',
  nameAr: 'أحمد أبو إبراهيم',
  subtitleEn: 'Official Social Links',
  subtitleAr: 'الروابط الاجتماعية الرسمية',
  bioEn:
    'Welcome to my official space. Connect with me directly across my verified social channels below, share this page, or scan the QR code to save it.',
  bioAr:
    'أهلاً بك في صفحتي الرسمية. تواصل معي مباشرة عبر حساباتي الموثّقة بالأسفل، أو شارك الرابط، أو امسح رمز الاستجابة السريعة لحفظ الصفحة.',
  avatarUrl: './assets/aistudio/ahmed-profile.jpg_350f4d43.jpeg',
  initials: 'AA',
  defaultLanguage: 'en',
  canonicalUrlOverride: '',
  copyrightYear: 2026,
  copyrightOwner: 'Ahmed ABO IBRAHIM',
};

export const socialLinks: SocialLinkItem[] = [
  {
    id: 'facebook',
    nameEn: 'Facebook',
    nameAr: 'فيسبوك',
    handle: 'Official Profile',
    handleAr: 'الحساب الرسمي',
    url: 'https://www.facebook.com/share/1ANX3cHSBm/',
    enabled: true,
    descriptionEn: 'Updates, posts, and community',
    descriptionAr: 'التحديثات والمنشورات والتواصل المباشر',
  },
  {
    id: 'instagram',
    nameEn: 'Instagram',
    nameAr: 'إنستغرام',
    handle: '@up.7.',
    url: 'https://www.instagram.com/up.7.?fqnt=bWNkdDM5ZmdwY290',
    enabled: true,
    descriptionEn: 'Photos, stories, and visual highlights',
    descriptionAr: 'الصور والقصص وأبرز اللقطات',
  },
  {
    id: 'youtube',
    nameEn: 'YouTube',
    nameAr: 'يوتيوب',
    handle: '@astral.fable1',
    url: 'https://youtube.com/@astral.fable1?si=NSLB0iTrY52TR1Ah',
    enabled: true,
    descriptionEn: 'Videos, playlists, and latest uploads',
    descriptionAr: 'الفيديوهات وأحدث المقاطع المنشورة',
  },
  {
    id: 'whatsapp',
    nameEn: 'WhatsApp',
    nameAr: 'واتساب',
    handle: 'Direct Chat',
    handleAr: 'محادثة مباشرة',
    url: 'https://wa.me/up.7.?s=t',
    enabled: true,
    descriptionEn: 'Send a fast direct message anytime',
    descriptionAr: 'تواصل عبر رسالة مباشرة وسريعة',
  },
  {
    id: 'telegram',
    nameEn: 'Telegram',
    nameAr: 'تيليجرام',
    handle: '@up7to',
    url: 'https://t.me/up7to',
    enabled: true,
    descriptionEn: 'Instant messaging and direct updates',
    descriptionAr: 'مراسلة فورية وتحديثات مباشرة',
  },
  {
    id: 'x',
    nameEn: 'X',
    nameAr: 'إكس (X)',
    handle: '@Upto7X',
    url: 'https://x.com/Upto7X',
    enabled: true,
    descriptionEn: 'Short thoughts, news, and conversations',
    descriptionAr: 'آراء سريعة وأخبار ومناقشات',
  },
  // Future platforms: keep enabled: false until real profile URLs are provided.
  {
    id: 'tiktok',
    nameEn: 'TikTok',
    nameAr: 'تيك توك',
    handle: '',
    url: '',
    enabled: false,
    descriptionEn: 'Short-form videos',
    descriptionAr: 'مقاطع فيديو قصيرة',
  },
  {
    id: 'snapchat',
    nameEn: 'Snapchat',
    nameAr: 'سناب شات',
    handle: '',
    url: '',
    enabled: false,
    descriptionEn: 'Daily moments and stories',
    descriptionAr: 'لحظات يومية وقصص',
  },
  {
    id: 'linkedin',
    nameEn: 'LinkedIn',
    nameAr: 'لينكدإن',
    handle: '',
    url: '',
    enabled: false,
    descriptionEn: 'Professional profile and network',
    descriptionAr: 'الملف المهني وشبكة العلاقات',
  },
];
