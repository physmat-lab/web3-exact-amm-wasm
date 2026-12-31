import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadKernel } from './index.mjs';
const mod = new WebAssembly.Module(fs.readFileSync(new URL('./web3_exact_amm_wasm.wasm', import.meta.url)));
assert.equal(WebAssembly.Module.imports(mod).length, 0, '0 imports');
const k = await loadKernel();
const o = k.amm_const_prod_out(1000, 1000000, 1000000, 30); assert.equal(o, 996); assert.equal(k.amm_k_invariant_ok(1000000, 1000000, 1001000, 1000000 - o), 1); assert.equal(k.erc4626_zero_share_vuln(500, 1000, 1, 0), 1); assert.equal(k.evm_storage_pack_slots_saved(2n, 1n, 1n, 2n), 4n); assert.ok(k.evm_gas_collapse_pct(12n, 2n, 6n, 2n, 10n) > 70); assert.ok(k.defi_flashloan_arb_profit_bps(1000, 2e6, 1000, 2.2e6, 30) > 400);
console.log('PASS: web3_exact_amm_wasm 0-import WASM32 verified');
