/**
 * Arithmetic mean (average) of a list of numbers.
 * See tests/mean.test.ts for the exact contract.
 */
export function mean(xs: number[]): number {
  let total = 0;
  for (const x of xs) {
    total += x;
  }
  return total / xs.length;
}
