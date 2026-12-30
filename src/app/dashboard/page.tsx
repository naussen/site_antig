import Link from "next/link";
import { AlertTriangle, ArrowUpRight, CirclePlay, CreditCard, Settings2, UserRound } from "lucide-react";
import { DisciplineLibrary } from "@/components/dashboard/discipline-library";
import { DashboardOverview } from "@/components/dashboard/dashboard-overview";
import { WeeklyExamHighlight } from "@/components/dashboard/weekly-exam-highlight";
import { loadStudentStats } from "@/lib/student-stats";
import type { TopicRow } from "@/types/database";
import {
  formatSupabaseError,
  getSafeSupabaseErrorCode,
  isMissingTableError,
} from "@/lib/supabase/errors";
import { compareTopicsByOrigin } from "@/lib/topic-order";
import { requireContentAccess } from "@/lib/content-access";
import { Suspense } from "react";
import { LoaStudyMission, loaSection, loaTopic } from "@/components/gamification/loa-study-mission";
import { TodayStudyCard } from "@/components/gamification/today-study-card";
import { loadDashboardRoutineState } from "@/lib/gamification/server";

type DashboardTopic = TopicRow & {
  sections: {
    section_id: string;
    content_unit_id: string;
    title: string;
    sort_order: number;
  }[];
};

type TopicProgress = {
  completedCount: number;
  totalCount: number;
  percent: number;
};

function compareTopics(a: DashboardTopic, b: DashboardTopic) {
  const disciplineA = a.discipline || "Geral";
  const disciplineB = b.discipline || "Geral";

  if (disciplineA === disciplineB) {
    return compareTopicsByOrigin(disciplineA, a, b);
  }

  return a.title.localeCompare(b.title, "pt-BR");
}

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ disciplina?: string | string[] }>;
}) {
  const query = await searchParams;
  const requestedDiscipline = typeof query.disciplina === "string"
    ? query.disciplina.trim().slice(0, 100)
    : null;
  const { supabase, user } = await requireContentAccess();

  let topics: DashboardTopic[] = [];
  let completedContentUnitIds = new Set<string>();
  let preferredDisciplines: string[] | null = null;
  let preferencesAvailable = true;
  const loadErrors: string[] = [];

  try {
    const { data, error } = await supabase
      .from("topics")
      .select("topic_id, discipline, title, sort_order, created_at, archived_at, archived_by, archived_reason, sections(section_id, content_unit_id, title, sort_order, archived_at)")
      .is("archived_at", null)
      .is("sections.archived_at", null)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Erro ao buscar tópicos:", error);
      loadErrors.push("Não foi possível carregar a biblioteca de tópicos.");
    } else if (data) {
      topics = data.filter((topic) => topic.sections.length > 0).sort(compareTopics);
    }

    const hasSections = topics.some((topic) => topic.sections.length > 0);

    if (hasSections) {
      const { data: progressData, error: progressError } = await supabase
        .from("user_progress")
        .select("content_unit_id")
        .eq("user_id", user.id)
        .eq("completed", true);

      if (progressError) {
        console.error(
          `Erro ao buscar progresso: ${formatSupabaseError(progressError)}`
        );
        loadErrors.push("Não foi possível carregar seu progresso.");
      } else if (progressData) {
        completedContentUnitIds = new Set(
          progressData.map((progress) => progress.content_unit_id)
        );
      }
    }

    const { data: preferences, error: preferencesError } = await supabase
      .from("user_dashboard_preferences")
      .select("visible_disciplines")
      .eq("user_id", user.id)
      .maybeSingle();

    if (preferencesError) {
      if (isMissingTableError(preferencesError, "user_dashboard_preferences")) {
        preferencesAvailable = false;
        console.error("Preferências do Dashboard indisponíveis.", {
          code: getSafeSupabaseErrorCode(preferencesError),
          category: "schema_unavailable",
        });
      } else {
        console.error("Erro ao buscar preferências do Dashboard.", {
          code: getSafeSupabaseErrorCode(preferencesError),
          category: "query_failed",
        });
        loadErrors.push("Não foi possível carregar suas preferências do Dashboard.");
      }
    } else if (preferences?.visible_disciplines) {
      preferredDisciplines = preferences.visible_disciplines as string[];
    }
  } catch (error) {
    console.error("Exceção ao buscar tópicos:", error);
    loadErrors.push("O Dashboard não conseguiu carregar todos os seus dados.");
  }

  const progressByTopic = topics.reduce((acc, topic) => {
    const totalCount = topic.sections.length;
    const completedCount = topic.sections.filter((section) =>
      completedContentUnitIds.has(section.content_unit_id)
    ).length;
    const percent =
      totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    acc[topic.topic_id] = {
      completedCount,
      totalCount,
      percent,
    };

    return acc;
  }, {} as Record<string, TopicProgress>);

  const allDisciplines = Array.from(
    new Set(topics.map((topic) => topic.discipline || "Geral"))
  ).sort((a, b) => a.localeCompare(b, "pt-BR"));
  const activeDisciplineFilter = requestedDiscipline && allDisciplines.includes(requestedDiscipline)
    ? requestedDiscipline
    : null;
  const displayedTopics = activeDisciplineFilter
    ? topics.filter((topic) => (topic.discipline || "Geral") === activeDisciplineFilter)
    : preferredDisciplines
      ? topics.filter((topic) => preferredDisciplines.includes(topic.discipline || "Geral"))
      : topics;
  const hiddenDisciplineCount = preferredDisciplines
    ? allDisciplines.filter((discipline) => !preferredDisciplines.includes(discipline)).length
    : 0;

  const groupedTopics = displayedTopics.reduce((acc, topic) => {
    const d = topic.discipline || 'Geral';
    if (!acc[d]) acc[d] = [];
    acc[d].push(topic);
    return acc;
  }, {} as Record<string, DashboardTopic[]>);

  const disciplines = Object.keys(groupedTopics).sort((a, b) =>
    a.localeCompare(b, "pt-BR")
  );
  const displayedProgress = displayedTopics.map((topic) => progressByTopic[topic.topic_id]);
  const totalSections = displayedProgress.reduce(
    (total, progress) => total + progress.totalCount,
    0
  );
  const completedSections = displayedProgress.reduce(
    (total, progress) => total + progress.completedCount,
    0
  );
  const overallPercent = totalSections > 0
    ? Math.round((completedSections / totalSections) * 100)
    : 0;
  const routineState = await loadDashboardRoutineState({
    supabase,
    userId: user.id,
    topics,
    completedContentUnitIds,
    visibleDisciplines: preferredDisciplines,
  });

  const routineActive = routineState.persistenceAvailable && routineState.snapshot && !routineState.snapshot.needsOnboarding && !routineState.snapshot.preferences.hide_gamification;
  const loaAvailable = displayedTopics.some((topic) => topic.topic_id === loaTopic && topic.sections.some((section) => section.section_id === loaSection));

  const suggestedTopic =
    displayedTopics.find((topic) => {
      const percent = progressByTopic[topic.topic_id]?.percent ?? 0;
      return percent > 0 && percent < 100;
    }) ??
    displayedTopics.find(
      (topic) => (progressByTopic[topic.topic_id]?.percent ?? 0) < 100
    );
  const suggestedProgress = suggestedTopic
    ? progressByTopic[suggestedTopic.topic_id]
    : null;

  const disciplineOptions = allDisciplines
    .filter((discipline) => !preferredDisciplines || preferredDisciplines.includes(discipline) || discipline === activeDisciplineFilter)
    .map((name) => {
      const disciplineTopics = topics.filter((topic) => (topic.discipline || "Geral") === name);
      return {
        name,
        topics: disciplineTopics.length,
        completed: disciplineTopics.reduce((total, topic) => total + progressByTopic[topic.topic_id].completedCount, 0),
        total: disciplineTopics.reduce((total, topic) => total + progressByTopic[topic.topic_id].totalCount, 0),
      };
    });
  const studentStats = await loadStudentStats(supabase, user.id);

  return (
    <main
      className="dashboard-library min-h-screen px-4 py-6 sm:px-6 md:px-10 md:py-10 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <header className="dashboard-library-hero overflow-hidden rounded-3xl border px-5 py-6 sm:px-8 sm:py-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
            <div className="max-w-2xl">
              <p className="text-xs font-black uppercase tracking-[0.16em] text-[var(--accent)]">PRO Resumos · Painel de estudos</p>
              <h1 className="mt-3 text-3xl font-black tracking-tight text-[var(--text-primary)] sm:text-4xl">Seu painel de estudos</h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--text-secondary)]">Retome a leitura, organize suas revisões e acompanhe cada avanço.</p>
            </div>
            <nav aria-label="Gerenciar minha conta" className="flex flex-wrap gap-2">
              {[
                { href: "/dashboard/configuracoes", label: "Configurações", icon: Settings2 },
                { href: "/dashboard/conta", label: "Minha conta", icon: UserRound },
                { href: "/dashboard/assinatura", label: "Assinatura", icon: CreditCard },
              ].map(({ href, label, icon: Icon }) => <Link key={href} href={href} className="dashboard-library-action inline-flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"><Icon size={15} aria-hidden="true" />{label}</Link>)}
            </nav>
          </div>
          <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[var(--border)] pt-5 sm:flex-row sm:items-center">
            <p className="text-xs leading-6 text-[var(--text-secondary)]"><strong className="font-black text-[var(--text-primary)]">{displayedTopics.length}</strong> resumos · <strong className="font-black text-[var(--text-primary)]">{disciplines.length}</strong> disciplinas na sua seleção{hiddenDisciplineCount > 0 ? ` · ${hiddenDisciplineCount} ocultas` : ""}</p>
            <div className="w-full sm:max-w-xs"><div className="mb-2 flex justify-between gap-3 text-xs text-[var(--text-secondary)]"><span>{completedSections} de {totalSections} seções concluídas</span><strong className="text-[var(--accent)]">{overallPercent}%</strong></div><progress value={completedSections} max={Math.max(totalSections, 1)} aria-label="Progresso na seleção atual" className="block h-2 w-full overflow-hidden rounded-full accent-[var(--accent)] [&::-moz-progress-bar]:bg-[var(--accent)] [&::-webkit-progress-bar]:bg-[var(--progress-bg)] [&::-webkit-progress-value]:bg-[var(--accent)]" /></div>
          </div>
          {!preferencesAvailable && <p className="mt-3 text-xs leading-5 text-[var(--text-muted)]">A configuração de matérias está temporariamente indisponível. Enquanto isso, todas as matérias permanecem visíveis.</p>}
        </header>

        <DisciplineLibrary
          topics={topics}
          options={disciplineOptions}
          selectedDiscipline={activeDisciplineFilter}
          progressByTopic={progressByTopic}
          hiddenDisciplineCount={hiddenDisciplineCount}
        />

        <DashboardOverview stats={studentStats} />
        <WeeklyExamHighlight />

        {loadErrors.length > 0 && (
          <div
            className="mt-6 flex items-start gap-3 rounded-2xl border border-[var(--callout-warning-border)] bg-[var(--callout-warning-bg)] p-4 text-sm text-[var(--callout-warning-text)]"
            role="alert"
          >
            <AlertTriangle size={19} className="mt-0.5 shrink-0" />
            <div>
              <p className="font-semibold">Alguns dados personalizados não foram carregados.</p>
              <ul className="mt-1 list-disc space-y-1 pl-4">
                {Array.from(new Set(loadErrors)).map((message) => (
                  <li key={message}>{message}</li>
                ))}
              </ul>
              <p className="mt-2 text-xs">Atualize a página para tentar novamente.</p>
            </div>
          </div>
        )}

        {routineState.operationalEnabled && routineState.snapshot && (
          <TodayStudyCard
            initialSnapshot={routineState.snapshot}
            persistenceAvailable={routineState.persistenceAvailable}
            demoFallbackActive={routineState.demoFallbackActive}
            topicOptions={routineState.topicOptions}
            availableDisciplines={allDisciplines}
          />
        )}

        {routineActive && (
          <Link href="/dashboard/questoes?revisao=routine&modo=5" className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] px-4 py-3 hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]">
            <span className="min-w-0">
              <strong className="block text-sm text-[var(--text-primary)]">Revisão do dia</strong>
              <span className="text-sm text-[var(--text-secondary)]">Pratique até cinco questões que você errou em tentativas anteriores.</span>
            </span>
            <ArrowUpRight size={18} className="shrink-0 text-[var(--accent)]" aria-hidden="true" />
          </Link>
        )}

        {routineActive && loaAvailable && (
          <Suspense fallback={null}><LoaStudyMission supabase={supabase} /></Suspense>
        )}

        {suggestedTopic &&
          suggestedProgress &&
          (!routineState.operationalEnabled ||
            !routineState.persistenceAvailable ||
            !routineState.snapshot ||
            routineState.snapshot.needsOnboarding ||
            routineState.snapshot.preferences.hide_gamification) && (
          <section
            className="dashboard-study-suggestion mt-6 flex flex-col justify-between gap-5 rounded-2xl border p-5 sm:flex-row sm:items-center sm:p-6"
            aria-labelledby="suggested-study-title"
          >
            <div className="flex min-w-0 items-start gap-4">
              <span
                className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[var(--action)] text-[var(--action-foreground)]"
              >
                <CirclePlay size={22} />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
                  Sugestão de estudo
                </p>
                <h2 id="suggested-study-title" className="mt-1 break-words text-lg font-bold text-[var(--text-primary)]">
                  {suggestedTopic.title}
                </h2>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {suggestedTopic.discipline || "Geral"} · {suggestedProgress.percent}% concluído
                </p>
              </div>
            </div>
            <Link
              href={`/${suggestedTopic.topic_id}`}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--action)] px-4 py-3 text-sm font-bold text-[var(--action-foreground)] transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              Continuar estudando
              <ArrowUpRight size={17} />
            </Link>
          </section>
        )}
      </div>
    </main>
  );
}
