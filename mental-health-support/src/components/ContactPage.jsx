import { FaEnvelope } from "react-icons/fa";

const ContactPage = () => {

  const teamMembers = [
    {
      name: "S.Hima Varshitha Reddy",
      role: "Lead Psychology Consultant",
      email: "himavarshitha12@gmail.com"
    },
    {
      name: "Hima Sai Naidu",
      role: "Mental Wellness Support",
      email: "c.hima7906@gmail.com"
    }
  ];

  return (
    <div className="min-h-screen pt-32 px-6 md:px-16 grid-bg relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute w-[800px] h-[800px] bg-emerald-500/20 rounded-full blur-[180px] -top-40 -right-40"></div>

      <div className="max-w-5xl mx-auto relative z-10">

        {/* Animated Header */}
        <h1 className="text-5xl font-bold text-emerald-400 text-center mb-6 animate-fadeUp">
          Contact Our Team
        </h1>

        <p className="text-gray-300 text-center max-w-3xl mx-auto mb-16 animate-fadeUp">
          If you need personal guidance, collaboration,
          or wish to connect directly with our psychology team,
          feel free to reach out.
        </p>

        {/* Team Cards */}
        <div className="grid md:grid-cols-2 gap-12">

          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="
  bg-white/5 backdrop-blur-xl
  border border-emerald-500/20
  rounded-2xl p-10
  shadow-lg shadow-emerald-500/10
  transform transition-all duration-500 ease-out
  hover:-translate-y-4
  hover:scale-105
  hover:rotate-1
  hover:shadow-2xl
  hover:shadow-emerald-500/40
  hover:border-emerald-400
  cursor-pointer
"

            >

              {/* Floating effect */}
              <div className="animate-floatSlow">

                <h2 className="text-2xl font-semibold text-emerald-300 mb-2">
                  {member.name}
                </h2>

                <p className="text-gray-400 mb-6">
                  {member.role}
                </p>

                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${member.email}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-emerald-400 hover:text-emerald-300 transition"
                >
                  <FaEnvelope />
                  {member.email}
                </a>

              </div>

            </div>
          ))}

        </div>

        {/* Animated Quote */}
        <div className="text-center mt-24 animate-fadeUp delay-300">

          <div className="text-6xl text-emerald-500 mb-4 animate-glowPulse">
            “
          </div>

          <p className="text-2xl text-gray-200 max-w-3xl mx-auto">
            Seeking help is strength. Our team is here to listen,
            guide, and support your mental wellness journey.
          </p>

        </div>

      </div>

    </div>
  );
};

export default ContactPage;
