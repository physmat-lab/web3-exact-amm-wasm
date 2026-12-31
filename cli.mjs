#!/usr/bin/env node
import { loadKernel } from './index.mjs';
const k = await loadKernel();
console.log(JSON.stringify({ ok: true, out: k.amm_const_prod_out(1000, 1000000, 1000000, 30), slots_saved: Number(k.evm_storage_pack_slots_saved(2n, 1n, 1n, 2n)), gas_pct: k.evm_gas_collapse_pct(12n, 2n, 6n, 2n, 10n), arb_bps: k.defi_flashloan_arb_profit_bps(1000, 2e6, 1000, 2.2e6, 30) }));
