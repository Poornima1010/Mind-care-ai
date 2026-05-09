import NavigationButtons from "../components/NavigationButtons";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function RelaxingPage() {
  const navigate = useNavigate();

  const items = [
    {
      name: "Calm Music",
      path: "/calm-music",
      color: "from-blue-200/70 to-blue-100/40 text-blue-900",
      quote: "Let the music calm your mind",
    },
    {
      name: "AI Videos",
      path: "/ai-videos",
      color: "from-purple-200/70 to-purple-100/40 text-purple-900",
      quote: "Watch peace flow through visuals",
    },
    {
      name: "AI Motivation",
      path: "/ai-motivation",
      color: "from-green-200/70 to-green-100/40 text-green-900",
      quote: "Small motivation, big mindset shift",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-purple-100 px-4 sm:px-6 md:px-12 py-8 md:py-12">

      {/* TOP QUOTE */}
      <div className="max-w-2xl mx-auto mb-8 md:mb-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white/70 backdrop-blur-2xl border border-white/50 shadow-xl rounded-3xl px-5 py-4 text-center text-slate-700 italic text-sm sm:text-base"
        >
          “Relax, refresh, and recharge your mind”
        </motion.div>
      </div>

      {/* TITLE */}
      <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-center mb-3 text-slate-800 tracking-tight">
        Relaxing Zone
      </h2>

      <p className="text-center text-slate-500 mb-10 text-sm sm:text-base">
        Choose what helps you feel calm and peaceful
      </p>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6 md:gap-8 max-w-5xl mx-auto">

        {items.map((item) => (
          <motion.div
            key={item.name}
            whileHover={{ y: -10, scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 180, damping: 12 }}
            onClick={() => navigate(item.path)}
            className={`group rounded-3xl p-5 sm:p-6 cursor-pointer shadow-lg border border-white/40 backdrop-blur-xl bg-gradient-to-br ${item.color} hover:shadow-2xl transition-all duration-300`}
          >

            {/* TITLE */}
            <h3 className="text-base sm:text-lg md:text-xl font-semibold transition-transform duration-300 group-hover:scale-105">
              {item.name}
            </h3>

            {/* QUOTE */}
            <p className="text-xs sm:text-sm mt-3 italic opacity-80 leading-relaxed">
              “{item.quote}”
            </p>

            {/* MICRO INTERACTION */}
            <div className="mt-5 h-[2px] w-0 group-hover:w-14 bg-current transition-all duration-300 rounded-full"></div>

            <p className="text-[11px] mt-4 opacity-60">
              Tap to explore →
            </p>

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