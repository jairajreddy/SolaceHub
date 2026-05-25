import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="fixed w-full px-10 py-5 flex justify-between items-center bg-black/20 backdrop-blur-md z-50">

       {/* LOGO CLICKABLE */}
      <Link
        to="/"
        className="text-xl font-bold text-emerald-400 hover:text-emerald-300 transition"
      >
        🌿 SolaceHub
      </Link>

      <div className="space-x-8 hidden md:flex text-gray-200">
        <Link to="/" className="hover:text-emerald-400 transition">Home</Link>
        <Link to="/about" className="hover:text-emerald-400 transition">About us</Link>
        <Link to="/chat" className="hover:text-emerald-400 transition">Chat Bot</Link>
        <Link to="/contact" className="hover:text-emerald-400 transition">Contact</Link>
        <Link to="/selfcare" className="hover:text-emerald-400 transition">Self Care Tools</Link>
        <Link to="/articles" className="hover:text-emerald-400 transition">Articles</Link>
        <Link to="/premium" className="hover:text-emerald-400 transition">Premium Care</Link>
        <Link to="/community" className="hover:text-emerald-400">Community chat</Link>


      </div>

    </nav>
  );
};

export default Navbar;
