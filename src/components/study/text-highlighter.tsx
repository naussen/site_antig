"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { AlertCircle, ArrowUpRight, Check, Eraser, Highlighter, Loader2, Search, Trash2, X } from "lucide-react";
import {
  TEXT_HIGHLIGHT_COLORS,
  useTextHighlights,
  type HighlightSectionReference,
  type NewTextHighlight,
  type PersonalTextHighlight,
} from "@/hooks/use-text-highlights";
import type { TextHighlightColor } from "@/types/database";
import { findAnchoredOffsets } from "@/lib/text-highlight-anchors.mjs";

interface TextHighlighterProps {
  userId: string;
  sections: HighlightSectionReference[];
  panelOpen: boolean;
  onPanelOpenChange: (open: boolean) => void;
  children: ReactNode;
}

type HighlightTool = TextHighlightColor | "eraser" | null;
type SaveStatus = "idle" | "saving" | "saved" | "error";

interface RenderedHighlightRange {
  highlightId: string;
  excerpt: string;
  markdownRoot: HTMLElement;
  priority: number;
  range: Range;
}

interface ContextualDeleteControl {
  highlightId: string;
  excerpt: string;
  left: number;
  top: number;
}

interface PendingHighlightControl {
  input: NewTextHighlight;
  left: number;
  top: number;
}

const COLOR_LABELS: Record<TextHighlightColor, string> = {
  yellow: "Amarelo",
  orange: "Laranja",
  red: "Vermelho",
  pink: "Rosa",
  purple: "Roxo",
  blue: "Azul",
  cyan: "Ciano",
  green: "Verde",
  lime: "Limão",
  gray: "Cinza",
};

const COLOR_CLASSES: Record<TextHighlightColor, string> = {
  yellow: "bg-[var(--study-highlight-yellow)]",
  orange: "bg-[var(--study-highlight-orange)]",
  red: "bg-[var(--study-highlight-red)]",
  pink: "bg-[var(--study-highlight-pink)]",
  purple: "bg-[var(--study-highlight-purple)]",
  blue: "bg-[var(--study-highlight-blue)]",
  cyan: "bg-[var(--study-highlight-cyan)]",
  green: "bg-[var(--study-highlight-green)]",
  lime: "bg-[var(--study-highlight-lime)]",
  gray: "bg-[var(--study-highlight-gray)]",
};

const MAX_HIGHLIGHT_LENGTH = 10000;
const ANCHOR_CONTEXT_LENGTH = 64;
const HIGHLIGHT_EXCERPT_LENGTH = 80;
const CONTEXTUAL_DELETE_SIZE = 32;
const CONTEXTUAL_DELETE_GAP = 6;
const CONTEXTUAL_INSERT_WIDTH = 148;
const CONTEXTUAL_INSERT_HEIGHT = 36;
const VIEWPORT_EDGE_GAP = 8;

function getHighlightExcerpt(text: string) {
  const normalized = text.replace(/\s+/g, " ").trim();
  return normalized.length > HIGHLIGHT_EXCERPT_LENGTH
    ? `${normalized.slice(0, HIGHLIGHT_EXCERPT_LENGTH - 1)}…`
    : normalized;
}

function filterReadingHighlights(highlights: PersonalTextHighlight[], search: string, color: TextHighlightColor | "all") {
  const normalize = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR");
  const query = normalize(search.trim());
  return highlights.filter((highlight) => (
    !highlight.id.startsWith("pending-")
    && (color === "all" || highlight.color === color)
    && (!query || normalize(highlight.selected_text).includes(query))
  )).reverse();
}

function createRangeFromOffsets(root: HTMLElement, start: number, end: number) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let currentOffset = 0;
  let startNode: Text | null = null;
  let endNode: Text | null = null;
  let startNodeOffset = 0;
  let endNodeOffset = 0;
  let node = walker.nextNode();

  while (node) {
    const textNode = node as Text;
    const nextOffset = currentOffset + textNode.data.length;
    if (!startNode && start >= currentOffset && start <= nextOffset) {
      startNode = textNode;
      startNodeOffset = start - currentOffset;
    }
    if (end >= currentOffset && end <= nextOffset) {
      endNode = textNode;
      endNodeOffset = end - currentOffset;
      break;
    }
    currentOffset = nextOffset;
    node = walker.nextNode();
  }

  if (!startNode || !endNode) return null;
  const range = document.createRange();
  range.setStart(startNode, startNodeOffset);
  range.setEnd(endNode, endNodeOffset);
  return range;
}

function getSelectionOffsets(root: HTMLElement, range: Range) {
  const startRange = document.createRange();
  startRange.selectNodeContents(root);
  startRange.setEnd(range.startContainer, range.startOffset);

  const endRange = document.createRange();
  endRange.selectNodeContents(root);
  endRange.setEnd(range.endContainer, range.endOffset);

  return {
    start: startRange.toString().length,
    end: endRange.toString().length,
  };
}

export function TextHighlighter({
  userId,
  sections,
  panelOpen,
  onPanelOpenChange,
  children,
}: TextHighlighterProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const selectionBeforeDialogRef = useRef<Range | null>(null);
  const savedStatusTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const contextualHideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const renderedHighlightRangesRef = useRef<RenderedHighlightRange[]>([]);
  const [activeTool, setActiveTool] = useState<HighlightTool>("yellow");
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [localError, setLocalError] = useState<string | null>(null);
  const [contextualDelete, setContextualDelete] = useState<ContextualDeleteControl | null>(null);
  const [pendingHighlight, setPendingHighlight] = useState<PendingHighlightControl | null>(null);
  const [highlightSearch, setHighlightSearch] = useState("");
  const [colorFilter, setColorFilter] = useState<TextHighlightColor | "all">("all");
  const {
    highlights,
    highlightsBySection,
    highlightsNeedingReview,
    loading,
    error,
    addHighlight,
    removeHighlights,
    updateHighlightColor,
  } = useTextHighlights(userId, sections);

  const visibleHighlights = filterReadingHighlights(highlights, highlightSearch, colorFilter);
  const savedHighlightsCount = highlights.filter((highlight) => !highlight.id.startsWith("pending-")).length;

  const closePanel = useCallback(() => {
    dialogRef.current?.close();
    onPanelOpenChange(false);
  }, [onPanelOpenChange]);

  const restoreReadingSelection = useCallback(() => {
    const range = selectionBeforeDialogRef.current;
    selectionBeforeDialogRef.current = null;
    if (!range || !rootRef.current?.contains(range.commonAncestorContainer)) return;
    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (panelOpen && !dialog.open) {
      const selection = window.getSelection();
      selectionBeforeDialogRef.current = selection?.rangeCount === 1
        && rootRef.current?.contains(selection.getRangeAt(0).commonAncestorContainer)
        ? selection.getRangeAt(0).cloneRange()
        : null;
      dialog.showModal();
    } else if (!panelOpen && dialog.open) {
      dialog.close();
    }
  }, [panelOpen]);

  const setTransientSavedStatus = useCallback((success: boolean) => {
    if (savedStatusTimerRef.current) clearTimeout(savedStatusTimerRef.current);
    setSaveStatus(success ? "saved" : "error");
    savedStatusTimerRef.current = setTimeout(() => setSaveStatus("idle"), 1800);
  }, []);

  useEffect(() => () => {
    if (savedStatusTimerRef.current) clearTimeout(savedStatusTimerRef.current);
    if (contextualHideTimerRef.current) clearTimeout(contextualHideTimerRef.current);
  }, []);

  useEffect(() => {
    const hideContextualControls = (event: Event) => {
      if (event.target instanceof Node && dialogRef.current?.contains(event.target)) return;
      setContextualDelete(null);
      setPendingHighlight(null);
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !dialogRef.current?.open) hideContextualControls(event);
    };
    window.addEventListener("keydown", handleEscape);
    window.addEventListener("resize", hideContextualControls);
    window.addEventListener("scroll", hideContextualControls, true);
    return () => {
      window.removeEventListener("keydown", handleEscape);
      window.removeEventListener("resize", hideContextualControls);
      window.removeEventListener("scroll", hideContextualControls, true);
    };
  }, []);

  useEffect(() => {
    if (typeof CSS === "undefined" || !("highlights" in CSS) || typeof Highlight === "undefined") {
      return;
    }

    TEXT_HIGHLIGHT_COLORS.forEach((color) => CSS.highlights.delete(`study-highlight-${color}`));
    const rangesByColor = Object.fromEntries(
      TEXT_HIGHLIGHT_COLORS.map((color) => [color, [] as Range[]]),
    ) as Record<TextHighlightColor, Range[]>;
    const renderedHighlightRanges: RenderedHighlightRange[] = [];

    Object.entries(highlightsBySection).forEach(([sectionId, sectionHighlights]) => {
      const sectionContainer = Array.from(
        rootRef.current?.querySelectorAll<HTMLElement>("[data-highlight-section-id]") ?? [],
      ).find((element) => element.dataset.highlightSectionId === sectionId);
      const markdownRoot = sectionContainer?.querySelector<HTMLElement>(".markdown-content");
      if (!markdownRoot) return;
      const text = markdownRoot.textContent ?? "";

      sectionHighlights.forEach((highlight) => {
        const offsets = findAnchoredOffsets(text, highlight);
        if (!offsets) return;
        const range = createRangeFromOffsets(markdownRoot, offsets.start, offsets.end);
        if (!range) return;
        rangesByColor[highlight.color].push(range);
        renderedHighlightRanges.push({
          highlightId: highlight.id,
          excerpt: getHighlightExcerpt(highlight.selected_text),
          markdownRoot,
          priority: TEXT_HIGHLIGHT_COLORS.indexOf(highlight.color),
          range,
        });
      });
    });

    renderedHighlightRangesRef.current = renderedHighlightRanges.sort(
      (first, second) => second.priority - first.priority,
    );

    TEXT_HIGHLIGHT_COLORS.forEach((color, priority) => {
      const cssHighlight = new Highlight(...rangesByColor[color]);
      cssHighlight.priority = priority;
      CSS.highlights.set(`study-highlight-${color}`, cssHighlight);
    });

    return () => {
      renderedHighlightRangesRef.current = [];
      TEXT_HIGHLIGHT_COLORS.forEach((color) => CSS.highlights.delete(`study-highlight-${color}`));
    };
  }, [highlightsBySection]);

  const clearContextualHideTimer = useCallback(() => {
    if (!contextualHideTimerRef.current) return;
    clearTimeout(contextualHideTimerRef.current);
    contextualHideTimerRef.current = null;
  }, []);

  const scheduleContextualDeleteHide = useCallback(() => {
    clearContextualHideTimer();
    contextualHideTimerRef.current = setTimeout(() => {
      setContextualDelete(null);
      contextualHideTimerRef.current = null;
    }, 120);
  }, [clearContextualHideTimer]);

  const handleHighlightPointerMove = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.buttons !== 0) return;
    const target = event.target as Element;
    if (target.closest("[data-highlight-ui]")) {
      clearContextualHideTimer();
      return;
    }
    if (pendingHighlight) {
      setContextualDelete(null);
      return;
    }

    const markdownRoot = target.closest<HTMLElement>(".markdown-content");
    let hovered: { item: RenderedHighlightRange; rect: DOMRect } | null = null;
    for (const item of renderedHighlightRangesRef.current) {
      if (item.markdownRoot !== markdownRoot) continue;
      const rect = Array.from(item.range.getClientRects()).find((candidateRect) => (
        event.clientX >= candidateRect.left
        && event.clientX <= candidateRect.right
        && event.clientY >= candidateRect.top
        && event.clientY <= candidateRect.bottom
      ));
      if (!rect) continue;
      hovered = { item, rect };
      break;
    }

    if (!hovered) {
      scheduleContextualDeleteHide();
      return;
    }

    clearContextualHideTimer();
    const hoveredRect = hovered.rect;

    const preferredTop = hoveredRect.top - CONTEXTUAL_DELETE_SIZE - CONTEXTUAL_DELETE_GAP;
    const top = preferredTop >= VIEWPORT_EDGE_GAP
      ? preferredTop
      : Math.min(
        hoveredRect.bottom + CONTEXTUAL_DELETE_GAP,
        window.innerHeight - CONTEXTUAL_DELETE_SIZE - VIEWPORT_EDGE_GAP,
      );
    const left = Math.min(
      Math.max(hoveredRect.right - CONTEXTUAL_DELETE_SIZE, VIEWPORT_EDGE_GAP),
      window.innerWidth - CONTEXTUAL_DELETE_SIZE - VIEWPORT_EDGE_GAP,
    );

    setContextualDelete((current) => {
      const next = {
        highlightId: hovered.item.highlightId,
        excerpt: hovered.item.excerpt,
        left: Math.round(left),
        top: Math.round(top),
      };
      return current
        && current.highlightId === next.highlightId
        && current.left === next.left
        && current.top === next.top
        ? current
        : next;
    });
  }, [clearContextualHideTimer, pendingHighlight, scheduleContextualDeleteHide]);

  const handleSelection = useCallback(async (event: ReactPointerEvent<HTMLDivElement>) => {
    if ((event.target as Element).closest("[data-highlight-ui]")) return;
    if (!activeTool || !rootRef.current || saveStatus === "saving") return;

    if (typeof CSS === "undefined" || !("highlights" in CSS) || typeof Highlight === "undefined") {
      setLocalError("Seu navegador não oferece suporte ao marca-texto persistente.");
      return;
    }

    const selection = window.getSelection();
    if (!selection || selection.isCollapsed || selection.rangeCount !== 1) {
      setPendingHighlight(null);
      return;
    }
    const range = selection.getRangeAt(0);
    const startElement = range.startContainer.nodeType === Node.TEXT_NODE
      ? range.startContainer.parentElement
      : range.startContainer as Element;
    const endElement = range.endContainer.nodeType === Node.TEXT_NODE
      ? range.endContainer.parentElement
      : range.endContainer as Element;
    const markdownRoot = startElement?.closest<HTMLElement>(".markdown-content");
    if (!markdownRoot || endElement?.closest(".markdown-content") !== markdownRoot) return;
    if (!rootRef.current.contains(markdownRoot)) return;

    const sectionContainer = markdownRoot.closest<HTMLElement>("[data-highlight-section-id]");
    const sectionId = sectionContainer?.dataset.highlightSectionId;
    const contentUnitId = sectionContainer?.dataset.highlightContentUnitId;
    if (!sectionId || !contentUnitId) return;

    const { start, end } = getSelectionOffsets(markdownRoot, range);
    const rootText = markdownRoot.textContent ?? "";
    const selectedText = rootText.slice(start, end);
    if (!selectedText.trim()) return;
    if (selectedText.length > MAX_HIGHLIGHT_LENGTH) {
      setLocalError("Selecione no máximo 10.000 caracteres por realce.");
      selection.removeAllRanges();
      return;
    }

    setLocalError(null);
    setContextualDelete(null);
    if (activeTool === "eraser") {
      setPendingHighlight(null);
      setSaveStatus("saving");
      const ids = highlights
        .filter((highlight) => {
          if (
            highlight.content_unit_id !== contentUnitId
            && highlight.section_id !== sectionId
          ) return false;
          const anchoredOffsets = findAnchoredOffsets(rootText, highlight);
          return Boolean(
            anchoredOffsets
            && start < anchoredOffsets.end
            && end > anchoredOffsets.start,
          );
        })
        .map((highlight) => highlight.id);
      if (ids.length === 0) {
        setLocalError("Nenhum realce foi encontrado no trecho selecionado.");
        setSaveStatus("idle");
        selection.removeAllRanges();
        return;
      }
      const success = await removeHighlights(ids);
      selection.removeAllRanges();
      setTransientSavedStatus(success);
      return;
    }

    const selectionRects = Array.from(range.getClientRects());
    const selectionRect = selectionRects.at(-1) ?? range.getBoundingClientRect();
    const preferredTop = selectionRect.bottom + CONTEXTUAL_DELETE_GAP;
    const top = preferredTop + CONTEXTUAL_INSERT_HEIGHT <= window.innerHeight - VIEWPORT_EDGE_GAP
      ? preferredTop
      : Math.max(
        selectionRect.top - CONTEXTUAL_INSERT_HEIGHT - CONTEXTUAL_DELETE_GAP,
        VIEWPORT_EDGE_GAP,
      );
    const left = Math.min(
      Math.max(selectionRect.right - CONTEXTUAL_INSERT_WIDTH, VIEWPORT_EDGE_GAP),
      window.innerWidth - CONTEXTUAL_INSERT_WIDTH - VIEWPORT_EDGE_GAP,
    );

    setPendingHighlight({
      input: {
        sectionId,
        contentUnitId,
        color: activeTool,
        startOffset: start,
        endOffset: end,
        selectedText,
        prefix: rootText.slice(Math.max(0, start - ANCHOR_CONTEXT_LENGTH), start),
        suffix: rootText.slice(end, end + ANCHOR_CONTEXT_LENGTH),
      },
      left: Math.round(left),
      top: Math.round(top),
    });
  }, [activeTool, highlights, removeHighlights, saveStatus, setTransientSavedStatus]);

  const handleInsertHighlight = useCallback(async () => {
    if (!pendingHighlight || saveStatus === "saving") return;
    setLocalError(null);
    setSaveStatus("saving");
    const success = await addHighlight(pendingHighlight.input);
    if (success) {
      window.getSelection()?.removeAllRanges();
      setPendingHighlight(null);
    }
    setTransientSavedStatus(success);
  }, [addHighlight, pendingHighlight, saveStatus, setTransientSavedStatus]);

  const handleColorToolSelect = useCallback((color: TextHighlightColor) => {
    setActiveTool(color);
    setPendingHighlight((current) => current ? {
      ...current,
      input: { ...current.input, color },
    } : current);
  }, []);

  const handleEraserSelect = useCallback(() => {
    setActiveTool("eraser");
    setPendingHighlight(null);
  }, []);

  const handleColorChange = useCallback(async (
    highlightId: string,
    color: TextHighlightColor,
  ) => {
    setLocalError(null);
    setSaveStatus("saving");
    const success = await updateHighlightColor(highlightId, color);
    setTransientSavedStatus(success);
  }, [setTransientSavedStatus, updateHighlightColor]);

  const handleRemoveHighlight = useCallback(async (highlightId: string) => {
    setLocalError(null);
    setSaveStatus("saving");
    const success = await removeHighlights([highlightId]);
    if (success) setContextualDelete(null);
    setTransientSavedStatus(success);
  }, [removeHighlights, setTransientSavedStatus]);

  const goToHighlight = useCallback((highlight: PersonalTextHighlight) => {
    const section = Array.from(rootRef.current?.querySelectorAll<HTMLElement>("[data-highlight-section-id]") ?? [])
      .find((element) => element.dataset.highlightSectionId === highlight.section_id
        || element.dataset.highlightContentUnitId === highlight.content_unit_id);
    const markdownRoot = section?.querySelector<HTMLElement>(".markdown-content");
    const offsets = markdownRoot ? findAnchoredOffsets(markdownRoot.textContent ?? "", highlight) : null;
    const range = markdownRoot && offsets ? createRangeFromOffsets(markdownRoot, offsets.start, offsets.end) : null;
    if (!range || !markdownRoot || !offsets) {
      setLocalError("Este trecho não foi localizado no conteúdo atual. Revise o realce antes de removê-lo ou alterar sua cor.");
      return;
    }
    selectionBeforeDialogRef.current = null;
    closePanel();
    requestAnimationFrame(() => {
      // Fechar o diálogo pode recriar os nós de texto e colapsar o intervalo anterior.
      const currentRange = createRangeFromOffsets(markdownRoot, offsets.start, offsets.end);
      if (!currentRange) return;
      const target = currentRange.startContainer.parentElement ?? markdownRoot;
      const hadTabindex = target.hasAttribute("tabindex");
      if (!hadTabindex) {
        target.setAttribute("tabindex", "-1");
        target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
      }
      target.focus({ preventScroll: true });
      const rect = currentRange.getBoundingClientRect();
      const reader = markdownRoot.closest("main");
      const scroller = reader && reader.scrollHeight > reader.clientHeight ? reader : null;
      const origin = scroller?.getBoundingClientRect().top ?? 0;
      const height = scroller?.clientHeight ?? window.innerHeight;
      (scroller ?? window).scrollBy({
        top: rect.top - origin - height / 3,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    });
  }, [closePanel]);

  return (
    <div
      ref={rootRef}
      onPointerMove={handleHighlightPointerMove}
      onPointerLeave={scheduleContextualDeleteHide}
      onPointerUp={handleSelection}
    >
      {children}

      {pendingHighlight && (
        <button
          type="button"
          data-highlight-ui
          data-highlight-insert-button
          onClick={() => void handleInsertHighlight()}
          disabled={saveStatus === "saving"}
          className="fixed z-[60] flex h-9 w-[148px] items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-3 text-xs font-semibold text-[var(--text-primary)] shadow-lg transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:opacity-60"
          style={{ left: pendingHighlight.left, top: pendingHighlight.top }}
          aria-label={`Inserir realce ${COLOR_LABELS[pendingHighlight.input.color]} no texto selecionado`}
          title={`Inserir realce ${COLOR_LABELS[pendingHighlight.input.color]}`}
        >
          {saveStatus === "saving" ? (
            <Loader2 size={14} className="animate-spin" aria-hidden="true" />
          ) : (
            <Highlighter size={14} aria-hidden="true" />
          )}
          <span>Inserir realce</span>
          <span
            className={`h-2.5 w-2.5 rounded-full border border-black/10 ${COLOR_CLASSES[pendingHighlight.input.color]}`}
            aria-hidden="true"
          />
        </button>
      )}

      {contextualDelete && (
        <button
          type="button"
          data-highlight-ui
          data-highlight-delete-button
          onClick={() => void handleRemoveHighlight(contextualDelete.highlightId)}
          onPointerEnter={clearContextualHideTimer}
          onPointerLeave={scheduleContextualDeleteHide}
          disabled={saveStatus === "saving"}
          className="fixed z-[60] grid h-8 w-8 place-items-center rounded-full border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-muted)] shadow-md transition-colors hover:border-[var(--callout-warning-text)] hover:bg-[var(--callout-warning-bg)] hover:text-[var(--callout-warning-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:opacity-60"
          style={{ left: contextualDelete.left, top: contextualDelete.top }}
          aria-label={`Excluir realce: ${contextualDelete.excerpt}`}
          title="Excluir realce"
        >
          <Trash2 size={14} />
        </button>
      )}

      <dialog
        ref={dialogRef}
        data-highlight-ui
        aria-labelledby="reading-highlights-title"
        aria-describedby="reading-highlights-description"
        onCancel={(event) => { event.preventDefault(); closePanel(); }}
        onClose={() => { restoreReadingSelection(); onPanelOpenChange(false); }}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closePanel();
        }}
        className="fixed inset-0 m-auto max-h-[88dvh] w-[calc(100%_-_1.5rem)] max-w-2xl overflow-y-auto overscroll-contain rounded-3xl border border-[var(--border)] bg-[var(--bg-card)] p-0 text-[var(--text-primary)] shadow-[var(--shadow-lg)] backdrop:bg-[var(--text-primary)]/35 backdrop:backdrop-blur-sm"
      >
          <div className="p-5 sm:p-7">
            <div className="mb-5 flex items-start justify-between gap-3">
              <div>
                <p className="mb-1 flex items-center gap-2 text-xs font-semibold text-[var(--accent)]"><Highlighter size={15} aria-hidden="true" /> Durante a leitura</p>
                <h2 id="reading-highlights-title" className="text-xl font-bold tracking-tight">Seus realces</h2>
                <p id="reading-highlights-description" className="mt-2 max-w-lg text-sm leading-6 text-[var(--text-muted)]">
                  Encontre um trecho ou escolha uma ferramenta para continuar marcando o texto.
                </p>
                {highlightsNeedingReview.length > 0 && (
                  <p className="mt-2 flex items-center gap-1 text-xs text-[var(--callout-warning-text)]">
                    <AlertCircle size={13} aria-hidden="true" />
                    {highlightsNeedingReview.length} {highlightsNeedingReview.length === 1
                      ? "realce aguarda revisão após uma atualização do conteúdo."
                      : "realces aguardam revisão após uma atualização do conteúdo."}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={closePanel}
                autoFocus
                className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-[var(--text-muted)] hover:bg-[var(--accent-soft)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
                aria-label="Fechar marca-texto"
              >
                <X size={17} />
              </button>
            </div>

            <div className="border-y border-[var(--border)] py-4">
            <h3 className="mb-3 text-sm font-semibold">Marca-texto</h3>
            <div className="grid grid-cols-5 gap-2 sm:grid-cols-10" aria-label="Cores do marca-texto">
              {TEXT_HIGHLIGHT_COLORS.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => { handleColorToolSelect(color); closePanel(); }}
                  className={`grid h-11 place-items-center rounded-xl border-2 transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${COLOR_CLASSES[color]} ${
                    activeTool === color ? "border-[var(--text-primary)]" : "border-transparent"
                  }`}
                  aria-label={`Usar marca-texto ${COLOR_LABELS[color]}`}
                  aria-pressed={activeTool === color}
                  title={COLOR_LABELS[color]}
                >
                  {activeTool === color && <Check size={16} className="text-black/75" strokeWidth={3} />}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => { handleEraserSelect(); closePanel(); }}
              className={`mt-3 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[var(--accent)] ${
                activeTool === "eraser"
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                  : "border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)]"
              }`}
              aria-pressed={activeTool === "eraser"}
            >
              <Eraser size={15} />
              Remover realce do trecho selecionado
            </button>
            <p className="mt-2 text-xs leading-5 text-[var(--text-muted)]">Ao escolher uma cor, volte ao texto, selecione o trecho e confirme em Inserir realce.</p>
            </div>

              <section className="mt-5" aria-labelledby="reading-highlights-list-title">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <h3 id="reading-highlights-list-title" className="text-sm font-bold">Trechos salvos</h3>
                  <span className="text-xs text-[var(--text-muted)]" role="status">{visibleHighlights.length} de {savedHighlightsCount}</span>
                </div>
                <div className="mb-3 flex flex-col gap-2 sm:flex-row">
                  <label className="flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-3 focus-within:border-[var(--accent)]">
                    <Search size={16} className="shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
                    <span className="sr-only">Buscar nos seus realces</span>
                    <input type="search" value={highlightSearch} onChange={(event) => setHighlightSearch(event.target.value)} placeholder="Buscar um trecho..." className="min-w-0 w-full bg-transparent py-2 text-sm text-[var(--text-primary)] outline-none" />
                  </label>
                  <label className="sr-only" htmlFor="reading-highlight-color-filter">Filtrar realces por cor</label>
                  <select id="reading-highlight-color-filter" value={colorFilter} onChange={(event) => setColorFilter(event.target.value as TextHighlightColor | "all")} className="min-h-11 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-3 text-sm text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]">
                    <option value="all">Todas as cores</option>
                    {TEXT_HIGHLIGHT_COLORS.map((color) => <option key={color} value={color}>{COLOR_LABELS[color]}</option>)}
                  </select>
                </div>
                {!loading && visibleHighlights.length === 0 && <p className="py-6 text-center text-sm leading-6 text-[var(--text-muted)]">{savedHighlightsCount ? "Nenhum realce corresponde à busca ou à cor escolhida." : "Você ainda não salvou realces neste conteúdo."}</p>}
                <ul className="max-h-[35dvh] space-y-0 divide-y divide-[var(--border)] overflow-y-auto overscroll-contain" aria-label="Gerenciar realces">
                  {visibleHighlights.map((highlight) => (
                    <li
                      key={highlight.id}
                      className="flex flex-wrap items-center gap-2 py-3"
                    >
                      <span
                        className={`h-8 w-2 shrink-0 rounded-full ${COLOR_CLASSES[highlight.color]}`}
                        aria-hidden="true"
                      />
                      <button type="button" onClick={() => goToHighlight(highlight)} disabled={saveStatus === "saving"} aria-label={`Ir ao trecho: ${getHighlightExcerpt(highlight.selected_text)}`} className="group flex min-h-11 min-w-0 basis-[calc(100%_-_1rem)] items-start gap-2 rounded-lg py-1 text-left text-sm leading-6 text-[var(--text-secondary)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] disabled:opacity-60 sm:basis-0 sm:flex-1">
                        <span className="min-w-0 flex-1 break-words [overflow-wrap:anywhere]">{getHighlightExcerpt(highlight.selected_text)}</span>
                        <ArrowUpRight size={16} className="mt-1 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent)]" aria-hidden="true" />
                      </button>
                      <label className="sr-only" htmlFor={`highlight-color-${highlight.id}`}>
                        Cor do realce {getHighlightExcerpt(highlight.selected_text)}
                      </label>
                      <select
                        id={`highlight-color-${highlight.id}`}
                        value={highlight.color}
                        onChange={(event) => void handleColorChange(
                          highlight.id,
                          event.target.value as TextHighlightColor,
                        )}
                        disabled={saveStatus === "saving"}
                        className="min-h-11 max-w-28 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] px-2 text-xs text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] disabled:opacity-60"
                        aria-label={`Alterar cor do realce: ${getHighlightExcerpt(highlight.selected_text)}`}
                      >
                        {TEXT_HIGHLIGHT_COLORS.map((color) => (
                          <option key={color} value={color}>{COLOR_LABELS[color]}</option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => void handleRemoveHighlight(highlight.id)}
                        disabled={saveStatus === "saving"}
                        className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-[var(--text-muted)] transition-colors hover:bg-[var(--callout-warning-bg)] hover:text-[var(--callout-warning-text)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] disabled:opacity-60"
                        aria-label={`Excluir realce: ${getHighlightExcerpt(highlight.selected_text)}`}
                        title="Excluir realce"
                      >
                        <Trash2 size={15} />
                      </button>
                    </li>
                  ))}
                </ul>
              </section>

            <div className="mt-3 min-h-5" aria-live="polite">
              {(loading || saveStatus === "saving") && (
                <p className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                  <Loader2 size={13} className="animate-spin" />
                  {loading ? "Carregando realces..." : "Salvando..."}
                </p>
              )}
              {saveStatus === "saved" && (
                <p className="flex items-center gap-1.5 text-xs text-[var(--callout-tip-text)]">
                  <Check size={13} /> Salvo automaticamente
                </p>
              )}
              {(localError || error || saveStatus === "error") && (
                <p className="flex items-start gap-1.5 text-xs text-[var(--callout-warning-text)]" role="alert">
                  <AlertCircle size={13} className="mt-0.5 shrink-0" />
                  {localError || error || "Falha ao salvar o realce."}
                </p>
              )}
            </div>
            <button type="button" onClick={closePanel} className="mt-3 flex min-h-11 w-full items-center justify-center rounded-xl bg-[var(--accent-soft)] px-4 text-sm font-semibold text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-[var(--accent)]">Continuar leitura</button>
          </div>
      </dialog>
    </div>
  );
}
