import type { requireContentAccess } from "@/lib/content-access";
import { loadFeaturedLawOptions } from "@/lib/featured-laws-data";
import { readFeaturedLaws } from "@/lib/featured-laws.mjs";
import { FeaturedLawsForm } from "./featured-laws-form";

export async function FeaturedLawsSettings({ supabase, user }: Awaited<ReturnType<typeof requireContentAccess>>) {
  const { laws, available } = await loadFeaturedLawOptions(supabase);
  const selected = readFeaturedLaws(user.user_metadata?.pro_featured_laws, laws.map((law) => law.slug));
  return <FeaturedLawsForm laws={laws} selected={selected} available={available} />;
}
