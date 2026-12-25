import test from 'node:test';
import assert from 'node:assert/strict';
import { socialLinks, profileConfig } from '../data/socialLinks';
import {
  getEnabledLinks,
  isSafeExternalUrl,
  formatDisplayHost,
  getDirection,
  getNextLanguage,
  parseStoredLanguage,
  resolveCanonicalUrl,
  buildSharePayload,
} from './links';

test('isSafeExternalUrl accepts valid http/https links and rejects invalid or unsafe strings', () => {
  assert.equal(isSafeExternalUrl('https://www.facebook.com/share/1ANX3cHSBm/'), true);
  assert.equal(isSafeExternalUrl('http://example.com'), true);
  assert.equal(isSafeExternalUrl(''), false);
  assert.equal(isSafeExternalUrl('   '), false);
  assert.equal(isSafeExternalUrl('javascript:alert(1)'), false);
  assert.equal(isSafeExternalUrl('not-a-url'), false);
});

test('configured socialLinks enables exactly the 6 required platforms with exact URLs', () => {
  const active = getEnabledLinks(socialLinks);
  assert.equal(active.length, 6);

  const byId = new Map(active.map((item) => [item.id, item.url]));
  assert.equal(byId.get('facebook'), 'https://www.facebook.com/share/1ANX3cHSBm/');
  assert.equal(byId.get('instagram'), 'https://www.instagram.com/up.7.?fqnt=bWNkdDM5ZmdwY290');
  assert.equal(byId.get('youtube'), 'https://youtube.com/@astral.fable1?si=NSLB0iTrY52TR1Ah');
  assert.equal(byId.get('whatsapp'), 'https://wa.me/up.7.?s=t');
  assert.equal(byId.get('telegram'), 'https://t.me/up7to');
  assert.equal(byId.get('x'), 'https://x.com/Upto7X');

  assert.equal(byId.has('tiktok'), false);
  assert.equal(byId.has('snapchat'), false);
  assert.equal(byId.has('linkedin'), false);
});

test('disabled future platforms have no invented URLs', () => {
  const disabled = socialLinks.filter((item) => !item.enabled);
  const disabledIds = disabled.map((item) => item.id).sort();
  assert.deepEqual(disabledIds, ['linkedin', 'snapchat', 'tiktok']);
  for (const item of disabled) {
    assert.equal(item.url, '');
  }
});

test('non-@ active handles provide Arabic translations', () => {
  const active = getEnabledLinks(socialLinks);
  for (const item of active) {
    if (item.handle && !item.handle.startsWith('@')) {
      assert.ok(item.handleAr && item.handleAr.trim().length > 0, `Missing handleAr for ${item.id}`);
    }
  }
});

test('getEnabledLinks excludes entries that are enabled but lack a valid URL', () => {
  const filtered = getEnabledLinks([
    {
      id: 'tiktok',
      nameEn: 'TikTok',
      nameAr: 'تيك توك',
      handle: '',
      url: '',
      enabled: true,
      descriptionEn: '',
      descriptionAr: '',
    },
    {
      id: 'linkedin',
      nameEn: 'LinkedIn',
      nameAr: 'لينكدإن',
      handle: '',
      url: 'javascript:void(0)',
      enabled: true,
      descriptionEn: '',
      descriptionAr: '',
    },
    {
      id: 'x',
      nameEn: 'X',
      nameAr: 'إكس',
      handle: '@Upto7X',
      url: 'https://x.com/Upto7X',
      enabled: true,
      descriptionEn: '',
      descriptionAr: '',
    },
  ]);

  assert.equal(filtered.length, 1);
  assert.equal(filtered[0].id, 'x');
});

test('formatDisplayHost strips protocol and www prefix cleanly', () => {
  assert.equal(formatDisplayHost('https://www.facebook.com/share/1ANX3cHSBm/'), 'facebook.com');
  assert.equal(formatDisplayHost('https://t.me/up7to'), 't.me');
  assert.equal(formatDisplayHost(''), '');
});

test('language helpers map direction and toggle cleanly', () => {
  assert.equal(getDirection('en'), 'ltr');
  assert.equal(getDirection('ar'), 'rtl');
  assert.equal(getNextLanguage('en'), 'ar');
  assert.equal(getNextLanguage('ar'), 'en');
  assert.equal(parseStoredLanguage('ar', 'en'), 'ar');
  assert.equal(parseStoredLanguage('fr', 'en'), 'en');
  assert.equal(parseStoredLanguage(null, 'en'), 'en');
});

test('resolveCanonicalUrl prefers valid override and falls back to origin + pathname', () => {
  assert.equal(
    resolveCanonicalUrl('https://ahmed.github.io/links/', 'https://other.test', '/'),
    'https://ahmed.github.io/links/'
  );
  assert.equal(
    resolveCanonicalUrl('', 'https://ahmed.github.io', '/social-links/'),
    'https://ahmed.github.io/social-links/'
  );
  assert.equal(
    resolveCanonicalUrl('invalid-url', 'https://ahmed.github.io', '/'),
    'https://ahmed.github.io/'
  );
});

test('buildSharePayload uses localized title and preserves copyright metadata', () => {
  const enPayload = buildSharePayload('en', profileConfig.nameEn, profileConfig.bioEn, 'https://example.com/');
  assert.equal(enPayload.title, 'Ahmed ABO IBRAHIM – Official Social Links');
  assert.equal(enPayload.url, 'https://example.com/');

  const arPayload = buildSharePayload('ar', profileConfig.nameAr, profileConfig.bioAr, 'https://example.com/');
  assert.equal(arPayload.title, 'أحمد أبو إبراهيم – الروابط الرسمية');
  assert.equal(profileConfig.copyrightYear, 2026);
  assert.equal(profileConfig.copyrightOwner, 'Ahmed ABO IBRAHIM');
});

test('sprite sheet coordinates map hero background and all 6 active platforms to unique 4x2 cells', async () => {
  const {
    HERO_BACKGROUND_CELL,
    PLATFORM_3D_THEME,
    SPRITE_BACKGROUND_SIZE,
    SPRITE_GRID,
    SPRITE_SHEET_URL,
    getSpritePosition,
  } = await import('../data/spriteTheme');

  assert.equal(SPRITE_GRID.cols, 4);
  assert.equal(SPRITE_GRID.rows, 2);
  assert.equal(SPRITE_BACKGROUND_SIZE, '400% 200%');
  assert.equal(SPRITE_SHEET_URL, './images/theme-3d-sprite.jpg');
  assert.equal(getSpritePosition(0, 0), '0% 0%');
  assert.equal(getSpritePosition(1, 0), '33.3333% 0%');
  assert.equal(getSpritePosition(2, 0), '66.6667% 0%');
  assert.equal(getSpritePosition(3, 0), '100% 0%');
  assert.equal(getSpritePosition(0, 1), '0% 100%');
  assert.equal(getSpritePosition(3, 1), '100% 100%');

  const used = new Set<string>([getSpritePosition(HERO_BACKGROUND_CELL.col, HERO_BACKGROUND_CELL.row)]);
  for (const item of getEnabledLinks(socialLinks)) {
    const theme = PLATFORM_3D_THEME[item.id];
    const pos = getSpritePosition(theme.col, theme.row);
    assert.equal(used.has(pos), false, `Duplicate sprite cell ${pos} used by ${item.id}`);
    used.add(pos);
  }
  assert.equal(used.size, 7);
});
