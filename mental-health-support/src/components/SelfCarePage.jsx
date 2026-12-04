import { useState } from "react";

const SelfCarePage = () => {

  /* ================= MOOD TRACKER ================= */
  const [selectedMood, setSelectedMood] = useState(null);

  const moodMessages = {
    happy: "That's wonderful 💚 Keep spreading positive energy!",
    calm: "Peaceful minds build strong foundations 🌿",
    neutral: "It’s okay to feel steady and balanced 🌤",
    stressed: "Take a slow breath. You’re stronger than this moment 🌬",
    sad: "It’s okay to feel this way. You are not alone 💙"
  };

  /* ================= AFFIRMATIONS ================= */
  const affirmations = [
    "I am allowed to take space and rest.",
    "My feelings are valid and important.",
    "I am growing even on difficult days.",
    "I choose progress over perfection.",
    "I am stronger than my anxious thoughts.",
    "Healing is not linear, and that’s okay."
  ];

  const [affirmation, setAffirmation] = useState(affirmations[0]);

  const generateAffirmation = () => {
    const random = Math.floor(Math.random() * affirmations.length);
    setAffirmation(affirmations[random]);
  };

  /* ================= BREATHING ================= */
  const [breathText, setBreathText] = useState("Press Start");

  const startBreathing = () => {
    setBreathText("Inhale...");
    setTimeout(() => setBreathText("Hold..."), 5000);
    setTimeout(() => setBreathText("Exhale..."), 7000);
    setTimeout(() => setBreathText("Repeat"), 11000);
  };

  return (
    <div className="min-h-screen pt-32 px-6 md:px-16 grid-bg">
      <div className="max-w-6xl mx-auto space-y-24">

        {/* ================= HEADER ================= */}
        <div className="text-center space-y-6">
          <h1 className="text-5xl font-bold text-emerald-400">
            Self Care Tools
          </h1>
          <p className="text-gray-300 max-w-3xl mx-auto text-lg">
            Daily practices that help strengthen emotional balance,
            resilience, and inner clarity.
          </p>
        </div>

        {/* ================= MOOD TRACKER ================= */}
        <div className="bg-white/5 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-10 text-center shadow-lg">
          <h2 className="text-3xl font-semibold text-emerald-300 mb-6">
            How was your mood today?
          </h2>

          <div className="flex justify-center gap-6 text-4xl mb-6 cursor-pointer">
            <span onClick={() => setSelectedMood("happy")} className="hover:scale-125 transition">😊</span>
            <span onClick={() => setSelectedMood("calm")} className="hover:scale-125 transition">😌</span>
            <span onClick={() => setSelectedMood("neutral")} className="hover:scale-125 transition">😐</span>
            <span onClick={() => setSelectedMood("stressed")} className="hover:scale-125 transition">😣</span>
            <span onClick={() => setSelectedMood("sad")} className="hover:scale-125 transition">😢</span>
          </div>

          {selectedMood && (
            <p className="text-lg text-gray-200">
              {moodMessages[selectedMood]}
            </p>
          )}
        </div>

        {/* ================= AFFIRMATION ================= */}
        <div className="bg-white/5 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-10 text-center shadow-lg">
          <h2 className="text-3xl font-semibold text-emerald-300 mb-6">
            ✨ Daily Affirmation
          </h2>

          <p className="text-xl text-gray-200 mb-8">
            {affirmation}
          </p>

          <button
            onClick={generateAffirmation}
            className="px-8 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 transition shadow-lg shadow-emerald-500/40"
          >
            Generate New Affirmation
          </button>
        </div>

        {/* ================= BREATHING ================= */}
        <div className="bg-white/5 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-10 text-center shadow-lg">
          <h2 className="text-3xl font-semibold text-emerald-300 mb-6">
            🌬 Guided Breathing
          </h2>

          <p className="text-2xl text-gray-200 mb-8">
            {breathText}
          </p>

          <button
            onClick={startBreathing}
            className="px-8 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 transition shadow-lg shadow-emerald-500/40"
          >
            Start Breathing
          </button>
        </div>

        {/* ================= MEDITATION TECHNIQUES ================= */}
        <div className="grid md:grid-cols-2 gap-10">

          <div className="bg-white/5 p-8 rounded-xl border border-emerald-500/20">
            <h3 className="text-xl font-semibold text-emerald-300 mb-4">
              🧘 5-Minute Mindfulness
            </h3>
            <p className="text-gray-300">
              Sit comfortably, focus on your breathing, and observe your
              thoughts without judging them.
            </p>
          </div>

          <div className="bg-white/5 p-8 rounded-xl border border-emerald-500/20">
            <h3 className="text-xl font-semibold text-emerald-300 mb-4">
              🎧 Body Scan
            </h3>
            <p className="text-gray-300">
              Slowly shift attention from head to toe and release tension
              from each body part consciously.
            </p>
          </div>

        </div>

        {/* ================= BASIC MENTAL HEALTH TIPS ================= */}
        <div className="py-16 text-center">
          <h2 className="text-4xl font-bold text-emerald-400 mb-10">
            💡 Essential Mental Health Tips
          </h2>

          <div className="grid md:grid-cols-2 gap-12 text-gray-200 max-w-5xl mx-auto text-left">

            <div>
              ✔ Talk openly with trusted people  
              <br /><br />
              ✔ Maintain healthy sleep schedule  
              <br /><br />
              ✔ Stay physically active  
              <br /><br />
              ✔ Take digital breaks  
            </div>

            <div>
              ✔ Practice gratitude daily  
              <br /><br />
              ✔ Limit negative media exposure  
              <br /><br />
              ✔ Seek professional help when needed  
              <br /><br />
              ✔ Be kind to yourself during setbacks  
            </div>

          </div>
        </div>

        {/* ================= QUICK RESET IDEAS ================= */}
        <div className="grid md:grid-cols-3 gap-10 text-gray-200">

          <div className="bg-white/5 p-6 rounded-xl border border-emerald-500/20">
            🌿 Take a short walk in fresh air.
          </div>

          <div className="bg-white/5 p-6 rounded-xl border border-emerald-500/20">
            📞 Call someone you trust and talk honestly.
          </div>

          <div className="bg-white/5 p-6 rounded-xl border border-emerald-500/20">
            📓 Write down your thoughts to release mental pressure.
          </div>

        </div>

      </div>
    </div>
  );
};

export default SelfCarePage;
