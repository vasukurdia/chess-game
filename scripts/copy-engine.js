// Copies the single-threaded Stockfish WASM build into /public so it can run as a Web Worker.
import { mkdirSync, readdirSync, copyFileSync, existsSync } from 'fs'
const src = 'node_modules/stockfish/src', dst = 'public/engines/stockfish'
mkdirSync(dst, { recursive: true })
let n = 0
if (existsSync(src)) for (const f of readdirSync(src)) {
  if (f.startsWith('stockfish-nnue-16-single')) { copyFileSync(`${src}/${f}`, `${dst}/${f}`); n++ }
}
console.log(n ? `Stockfish copied (${n} files)` : 'WARNING: Stockfish files not found in node_modules/stockfish/src')
