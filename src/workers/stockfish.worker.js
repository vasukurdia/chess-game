// Wraps the Stockfish WASM Web Worker (served from /public/engines/stockfish) behind a promise API.
export function createEngine() {
  const worker = new Worker('/engines/stockfish/stockfish-nnue-16-single.js')
  let pending = null
  worker.onmessage = (e) => {
    const line = typeof e.data === 'string' ? e.data : ''
    if (line.startsWith('bestmove') && pending) {
      const res = pending
      pending = null
      res(line.split(' ')[1])
    }
  }
  worker.postMessage('uci')
  worker.postMessage('isready')
  return {
    getBestMove(fen, { skill, depth, time }) {
      return new Promise((resolve) => {
        pending = resolve
        worker.postMessage(`setoption name Skill Level value ${skill}`)
        worker.postMessage(`position fen ${fen}`)
        worker.postMessage(`go depth ${depth} movetime ${time}`)
      })
    },
    stop() { worker.postMessage('stop') },
    terminate() { worker.terminate() },
  }
}
