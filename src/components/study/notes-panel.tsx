"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import {
  StickyNote,
  Loader2,
  AlertCircle,
  Trash2,
  Calendar,
  Save,
  Image as ImageIcon,
  X,
} from "lucide-react";
import { useNotes, type NoteSectionReference, type PersonalNote } from "@/hooks/use-notes";
import { MarkdownViewer } from "@/components/study/markdown-viewer";
import {
  ALLOWED_NOTE_IMAGE_TYPES,
  MAX_NOTE_IMAGE_BYTES,
  MAX_NOTE_IMAGES_PER_NOTE,
  MAX_NOTE_LENGTH,
  extractStoredNoteImageIds,
  pendingNoteImageSource,
} from "@/lib/note-images.mjs";
import {
  deleteNoteImage,
  deleteStoredNoteImages,
  uploadNoteImage,
} from "@/lib/note-images-client";
import { formatBrazilDateTime } from "@/lib/format-date";

interface NotesPanelProps {
  userId: string | null;
  sectionId: string;
  contentUnitId: string;
  sectionTitle: string;
  /** Identidades permanentes e aliases legados das seções do tópico. */
  sections: NoteSectionReference[];
  /** Map de sectionId → título da seção para exibir labels nas notas */
  sectionTitleMap: Record<string, string>;
  onClose?: () => void;
}

interface PendingNoteImage {
  id: string;
  file: File;
  source: string;
}

export function NotesPanel({
  userId,
  sectionId,
  contentUnitId,
  sectionTitle,
  sections,
  sectionTitleMap,
  onClose,
}: NotesPanelProps) {
  const { notes, loading, error: loadError, saveNote, deleteNote, refetch } = useNotes(
    userId,
    sections,
    sectionId
  );
  const sectionIdByContentUnit = useMemo(
    () => new Map(sections.map((section) => [section.contentUnitId, section.sectionId])),
    [sections]
  );
  const resolveSectionId = useCallback((note: PersonalNote) => note.content_unit_id
    ? sectionIdByContentUnit.get(note.content_unit_id) ?? note.section_id
    : note.section_id, [sectionIdByContentUnit]);
  const [draft, setDraft] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [pendingImages, setPendingImages] = useState<PendingNoteImage[]>([]);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSave = async () => {
    if (!draft.trim()) return;
    setIsSaving(true);
    setErrorMsg("");
    const imagesToUpload = pendingImages.filter((image) => draft.includes(image.source));
    const uploadedImageIds: string[] = [];
    try {
      let persistedContent = draft;
      for (const image of imagesToUpload) {
        const uploaded = await uploadNoteImage(image.file);
        uploadedImageIds.push(uploaded.id);
        persistedContent = persistedContent.replaceAll(image.source, uploaded.url);
      }
      if (persistedContent.trim().length > MAX_NOTE_LENGTH) {
        throw new Error(`A nota deve ter no máximo ${MAX_NOTE_LENGTH.toLocaleString("pt-BR")} caracteres.`);
      }
      const savedNote = await saveNote(persistedContent);
      if (!savedNote) throw new Error("Não foi possível salvar a nota.");
      setDraft("");
      setPendingImages([]);
    } catch (error) {
      await Promise.allSettled(uploadedImageIds.map(deleteNoteImage));
      setErrorMsg(error instanceof Error ? error.message : "Erro ao salvar nota");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (noteId: string, content: string) => {
    setErrorMsg("");
    try {
      await deleteNote(noteId);
    } catch {
      setErrorMsg("Não foi possível excluir a nota.");
      return;
    }
    try {
      await deleteStoredNoteImages(content);
    } catch {
      setErrorMsg("A nota foi excluída, mas uma imagem ficou pendente de limpeza.");
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    const items = e.clipboardData.items;
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.indexOf("image") !== -1) {
        const file = items[i].getAsFile();
        if (file) {
          e.preventDefault();
          if (!ALLOWED_NOTE_IMAGE_TYPES.has(file.type)) {
            setErrorMsg("Use uma imagem PNG, JPEG ou WebP.");
            return;
          }
          if (file.size > MAX_NOTE_IMAGE_BYTES) {
            setErrorMsg("A imagem deve ter no máximo 5 MiB.");
            return;
          }
          if (pendingImages.length + extractStoredNoteImageIds(draft).length >= MAX_NOTE_IMAGES_PER_NOTE) {
            setErrorMsg(`Cada nota pode conter até ${MAX_NOTE_IMAGES_PER_NOTE} imagens.`);
            return;
          }

          const id = crypto.randomUUID();
          const source = pendingNoteImageSource(id);
          const imageMarkdown = `\n![Print](${source})\n`;
          if (draft.length + imageMarkdown.length > MAX_NOTE_LENGTH) {
            setErrorMsg(`A nota deve ter no máximo ${MAX_NOTE_LENGTH.toLocaleString("pt-BR")} caracteres.`);
            return;
          }
          setPendingImages((current) => [...current, { id, file, source }]);
          setDraft((current) => current + imageMarkdown);
          setErrorMsg("");
        }
        return;
      }
    }
  };

  // Separar notas da seção ativa vs. restante do tópico
  const activeNotes = useMemo(
    () => notes.filter((note) => (
      note.content_unit_id === contentUnitId || resolveSectionId(note) === sectionId
    )),
    [contentUnitId, notes, resolveSectionId, sectionId]
  );
  const otherNotes = useMemo(
    () => notes.filter((note) => (
      note.content_unit_id !== contentUnitId && resolveSectionId(note) !== sectionId
    )),
    [contentUnitId, notes, resolveSectionId, sectionId]
  );

  return (
    <div
      className="flex h-full w-full min-w-0 flex-col overflow-y-auto overscroll-contain bg-[var(--bg-card)]"
    >
      {/* Header */}
      <div
        className="flex shrink-0 items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-4 sm:px-6"
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]"><StickyNote size={20} aria-hidden="true" /></span>
          <div className="min-w-0">
            <h3 className="text-base font-bold text-[var(--text-primary)]">Suas anotações</h3>
            <p className="text-xs text-[var(--text-muted)]">Notas deste resumo</p>
          </div>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-xl border border-[var(--border)] text-[var(--text-secondary)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            title="Fechar anotações"
            aria-label="Fechar anotações"
          >
            <X size={20} aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Título da seção ativa */}
      <div className="shrink-0 px-4 pb-1 pt-4 sm:px-6">
        <p
          className="break-words text-sm font-semibold text-[var(--text-secondary)]"
          title={sectionTitle}
        >
          📌 {sectionTitle}
        </p>
      </div>

      {/* Editor estilo Post-it */}
      <div className="flex shrink-0 flex-col gap-3 px-4 py-3 sm:px-6">
        <div
          className="relative flex h-40 w-full flex-col rounded-2xl border border-[var(--notes-border)] bg-[var(--notes-bg)] p-4 shadow-sm transition-shadow focus-within:ring-2 focus-within:ring-[var(--accent)] sm:h-48"
        >
          <textarea
            ref={textareaRef}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onPaste={handlePaste}
            placeholder="Escreva sua anotação…"
            maxLength={MAX_NOTE_LENGTH}
            className="min-h-0 w-full flex-1 resize-none overflow-y-auto bg-transparent pb-5 text-base leading-relaxed text-[var(--text-primary)] outline-none"
            disabled={!userId || isSaving}
            aria-label={`Nova anotação para a seção "${sectionTitle}"`}
          />
          <div
            className="pointer-events-none absolute bottom-3 right-4 flex items-center gap-1 text-[10px] text-[var(--text-muted)]"
          >
            <ImageIcon size={10} />
            <span>Ctrl+V print · máx. 5 MiB</span>
          </div>
        </div>

        {/* Botão de Salvar e mensagens */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          {errorMsg || loadError ? (
            <div role="alert" className="flex min-w-0 items-center gap-1 text-xs font-medium text-[var(--callout-warning-text)]">
              <AlertCircle size={14} />
              <span>{errorMsg || loadError}</span>
            </div>
          ) : (
            <div className="max-w-64 text-xs text-[var(--text-muted)]">
              Fechar mantém o rascunho. Salve para guardar a nota.
            </div>
          )}
          <button
            type="button"
            onClick={handleSave}
            disabled={!userId || !draft.trim() || isSaving}
            className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-contrast)] shadow-sm transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSaving ? (
              <Loader2 size={12} className="animate-spin" />
            ) : (
              <Save size={12} />
            )}
            <span>Salvar</span>
          </button>
        </div>
      </div>

      <hr className="mx-4 border-t shrink-0" style={{ borderColor: "var(--border)" }} />

      {/* Lista de notas salvas — seção ativa primeiro, depois o resto do tópico */}
      <div className="flex min-h-36 flex-1 flex-col overflow-y-auto overscroll-contain">
        {loadError && (
          <div
            className="mx-4 mt-3 rounded-xl border p-3 text-xs"
            style={{ borderColor: "var(--callout-warning-border)", color: "var(--callout-warning-text)" }}
            role="alert"
          >
            <p>{loadError}</p>
            <button
              type="button"
              onClick={() => void refetch()}
              className="mt-2 font-semibold underline underline-offset-2 cursor-pointer"
            >
              Tentar novamente
            </button>
          </div>
        )}

        {/* Notas da seção ativa */}
        <div className="px-4 pt-3 pb-1 flex items-center justify-between shrink-0">
          <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
            Esta Seção ({activeNotes.length})
          </span>
          {loading && <Loader2 size={12} className="animate-spin" style={{ color: "var(--text-muted)" }} />}
        </div>

        <div className="px-4 pb-3 space-y-2.5">
          {loading ? (
            <div className="flex items-center justify-center gap-2 py-6 text-xs" style={{ color: "var(--text-muted)" }}>
              <Loader2 size={13} className="animate-spin" />
              Carregando suas notas...
            </div>
          ) : !loadError && activeNotes.length === 0 ? (
            <div className="text-center py-6 opacity-50 text-xs" style={{ color: "var(--text-muted)" }}>
              Nenhuma nota nesta seção.
            </div>
          ) : !loadError ? (
            activeNotes.map((note, index) => (
              <NoteCard
                key={note.id || `${note.section_id}-${note.updated_at}-${index}`}
                note={note}
                onDelete={handleDelete}
              />
            ))
          ) : null}
        </div>

        {/* Notas das demais seções do tópico */}
        {otherNotes.length > 0 && (
          <>
            <hr className="mx-4 border-t" style={{ borderColor: "var(--border)" }} />
            <div className="px-4 pt-3 pb-1 shrink-0">
              <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
                Outras Seções ({otherNotes.length})
              </span>
            </div>
            <div className="px-4 pb-4 space-y-2.5">
              {otherNotes.map((note, index) => (
                <NoteCard
                  key={note.id || `${note.section_id}-${note.updated_at}-${index}`}
                  note={note}
                  sectionLabel={sectionTitleMap[resolveSectionId(note)]}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
   Sub-componente: Card de nota individual
   ========================================================================= */

interface NoteCardProps {
  note: { id?: string; section_id: string; content: string; updated_at: string };
  sectionLabel?: string;
  onDelete: (id: string, content: string) => Promise<void>;
}

function NoteCard({ note, sectionLabel, onDelete }: NoteCardProps) {
  return (
    <div
      className="p-3 rounded-xl border relative group/note transition-all"
      style={{
        background: "var(--bg-card)",
        borderColor: "var(--border)",
        boxShadow: "var(--shadow)",
      }}
    >
      {/* Header da nota */}
      <div className="flex justify-between items-center mb-1.5 text-[10px]" style={{ color: "var(--text-muted)" }}>
        <div className="flex items-center gap-1 min-w-0">
          <Calendar size={10} className="shrink-0" />
          <span className="truncate">
            {sectionLabel && (
              <span className="font-semibold mr-1" style={{ color: "var(--accent)" }}>
                {sectionLabel} ·
              </span>
            )}
            {note.updated_at ? formatBrazilDateTime(note.updated_at) : ""}
          </span>
        </div>
        <button
          type="button"
          onClick={() => note.id && onDelete(note.id, note.content)}
          className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-lg text-[var(--text-muted)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
          title="Excluir anotação"
          aria-label="Excluir anotação"
        >
          <Trash2 size={12} />
        </button>
      </div>

      {/* Conteúdo */}
      <div className="text-xs break-words overflow-x-auto">
        <MarkdownViewer content={note.content} />
      </div>
    </div>
  );
}
