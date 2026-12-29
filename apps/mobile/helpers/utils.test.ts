import { describe, expect, it } from 'vitest';
import { sameIds } from './utils';

describe('sameIds', () => {
  it('treats two empty arrays as equal', () => {
    expect(sameIds([], [])).toBe(true);
  });

  it('matches identical IDs', () => {
    expect(sameIds(['a', 'b'], ['a', 'b'])).toBe(true);
  });

  it('ignores ordering', () => {
    expect(sameIds(['a', 'b', 'c'], ['c', 'a', 'b'])).toBe(true);
  });

  it('rejects different IDs even when lengths match', () => {
    expect(sameIds(['a', 'b'], ['a', 'c'])).toBe(false);
  });

  it('rejects different lengths in either direction', () => {
    expect(sameIds(['a'], ['a', 'b'])).toBe(false);
    expect(sameIds(['a', 'b'], ['a'])).toBe(false);
    expect(sameIds([], ['a'])).toBe(false);
    expect(sameIds(['a'], [])).toBe(false);
  });
});
