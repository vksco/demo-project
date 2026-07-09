/**
 * Median of a list of numbers (sorted copy; average of the middle two on even length).
 * See tests/median.test.ts for the exact contract.
 */
export function median(xs: number[]): number {
  const s = [...xs].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 === 0 ? (s[mid - 1] + s[mid]) / 2 : s[mid];
}
