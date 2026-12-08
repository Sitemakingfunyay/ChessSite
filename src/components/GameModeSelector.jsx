import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Sparkles, ChevronRight, Users, Globe, Shield, Award, Sword, Bot } from "lucide-react"

const gameModes = [
  {
    path: "/easy-bot",
    title: "Play an Easy Bot",
    description: "Start a quick one-player chess game against a relaxed beginner-level bot.",
    icon: <Bot size={28} className="text-yellow-400" />,
    color: "green",
  },
  {
    path: "/global-multiplayer",
    title: "Global Multiplayer",
    description: "Challenge players from around the world in real-time matches",
    icon: <Globe size={28} className="text-yellow-400" />,
    color: "blue",
  },
  {
    path: "/random-play",
    title: "Random Play",
    description: "Quick casual games with random moves for fun practice.",
    icon: <Sword size={28} className="text-yellow-400" />,
    color: "indigo",
  },
  {
    path: "/against-stockfish",
    title: "AI Opponents",
    description: "Test your skills against Stockfish and choose a challenge level.",
    icon: <Shield size={28} className="text-yellow-400" />,
    color: "red",
  },
  {
    path: "/puzzle",
    title: "Tactical Puzzles",
    description: "Improve your chess vision with challenging puzzles for all skill levels.",
    icon: <Award size={28} className="text-yellow-400" />,
    color: "yellow",
  },
  {
    path: "/local-multiplayer",
    title: "Local Multiplayer",
    description: "Play face-to-face with a friend on the same device.",
    icon: <Users size={28} className="text-yellow-400" />,
    color: "green",
  },
]

const colorClasses = {
  blue: "border-blue-700 from-blue-800 to-blue-900",
  indigo: "border-indigo-700 from-indigo-800 to-indigo-900",
  red: "border-red-700 from-red-800 to-red-900",
  yellow: "border-yellow-700 from-yellow-800 to-yellow-900",
  green: "border-green-700 from-green-800 to-green-900",
}

export default function GameModeSelector() {
  const navigate = useNavigate()
  const [selectedMode, setSelectedMode] = useState(null)
  const [hoveredMode, setHoveredMode] = useState(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = "Chess Master Game Modes | Choose Your Chess Experience"
  }, [])

  const handleModeSelect = (path, index) => {
    setSelectedMode(index)
    setTimeout(() => navigate(path), 200)
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-gray-950 font-mono pt-16">
      <header className="w-full border-b-4 border-yellow-500 bg-gradient-to-r from-indigo-900 via-blue-800 to-indigo-900 py-6 text-center">
        <h1 className="text-4xl font-bold text-yellow-400 md:text-5xl">CHESS MASTER</h1>
        <div className="mx-auto my-4 h-1 w-32 bg-yellow-500" />
        <p className="text-lg text-blue-100">Choose Your Chess Experience</p>
      </header>

      <main className="px-4 py-12">
        <div className="mx-auto max-w-6xl">
          <section className="mb-8 rounded-lg border-2 border-blue-700 bg-gray-900 p-6 shadow-lg">
            <div className="-mx-6 -mt-6 mb-6 border-b-2 border-yellow-500 bg-blue-800 px-4 py-3">
              <h2 className="text-2xl font-bold uppercase text-yellow-400">Select Game Mode</h2>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {gameModes.map((mode, index) => {
                const colors = colorClasses[mode.color] || colorClasses.blue
                return (
                  <button
                    type="button"
                    key={mode.path}
                    onClick={() => handleModeSelect(mode.path, index)}
                    onMouseEnter={() => setHoveredMode(index)}
                    onMouseLeave={() => setHoveredMode(null)}
                    className={`relative overflow-hidden rounded-lg border-2 bg-gradient-to-b text-left shadow-lg transition hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-yellow-400 ${colors} ${selectedMode === index ? "ring-2 ring-yellow-400" : ""}`}
                    aria-label={`Select ${mode.title} game mode`}
                  >
                    <div className="flex items-center border-b border-white/10 bg-black/10 px-4 py-3">
                      <div className="mr-3 rounded-full border-2 border-yellow-500 bg-gray-900 p-2">{mode.icon}</div>
                      <h3 className="text-xl font-bold text-yellow-400">{mode.title}</h3>
                    </div>
                    <div className="p-4">
                      <p className="mb-5 min-h-12 text-blue-100">{mode.description}</p>
                      <span className="inline-flex items-center rounded-lg border-2 border-yellow-700 bg-gradient-to-r from-yellow-500 to-yellow-600 px-6 py-2 font-bold text-blue-900">
                        PLAY NOW <ChevronRight className="ml-1 h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>
                    {hoveredMode === index && <Sparkles className="absolute right-3 top-3 h-4 w-4 text-yellow-300" aria-hidden="true" />}
                  </button>
                )
              })}
            </div>
          </section>

          <div className="mb-8 flex justify-center gap-6" aria-hidden="true">
            {["♟", "♞", "♝", "♜", "♛", "♚"].map((piece) => <span key={piece} className="text-4xl text-white">{piece}</span>)}
          </div>
          <div className="text-center">
            <button
              type="button"
              onClick={() => navigate("/profile")}
              className="rounded-lg border-2 border-blue-700 bg-gradient-to-b from-gray-700 to-gray-800 px-8 py-4 text-lg font-bold uppercase text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            >
              ← Back to profile
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
