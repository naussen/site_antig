import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { runInNewContext } from "node:vm";
import test from "node:test";
import ts from "typescript";

const source = await readFile(new URL("../src/components/study/text-highlighter.tsx", import.meta.url), "utf8");
const ast = ts.createSourceFile("text-highlighter.tsx", source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
const filterDeclaration = ast.statements.find((node) => ts.isFunctionDeclaration(node) && node.name?.text === "filterReadingHighlights");
const filterReadingHighlights = runInNewContext(ts.transpileModule(`(${filterDeclaration.getText(ast)})`, {
  compilerOptions: { target: ts.ScriptTarget.ES2020 },
}).outputText);

test("busca realces sem distinguir acentos ou maiúsculas e combina filtro de cor", () => {
  const highlights = [
    { id: "1", selected_text: "Constituição e direitos", color: "yellow" },
    { id: "2", selected_text: "CONSTITUIÇÃO e deveres", color: "blue" },
    { id: "3", selected_text: "Administração pública", color: "blue" },
    { id: "pending-4", selected_text: "Constituição", color: "yellow" },
  ];
  assert.deepEqual(Array.from(filterReadingHighlights(highlights, " constituicao ", "all"), ({ id }) => id), ["2", "1"]);
  assert.deepEqual(Array.from(filterReadingHighlights(highlights, "constituição", "yellow"), ({ id }) => id), ["1"]);
  assert.equal(filterReadingHighlights(highlights, "inexistente", "all").length, 0);
  assert.equal(highlights[0].id, "1", "não muda a ordem original recebida do hook");
});

test("lista completa não esconde realces anteriores aos vinte mais recentes", () => {
  const highlights = Array.from({ length: 85 }, (_, index) => ({ id: String(index), selected_text: `Trecho ${index}`, color: "yellow" }));
  const result = filterReadingHighlights(highlights, "", "all");
  assert.equal(result.length, 85);
  assert.equal(result.at(-1).id, "0");
  assert.doesNotMatch(source, /MAX_VISIBLE_HIGHLIGHTS/);
});

test("popup usa dialog modal nativo, escape, fechamento externo e rótulos acessíveis", () => {
  assert.match(source, /<dialog\s/);
  assert.match(source, /dialog\.showModal\(\)/);
  assert.match(source, /aria-labelledby="reading-highlights-title"/);
  assert.match(source, /aria-describedby="reading-highlights-description"/);
  assert.match(source, /onCancel=\{\(event\) => \{ event.preventDefault\(\); closePanel\(\); \}\}/);
  assert.match(source, /event\.clientX < bounds\.left/);
  assert.match(source, /autoFocus/);
  assert.match(source, /max-h-\[88dvh\]/);
  assert.match(source, /overflow-y-auto overscroll-contain/);
});

test("seleção da leitura é clonada e restaurada ao fechar sem interferir nos controles", () => {
  assert.match(source, /selection\.getRangeAt\(0\)\.cloneRange\(\)/);
  assert.match(source, /onClose=\{\(\) => \{ restoreReadingSelection\(\);/);
  assert.match(source, /selection\?\.addRange\(range\)/);
  assert.match(source, /dialogRef\.current\?\.contains\(event.target\)/);
  assert.match(source, /handleColorToolSelect\(color\); closePanel\(\)/);
  assert.match(source, /handleEraserSelect\(\); closePanel\(\)/);
  assert.match(source, /addHighlight\(pendingHighlight.input\)/);
  assert.match(source, /updateHighlightColor\(highlightId, color\)/);
  assert.match(source, /removeHighlights\(\[highlightId\]\)/);
});

test("navegação exige âncora válida, fecha popup e respeita movimento reduzido", () => {
  const navigation = source.slice(source.indexOf("const goToHighlight"), source.indexOf("  return (", source.indexOf("const goToHighlight")));
  assert.match(navigation, /findAnchoredOffsets/);
  assert.match(navigation, /if \(!range \|\| !markdownRoot \|\| !offsets\)/);
  assert.match(navigation, /Este trecho não foi localizado/);
  assert.match(navigation, /selectionBeforeDialogRef.current = null;\s*closePanel\(\)/);
  assert.match(navigation, /markdownRoot\.closest\("main"\)/);
  assert.match(navigation, /\(scroller \?\? window\)\.scrollBy/);
  assert.match(navigation, /target.focus\(\{ preventScroll: true \}\)/);
  assert.match(navigation, /requestAnimationFrame[\s\S]*const currentRange = createRangeFromOffsets/);
  assert.match(navigation, /currentRange.getBoundingClientRect\(\)/);
  assert.match(navigation, /prefers-reduced-motion: reduce/);
  assert.doesNotMatch(source, /dangerouslySetInnerHTML|innerHTML|createPortal|document.body.style/);
});
