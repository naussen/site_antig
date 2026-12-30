import { BookOpen, Layers3 } from "lucide-react";
import Link from "next/link";
import { FlashcardDeck } from "@/components/study/flashcard-deck";
import { MarkdownViewer } from "@/components/study/markdown-viewer";
import type samples from "@/lib/study-samples.json";

type SampleProps = {
  sample: (typeof samples)[number];
  number: number;
  preview?: boolean;
};

export function StudySample({ sample, number, preview = false }: SampleProps) {
  return (
    <article id={sample.id} aria-labelledby={sample.id + "-title"} className="study-section-card min-w-0 scroll-mt-6">
      <header className="study-section-heading">
        <span className="study-section-number" aria-hidden="true">{String(number).padStart(2, "0")}</span>
        <div>
          <p>{sample.discipline}</p>
          <h2 id={sample.id + "-title"}>{sample.title}</h2>
          {!preview && <span className="mt-2 block text-sm text-[var(--text-secondary)]">{sample.topic}</span>}
        </div>
      </header>
      <MarkdownViewer content={sample.content} />
      {preview ? (
        <details className="mt-5 border-t border-[var(--border)] pt-2">
          <summary className="min-h-11 cursor-pointer py-2 font-semibold text-[var(--accent)]">
            <Layers3 className="mr-2 inline" size={18} aria-hidden />Praticar com {sample.flashcards.length} flashcards
          </summary>
          <FlashcardDeck flashcards={sample.flashcards} />
        </details>
      ) : (
        <>
          <div className="mt-7"><FlashcardDeck flashcards={sample.flashcards} /></div>
          <Link href={"/login?next=/resumos/" + sample.id.split("-sec-")[0]} prefetch={false}
            className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold underline underline-offset-4">
            <BookOpen size={18} aria-hidden />Entrar para abrir o tópico completo
          </Link>
        </>
      )}
    </article>
  );
}
