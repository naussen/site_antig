export const MAX_FEATURED_LAWS = 5;
export const CONSTITUTION_SLUG = "cf-88";

/** A preferência nunca concede acesso; somente referencia normas publicadas. */
export function parseFeaturedLaws(value) {
  if (!Array.isArray(value) || value.length > MAX_FEATURED_LAWS) return null;
  if (value.some((slug) => typeof slug !== "string" || slug.length > 160 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug === CONSTITUTION_SLUG)) return null;
  if (new Set(value).size !== value.length) return null;
  return [...value];
}

export function readFeaturedLaws(value, publishedSlugs) {
  const slugs = parseFeaturedLaws(value) ?? [];
  const published = new Set(publishedSlugs);
  return slugs.filter((slug) => published.has(slug));
}
