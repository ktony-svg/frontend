// frontend/src/components/Navbar.jsx
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { CarFront, Sun, Moon } from "lucide-react";

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20); // Trigger glass effect on scroll
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-300 ease-in-out ${
        scrolled
          ? "bg-white/30 dark:bg-gray-900/30 backdrop-blur-2xl shadow-md"
          : "bg-white/20 dark:bg-gray-900/20 backdrop-blur-xl"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-2xl font-bold text-blue-600 dark:text-blue-400"
        >
          <CarFront size={28} />
          Rodify
        </Link>
        {/* Navigation Links */}
        <div className="hidden md:flex gap-8 text-gray-800 dark:text-gray-200 font-medium">
          {[
            { name: "Home", path: "/" },
            { name: "Vehicles", path: "/cars" }, 
            { name: "Book", path: "/booking" },
          ].map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`relative transition ${
                location.pathname === item.path
                  ? "text-blue-600 dark:text-blue-400 font-semibold"
                  : "hover:text-blue-600 dark:hover:text-blue-400"
              }`}
            >
              {item.name}
              {location.pathname === item.path && (
                <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-blue-600 dark:bg-blue-400 rounded-full"></span>
              )}
            </Link>
          ))}
        </div>
        {/* Right-side controls (Theme Toggle & Login Button) */}
        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-gray-200/70 dark:bg-gray-700/70 hover:scale-110 transition"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? (
              <Sun size={20} className="text-yellow-400" />
            ) : (
              <Moon size={20} className="text-gray-700" />
            )}
          </button>
          {/* Auth Button */}
          <Link
            to="/auth"
            className="px-5 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-full font-semibold transition shadow-md"
          >
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
}