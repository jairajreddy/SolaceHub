import { useNavigate } from "react-router-dom";
import { FaLock } from "react-icons/fa";

const ArticlesPage = () => {

  const navigate = useNavigate();

  const categories = [
    {
      title: "Anxiety Management",
      description: "Understanding triggers and calming techniques."
    },
    {
      title: "Stress Relief",
      description: "Daily habits to reduce stress and improve focus."
    },
    {
      title: "Emotional Intelligence",
      description: "How to understand and manage emotions effectively."
    },
    {
      title: "Mindfulness & Meditation",
      description: "Practical techniques for mental clarity."
    },
    {
      title: "Depression Awareness",
      description: "Recognizing signs and supportive practices."
    },
    {
      title: "Confidence & Growth",
      description: "Building self-esteem and resilience."
    }
  ];

  return (
    <div className="min-h-screen pt-32 px-6 md:px-16 grid-bg">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-5xl font-bold text-emerald-400 text-center mb-6">
          Psychology Articles
        </h1>

        <p className="text-gray-300 text-center max-w-3xl mx-auto mb-16">
          Explore expert-written articles designed to help you understand
          your mind and improve emotional well-being.
        </p>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-3 gap-10">

          {categories.map((item, index) => (
            <div
              key={index}
              className="
                relative bg-white/5 backdrop-blur-xl
                border border-emerald-500/20
                rounded-2xl p-8
                shadow-lg
                transition-all duration-500
                hover:-translate-y-3
                hover:shadow-emerald-500/30
              "
            >

              {/* Lock Overlay */}
              <div className="absolute inset-0 bg-black/50 backdrop-blur-sm rounded-2xl flex flex-col items-center justify-center text-center p-6">

                <FaLock className="text-emerald-400 text-3xl mb-4" />

                <p className="text-gray-200 mb-4">
                  Premium Care Required
                </p>

                <button
                  onClick={() => navigate("/premium")}
                  className="px-6 py-2 bg-emerald-500 hover:bg-emerald-400 transition rounded-full shadow-lg shadow-emerald-500/40"
                >
                  Take Premium Care
                </button>

              </div>

              {/* Blurred Content Behind */}
              <div className="blur-sm opacity-40">
                <h2 className="text-xl font-semibold text-emerald-300 mb-3">
                  {item.title}
                </h2>

                <p className="text-gray-400">
                  {item.description}
                </p>
              </div>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
};

export default ArticlesPage;
