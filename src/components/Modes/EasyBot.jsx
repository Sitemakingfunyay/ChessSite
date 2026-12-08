import { useEffect, useRef, useState } from "react"
import { Chess } from "chess.js"
import Chessboard from "react-chessboard"
import { RotateCcw, Bot, ArrowLeft } from "lucide-react"
import { Link } from "react-router-dom"

function getGameStatus(game) {
  if (game.isCheckmate()) {
    return game.turn() === "w" ? "Checkmate — the bot wins." : "Checkmate — you win!"
  }
  if (game.isStalemate()) return "Draw by stalemate."
  if (game.isThreefoldRepetition()) return "Draw by repetition."
  if (game.isInsufficientMaterial()) return "Draw — insufficient material."
  if (game.isDraw()) return "The game is a draw."
  return game.inCheck() ? "Check! Your move." : "Your move."
}

export default function EasyBot() {
  const gameRef = useRef(new Chess())
  const botTimerRef = useRef(null)
  const [position, setPosition] = useState(gameRef.current.fen())
  const [status, setStatus] = useState("Your move — you play White.")
  const [botThinking, setBotThinking] = useState(false)
  const [gameOver, setGameOver] = useState(false)
  const [moveCount, setMoveCount] = useState(0)

  useEffect(() => () => clearTimeout(botTimerRef.current), [])

  const finishOrSetStatus = (game) => {
    setPosition(game.fen())
    if (game.isGameOver()) {
      setStatus(getGameStatus(game))
      setGameOver(true)
      setBotThinking(false)
      return true
    }
    setStatus(game.inCheck() ? "Check! Your move." : "Your move.")
    return false
  }

  const handlePieceDrop = (sourceSquare, targetSquare) => {
    const game = gameRef.current
    if (gameOver || botThinking || game.turn() !== "w") return false

    let move
    try {
      move = game.move({ from: sourceSquare, to: targetSquare, promotion: "q" })
    } catch {
      return false
    }
    if (!move) return false

    setMoveCount((count) => count + 1)
    setPosition(game.fen())
    if (game.isGameOver()) {
      finishOrSetStatus(game)
      return true
    }

    setBotThinking(true)
    setStatus("Easy Bot is thinking…")
    botTimerRef.current = setTimeout(() => {
      const legalMoves = game.moves({ verbose: true })
      if (legalMoves.length === 0) {
        finishOrSetStatus(game)
        return
      }

      // Easy mode intentionally chooses a random legal move rather than playing engine-perfect chess.
      const botMove = legalMoves[Math.floor(Math.random() * legalMoves.length)]
      game.move({ from: botMove.from, to: botMove.to, promotion: "q" })
      setMoveCount((count) => count + 1)
      if (!finishOrSetStatus(game)) {
        setStatus(game.inCheck() ? "The bot checked you — your move." : "Your move.")
      }
      setBotThinking(false)
    }, 500)

    return true
  }

  const restartGame = () => {
    clearTimeout(botTimerRef.current)
    gameRef.current.reset()
    setPosition(gameRef.current.fen())
    setStatus("Your move — you play White.")
    setBotThinking(false)
    setGameOver(false)
    setMoveCount(0)
  }

  return (
    <main className="min-h-screen bg-gray-950 text-blue-100 px-4 py-10 mt-16">
      <div className="max-w-5xl mx-auto">
        <Link to="/modeselector" className="inline-flex items-center gap-2 text-blue-300 hover:text-yellow-400 mb-6">
          <ArrowLeft size={18} /> Game modes
        </Link>
        <header className="text-center mb-8">
          <div className="inline-flex items-center gap-3 text-yellow-400">
            <Bot size={32} />
            <h1 className="text-3xl sm:text-4xl font-bold">Play an Easy Bot</h1>
          </div>
          <p className="mt-3 text-blue-200">A relaxed one-player game against a simple computer opponent.</p>
        </header>

        <section className="max-w-2xl mx-auto bg-gray-900 border-2 border-blue-700 rounded-xl p-4 sm:p-6 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <p className="text-sm text-blue-300">Opponent</p>
              <p className="font-bold text-white">Easy Bot · You play White</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-blue-300">Moves</p>
              <p className="font-bold text-white">{moveCount}</p>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[560px]">
            <Chessboard
              position={position}
              onPieceDrop={handlePieceDrop}
              boardOrientation="white"
              arePiecesDraggable={!botThinking && !gameOver}
            />
          </div>

          <p className="mt-5 text-center font-semibold text-yellow-300" role="status" aria-live="polite">
            {status}
          </p>
          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={restartGame}
              className="inline-flex items-center gap-2 rounded-lg bg-yellow-500 px-5 py-3 font-bold text-blue-950 hover:bg-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-300"
            >
              <RotateCcw size={18} /> New game
            </button>
          </div>
          <p className="mt-4 text-center text-xs text-gray-400">Easy Bot uses random legal moves, so it may make mistakes.</p>
        </section>
      </div>
    </main>
  )
}
