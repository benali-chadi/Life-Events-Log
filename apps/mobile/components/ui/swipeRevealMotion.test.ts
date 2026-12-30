import { describe, expect, it } from 'vitest';
import { clampSwipeOffset, getSwipeTarget } from './swipeRevealMotion';

describe('clampSwipeOffset', () => {
  it('limits movement to the available action on each side', () => {
    expect(clampSwipeOffset(120, 88, 80)).toBe(88);
    expect(clampSwipeOffset(-120, 88, 80)).toBe(-80);
    expect(clampSwipeOffset(30, 88, 80)).toBe(30);
  });

  it('prevents movement towards an unavailable action', () => {
    expect(clampSwipeOffset(50, 0, 80)).toBe(0);
    expect(clampSwipeOffset(-50, 88, 0)).toBe(0);
    expect(clampSwipeOffset(50, 0, 0)).toBe(0);
  });
});

describe('getSwipeTarget', () => {
  it('reveals the left action after a sufficient right swipe', () => {
    expect(getSwipeTarget(45, 88, 80)).toBe(88);
  });

  it('reveals the right action after a sufficient left swipe', () => {
    expect(getSwipeTarget(-41, 88, 80)).toBe(-80);
  });

  it('closes when neither side passes its own threshold', () => {
    expect(getSwipeTarget(44, 88, 80)).toBe(0);
    expect(getSwipeTarget(-40, 88, 80)).toBe(0);
    expect(getSwipeTarget(0, 88, 80)).toBe(0);
  });

  it('never opens a side without an action, even on a fast swipe', () => {
    expect(getSwipeTarget(200, 0, 80)).toBe(0);
    expect(getSwipeTarget(-200, 88, 0)).toBe(0);
  });
});
