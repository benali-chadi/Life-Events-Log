import type { UUID } from '@/models';

// Both arrays are expected to contain unique IDs.
export function sameIds(a: readonly UUID[], b: readonly UUID[]) {
  const bIds = new Set(b);
  return a.length === b.length && a.every((id) => bIds.has(id));
}
