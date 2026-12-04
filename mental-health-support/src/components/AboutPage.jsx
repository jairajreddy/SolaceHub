const AboutPage = () => {
  return (
    <div className="min-h-screen px-8 md:px-20 pt-32 grid-bg">

      <div className="max-w-6xl mx-auto space-y-20">

        {/* HEADER */}
        <div className="text-center space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold text-emerald-400">
            About SolaceHub
          </h1>

          <p className="text-gray-300 max-w-3xl mx-auto text-lg">
            SolaceHub is a mental wellness and psychology club designed
            to create awareness, provide support, and build a safe
            emotional ecosystem for everyone.
          </p>
        </div>

        {/* HOW CLUB WORKS */}
        <div className="grid md:grid-cols-2 gap-12">

          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-emerald-300">
              🧠 Psychological Consultation
            </h2>

            <p className="text-gray-300">
              We connect members with psychology students and
              certified professionals who guide individuals facing
              emotional stress, anxiety, or confusion.
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-emerald-300">
              📚 Educational Articles
            </h2>

            <p className="text-gray-300">
              We provide research-backed articles about emotional
              intelligence, trauma healing, relationships,
              and self-growth to spread psychological awareness.
            </p>
          </div>

        </div>

        {/* COMMUNITY */}
        <div className="grid md:grid-cols-2 gap-12">

          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-emerald-300">
              💬 Community Chat
            </h2>

            <p className="text-gray-300">
              Members can share encouragement on the community board
              where they share experiences, ask questions,
              and support each other safely.
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-emerald-300">
              👩‍⚕️ Expert Sessions
            </h2>

            <p className="text-gray-300">
              We organize live sessions and webinars with
              psychology experts who address real-world
              mental health challenges and solutions.
            </p>
          </div>

        </div>

        {/* MISSION QUOTE */}
        <div className="text-center py-20">
          <div className="text-6xl text-emerald-500 mb-4">“</div>

          <p className="text-3xl md:text-4xl text-gray-200 leading-relaxed max-w-4xl mx-auto">
            Our mission is to build a community where
            seeking help is strength, and understanding
            the mind becomes empowerment.
          </p>

          <p className="mt-6 text-emerald-400">
            — SolaceHub Philosophy
          </p>
        </div>

      </div>

    </div>
  );
};

export default AboutPage;
