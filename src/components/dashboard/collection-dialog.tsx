"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Highlighter, StickyNote, X } from "lucide-react";

export function CollectionDialog({ kind, children }: {
  kind: "notes" | "highlights";
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const notes = kind === "notes";
  const Icon = notes ? StickyNote : Highlighter;
  const title = notes ? "Minhas notas" : "Meus realces";

  useEffect(() => {
    const dialog = ref.current;
    const root = document.documentElement;
    const wasLocked = root.classList.contains("overflow-hidden");
    root.classList.add("overflow-hidden");
    dialog?.showModal();
    return () => {
      dialog?.close();
      if (!wasLocked) root.classList.remove("overflow-hidden");
    };
  }, []);

  function canLeave() {
    if (ref.current?.querySelector("[data-note-busy=true]")) return false;
    return !ref.current?.querySelector("[data-note-dirty=true]") ||
      window.confirm("Descartar as alterações não salvas na nota?");
  }

  function close() {
    if (canLeave()) router.back();
  }

  return (
    <dialog ref={ref} aria-labelledby="collection-title"
      onCancel={event => { event.preventDefault(); close(); }}
      onClickCapture={event => {
        if (event.target === event.currentTarget) {
          const rect = event.currentTarget.getBoundingClientRect();
          if (event.clientX < rect.left || event.clientX > rect.right ||
              event.clientY < rect.top || event.clientY > rect.bottom) close();
        } else if (event.target instanceof Element && event.target.closest("a") && !canLeave()) {
          event.preventDefault();
        }
      }}
      className="group/collection fixed inset-0 m-auto w-[calc(100%_-_1.5rem)] max-w-3xl overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg-primary)] p-0 text-[var(--text-primary)] shadow-2xl backdrop:bg-[var(--text-primary)]/40 backdrop:backdrop-blur-sm">
      <header className="flex items-center gap-3 border-b border-[var(--border)] bg-[var(--bg-card)] px-4 py-3 sm:px-6">
        <Icon size={21} aria-hidden className="text-[var(--accent)]" />
        <h2 id="collection-title" className="flex-1 text-lg font-bold">{title}</h2>
        <button type="button" aria-label="Fechar janela" onClick={close}
          className="grid size-11 cursor-pointer place-items-center rounded-full bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:bg-[var(--accent-soft)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]">
          <X size={19} aria-hidden />
        </button>
      </header>
      <div className="max-h-[calc(88dvh_-_4.5rem)] overflow-y-auto overscroll-contain [overflow-wrap:anywhere]">
        {children}
      </div>
    </dialog>
  );
}
