/** Lowercase, trim and replace runs of non-alphanumerics with a single dash. */
export function slugify(input: string): string {
  return input.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

/** Capitalise the first letter of every whitespace-separated word. */
export function titleCase(input: string): string {
  return input.replace(/\w\S*/g, (w) => w[0].toUpperCase() + w.slice(1).toLowerCase());
}

/** Shorten text to `max` characters, appending an ellipsis when cut. */
export function truncate(input: string, max: number): string {
  return input.length <= max ? input : input.slice(0, Math.max(0, max - 1)) + "…";
}
