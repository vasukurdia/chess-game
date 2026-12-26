import { useRef, useState, useEffect, useCallback } from 'react'
import { Chess } from 'chess.js'
import { createEngine } from '../workers/stockfish.worker'
import { LEVELS } from '../utils/themes'

const SAVE_KEY = 'chess-save'

export default function useChessGame({ mode, color, difficulty, resume }) {
  const game = useRef(null)
  if (!game.current) {
    game.current = new Chess()
    if (resume) { try { game.current.loadPgn(resume) } catch { /* ignore bad save */ } }
  }
  const chess = game.current
  const engine = useRef(null)
  const token = useRef(0)
  const [fen, setFen] = useState(chess.fen())
  const [thinking, setThinking] = useState(false)
  const sync = () => setFen(chess.fen())
  const isComputer = mode === 'computer'

  useEffect(() => {
    if (!isComputer) return
    engine.current = createEngine()
    return () => engine.current?.terminate()
  }, [isComputer])

  // Computer replies automatically
  useEffect(() => {
    if (!isComputer || chess.isGameOver() || chess.turn() === color[0]) return
    const t = ++token.current
    setThinking(true)
    engine.current.getBestMove(fen, LEVELS[difficulty]).then((uci) => {
      if (t !== token.current) return
      try {
        chess.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] })
      } catch { /* stale result */ }
      setThinking(false)
      sync()
    })
    // eslint-disable-next-line
  }, [fen])

  // Autosave
  useEffect(() => {
    if (chess.isGameOver() || chess.history().length === 0) localStorage.removeItem(SAVE_KEY)
    else localStorage.setItem(SAVE_KEY, JSON.stringify({ config: { mode, color, difficulty }, pgn: chess.pgn() }))
    // eslint-disable-next-line
  }, [fen])

  const canMove = !chess.isGameOver() && !thinking && (!isComputer || chess.turn() === color[0])

  const makeMove = useCallback((from, to, promotion = 'q') => {
    if (!canMove) return false
    try { chess.move({ from, to, promotion }) } catch { return false }
    sync()
    return true
    // eslint-disable-next-line
  }, [canMove, fen])

  const undo = () => {
    token.current++
    engine.current?.stop()
    setThinking(false)
    chess.undo()
    if (isComputer && chess.turn() !== color[0] && chess.history().length > 0) chess.undo()
    sync()
  }
  const reset = () => {
    token.current++
    engine.current?.stop()
    setThinking(false)
    chess.reset()
    localStorage.removeItem(SAVE_KEY)
    sync()
  }

  let status = { over: false, text: '' }
  if (chess.isCheckmate()) status = { over: true, text: `Checkmate — ${chess.turn() === 'w' ? 'Black' : 'White'} wins!` }
  else if (chess.isStalemate()) status = { over: true, text: 'Stalemate — draw' }
  else if (chess.isInsufficientMaterial()) status = { over: true, text: 'Draw — insufficient material' }
  else if (chess.isThreefoldRepetition()) status = { over: true, text: 'Draw — threefold repetition' }
  else if (chess.isDraw()) status = { over: true, text: 'Draw — fifty-move rule' }

  const verbose = chess.history({ verbose: true })
  return {
    chess, fen, thinking, status, canMove, makeMove, undo, reset,
    history: chess.history(),
    lastMove: verbose[verbose.length - 1] || null,
  }
}
