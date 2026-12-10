import test from 'node:test';
import assert from 'node:assert/strict';
import { computeCardMorphFrame, computeMorphProgress } from './scrollMorph';

const HERO_RECT = { left: 680, top: 180, width: 480, height: 360 };
const SLOT_RECT_TL = { left: 190, top: 980, width: 510, height: 382.5 };

test('computeMorphProgress clamps cleanly between 0 and 1', () => {
  assert.equal(computeMorphProgress(-50, 0, 800), 0);
  assert.equal(computeMorphProgress(0, 0, 800), 0);
  assert.equal(computeMorphProgress(400, 0, 800), 0.5);
  assert.equal(computeMorphProgress(800, 0, 800), 1);
  assert.equal(computeMorphProgress(1400, 0, 800), 1);
});

test('computeCardMorphFrame maps p=0 to hero position and p=1 to exact grid slot origin', () => {
  const atStart = computeCardMorphFrame({
    cardIndex: 0,
    activeHeroIndex: 0,
    totalCards: 4,
    progress: 0,
    heroRect: HERO_RECT,
    slotRect: SLOT_RECT_TL,
    deckHovered: false,
  });

  assert.ok(atStart.x > 400);
  assert.ok(atStart.y < -700);
  assert.ok(Math.abs(atStart.scale - 480 / 510) < 0.001);
  assert.equal(atStart.overlayOpacity, 0);

  const atEnd = computeCardMorphFrame({
    cardIndex: 0,
    activeHeroIndex: 0,
    totalCards: 4,
    progress: 1,
    heroRect: HERO_RECT,
    slotRect: SLOT_RECT_TL,
    deckHovered: false,
  });

  assert.equal(atEnd.x, 0);
  assert.equal(atEnd.y, 0);
  assert.equal(atEnd.scale, 1);
  assert.equal(atEnd.rotate, 0);
  assert.equal(atEnd.overlayOpacity, 1);
});

test('computeCardMorphFrame fans cards halfway across marquee at mid-scroll', () => {
  const midCard0 = computeCardMorphFrame({
    cardIndex: 0,
    activeHeroIndex: 0,
    totalCards: 4,
    progress: 0.48,
    heroRect: HERO_RECT,
    slotRect: SLOT_RECT_TL,
    deckHovered: false,
  });

  const midCard3 = computeCardMorphFrame({
    cardIndex: 3,
    activeHeroIndex: 0,
    totalCards: 4,
    progress: 0.48,
    heroRect: HERO_RECT,
    slotRect: { left: 720, top: 1380, width: 510, height: 382.5 },
    deckHovered: false,
  });

  assert.equal(midCard0.overlayOpacity, 0);
  assert.notEqual(midCard0.rotate, 0);
  assert.ok(midCard3.x !== midCard0.x);
});
