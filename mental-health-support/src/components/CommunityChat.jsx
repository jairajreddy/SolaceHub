import { useState } from "react";

const CommunityChat = () => {
  const [messages, setMessages] = useState([
    { user: "Ananya", text: "Hi everyone 💚 How are you feeling today?", type: "other" },
    { user: "Rahul", text: "I'm feeling a bit stressed with exams 😣", type: "other" },
  ]);

  const [input, setInput] = useState("");

  const fakeReplies = [
    "You're not alone 💚 Stay strong!",
    "That sounds tough. Have you tried deep breathing?",
    "We’re here for you 🌿",
    "Take small steps. You’re doing your best.",
    "Talking about it already helps.",
    "Remember to hydrate and rest properly.",
    "Sending positive vibes your way ✨"
  ];

  const sendMessage = () => {
    if (!input.trim()) return;

    // Add user message
    const newMessage = { user: "You", text: input, type: "me" };
    setMessages((prev) => [...prev, newMessage]);
    setInput("");

    // Fake reply after delay
    setTimeout(() => {
      const randomReply =
        fakeReplies[Math.floor(Math.random() * fakeReplies.length)];

      const fakeUserNames = ["Ananya", "Rahul", "Meera", "Arjun", "Sana"];
      const randomUser =
        fakeUserNames[Math.floor(Math.random() * fakeUserNames.length)];

      const replyMessage = {
        user: randomUser,
        text: randomReply,
        type: "other"
      };

      setMessages((prev) => [...prev, replyMessage]);
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-32 px-6 md:px-16 grid-bg">

      <div className="max-w-4xl mx-auto bg-white/5 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-8 shadow-lg">

        <h1 className="text-4xl font-bold text-emerald-400 mb-6 text-center">
          Community Chat
        </h1>

        {/* Chat Messages */}
        <div className="h-96 overflow-y-auto space-y-4 mb-6 pr-2">

          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${
                msg.type === "me" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-xs md:max-w-md px-4 py-3 rounded-xl shadow-md ${
                  msg.type === "me"
                    ? "bg-emerald-500 text-white"
                    : "bg-white/10 text-gray-200"
                }`}
              >
                <p className="text-sm font-semibold mb-1">{msg.user}</p>
                <p>{msg.text}</p>
              </div>
            </div>
          ))}

        </div>

        {/* Input */}
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 px-4 py-3 rounded-lg bg-black/40 border border-emerald-500/30 text-white focus:outline-none"
          />

          <button
            onClick={sendMessage}
            className="px-6 py-3 bg-emerald-500 rounded-lg hover:bg-emerald-400 transition shadow-lg shadow-emerald-500/40"
          >
            Enter
          </button>
        </div>

      </div>
    </div>
  );
};

export default CommunityChat;
