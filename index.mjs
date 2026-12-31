// Zero-Import Universal WASM32 Loader (MIT · https://physmatlab.com/tools.html)
let _c = null;
export async function loadKernel(s = null) {
  if (_c && !s) return _c;
  let b;
  if (s instanceof Uint8Array || s instanceof ArrayBuffer) { b = s; }
  else if (typeof process !== 'undefined' && process.versions?.node) { const fs = await import('node:fs'); b = fs.readFileSync(new URL('./web3_exact_amm_wasm.wasm', import.meta.url)); }
  else { b = await (await fetch(typeof s === 'string' ? s : new URL('./web3_exact_amm_wasm.wasm', import.meta.url))).arrayBuffer(); }
  const e = new WebAssembly.Instance(new WebAssembly.Module(b), {}).exports;
  if (!s) _c = e;
  return e;
}
