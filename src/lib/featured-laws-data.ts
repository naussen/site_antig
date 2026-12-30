import "server-only";

import type { createClient } from "@/lib/supabase/server";

export type FeaturedLawOption = { slug: string; name: string; acronym: string | null };

export async function loadFeaturedLawOptions(supabase: Awaited<ReturnType<typeof createClient>>) {
  const { data, error } = await supabase.from("laws")
    .select("slug,name,acronym,current_version:law_versions!laws_current_version_fk!inner(status)")
    .eq("status", "published")
    .eq("current_version.status", "published")
    .neq("slug", "cf-88")
    .order("name")
    .overrideTypes<FeaturedLawOption[], { merge: false }>();
  if (error) return { laws: [] as FeaturedLawOption[], available: false };
  // Normas exclusivas do leitor integral também podem ser destacadas.
  const laws = (data ?? []).map(({ slug, name, acronym }) => ({ slug, name, acronym }));
  return { laws, available: true };
}
