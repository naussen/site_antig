import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const study = await readFile(new URL("../src/app/(study)/[topicId]/study-page-client.tsx", import.meta.url), "utf8");
const panel = await readFile(new URL("../src/components/study/notes-panel.tsx", import.meta.url), "utf8");

function handler(name, dependencies) {
  const body = study.match(new RegExp(`const ${name} = \\(\\) => \\{([\\s\\S]*?)\\n  \\};`))?.[1];
  assert.ok(body, `handler ${name} existe`);
  return () => new Function(...Object.keys(dependencies), body)(...Object.values(dependencies));
}

test("notas usam modalidade nativa com nome, descrição e acionador acessível", () => {
  assert.match(study, /<dialog[\s\S]*?id="study-notes"[\s\S]*?aria-labelledby="study-notes-title"[\s\S]*?aria-describedby="study-notes-description"/);
  assert.match(study, /aria-controls="study-notes"\s+aria-haspopup="dialog"/);
  assert.match(study, /onClose=\{handleNotesClosed\}/);
  assert.doesNotMatch(study, /onCancel=|notesOpen &&|inert=\{!notesOpen\}/);
  assert.match(study, /max-h-\[calc\(100dvh_-_1rem\)\]/);
  assert.match(study, /max-w-2xl/);
  assert.match(study, /event.target !== event.currentTarget/);
  assert.match(study, /event.clientX < bounds.left[\s\S]*?closeNotes\(\)/);
});

test("abrir captura a posição da leitura e ignora abertura repetida", () => {
  const events = [];
  const dialog = { open: false, showModal() { events.push("modal"); this.open = true; } };
  const saved = { current: 0 };
  const open = handler("openNotes", {
    setHighlighterOpen: (value) => events.push(["highlighter", value]),
    notesDialogRef: { current: dialog },
    readingScrollTop: saved,
    readingAreaRef: { current: { scrollTop: 730 } },
    setNotesOpen: (value) => events.push(["notes", value]),
  });
  open();
  assert.equal(saved.current, 730);
  assert.deepEqual(events, [["highlighter", false], "modal", ["notes", true]]);
  open();
  assert.equal(events.filter((event) => event === "modal").length, 1);
});

test("fechar restaura o foco sem rolar e a posição original do conteúdo", () => {
  const events = [];
  const readingArea = { scrollTop: 50 };
  handler("handleNotesClosed", {
    setNotesOpen: (value) => events.push(["notes", value]),
    notesTriggerRef: { current: { focus: (options) => events.push(["focus", options]) } },
    readingAreaRef: { current: readingArea },
    readingScrollTop: { current: 730 },
  })();
  assert.deepEqual(events, [["notes", false], ["focus", { preventScroll: true }]]);
  assert.equal(readingArea.scrollTop, 730);
});

test("fechar não desmonta nem limpa o editor e suas imagens pendentes", () => {
  const dialog = study.slice(study.indexOf("<dialog"), study.indexOf("</dialog>"));
  assert.match(dialog, /<NotesPanel[\s\S]*?key=\{activeSection.section_id\}/);
  assert.doesNotMatch(dialog, /notesOpen\s*&&|key=\{notesOpen/);
  assert.match(study, /const closeNotes = \(\) => notesDialogRef.current\?\.close\(\)/);
  assert.match(panel, /onClick=\{onClose\}/);
  assert.match(panel, /const \[draft, setDraft\] = useState\(""\)/);
  assert.match(panel, /const \[pendingImages, setPendingImages\]/);
  assert.match(panel, /Fechar mantém o rascunho/);
});

test("editor conserva salvamento, colagem, exclusão e botões acessíveis", () => {
  assert.match(panel, /onPaste=\{handlePaste\}/);
  assert.match(panel, /uploadNoteImage\(image.file\)/);
  assert.match(panel, /await saveNote\(persistedContent\)/);
  assert.match(panel, /await deleteNote\(noteId\)/);
  assert.match(panel, /await deleteStoredNoteImages\(content\)/);
  assert.match(panel, /aria-label="Fechar anotações"/);
  assert.match(panel, /aria-label="Excluir anotação"/);
  assert.doesNotMatch(panel, /opacity-0 group-hover\/note:opacity-100/);
  assert.match(panel, /onClick=\{handleSave\}[\s\S]*?min-h-11/);
});
