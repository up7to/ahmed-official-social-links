import type { SocialPlatformId } from './socialLinks';

/**
 * Single optimized 4x2 sprite sheet containing:
 * - Row 0, Col 0: Cinematic 3D website background (planet, rings, prisms, particles)
 * - Row 0, Col 1: Facebook 3D button texture (cobalt sapphire)
 * - Row 0, Col 2: Instagram 3D button texture (rose-magenta / amber)
 * - Row 0, Col 3: YouTube 3D button texture (ruby crimson)
 * - Row 1, Col 0: WhatsApp 3D button texture (emerald green)
 * - Row 1, Col 1: Telegram 3D button texture (sky cyan)
 * - Row 1, Col 2: X 3D button texture (cool silver-white)
 * - Row 1, Col 3: Reserve dark obsidian tile (for future platforms)
 */
export const SPRITE_SHEET_URL = './images/theme-3d-sprite.jpg';

export const SPRITE_GRID = {
  cols: 4,
  rows: 2,
} as const;

export interface SpriteCell {
  col: number;
  row: number;
}

export interface PlatformVisualTheme extends SpriteCell {
  borderHover: string;
  glowHover: string;
  iconBg: string;
  iconBorder: string;
  iconColor: string;
  handleColor: string;
}

export const HERO_BACKGROUND_CELL: SpriteCell = { col: 0, row: 0 };

/**
 * Calculates CSS background-position percentage for a cell in a cols x rows sprite sheet
 * when rendered with background-size: (cols * 100)% (rows * 100)%.
 */
export function getSpritePosition(col: number, row: number): string {
  const xPercent = SPRITE_GRID.cols > 1 ? (col / (SPRITE_GRID.cols - 1)) * 100 : 0;
  const yPercent = SPRITE_GRID.rows > 1 ? (row / (SPRITE_GRID.rows - 1)) * 100 : 0;
  const format = (n: number) => (Number.isInteger(n) ? `${n}%` : `${Number(n.toFixed(4))}%`);
  return `${format(xPercent)} ${format(yPercent)}`;
}

export const SPRITE_BACKGROUND_SIZE = `${SPRITE_GRID.cols * 100}% ${SPRITE_GRID.rows * 100}%`;

export const PLATFORM_3D_THEME: Record<SocialPlatformId, PlatformVisualTheme> = {
  facebook: {
    col: 1,
    row: 0,
    borderHover: 'rgba(59, 130, 246, 0.7)',
    glowHover: 'rgba(37, 99, 235, 0.38)',
    iconBg: 'rgba(37, 99, 235, 0.22)',
    iconBorder: 'rgba(96, 165, 250, 0.38)',
    iconColor: '#93c5fd',
    handleColor: '#93c5fd',
  },
  instagram: {
    col: 2,
    row: 0,
    borderHover: 'rgba(236, 72, 153, 0.68)',
    glowHover: 'rgba(219, 39, 119, 0.34)',
    iconBg: 'rgba(219, 39, 119, 0.22)',
    iconBorder: 'rgba(244, 114, 182, 0.38)',
    iconColor: '#f9a8d4',
    handleColor: '#fbcfe8',
  },
  youtube: {
    col: 3,
    row: 0,
    borderHover: 'rgba(239, 68, 68, 0.68)',
    glowHover: 'rgba(220, 38, 38, 0.34)',
    iconBg: 'rgba(220, 38, 38, 0.22)',
    iconBorder: 'rgba(248, 113, 113, 0.38)',
    iconColor: '#fca5a5',
    handleColor: '#fecaca',
  },
  whatsapp: {
    col: 0,
    row: 1,
    borderHover: 'rgba(16, 185, 129, 0.68)',
    glowHover: 'rgba(5, 150, 105, 0.34)',
    iconBg: 'rgba(16, 185, 129, 0.22)',
    iconBorder: 'rgba(52, 211, 153, 0.38)',
    iconColor: '#6ee7b7',
    handleColor: '#a7f3d0',
  },
  telegram: {
    col: 1,
    row: 1,
    borderHover: 'rgba(56, 189, 248, 0.7)',
    glowHover: 'rgba(14, 165, 233, 0.36)',
    iconBg: 'rgba(14, 165, 233, 0.22)',
    iconBorder: 'rgba(56, 189, 248, 0.4)',
    iconColor: '#7dd3fc',
    handleColor: '#bae6fd',
  },
  x: {
    col: 2,
    row: 1,
    borderHover: 'rgba(226, 232, 240, 0.56)',
    glowHover: 'rgba(148, 163, 184, 0.28)',
    iconBg: 'rgba(148, 163, 184, 0.18)',
    iconBorder: 'rgba(226, 232, 240, 0.32)',
    iconColor: '#f1f5f9',
    handleColor: '#cbd5e1',
  },
  // Reserve ambient dark obsidian tile for future platforms.
  tiktok: {
    col: 3,
    row: 1,
    borderHover: 'rgba(96, 165, 250, 0.5)',
    glowHover: 'rgba(59, 130, 246, 0.28)',
    iconBg: 'rgba(59, 130, 246, 0.16)',
    iconBorder: 'rgba(147, 197, 253, 0.28)',
    iconColor: '#bfdbfe',
    handleColor: '#93c5fd',
  },
  snapchat: {
    col: 3,
    row: 1,
    borderHover: 'rgba(96, 165, 250, 0.5)',
    glowHover: 'rgba(59, 130, 246, 0.28)',
    iconBg: 'rgba(59, 130, 246, 0.16)',
    iconBorder: 'rgba(147, 197, 253, 0.28)',
    iconColor: '#bfdbfe',
    handleColor: '#93c5fd',
  },
  linkedin: {
    col: 3,
    row: 1,
    borderHover: 'rgba(96, 165, 250, 0.5)',
    glowHover: 'rgba(59, 130, 246, 0.28)',
    iconBg: 'rgba(59, 130, 246, 0.16)',
    iconBorder: 'rgba(147, 197, 253, 0.28)',
    iconColor: '#bfdbfe',
    handleColor: '#93c5fd',
  },
};
