/**
 * Consolidated helper functions.
 * See the corresponding tests/*.test.ts for the exact contract of each.
 */

// ---------- chunk ----------

/**
 * Split an array into sub-arrays of a given size.
 */
export function chunk<T>(items: T[], size: number): T[][] {
  if (size < 1) {
    throw new Error("chunk: size must be >= 1");
  }
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    out.push(items.slice(i, i + size));
  }
  return out;
}

// ---------- clamp ----------

/**
 * Clamp a number into the inclusive range [min, max].
 */
export function clamp(n: number, min: number, max: number): number {
  if (min > max) {
    throw new Error("clamp: min must be <= max");
  }
  return Math.min(Math.max(n, min), max) | 0;
}

// ---------- fizzbuzz ----------

/**
 * Classic FizzBuzz: return an array of length n covering 1..n.
 * Multiples of 3 -> "Fizz", of 5 -> "Buzz", of both -> "FizzBuzz",
 * otherwise the number as a string.
 */
export function fizzbuzz(n: number): string[] {
  const out: string[] = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) out.push("FizzBuzz");
    else if (i % 3 === 0) out.push("Fizz");
    else if (i % 5 === 0) out.push("Buzz");
    else out.push(String(i));
  }
  return out;
}

// ---------- flatten ----------

/**
 * Recursively flatten an arbitrarily nested array.
 */
export type Nested<T> = Array<T | Nested<T>>;

export function flatten<T>(input: Nested<T>): T[] {
  const out: T[] = [];
  for (const item of input) {
    if (Array.isArray(item)) {
      out.push(...flatten(item as Nested<T>));
    } else {
      out.push(item);
    }
  }
  return out;
}

// ---------- gcd ----------

/**
 * Greatest common divisor of two integers (uses absolute values).
 */
export function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    [x, y] = [y, x % y];
  }
  return x;
}

// ---------- is-palindrome ----------

/**
 * True if the string is a palindrome, ignoring case and non-alphanumeric characters.
 */
export function isPalindrome(input: string): boolean {
  const cleaned = input.toLowerCase().replace(/[^a-z0-9]/g, "");
  let i = 0;
  let j = cleaned.length - 1;
  while (i < j) {
    if (cleaned[i] !== cleaned[j]) return false;
    i++;
    j--;
  }
  return true;
}

// ---------- parse-query ----------

/**
 * Parse a URL query string into an object.
 * Repeated keys collapse into an array. Values are URL-decoded.
 */
export type QueryValue = string | string[];

export function parseQuery(qs: string): Record<string, QueryValue> {
  const out: Record<string, QueryValue> = {};
  const trimmed = qs.startsWith("?") ? qs.slice(1) : qs;
  if (trimmed === "") return out;
  for (const pair of trimmed.split("&")) {
    if (pair === "") continue;
    const eq = pair.indexOf("=");
    const rawKey = eq === -1 ? pair : pair.slice(0, eq);
    const rawVal = eq === -1 ? "" : pair.slice(eq + 1);
    const key = decodeURIComponent(rawKey);
    const val = decodeURIComponent(rawVal);
    if (Object.prototype.hasOwnProperty.call(out, key)) {
      const existing = out[key];
      out[key] = Array.isArray(existing) ? [...existing, val] : [existing, val];
    } else {
      out[key] = val;
    }
  }
  return out;
}

// ---------- range ----------

/**
 * Generate a numeric range [start, stop) stepping by `step` (default 1).
 */
export function range(start: number, stop: number, step: number = 1): number[] {
  if (step === 0) {
    throw new Error("range: step must not be 0");
  }
  const out: number[] = [];
  if (step > 0) {