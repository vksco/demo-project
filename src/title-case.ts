/**
 * Convert a string to title case, with small "stop words" left lowercase
 * unless they are the first or last word.
 * See tests/title-case.test.ts for the exact contract.
 */
const STOP_WORDS = new Set([
  "a", "an", "and", "the", "of", "to", "in", "on", "or", "for",
]);

function capitalize(word: string, locale: string): string {
  return word[0].toLocaleUpperCase(locale) + word.slice(1).toLocaleLowerCase(locale);
}

export function titleCase(input: string, locale: string = "en-US"): string {
  const words = input.split(" ");
  return words
    .map((word, i) => {
      const lower = word.toLocaleLowerCase(locale);
      const isEdge = i === 0 || i === words.length - 1;
      if (!isEdge && STOP_WORDS.has(lower)) {
        return lower;
      }
      return capitalize(word, locale);
    })
    .join(" ");
}
