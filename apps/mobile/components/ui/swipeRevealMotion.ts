export function clampSwipeOffset(
  offset: number,
  leftWidth: number,
  rightWidth: number
) {
  const minOffset = rightWidth > 0 ? -rightWidth : 0;
  return Math.max(minOffset, Math.min(leftWidth, offset));
}

export function getSwipeTarget(
  offset: number,
  leftWidth: number,
  rightWidth: number
) {
  if (leftWidth > 0 && offset > leftWidth / 2) return leftWidth;
  if (rightWidth > 0 && offset < -rightWidth / 2) return -rightWidth;
  return 0;
}
