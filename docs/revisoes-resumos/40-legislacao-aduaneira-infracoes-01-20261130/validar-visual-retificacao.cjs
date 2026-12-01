const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { createRequire } = require('node:module');
const assert = require('node:assert/strict');

const evidence = 'C:/PRO/revisoes-resumos/orquestracao-03-54/saneamento-onda-7/40-legislacao-aduaneira/infracoes-01-20261130';
const site = 'C:/PRO/worktrees/questoes-experiencia-20261122';
const req = createRequire(path.resolve(site, 'package.json'));
const { chromium } = req('playwright');
const esbuild = require('C:/PRO/site/tmp/netlify-cli/node_modules/esbuild');
const harness = 'C:/PRO/revisoes-resumos/orquestracao-03-54/aceite-ondas-1-4/amostra-publicada.tsx';
const section = JSON.parse(fs.readFileSync(path.join(evidence, 'proposta-retificacao-v3.json'), 'utf8'));
const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'visual-infracoes-01-retificacao-'));
const cssDir = path.join(site, '.next/static');
const css = (function readCss(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) return readCss(file);
    return entry.isFile() && entry.name.endsWith('.css') ? [fs.readFileSync(file, 'utf8')] : [];
  }).join('\n');
})(cssDir);
const localCss = fs.readFileSync(path.join(site, 'src/app/globals.css'), 'utf8');

async function main() {
  await esbuild.build({
    entryPoints: [harness], outdir: scratch, bundle: true, format: 'esm', splitting: true,
    entryNames: 'app', jsx: 'automatic', alias: { '@': path.join(site, 'src') },
    nodePaths: [path.join(site, 'node_modules')], define: { 'process.env.NODE_ENV': '"production"' },
    plugins: [{ name: 'payload', setup(b) {
      b.onResolve({ filter: /^amostra-publicada$/ }, () => ({ path: 'data', namespace: 'fixture' }));
      b.onLoad({ filter: /.*/, namespace: 'fixture' }, () => ({ contents: JSON.stringify([section]), loader: 'json' }));
    } }],
  });
  const browser = await chromium.launch({ channel: 'chrome' });
  const checks = [];
  const shots = path.join(evidence, 'capturas-retificacao');
  fs.mkdirSync(shots, { recursive: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
    await page.route('http://validacao.local/**', async (route) => {
      const url = new URL(route.request().url());
      if (url.pathname !== '/') {
        const asset = path.basename(url.pathname);
        return fs.existsSync(path.join(scratch, asset))
          ? route.fulfill({ path: path.join(scratch, asset), contentType: 'text/javascript' })
          : route.fulfill({ status: 404, body: '' });
      }
      const theme = url.searchParams.get('theme');
      return route.fulfill({ contentType: 'text/html; charset=utf-8', body:
        `<!doctype html><html data-theme="${theme}"><meta name="viewport" content="width=device-width, initial-scale=1"><style>${css}\n${localCss}</style><script>localStorage.setItem("study-platform-theme","${theme}")</script><div id="root"></div><script type="module" src="/app.js"></script></html>` });
    });
    for (const width of [375, 1200]) {
      await page.setViewportSize({ width, height: 900 });
      for (const theme of ['light', 'dark', 'sepia']) {
        await page.goto(`http://validacao.local/?${new URLSearchParams({ theme, id: section.section_id })}`);
        await page.locator('#shot-root article h1').waitFor();
        await page.locator('.mermaid-viewer__viewport svg').waitFor({ timeout: 20000 });
        await page.getByRole('button', { name: 'Aumentar zoom do mapa mental', exact: true }).click();
        await page.getByRole('button', { name: 'Restaurar zoom do mapa mental', exact: true }).click();
        await page.getByRole('button', { name: 'Abrir mapa mental sobreposto', exact: true }).click();
        await page.getByRole('dialog', { name: 'Mapa mental em visualização ampliada' }).waitFor();
        await page.getByRole('button', { name: 'Fechar mapa mental sobreposto', exact: true }).click();
        await page.getByRole('dialog').waitFor({ state: 'detached' });
        await page.waitForTimeout(700);
        const result = await page.locator('#shot-root article').evaluate((a) => ({
          title: a.querySelector('h1').textContent,
          theme: document.documentElement.dataset.theme,
          overflow: Math.max(0, a.scrollWidth - a.clientWidth - [...a.querySelectorAll('.mermaid-viewer__viewport')].reduce((sum, n) => sum + Math.max(0, n.scrollWidth - n.clientWidth), 0)),
          tableCount: a.querySelectorAll('.markdown-table-scroll table').length,
          tableScrollCount: a.querySelectorAll('.markdown-table-scroll').length,
          mermaidErrors: a.querySelectorAll('.mermaid-viewer [role="alert"]').length,
          mermaidNodes: a.querySelectorAll('.mermaid-viewer__viewport svg g.node').length,
          callouts: a.querySelectorAll('div[role="alert"]').length,
          outside: [...a.querySelectorAll('.markdown-table-scroll,.mermaid-viewer,pre')].some((n) => n.getBoundingClientRect().right > a.getBoundingClientRect().right + 2),
        }));
        const expectedTables = section.content_markdown.match(/^\|[^\n]+\|$/gm)?.filter((line) => !/^\|\s*:?-{3,}/.test(line)).length ?? 0;
        const ok = result.title === section.title && result.theme === theme && result.overflow <= 2 &&
          result.tableCount === expectedTables && result.tableScrollCount === expectedTables && result.mermaidErrors === 0 &&
          result.mermaidNodes === 10 && result.callouts === 3 && !result.outside;
        await page.screenshot({ path: path.join(shots, `v2-${theme}-${width}.png`), fullPage: true });
        checks.push({ width, theme, ...result, zoom_overlay: true, ok });
      }
    }
    await page.close();
  } finally { await browser.close(); }
  const manifest = JSON.parse(fs.readFileSync(path.join(evidence, 'manifesto-retificacao-v3.json')));
  const report = { at: new Date().toISOString(), section_id: section.section_id, viewport_widths: [375, 1200],
    themes: ['light', 'dark', 'sepia'], manifest_sha256: manifest.manifest_sha256, checks };
  fs.writeFileSync(path.join(evidence, 'validacao-visual-retificacao-v15.json'), JSON.stringify(report, null, 2) + '\n', { flag: 'wx' });
  assert.ok(checks.every((x) => x.ok), JSON.stringify(checks.filter((x) => !x.ok)));
  console.log(`${checks.length} verificações visuais aprovadas`);
}
main().catch((e) => { console.error(e); process.exitCode = 1; });
