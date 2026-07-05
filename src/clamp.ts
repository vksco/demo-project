/**
 * Clamp a number into the inclusive range [min, max].
 * See tests/clamp.test.ts for the exact contract.
 */
export function clamp(n: number, min: number, max: number): number {
  if (min > max) {
    throw new Error("clamp: min must be <= max");
  }
  return Math.max(Math.min(n, min), max) | 0;
}

// touch: re-run gate on rebuilt worker

// re-run 3 (prompts fix)

// re-run 4 (agent-prompt)

// re-run 5 (cache loop fix)
