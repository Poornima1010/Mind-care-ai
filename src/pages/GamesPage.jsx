import NavigationButtons from "../components/NavigationButtons";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function GamesPage() {
  const navigate = useNavigate();

  const pageQuote = "Play, relax, and let your mind breathe";

  const games = [
    {
      name: "Breathing Bubble Game",
      path: "/games/breathing",
      color: "from-blue-200/70 to-blue-100/40 text-blue-900",
      quote: "Breathe in calm, breathe out stress",
    },
    {
      name: "Pop the Stress Ball",
      path: "/games/stress-ball",
      color: "from-pink-200/70 to-pink-100/40 text-pink-900",
      quote: "Every pop releases a little tension",
    },
    {
      name: "Bubble Wrap Pop Game",
      path: "/games/bubble-wrap",
      color: "from-yellow-200/70 to-yellow-100/40 text-yellow-900",
      quote: "Satisfying pops for instant relief",
    },
    {
      name: "Zen Color Tap Game",
      path: "/games/zen-color-tap",
      color: "from-purple-200/70 to-purple-100/40 text-purple-900",
      quote: "Tap colors, find your calm",
    },
    {
      name: "Zen Garden / Sand Rake",
      path: "/games/zen-garden",
      color: "from-green-200/70 to-green-100/40 text-green-900",
      quote: "Create peace one line at a time",
    },
    {
      name: "Cube Games",
      path: "/games/cube",
      color: "from-slate-300/60 to-slate-100/40 text-slate-900",
      quote: "Solve, relax, repeat",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-purple-100 px-4 sm:px-6 md:px-12 py-8 md:py-12">

      {/* TITLE */}
      <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-center mb-6 md:mb-8 text-slate-800 tracking-tight">
        Relaxation Games
      </h2>

      {/* QUOTE */}
      <div className="max-w-2xl mx-auto mb-10 md:mb-14">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white/70 backdrop-blur-2xl border border-white/50 shadow-xl rounded-3xl p-5 sm:p-6 text-center text-slate-700 italic text-sm sm:text-base"
        >
          “{pageQuote}”
        </motion.div>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6 md:gap-8 max-w-6xl mx-auto">

        {games.map((game) => (
          <motion.div
            key={game.name}
            whileHover={{ y: -10, scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 180, damping: 12 }}
            onClick={() => navigate(game.path)}
            className={`group rounded-3xl p-5 sm:p-6 cursor-pointer shadow-lg border border-white/40 backdrop-blur-xl bg-gradient-to-br ${game.color} hover:shadow-2xl transition-all duration-300`}
          >

            <h3 className="text-base sm:text-lg md:text-xl font-semibold text-center transition-transform duration-300 group-hover:scale-105">
              {game.name}
            </h3>

            <p className="text-xs sm:text-sm mt-4 opacity-80 italic text-center leading-relaxed">
              “{game.quote}”
            </p>

            {/* MICRO INTERACTION */}
            <div className="mt-5 mx-auto h-[2px] w-0 group-hover:w-16 bg-current transition-all duration-300 rounded-full"></div>

          </motion.div>
        ))}

      </div>

      {/* NAVIGATION */}
      <div className="mt-14 md:mt-16 flex justify-center">
        <NavigationButtons />
      </div>

    </div>
  );
}