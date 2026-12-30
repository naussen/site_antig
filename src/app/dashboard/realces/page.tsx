import Link from "next/link";
import { Highlighter } from "lucide-react";
import { DashboardBackLink } from "@/components/navigation/dashboard-back-link";
import { DashboardPageHero } from "@/components/dashboard/dashboard-page-hero";
import { requireContentAccess } from "@/lib/content-access";
import type { UserTextHighlight } from "@/types/database";

export const metadata = { title: "Meus realces" };
const PAGE_SIZE = 20;
type Highlight = Pick<UserTextHighlight, "id" | "content_unit_id" | "migration_status" | "selected_text" | "created_at">;
type Section = { section_id: string; title: string; topic_id: string; content_unit_id: string };

export default async function HighlightsPage({ searchParams }: {
  searchParams: Promise<{ pagina?: string | string[] }>;
}) {
  const { user, supabase } = await requireContentAccess();
  const { pagina } = await searchParams;
  const page = typeof pagina === "string" && /^[1-9]\d{0,5}$/.test(pagina) ? Number(pagina) : 1;
  const offset = (page - 1) * PAGE_SIZE;
  const { data, error } = await supabase.from("user_text_highlights")
    .select("id,content_unit_id,migration_status,selected_text,created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false }).order("id")
    .range(offset, offset + PAGE_SIZE);
  const highlights = (data ?? []) as Highlight[];
  const rows = highlights.slice(0, PAGE_SIZE);
  const units = [...new Set(rows.map(row => row.content_unit_id).filter(Boolean))];
  const sections = units.length ? await supabase.from("sections")
    .select("section_id,title,topic_id,content_unit_id")
    .in("content_unit_id", units).is("archived_at", null) : { data: [], error: null };
  const index = new Map(((sections.data ?? []) as Section[]).map(section => [section.content_unit_id, section]));
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-8">
      <div className="group-open/collection:hidden">
      <DashboardBackLink />
      <DashboardPageHero icon={Highlighter} eyebrow="PRO Resumos" title="Meus realces"
        description="Releia os trechos que destacou, dos mais recentes aos mais antigos." />
      </div>
      {error ? <p role="alert" className="mt-6">Não foi possível carregar seus realces. Tente novamente.</p> :
        !rows.length && <p className="mt-6">{page === 1 ? "Selecione um trecho em um resumo e escolha uma cor para encontrá-lo aqui." : "Não há mais realces nesta página."}</p>}
      {sections.error && <p role="alert" className="mt-4">Os links para os resumos estão temporariamente indisponíveis.</p>}
      <ol className="mt-6 space-y-4 group-open/collection:mt-0">
        {rows.map(row => {
          const section = index.get(row.content_unit_id);
          return (
            <li key={row.id} className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
              <time dateTime={row.created_at} className="text-sm text-[var(--text-secondary)]">
                {new Date(row.created_at).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" })}
              </time>
              <blockquote className="my-3 whitespace-pre-wrap border-l-4 border-[var(--accent)] pl-4 leading-7 [overflow-wrap:anywhere]">{row.selected_text}</blockquote>
              {section && /^[a-z0-9][a-z0-9_-]*$/i.test(section.topic_id) && (
                <Link href={"/" + section.topic_id + "#section-" + encodeURIComponent(section.section_id)} prefetch={false}
                  className="inline-flex min-h-11 items-center font-semibold text-[var(--accent)] underline [overflow-wrap:anywhere]">
                  {section.title}
                </Link>
              )}
              {(!section || row.migration_status === "orphaned" || row.migration_status === "needs_review") &&
                <p className="text-sm text-[var(--text-secondary)]">O trecho pode ter mudado desde a marcação.</p>}
            </li>
          );
        })}
      </ol>
      <nav aria-label="Páginas de realces" className="mt-6 flex justify-between gap-4">
        {page > 1 && <Link replace href={`/dashboard/realces?pagina=${page - 1}`} className="py-3 underline">Anterior</Link>}
        {highlights.length > PAGE_SIZE && <Link replace href={`/dashboard/realces?pagina=${page + 1}`} className="ml-auto py-3 underline">Próxima</Link>}
      </nav>
    </main>
  );
}
