import NavigationButtons from "../components/NavigationButtons";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function ActivitiesPage() {
  const navigate = useNavigate();

  const quotes = [
    "Take a deep breath. It’s just a bad moment, not a bad life.",
    "Healing begins when you choose to pause.",
    "Your mind deserves the same care as your body.",
    "Small steps every day lead to big healing.",
    "Peace starts with one mindful breath.",
    "You are doing better than you think."
  ];

  const [quote, setQuote] = useState(quotes[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      const random = quotes[Math.floor(Math.random() * quotes.length)];
      setQuote(random);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const items = [
    {
      name: "Whiteboard Activities",
      path: "/whiteboard",
      color: "from-blue-200/60 to-blue-100/40 text-blue-800",
      desc: "Express your thoughts freely"
    },
    {
      name: "Breathing Exercise",
      path: "/breathing",
      color: "from-green-200/60 to-green-100/40 text-green-800",
      desc: "Inhale calm, exhale stress"
    },
    {
      name: "Short Meditation",
      path: "/meditation",
      color: "from-purple-200/60 to-purple-100/40 text-purple-800",
      desc: "Find peace within yourself"
    },
    {
      name: "Gratitude Activities",
      path: "/gratitude",
      color: "from-pink-200/60 to-pink-100/40 text-pink-800",
      desc: "Gratitude changes everything"
    },
    {
      name: "Sleep",
      path: "/sleep",
      color: "from-indigo-200/60 to-indigo-100/40 text-indigo-800",
      desc: "Rest is healing for mind & body"
    },
    {
      name: "Pomodoro Timer",
      path: "/pomodoro",
      color: "from-orange-200/60 to-orange-100/40 text-orange-800",
      desc: "Focus deeply, rest wisely"
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-purple-100 px-6 md:px-12 py-10">

      {/* TITLE */}
      <h2 className="text-3xl md:text-5xl font-extrabold text-center mb-8 text-slate-800 tracking-tight">
        Wellness Activities
      </h2>

      {/* QUOTE BOX */}
      <div className="max-w-3xl mx-auto mb-12">
        <motion.div
          key={quote}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white/70 backdrop-blur-xl border border-white/50 shadow-lg rounded-3xl p-6 text-center text-slate-700 italic text-sm md:text-base"
        >
          “{quote}”
        </motion.div>
      </div>

      {/* GRID */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">

        {items.map((item) => (
          <motion.div
            key={item.name}
            whileHover={{ y: -10, scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 200 }}
            onClick={() => navigate(item.path)}
            className={`group rounded-3xl p-6 cursor-pointer shadow-lg border border-white/40 backdrop-blur-xl bg-gradient-to-br ${item.color} hover:shadow-2xl`}
          >

            <h3 className="text-lg md:text-xl font-semibold group-hover:scale-105 transition">
              {item.name}
            </h3>

            <p className="text-sm mt-3 opacity-80 italic leading-relaxed">
              “{item.desc}”
            </p>

            {/* subtle hover indicator */}
            <div className="mt-4 h-1 w-0 group-hover:w-12 bg-current transition-all duration-300 rounded-full"></div>

          </motion.div>
        ))}

      </div>

      {/* NAVIGATION */}
      <div className="mt-16 flex justify-center">
        <NavigationButtons />
      </div>

    </div>
  );
}