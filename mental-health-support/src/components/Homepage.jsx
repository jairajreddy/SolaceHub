import { useState, useEffect } from "react";
import { FaBrain, FaArrowUp } from "react-icons/fa";
import { useNavigate } from "react-router-dom";



const HomePage = () => {
    const navigate = useNavigate();
    const [showArrow, setShowArrow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowArrow(true);
      } else {
        setShowArrow(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  return (
    <div id="home" className="grid-bg">

      {/* ================= HERO SECTION ================= */}
      <section className="min-h-screen flex items-center px-8 md:px-20 pt-32 relative overflow-hidden">

        {/* Background Glow */}
        <div className="absolute w-[900px] h-[900px] bg-emerald-500/25 rounded-full blur-[200px] right-[-300px] top-[-200px]"></div>

        <div className="grid md:grid-cols-2 gap-12 items-center w-full">

          {/* ================= LEFT SIDE ================= */}
          <div className="space-y-8">

            {/* Animated Title */}
            <h2 className="text-5xl md:text-6xl font-semibold animate-slideLeft">
              Welcome to
            </h2>

            <h1 className="text-6xl md:text-7xl font-extrabold bg-gradient-to-r from-emerald-300 to-emerald-500 text-transparent bg-clip-text animate-slideLeft">
              SolaceHub
            </h1>

            <p className="text-gray-200 text-lg max-w-xl leading-relaxed animate-slideLeft delay-200">
              SolaceHub is a mental health and psychology club dedicated to
              emotional awareness, resilience, and personal transformation.
            </p>

            <p className="text-gray-300 text-base max-w-xl leading-relaxed animate-slideLeft delay-300">
              We believe that understanding your thoughts and emotions is the
              foundation of growth. Our mission is to create a supportive
              community where individuals feel heard, empowered, and inspired.
            </p>
 <button
  onClick={() => navigate("/contact")}
  className="px-8 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 transition shadow-lg shadow-emerald-500/50 animate-slideLeft delay-500"
>
  Contact us
</button>


          </div>

          {/* ================= RIGHT SIDE ================= */}
          <div className="relative flex justify-center items-center isolate">

            {/* Glow Background */}
            <div className="absolute w-[700px] h-[700px] bg-emerald-400/20 rounded-full blur-[200px] z-0"></div>

            {/* Outer Ring */}
            <div className="absolute w-[460px] h-[460px] rounded-full border-4 border-emerald-300 shadow-[0_0_70px_#34d399] z-10"></div>

            {/* Dotted Orbit */}
            <div className="absolute w-[400px] h-[400px] rounded-full border border-dashed border-emerald-300/70 animate-spinOrbit z-20"></div>

            {/* Orbit Dot 1 */}
            <div className="absolute w-[400px] h-[400px] animate-spinOrbit z-30">
              <div
                className="absolute w-3 h-3 bg-emerald-300 rounded-full shadow-[0_0_20px_#34d399]"
                style={{ top: "-6px", left: "50%", transform: "translateX(-50%)" }}
              />
            </div>

            {/* Orbit Dot 2 */}
            <div className="absolute w-[400px] h-[400px] animate-spinOrbitReverse z-30">
              <div
                className="absolute w-3 h-3 bg-emerald-400 rounded-full shadow-[0_0_20px_#10b981]"
                style={{ bottom: "-6px", left: "50%", transform: "translateX(-50%)" }}
              />
            </div>

            {/* Brain Core */}
            <div className="relative z-40 w-[250px] h-[250px] bg-white rounded-full flex items-center justify-center shadow-[0_0_80px_#10b981] animate-floatBrain">
              <FaBrain className="text-[130px] text-emerald-600 drop-shadow-[0_0_20px_#10b981]" />
            </div>

          </div>

        </div>
      </section>

      {/* ================= IMPORTANCE SECTION ================= */}
      <section className="py-28 px-8 md:px-20 text-center">

        <h2 className="text-4xl md:text-5xl font-bold text-emerald-400 mb-16">
          Why Mental Health Matters
        </h2>

        <div className="grid md:grid-cols-3 gap-12 text-gray-200 max-w-6xl mx-auto">

          <div className="p-6 bg-white/5 backdrop-blur-md rounded-xl border border-emerald-500/20 hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-4">🧠 Emotional Intelligence</h3>
            <p>
              Understanding emotions improves relationships,
              decision-making, and overall life satisfaction.
            </p>
          </div>

          <div className="p-6 bg-white/5 backdrop-blur-md rounded-xl border border-emerald-500/20 hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-4">💚 Resilience</h3>
            <p>
              Building mental strength helps manage stress,
              anxiety, and real-world challenges effectively.
            </p>
          </div>

          <div className="p-6 bg-white/5 backdrop-blur-md rounded-xl border border-emerald-500/20 hover:scale-105 transition">
            <h3 className="text-xl font-semibold mb-4">🌱 Personal Growth</h3>
            <p>
              Psychology empowers individuals to grow beyond limitations
              and develop self-awareness.
            </p>
          </div>

        </div>
      </section>

      {/* ================= QUOTE SECTION ================= */}
      <section className="py-32 text-center">

        <div className="max-w-4xl mx-auto">

          <div className="text-7xl text-emerald-500 mb-6">“</div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-200 leading-relaxed">
            Mental health is not about weakness — it is about
            understanding yourself deeply and building the strength
            to grow beyond limits.
          </h2>

          <p className="mt-8 text-emerald-400">
            — The SolaceHub Mission
          </p>

        </div>

        {/* ================= WHAT WE OFFER ================= */}
<section className="py-32 px-6 md:px-20 text-center">

  <h2 className="text-4xl md:text-5xl font-bold text-emerald-400 mb-16">
    What We Offer
  </h2>

  <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">

    {/* Chat Bot */}
    <div className="bg-white/5 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-8 hover:-translate-y-3 transition duration-500 shadow-lg">
      <h3 className="text-xl font-semibold text-emerald-300 mb-4">
        AI Guided Chat Bot
      </h3>
      <p className="text-gray-300 mb-6">
        Talk anonymously and receive guided responses for emotional clarity.
      </p>
      <button
        onClick={() => navigate("/chat")}
        className="px-6 py-2 bg-emerald-500 rounded-full hover:bg-emerald-400 transition"
      >
        Open Chat
      </button>
    </div>

    {/* 3 Free Sessions */}
    <div className="bg-white/5 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-8 hover:-translate-y-3 transition duration-500 shadow-lg">
      <h3 className="text-xl font-semibold text-emerald-300 mb-4">
        3 Free Specialist Sessions
      </h3>
      <p className="text-gray-300 mb-6">
        Interact with experienced mental wellness specialists.
      </p>
      <button
        onClick={() => navigate("/chat")}
        className="px-6 py-2 bg-emerald-500 rounded-full hover:bg-emerald-400 transition"
      >
        Start Session
      </button>
    </div>

    {/* Self Care Tools */}
    <div className="bg-white/5 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-8 hover:-translate-y-3 transition duration-500 shadow-lg">
      <h3 className="text-xl font-semibold text-emerald-300 mb-4">
        Self Care Tools
      </h3>
      <p className="text-gray-300 mb-6">
        Affirmations, breathing exercises, and meditation techniques.
      </p>
      <button
        onClick={() => navigate("/selfcare")}
        className="px-6 py-2 bg-emerald-500 rounded-full hover:bg-emerald-400 transition"
      >
        Explore Tools
      </button>
    </div>

    {/* Community Chat */}
    <div className="bg-white/5 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-8 hover:-translate-y-3 transition duration-500 shadow-lg">
      <h3 className="text-xl font-semibold text-emerald-300 mb-4">
        Community Chat
      </h3>
      <p className="text-gray-300 mb-6">
        Connect with others and share experiences in a safe space.
      </p>
      <button
        onClick={() => navigate("/community")}
        className="px-6 py-2 bg-emerald-500 rounded-full hover:bg-emerald-400 transition"
      >
        Join Community
      </button>
    </div>

    {/* Articles */}
    <div className="bg-white/5 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-8 hover:-translate-y-3 transition duration-500 shadow-lg">
      <h3 className="text-xl font-semibold text-emerald-300 mb-4">
        Psychology Articles
      </h3>
      <p className="text-gray-300 mb-6">
        Read expert-written articles on emotional well-being and growth.
      </p>
      <button
        onClick={() => navigate("/articles")}
        className="px-6 py-2 bg-emerald-500 rounded-full hover:bg-emerald-400 transition"
      >
        View Articles
      </button>
    </div>

    {/* Premium Care */}
    <div className="bg-emerald-500/10 backdrop-blur-xl border border-emerald-400 rounded-2xl p-8 hover:-translate-y-3 transition duration-500 shadow-xl shadow-emerald-500/30">
      <h3 className="text-xl font-semibold text-emerald-200 mb-4">
        Premium Care
      </h3>
      <p className="text-gray-100 mb-6">
        Unlock direct expert consultations, unlimited sessions,
        and exclusive mental health resources.
      </p>
      <button
        onClick={() => navigate("/premium")}
        className="px-6 py-2 bg-emerald-500 rounded-full hover:bg-emerald-400 transition"
      >
        Learn More
      </button>
    </div>

    {/* ================= FLOATING SCROLL TO TOP ================= */}
{showArrow && (
  <button
    onClick={() =>
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
    className="
      fixed bottom-8 right-8
      w-14 h-14
      rounded-full
      bg-emerald-500
      text-white
      flex items-center justify-center
      shadow-2xl shadow-emerald-500/50
      hover:scale-110
      transition-all duration-300
      animate-bounce
      z-50
    "
  >
    <FaArrowUp />
  </button>
)}

    

  </div>

</section>


      </section>

    </div>
  );
};

export default HomePage;
