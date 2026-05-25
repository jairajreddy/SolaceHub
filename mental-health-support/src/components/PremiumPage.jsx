const PremiumPage = () => {
  return (
    <div className="min-h-screen pt-32 px-6 md:px-16 grid-bg">

      <div className="max-w-6xl mx-auto space-y-20">

        <div className="text-center space-y-6">
          <h1 className="text-5xl font-bold text-emerald-400">
            Premium Care
          </h1>
          <p className="text-gray-300 max-w-3xl mx-auto text-lg">
            Personalized psychological guidance and deeper support
            for those who need structured, professional help.
          </p>
        </div>

        {/* FEATURES */}
        <div className="grid md:grid-cols-2 gap-10">

          {/* FREE PLAN */}
          <div className="bg-white/5 border border-emerald-500/20 rounded-2xl p-10">
            <h2 className="text-2xl font-semibold text-emerald-300 mb-6">
              Free Care
            </h2>

            <ul className="space-y-4 text-gray-300">
              <li>✔ Community Chat Access</li>
              <li>✔ Basic Self-Care Tools</li>
              <li>✔ AI Chat Support</li>
              <li>✔ 3 Free Specialist Sessions</li>
            </ul>
          </div>

          {/* PREMIUM PLAN */}
          <div className="bg-emerald-500/10 border border-emerald-400 rounded-2xl p-10 shadow-lg shadow-emerald-500/30">
            <h2 className="text-2xl font-semibold text-emerald-200 mb-6">
              Premium Care
            </h2>

            <ul className="space-y-4 text-gray-200">
              <li>✔ Unlimited Specialist Sessions</li>
              <li>✔ Direct Consultation with Experts</li>
              <li>✔ Priority Expert Matching</li>
              <li>✔ Exclusive Psychology Articles</li>
              <li>✔ Personalized Wellness Plan</li>
              <li>✔ Confidential One-to-One Guidance</li>
            </ul>
          </div>

        </div>

        {/* NOTE */}
        <div className="text-center py-16">
          <div className="text-6xl text-emerald-500 mb-4">“</div>
          <p className="text-3xl text-gray-200 max-w-4xl mx-auto">
            Professional mental health support should feel safe,
            personalized, and consistent.
          </p>
        </div>

      </div>
    </div>
  );
};

export default PremiumPage;
