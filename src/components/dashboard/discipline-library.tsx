"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowUpRight, BookOpen, CheckCircle2, ChevronDown, GraduationCap, Layers3, Search, Settings2, X } from "lucide-react";

type LibraryTopic = {
  topic_id: string;
  title: string;
  discipline: string | null;
  sections: { section_id: string; content_unit_id: string }[];
};
type LibraryProgress = { completedCount: number; totalCount: number; percent: number };
type DisciplineOption = { name: string; topics: number; completed: number; total: number };

function normalize(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR");
}

export function DisciplineLibrary({ topics, options, selectedDiscipline, progressByTopic, hiddenDisciplineCount }: {
  topics: LibraryTopic[];
  options: DisciplineOption[];
  selectedDiscipline: string | null;
  progressByTopic: Record<string, LibraryProgress>;
  hiddenDisciplineCount: number;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [disciplineSearch, setDisciplineSearch] = useState("");
  const [topicSearch, setTopicSearch] = useState("");
  const visibleOptions = options.filter((option) => normalize(option.name).includes(normalize(disciplineSearch.trim())));
  const visibleTopics = selectedDiscipline ? topics.filter((topic) => (topic.discipline || "Geral") === selectedDiscipline && normalize(topic.title).includes(normalize(topicSearch.trim()))) : [];
  const openSelector = () => {
    setDisciplineSearch("");
    dialog.current?.showModal();
  };

  return (
    <section id="biblioteca" aria-labelledby="library-title" className="mt-8 scroll-mt-6">
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 sm:flex-row sm:items-center sm:p-6">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent)]">Sua biblioteca</p>
          <h2 id="library-title" className="mt-2 text-xl font-black text-[var(--text-primary)] sm:text-2xl">{selectedDiscipline || "O que vamos estudar?"}</h2>
          <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">{selectedDiscipline ? "Encontre um resumo e continue do seu ponto de leitura." : "Selecione uma disciplina para abrir os resumos e acompanhar seu progresso."}</p>
        </div>
        <button type="button" onClick={openSelector} aria-haspopup="dialog" className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-3 rounded-xl bg-[var(--action)] px-5 py-3 text-sm font-bold text-[var(--action-foreground)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]">
          <GraduationCap size={19} aria-hidden="true" />{selectedDiscipline ? "Trocar disciplina" : "Escolher disciplina"}<ChevronDown size={17} aria-hidden="true" />
        </button>
      </div>

      <dialog ref={dialog} aria-labelledby="discipline-selector-title" aria-describedby="discipline-selector-description" onClick={(event) => { if (event.target === event.currentTarget) { const bounds = event.currentTarget.getBoundingClientRect(); if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.current?.close(); } }} className="fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%_-_2rem)] max-w-2xl overflow-y-auto rounded-3xl border border-[var(--border)] bg-[var(--bg-card)] p-0 text-[var(--text-primary)] shadow-[var(--shadow-lg)] backdrop:bg-[var(--text-primary)]/40 backdrop:backdrop-blur-sm">
        <div className="sticky top-0 z-10 border-b border-[var(--border)] bg-[var(--bg-card)] p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id="discipline-selector-title" className="text-xl font-black">Escolha sua disciplina</h2>
              <p id="discipline-selector-description" className="mt-1 text-sm leading-6 text-[var(--text-secondary)]">Seus resumos, organizados em um só lugar.</p>
            </div>
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Fechar seleção de disciplina" className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-xl border border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"><X size={19} aria-hidden="true" /></button>
          </div>
          <label className="relative mt-5 block">
            <span className="sr-only">Buscar disciplina</span>
            <Search size={18} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input autoFocus type="search" value={disciplineSearch} onChange={(event) => setDisciplineSearch(event.target.value)} placeholder="Buscar disciplina" className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] py-3 pl-10 pr-4 text-sm text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]" />
          </label>
        </div>
        <div className="grid gap-2 p-4 sm:grid-cols-2 sm:p-5">
          {visibleOptions.map((option) => (
            <Link key={option.name} href={`/dashboard?disciplina=${encodeURIComponent(option.name)}#biblioteca`} onClick={() => { setTopicSearch(""); dialog.current?.close(); }} aria-current={option.name === selectedDiscipline ? "page" : undefined} className="group min-w-0 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] p-4 transition hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] aria-[current=page]:border-[var(--accent)] aria-[current=page]:bg-[var(--accent-soft)]">
              <span className="flex items-start justify-between gap-3"><strong className="break-words text-sm font-bold leading-6 text-[var(--text-primary)]">{option.name}</strong><ArrowUpRight size={16} aria-hidden="true" className="mt-1 shrink-0 text-[var(--accent)]" /></span>
              <span className="mt-2 block text-xs leading-5 text-[var(--text-secondary)]">{option.topics} {option.topics === 1 ? "resumo" : "resumos"} · {option.completed} de {option.total} seções concluídas</span>
            </Link>
          ))}
          {!visibleOptions.length && <p role="status" className="p-4 text-sm leading-6 text-[var(--text-secondary)] sm:col-span-2">{options.length ? "Nenhuma disciplina encontrada. Tente outro nome." : "Nenhuma disciplina selecionada. Escolha suas matérias nas configurações."}</p>}
        </div>
        <div className="border-t border-[var(--border)] p-5 text-sm sm:p-6">
          <Link href="/dashboard/configuracoes" className="inline-flex items-center gap-2 font-bold text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"><Settings2 size={16} aria-hidden="true" />Configurar matérias{hiddenDisciplineCount > 0 ? ` · ${hiddenDisciplineCount} ocultas` : ""}</Link>
        </div>
      </dialog>

      {!selectedDiscipline && <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-dashed border-[var(--border)] px-5 py-6 text-sm text-[var(--text-secondary)]"><span className="flex items-center gap-3"><BookOpen size={20} className="shrink-0 text-[var(--accent)]" aria-hidden="true" />{options.length} {options.length === 1 ? "disciplina disponível" : "disciplinas disponíveis"} na sua seleção.</span><Link href="/dashboard/configuracoes" className="font-bold text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]">Organizar biblioteca</Link></div>}

      {selectedDiscipline && (
        <>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p aria-live="polite" className="text-sm text-[var(--text-secondary)]">{visibleTopics.length} {visibleTopics.length === 1 ? "resumo encontrado" : "resumos encontrados"}</p>
            <label className="relative w-full sm:max-w-sm"><span className="sr-only">Buscar resumo nesta disciplina</span><Search size={17} aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" /><input type="search" value={topicSearch} onChange={(event) => setTopicSearch(event.target.value)} placeholder="Buscar resumo nesta disciplina" className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg-card)] py-3 pl-10 pr-3 text-sm text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]" /></label>
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {visibleTopics.map((topic) => {
              const progress = progressByTopic[topic.topic_id] ?? { completedCount: 0, totalCount: topic.sections.length, percent: 0 };
              return (
                <Link key={topic.topic_id} href={`/${topic.topic_id}`} className="group flex min-w-0 flex-col rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 shadow-[var(--shadow)] transition hover:-translate-y-0.5 hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] sm:p-6">
                  <div className="flex items-center justify-between gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">{progress.percent === 100 ? <CheckCircle2 size={20} aria-hidden="true" /> : <BookOpen size={20} aria-hidden="true" />}</span><span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-bold text-[var(--accent)]">{progress.percent === 100 ? "Concluído" : progress.percent > 0 ? `${progress.percent}%` : "Novo"}</span></div>
                  <h3 className="mt-5 break-words text-lg font-black leading-7 text-[var(--text-primary)]">{topic.title}</h3>
                  <p className="mt-3 inline-flex items-center gap-2 text-xs text-[var(--text-secondary)]"><Layers3 size={14} aria-hidden="true" />{progress.totalCount} {progress.totalCount === 1 ? "seção" : "seções"}</p>
                  <div className="mt-auto pt-6"><div className="mb-2 flex justify-between gap-3 text-xs text-[var(--text-secondary)]"><span>Progresso</span><span>{progress.completedCount} de {progress.totalCount}</span></div><progress value={progress.completedCount} max={Math.max(progress.totalCount, 1)} aria-label={`Progresso de ${topic.title}`} className="block h-2 w-full overflow-hidden rounded-full accent-[var(--accent)] [&::-moz-progress-bar]:bg-[var(--accent)] [&::-webkit-progress-bar]:bg-[var(--progress-bg)] [&::-webkit-progress-value]:bg-[var(--accent)]" /><span className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-4 text-sm font-bold text-[var(--accent)]">{progress.percent > 0 ? "Continuar resumo" : "Começar resumo"}<ArrowUpRight size={17} aria-hidden="true" /></span></div>
                </Link>
              );
            })}
          </div>
          {!visibleTopics.length && <p role="status" className="mt-4 rounded-2xl border border-dashed border-[var(--border)] p-6 text-center text-sm text-[var(--text-secondary)]">Nenhum resumo encontrado. Tente outra busca ou escolha outra disciplina.</p>}
        </>
      )}
    </section>
  );
}
