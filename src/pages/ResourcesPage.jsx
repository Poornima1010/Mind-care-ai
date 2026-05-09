import NavigationButtons from "../components/NavigationButtons";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function ResourcesPage() {
  const navigate = useNavigate();

  const resources = [
    {
      name: "Mental Support",
      desc: "Learn and understand emotional well-being",
      path: "/mental-health",
      color: "from-blue-200/70 to-blue-100/40 text-blue-900",
    },
    {
      name: "Self Help Suggestions",
      desc: "Daily habits to improve your mental wellness",
      path: "/self-help",
      color: "from-green-200/70 to-green-100/40 text-green-900",
    },
    {
      name: "Counsellor Support",
      desc: "Connect with professionals for guidance",
      path: "/counsellor",
      color: "from-purple-200/70 to-purple-100/40 text-purple-900",
    },
    {
      name: "Helpline",
      desc: "Immediate support during difficult moments",
      path: "/sos",
      color: "from-red-200/70 to-red-100/40 text-red-900",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-purple-100 px-4 sm:px-6 md:px-12 py-8 md:py-12">

      {/* TITLE */}
      <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-center mb-4 text-slate-800 tracking-tight">
        Mental Health Resources
      </h2>

      <p className="text-center text-slate-500 mb-10 text-sm sm:text-base">
        You are not alone — support is always available
      </p>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 md:gap-8 max-w-5xl mx-auto">

        {resources.map((item) => (
          <motion.div
            key={item.name}
            whileHover={{ y: -10, scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 180, damping: 12 }}
            onClick={() => navigate(item.path)}
            className={`group rounded-3xl p-5 sm:p-6 cursor-pointer shadow-lg border border-white/40 backdrop-blur-xl bg-gradient-to-br ${item.color} hover:shadow-2xl transition-all duration-300`}
          >

            <h3 className="text-base sm:text-lg md:text-xl font-semibold transition-transform duration-300 group-hover:scale-105">
              {item.name}
            </h3>

            <p className="text-xs sm:text-sm mt-3 opacity-80 leading-relaxed">
              {item.desc}
            </p>

            {/* MICRO INTERACTION */}
            <div className="mt-5 h-[2px] w-0 group-hover:w-14 bg-current transition-all duration-300 rounded-full"></div>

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