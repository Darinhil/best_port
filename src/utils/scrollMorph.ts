export interface RectBox {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface CardMorphOutput {
  x: number;
  y: number;
  scale: number;
  rotate: number;
  zIndex: number;
  overlayOpacity: number;
}

const HERO_BASE_ROTATIONS = [-3.5, 6.5, -10.5, 4.5];
const HERO_HOVER_ROTATIONS = [-2, 9.5, -14, 7];
const HERO_BASE_OFFSET_X = [0, 30, -32, 16];
const HERO_HOVER_OFFSET_X = [0, 48, -50, 26];
const HERO_BASE_OFFSET_Y = [0, -10, -4, 14];
const HERO_SCALES = [1, 0.94, 0.92, 0.9];
const HERO_Z_INDEXES = [40, 25, 20, 30];

const MID_SPREAD_X = [-26, 26, -24, 24];
const MID_ROTATIONS = [-3, 7, -6, 3.5];

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function computeMorphProgress(scrollY: number, startY: number, endY: number): number {
  if (endY <= startY) return scrollY >= endY ? 1 : 0;
  return clamp01((scrollY - startY) / (endY - startY));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function easeOutCubic(t: number): number {
  const inv = 1 - clamp01(t);
  return 1 - inv * inv * inv;
}

function easeInOutCubic(t: number): number {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

export function computeCardMorphFrame(params: {
  cardIndex: number;
  activeHeroIndex: number;
  totalCards: number;
  progress: number;
  heroRect: RectBox;
  slotRect: RectBox;
  deckHovered: boolean;
}): CardMorphOutput {
  const { cardIndex, activeHeroIndex, totalCards, progress, heroRect, slotRect, deckHovered } = params;
  const p = clamp01(progress);

  const stackPos = (cardIndex - activeHeroIndex + totalCards) % totalCards;
  const fanRotations = deckHovered && p < 0.08 ? HERO_HOVER_ROTATIONS : HERO_BASE_ROTATIONS;
  const fanOffsetsX = deckHovered && p < 0.08 ? HERO_HOVER_OFFSET_X : HERO_BASE_OFFSET_X;

  const heroCenterX = heroRect.left + heroRect.width / 2 + (fanOffsetsX[stackPos] ?? 0);
  const heroCenterY = heroRect.top + heroRect.height / 2 + (HERO_BASE_OFFSET_Y[stackPos] ?? 0);

  const slotCenterX = slotRect.left + slotRect.width / 2;
  const slotCenterY = slotRect.top + slotRect.height / 2;

  const startX = heroCenterX - slotCenterX;
  const startY = heroCenterY - slotCenterY;

  const safeSlotWidth = slotRect.width > 0 ? slotRect.width : 1;
  const startScale = (heroRect.width / safeSlotWidth) * (HERO_SCALES[stackPos] ?? 0.92);
  const startRotate = fanRotations[stackPos] ?? 0;

  // Midpoint around p = 0.48 fans cards diagonally outward over the marquee before settling into 2x2
  const midX = startX * 0.34 + (MID_SPREAD_X[cardIndex] ?? 0);
  const midY = startY * 0.42;
  const midScale = lerp(startScale, 1, 0.42);
  const midRotate = MID_ROTATIONS[cardIndex] ?? 0;

  let x: number;
  let y: number;
  let scale: number;
  let rotate: number;

  if (p <= 0.48) {
    const localT = easeOutCubic(p / 0.48);
    x = lerp(startX, midX, localT);
    y = lerp(startY, midY, localT);
    scale = lerp(startScale, midScale, localT);
    rotate = lerp(startRotate, midRotate, localT);
  } else {
    const localT = easeInOutCubic((p - 0.48) / 0.52);
    x = lerp(midX, 0, localT);
    y = lerp(midY, 0, localT);
    scale = lerp(midScale, 1, localT);
    rotate = lerp(midRotate, 0, localT);
  }

  // Keep front hero card crisp on top while morphing, then flatten z-index as cards land in 2x2
  const heroZ = HERO_Z_INDEXES[stackPos] ?? 20;
  const zIndex = p < 0.72 ? heroZ : 20;

  // Project badge & title fade in smoothly during final landing phase (0.76 -> 1)
  const overlayOpacity = p <= 0.76 ? 0 : clamp01((p - 0.76) / 0.22);

  return {
    x,
    y,
    scale,
    rotate,
    zIndex,
    overlayOpacity,
  };
}
