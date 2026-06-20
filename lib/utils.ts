/**
 * Lightweight className combiner — joins truthy class strings with a single
 * space. Kept dependency-free on purpose for this demo.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
