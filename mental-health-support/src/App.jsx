import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./components/HomePage";
import AboutPage from "./components/AboutPage";
import ChatPage from "./components/ChatPage";
import ContactPage from "./components/ContactPage";
import SelfCarePage from "./components/SelfCarePage";
import PremiumPage from "./components/PremiumPage";
import CommunityChat from "./components/CommunityChat";
import ArticlesPage from "./components/ArticlesPage";
function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/selfcare" element={<SelfCarePage />} />
        <Route path="/premium" element={<PremiumPage />} />
        <Route path="/community" element={<CommunityChat />} />
        <Route path="/articles" element={<ArticlesPage />} />

      </Routes>

      <Footer />
    </>
  );
}

export default App;
