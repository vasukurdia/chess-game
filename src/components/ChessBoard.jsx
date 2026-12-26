import { useState, useMemo } from 'react'
import { Chessboard } from 'react-chessboard'

const HINT = 'radial-gradient(circle, rgba(0,0,0,.3) 22%, transparent 24%)'
const CAPTURE = 'radial-gradient(circle, transparent 58%, rgba(0,0,0,.3) 60%)'

export default function ChessBoard({ chess, fen, orientation, canMove, onMove, theme, lastMove }) {
  const [sel, setSel] = useState(null)

  const styles = useMemo(() => {
    const s = {}
    if (lastMove) {
      s[lastMove.from] = { background: 'rgba(255,215,0,.35)' }
      s[lastMove.to] = { background: 'rgba(255,215,0,.35)' }
    }
    if (chess.inCheck()) {
      for (const row of chess.board()) for (const p of row)
        if (p && p.type === 'k' && p.color === chess.turn())
          s[p.square] = { background: 'radial-gradient(circle, rgba(239,68,68,.9), transparent 70%)' }
    }
    if (sel) {
      s[sel] = { background: 'rgba(59,130,246,.5)' }
      for (const m of chess.moves({ square: sel, verbose: true }))
        s[m.to] = { background: chess.get(m.to) ? CAPTURE : HINT }
    }
    return s
    // eslint-disable-next-line
  }, [fen, sel, lastMove])

  const ownPiece = (sq) => chess.get(sq)?.color === chess.turn()

  const onSquareClick = (sq) => {
    if (!canMove) return
    if (sel && chess.moves({ square: sel, verbose: true }).some((m) => m.to === sq)) {
      onMove(sel, sq)
      setSel(null)
    } else setSel(ownPiece(sq) ? sq : null)
  }

  return (
    <Chessboard
      id="board"
      position={fen}
      boardOrientation={orientation}
      arePiecesDraggable={canMove}
      isDraggablePiece={({ piece }) => canMove && piece[0] === chess.turn()}
      onPieceDragBegin={(_, sq) => setSel(sq)}
      onPieceDragEnd={() => setSel(null)}
      onPieceDrop={(from, to) => { setSel(null); return onMove(from, to) }}
      onPromotionPieceSelect={(piece, from, to) => {
        if (!piece) return false
        setSel(null)
        return onMove(from, to, piece[1].toLowerCase())
      }}
      onSquareClick={onSquareClick}
      customSquareStyles={styles}
      customLightSquareStyle={{ backgroundColor: theme.light }}
      customDarkSquareStyle={{ backgroundColor: theme.dark }}
      animationDuration={150}
    />
  )
}
