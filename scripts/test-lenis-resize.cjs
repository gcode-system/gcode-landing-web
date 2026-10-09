// No network or browser dependencies: exercise the real hook implementation
// with deterministic ResizeObserver, RAF, load, resize and pageshow mocks.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');

const root = path.resolve(__dirname, '..');
const src = fs.readFileSync(path.join(root, 'src/presentation/layout/base/LenisResizeSync.ts'), 'utf8');
const layout = fs.readFileSync(path.join(root, 'src/presentation/layout/base/index.tsx'), 'utf8');
assert(layout.includes('<ReactLenis root options={lenisOptions}>'), 'existing Lenis wrapper preserved');
assert(layout.includes('<LenisResizeSync contentRef={contentRef} />'), 'sync mounted inside Lenis provider');
assert(layout.includes('{useHeader && <Header />}') && layout.includes('{useFooter && <Footer />}'), 'existing UI preserved');

const compiled = ts.transpileModule(src, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  reportDiagnostics: true,
});
const errors = compiled.diagnostics.filter(d => d.category === ts.DiagnosticCategory.Error);
assert.equal(errors.length, 0, 'typescript transpile');

function scenario(introDone) {
  const listeners = new Map();
  const windowListeners = new Map();
  let disconnected = false;
  let observed = null;
  let observerFn;
  let nextFrame = 0;
  let calls = 0;
  let cleanup;
  const queued = new Map();
  const content = {
    addEventListener(name, cb, capture) { assert.equal(capture, true); listeners.set(name, cb); },
    removeEventListener(name, cb, capture) { assert.equal(capture, true); assert.equal(listeners.get(name), cb); listeners.delete(name); },
  };
  const win = {
    requestAnimationFrame(cb) { const id = ++nextFrame; queued.set(id, cb); return id; },
    cancelAnimationFrame(id) { queued.delete(id); },
    addEventListener(name, cb) { windowListeners.set(name, cb); },
    removeEventListener(name) { windowListeners.delete(name); },
  };
  const doc = { fonts: undefined };
  class MockResizeObserver {
    constructor(cb) { observerFn = cb; }
    observe(el) { observed = el; }
    disconnect() { disconnected = true; }
  }
  const result = { exports: {} };
  vm.runInNewContext(compiled.outputText, {
    exports: result.exports,
    require(name) {
      if (name === 'react') return { useEffect: cb => { cleanup = cb(); } };
      if (name === '@studio-freight/react-lenis') return { useLenis: () => ({ resize: () => calls++ }) };
      if (name === 'recoil') return { useRecoilValue: () => introDone };
      if (name === '@application/recoil/IntroMotion') return { introMotionState: {} };
      throw new Error(`Unexpected dependency: ${name}`);
    },
    window: win,
    document: doc,
    ResizeObserver: MockResizeObserver,
  }, { filename: 'LenisResizeSync.js' });
  assert.equal(result.exports.LenisResizeSync({contentRef: {current: content}}), null);
  const flush = () => { const batch = [...queued.values()]; queued.clear(); batch.forEach(cb => cb()); };
  return { get calls() {return calls}, get queued() {return queued.size},
    get observed() {return observed}, get disconnected() {return disconnected},
    listeners, windowListeners, content, flush, resize: () => observerFn(), cleanup: () => cleanup?.() };
}

const inactive = scenario(false);
assert.equal(inactive.queued, 0, 'intro state never forces a resize');
assert.equal(inactive.observed, null, 'observer waits for intro end');

const live = scenario(true);
assert.equal(live.observed, live.content, 'observe actual layout root');
assert.equal(live.queued, 1, 'initial refresh scheduled');
live.resize(); live.listeners.get('load')(); live.windowListeners.get('resize')();
assert.equal(live.queued, 1, 'multiple changes within a frame are batched');
live.flush();
assert.equal(live.calls, 1);
live.resize(); live.flush();
assert.equal(live.calls, 2, 'late height change updates Lenis');
live.windowListeners.get('pageshow')(); live.flush();
assert.equal(live.calls, 3, 'bfcache restore updates Lenis');
live.resize(); live.cleanup(); live.flush();
assert.equal(live.calls, 3, 'unmounted hook never updates Lenis');
assert.equal(live.disconnected, true);
assert.equal(live.listeners.size, 0);
assert.equal(live.windowListeners.size, 0);

console.log('PASS: Lenis intro gating, dynamic height, image load, resize, pageshow, RAF batching and cleanup');
