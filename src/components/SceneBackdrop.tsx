import {
  HERO_BACKGROUND_CELL,
  SPRITE_BACKGROUND_SIZE,
  SPRITE_SHEET_URL,
  getSpritePosition,
} from '../data/spriteTheme';

/**
 * Lightweight, GPU-composited 3D cosmic background powered by cell (0,0) of the
 * single theme sprite sheet plus pure CSS perspective rings, metallic prisms,
 * atmospheric blue lighting, and subtle particles.
 */
export function SceneBackdrop() {
  const heroSpritePosition = getSpritePosition(
    HERO_BACKGROUND_CELL.col,
    HERO_BACKGROUND_CELL.row
  );

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#02050d]"
      aria-hidden="true"
    >
      {/* Sprite-sheet cell (0,0): glowing planet, space horizon & metallic geometry */}
      <div
        className="scene-drift absolute -inset-6 bg-no-repeat opacity-75"
        style={{
          backgroundImage: `url('${SPRITE_SHEET_URL}')`,
          backgroundSize: SPRITE_BACKGROUND_SIZE,
          backgroundPosition: heroSpritePosition,
        }}
      />

      {/* Atmospheric lighting & deep contrast scrim keeping foreground text crisp */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_0%,rgba(59,130,246,0.22),transparent_70%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#020611]/55 via-[#030712]/72 to-[#02040a]/94" />

      {/* Subtle 3D perspective neon orbital rings */}
      <div className="scene-stage absolute inset-0 flex items-center justify-center">
        <div className="scene-ring scene-ring-primary" />
        <div className="scene-ring scene-ring-secondary" />
      </div>

      {/* Floating metallic geometric accents */}
      <div className="scene-prism scene-prism-a hidden sm:block" />
      <div className="scene-prism scene-prism-b hidden sm:block" />
      <div className="scene-prism scene-prism-c hidden md:block" />

      {/* Sparse glowing blue light particles */}
      <span className="scene-particle left-[12%] top-[24%]" />
      <span className="scene-particle scene-particle-delay-1 left-[26%] top-[72%]" />
      <span className="scene-particle scene-particle-delay-2 left-[78%] top-[18%]" />
      <span className="scene-particle scene-particle-delay-3 left-[88%] top-[64%]" />
      <span className="scene-particle scene-particle-delay-1 left-[54%] top-[84%]" />
      <span className="scene-particle scene-particle-delay-2 left-[42%] top-[14%]" />
    </div>
  );
}
