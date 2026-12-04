import { useState, useRef, useEffect } from "react";
import { FaUserCircle } from "react-icons/fa";
import { BsSend } from "react-icons/bs";

const ChatPage = () => {

  const [messages, setMessages] = useState([
    {
      text: "Welcome to SolaceHub Support Assistant 💚\nHow can I guide you today?",
      sender: "expert"
    }
  ]);

  const [input, setInput] = useState("");
  const chatRef = useRef(null);

  useEffect(() => {
    chatRef.current?.scrollTo({
      top: chatRef.current.scrollHeight,
      behavior: "smooth"
    });
  }, [messages]);

  const menuReplies = {
    premium:
      "🌟 Premium Care gives you:\n\n• Unlimited expert consultations\n• Direct sessions with experienced psychologists\n• Priority support\n• Exclusive mental health articles\n\nFree users get 3 specialist sessions. After that, Premium Care is required.",
    
    free:
      "💚 Free Care includes:\n\n• Access to Self Care Tools\n• AI-based guidance\n• Community Chat\n• 3 Free Specialist Sessions\n\nAfter 3 sessions, upgrade to Premium for continued expert support.",

    articles:
      "📚 Articles Section:\n\nPremium members get access to exclusive psychology articles focused on:\n• Anxiety management\n• Stress relief\n• Emotional intelligence\n• Mindfulness techniques\n\nArticles help users relax and understand themselves better.",

    community:
      "🌿 Community Chat:\n\nConnect with others in a safe and moderated environment.\nShare experiences, learn from peers, and feel supported.",

    contact:
      "📩 You can contact our team via the Contact section.\nClick on team member emails to reach them directly."
  };

  const handleMenuClick = (type) => {
    setMessages(prev => [
      ...prev,
      { text: type, sender: "user" },
      { text: menuReplies[type], sender: "expert" }
    ]);
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages(prev => [
      ...prev,
      { text: input, sender: "user" },
      {
        text: "Thank you for your message 💚\nYou can choose one of the options below for detailed guidance.",
        sender: "expert"
      }
    ]);

    setInput("");
  };

  return (
    <div className="min-h-screen pt-32 px-6 md:px-16 grid-bg">

      <div className="max-w-4xl mx-auto">

        <h1 className="text-5xl font-bold text-emerald-400 mb-12 text-center">
          SolaceHub Support Assistant
        </h1>

        <div className="bg-white/5 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-6 flex flex-col h-[450px] md:h-[480px] shadow-xl">



          {/* Header */}
          <div className="border-b border-emerald-500/20 pb-4 mb-4">
            <h2 className="text-xl font-semibold text-emerald-300">
              Guidance Menu
            </h2>
            <p className="text-gray-400 text-sm">
              Information • Support • Navigation
            </p>
          </div>

          {/* Messages */}
          <div
            ref={chatRef}
            className="flex-1 overflow-y-auto space-y-4 pr-2"
          >

            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.sender === "user"
                    ? "justify-end"
                    : "items-start gap-3"
                }`}
              >

                {msg.sender === "expert" && (
                  <FaUserCircle className="text-emerald-400 text-2xl mt-1" />
                )}

                <div
                  className={`p-4 rounded-xl max-w-md text-sm whitespace-pre-line ${
                    msg.sender === "user"
                      ? "bg-emerald-500 text-white"
                      : "bg-emerald-500/20 text-gray-200"
                  }`}
                >
                  {msg.text}
                </div>

              </div>
            ))}

          </div>

          {/* MENU BUTTONS */}
          <div className="mt-4 flex flex-wrap gap-3 justify-center">

            <button
              onClick={() => handleMenuClick("premium")}
              className="px-4 py-2 bg-emerald-500/30 border border-emerald-400 rounded-full text-sm hover:bg-emerald-500 transition"
            >
              Premium Care
            </button>

            <button
              onClick={() => handleMenuClick("free")}
              className="px-4 py-2 bg-emerald-500/30 border border-emerald-400 rounded-full text-sm hover:bg-emerald-500 transition"
            >
              Free Trial Info
            </button>

            <button
              onClick={() => handleMenuClick("articles")}
              className="px-4 py-2 bg-emerald-500/30 border border-emerald-400 rounded-full text-sm hover:bg-emerald-500 transition"
            >
              Articles Access
            </button>

            <button
              onClick={() => handleMenuClick("community")}
              className="px-4 py-2 bg-emerald-500/30 border border-emerald-400 rounded-full text-sm hover:bg-emerald-500 transition"
            >
              Community Chat
            </button>

            <button
              onClick={() => handleMenuClick("contact")}
              className="px-4 py-2 bg-emerald-500/30 border border-emerald-400 rounded-full text-sm hover:bg-emerald-500 transition"
            >
              Contact Team
            </button>

          </div>

          {/* Manual Input */}
          <div className="mt-4 flex items-center gap-4 border-t border-emerald-500/20 pt-4">

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask something..."
              className="flex-1 bg-white/5 border border-emerald-500/20 rounded-full px-5 py-3 outline-none focus:border-emerald-400 text-gray-200"
            />

            <button
              onClick={sendMessage}
              className="bg-emerald-500 p-3 rounded-full hover:bg-emerald-400 transition shadow-lg shadow-emerald-500/40"
            >
              <BsSend className="text-white text-lg" />
            </button>

          </div>

        </div>

      </div>
    </div>
  );
};

export default ChatPage;
