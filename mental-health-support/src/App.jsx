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
import CheckInPage from "./components/CheckInPage";
function App() {
  return (
    <>
      <Navbar />

      <main><Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/selfcare" element={<SelfCarePage />} />
        <Route path="/premium" element={<PremiumPage />} />
        <Route path="/community" element={<CommunityChat />} />
        <Route path="/articles" element={<ArticlesPage />} />
        <Route path="/check-in" element={<CheckInPage />} />
        <Route path="*" element={<section className="well-page inner-page"><h1>Page unavailable</h1><a href="/">Return home</a></section>} />

      </Routes></main>

      <Footer />
    </>
  );
}

export default App;
