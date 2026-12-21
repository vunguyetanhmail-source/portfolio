import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

const source = readFileSync(new URL('../src/lib/theme.ts', import.meta.url), 'utf8');
const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } });
const boot = readFileSync(new URL('../index.html', import.meta.url), 'utf8').match(/<script>([\s\S]*?)<\/script>/)[1];

function setup({ stored = null, dark = false, blocked = false } = {}) {
  const data = { theme: 'light' };
  const context = { exports: {}, document: { documentElement: { dataset: data } }, matchMedia: () => ({ matches: dark }), localStorage: {
    getItem(key) { assert.equal(key, 'portfolio-theme'); if (blocked) throw Error('Unavailable'); return stored; },
    setItem(key, value) { assert.equal(key, 'portfolio-theme'); if (blocked) throw Error('Unavailable'); stored = value; },
  }};
  context.window = context;
  vm.createContext(context);
  vm.runInContext(outputText, context);
  const reload = () => vm.runInContext(boot, context);
  reload();
  return { ...context.exports, data, reload };
}

test('stored light and dark override the system preference', () => {
  assert.equal(setup({stored:'light',dark:true}).initialTheme(), 'light');
  assert.equal(setup({stored:'dark'}).initialTheme(), 'dark');
});
test('missing or invalid stored values use system preference', () => {
  assert.equal(setup({dark:true}).data.theme, 'dark');
  assert.equal(setup({stored:'invalid'}).data.theme, 'light');
});
test('applyTheme writes preference and pre-paint initialization restores it', () => {
  const ctx = setup(); ctx.applyTheme('dark'); assert.equal(ctx.data.theme, 'dark');
  ctx.data.theme = 'light'; ctx.reload(); assert.equal(ctx.data.theme, 'dark');
  ctx.applyTheme('light'); ctx.reload(); assert.equal(ctx.data.theme, 'light');
});
test('blocked storage is safe and does not prevent a current-page theme change', () => {
  const ctx = setup({ dark:true,blocked:true }); assert.equal(ctx.initialTheme(),'dark');
  ctx.applyTheme('light'); assert.equal(ctx.data.theme, 'light');
});
