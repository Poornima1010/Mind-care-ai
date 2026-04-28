import React, { useEffect, useState } from "react"; // ✅ FIXED
import { motion } from "framer-motion";
import { Link, useNavigate, useLocation } from "react-router-dom";
import AboutMindCare from "../components/AboutMindCare";
import Footer from "../components/Footer";

/* IMAGES */
import heroBg from "../assets/nature-bg.jpg"; 
import activitiesImg from "../assets/activities.jpg";
import gamesImg from "../assets/games.avif";
import relaxingImg from "../assets/relaxing.jpg";
import chatImg from "../assets/chat.jpg";
import resourcesImg from "../assets/resources.jpeg";
import songsImg from "../assets/songs.jpg";

const HomePage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.replace("#", ""));
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }
    }
  }, [location]);

  return (
    <div className="bg-white min-h-screen font-sans text-slate-800 flex flex-col justify-between">

      <div>

        {/* HERO */}
        <section
          className="relative pt-32 pb-24 px-6 text-white"
          style={{
            backgroundImage: `url(${heroBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>

          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">

            <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }}>
              <span className="text-blue-300 font-semibold uppercase text-sm">
                Next-Gen Wellness
              </span>

              <h1 className="text-6xl md:text-7xl font-bold mt-4 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                MindCare AI
              </h1>

              <p className="text-lg text-gray-200 mt-6 mb-10">
                Stop managing stress. Start mastering it with AI-powered wellness.
              </p>

              <div className="flex gap-4">
                <Link to="/login">
                  <button className="bg-blue-500 px-8 py-4 rounded-xl hover:bg-blue-600 shadow-md">
                    Get Started
                  </button>
                </Link>

                <Link to="/assessment">
                  <button className="border border-gray-300 px-8 py-4 rounded-xl hover:bg-white hover:text-black transition">
                    Start Assessment
                  </button>
                </Link>
              </div>
            </motion.div>

            <motion.img
              src="https://psychcounsellingclinic.com/wp-content/uploads/2024/06/what-is-individual-therapy-768x513.jpg"
              className="rounded-3xl shadow-md"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            />
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="py-24 px-6 bg-gradient-to-b from-white to-blue-50">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-3xl font-semibold mb-6">
              EXPERIENCE A CALMER YOU
            </h2>

            <p className="text-gray-500 max-w-2xl mx-auto mb-12">
              Discover a personalized journey designed to reduce stress and improve wellbeing.
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              <ExperienceCard title="Personalized Relaxation" emoji="🌊" />
              <ExperienceCard title="Mindful Activities" emoji="🧘" />
              <ExperienceCard title="Emotional Support AI" emoji="🤖" />
            </div>
          </div>
        </section>

        {/* THERAPY */}
      <section className="py-24 px-6 bg-gradient-to-b from-gray-50 to-white">
  <div className="max-w-6xl mx-auto">

    <h2 className="text-4xl font-semibold text-center mb-4 text-slate-800">
      Our Therapy Services
    </h2>

    <p className="text-gray-500 text-center max-w-2xl mx-auto mb-14">
      Scientifically designed therapy methods that help improve emotional balance, reduce stress, and support mental wellbeing.
    </p>

    <div className="grid md:grid-cols-3 gap-8">

      <TherapyCard
        title="Family Therapy"
        desc="Improves communication, resolves conflicts, and strengthens emotional relationships within families."
      />

      <TherapyCard
        title="Nature Therapy"
        desc="Reduces stress and anxiety by reconnecting the mind with natural environments."
      />

      <TherapyCard
        title="Cognitive Behavioral Therapy (CBT)"
        desc="Helps identify and change negative thoughts into healthier thinking patterns."
      />

      <TherapyCard
        title="Movement Therapy"
        desc="Uses body movement to release emotional tension and improve mental clarity."
      />

      <TherapyCard
        title="Aromatherapy"
        desc="Uses natural scents to calm the mind, reduce anxiety, and improve sleep quality."
      />

      <TherapyCard
        title="Drama Therapy"
        desc="Uses role-play and storytelling to express emotions and support psychological healing."
      />

    </div>

  </div>
</section>

        {/* VIDEO SECTION */}
        <section className="py-24 px-6 bg-gradient-to-b from-blue-50 to-white">
          <div className="max-w-7xl mx-auto text-center">

            <h3 className="text-3xl font-semibold mb-12">
              CALM | RELAX | LISTEN
            </h3>

            <VideoCarousel />

          </div>
        </section>

        {/* FEATURES (✅ ADDED ID FOR EXPLORE) */}
        <section id="explore" className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="bg-blue-50 rounded-3xl p-12">
              <h3 className="text-3xl font-semibold text-center mb-12">
                EXPLORE FEATURES
              </h3>

              <div className="grid md:grid-cols-3 gap-8">
                <FeatureBox title="ACTIVITIES" path="/activities" img={activitiesImg} />
                <FeatureBox title="GAMES" path="/games" img={gamesImg} />
                <FeatureBox title="RELAXING" path="/relaxing" img={relaxingImg} />
                <FeatureBox title="AI CHAT" path="/chat" img={chatImg} />
                <FeatureBox title="RESOURCES" path="/resources" img={resourcesImg} />
                <FeatureBox title="SONGS" path="/songs" img={songsImg} />
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT (✅ ADDED ID FOR ABOUT) */}
{/* ABOUT (✅ ADDED ID FOR ABOUT) */}
<section id="about" className="py-24 px-6 bg-white">
  <div className="max-w-7xl mx-auto text-center">

    <h2 className="text-4xl font-bold mb-10 text-slate-800">
      ABOUT US
    </h2>

    <div className="rounded-3xl p-10 border border-gray-200 bg-white shadow-lg">
      <AboutMindCare />
    </div>

  </div>
</section>

      </div>

      <Footer />
    </div>
  );
};

/* 🔥 VIDEO CAROUSEL */
const VideoCarousel = () => {
  const videos = [
    { title: "Relaxation", desc: "Let go of stress and feel calm.", id: "lFcSrYw-ARY" },
    { title: "Stress Relief", desc: "Reduce anxiety and refresh mind.", id: "2OEL4P1Rz04" },
    { title: "Meditation", desc: "Deep focus and inner peace.", id: "1ZYbU82GVz4" },
    { title: "Deep Sleep Music", desc: "Helps you fall into deep sleep.", id: "DWcJFNfaw9c" },
    { title: "Ocean Waves Relaxation", desc: "Calm sea sounds for peace.", id: "eKFTSSKCzWA" },
  ];

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  const getIndex = (i) => (i + videos.length) % videos.length;

  const prev = videos[getIndex(index - 1)];
  const current = videos[index];
  const next = videos[getIndex(index + 1)];

  return (
    <div className="flex flex-col items-center">

      <div className="flex items-center gap-6">

        <img
          src={`https://img.youtube.com/vi/${prev.id}/hqdefault.jpg`}
          onClick={() => { setIndex(getIndex(index - 1)); setPlaying(false); }}
          className="w-44 h-28 rounded-xl opacity-50 scale-90 blur-[1px] cursor-pointer hover:opacity-100 hover:scale-100 transition"
        />

        <div className="rounded-3xl overflow-hidden shadow-2xl">
          {!playing ? (
            <div onClick={() => setPlaying(true)} className="relative cursor-pointer group">
              <img
                src={`https://img.youtube.com/vi/${current.id}/hqdefault.jpg`}
                className="w-[650px] h-[380px] object-cover"
              />
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <div className="text-white text-4xl">▶</div>
              </div>
            </div>
          ) : (
            <iframe
              className="w-[650px] h-[380px]"
              src={`https://www.youtube.com/embed/${current.id}?autoplay=1&loop=1&playlist=${current.id}&modestbranding=1&rel=0`}
              allow="autoplay"
              allowFullScreen
            />
          )}
        </div>

        <img
          src={`https://img.youtube.com/vi/${next.id}/hqdefault.jpg`}
          onClick={() => { setIndex(getIndex(index + 1)); setPlaying(false); }}
          className="w-44 h-28 rounded-xl opacity-50 scale-90 blur-[1px] cursor-pointer hover:opacity-100 hover:scale-100 transition"
        />
      </div>

      <div className="mt-6 text-center">
        <h4 className="text-2xl font-semibold">{current.title}</h4>
        <p className="text-gray-500">{current.desc}</p>
      </div>

      <div className="flex justify-center mt-4 gap-2">
        {videos.map((_, i) => (
          <div
            key={i}
            onClick={() => { setIndex(i); setPlaying(false); }}
            className={`h-2 w-2 rounded-full cursor-pointer ${
              i === index ? "bg-orange-500 w-6" : "bg-gray-300"
            }`}
          />
        ))}
      </div>

    </div>
  );
};

/* OTHER COMPONENTS */
const ExperienceCard = ({ title, emoji }) => (
  <motion.div whileHover={{ y: -6 }} className="bg-white p-8 rounded-2xl border shadow-sm">
    <div className="text-4xl mb-4">{emoji}</div>
    <h3 className="font-semibold">{title}</h3>
  </motion.div>
);

const TherapyCard = ({ title, desc }) => (
  <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-xl transition duration-300 hover:-translate-y-1">

    <h3 className="text-lg font-semibold text-slate-800 mb-3">
      {title}
    </h3>

    <p className="text-gray-500 text-sm leading-relaxed">
      {desc}
    </p>

    <div className="mt-4 h-1 w-12 bg-blue-500 rounded-full"></div>

  </div>
);

const FeatureBox = ({ title, path, img }) => (
  <Link to={path}>
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl overflow-hidden shadow flex flex-col h-full"
    >
      <div className="w-full aspect-[16/9] overflow-hidden">
        <img src={img} alt={title} className="w-full h-full object-cover" />
      </div>
      <div className="p-4 text-center font-medium flex-grow flex items-center justify-center">
        {title}
      </div>
    </motion.div>
  </Link>
);

export default HomePage;