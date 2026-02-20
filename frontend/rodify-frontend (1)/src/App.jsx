// frontend/src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import CarList from "./pages/CarList"; 
import BookingPage from "./pages/BookingPage";
import AuthPage from "./pages/AuthPage";
import { useState, useEffect } from "react";

function App() {
  // Centralized theme management logic
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    // 1. Apply the current theme class to the HTML root element
    document.documentElement.classList.toggle("dark", theme === "dark");
    // 2. Persist the theme choice to localStorage
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  return (
    <BrowserRouter>
      {/* Navbar is outside the Routes to ensure it is visible on every page */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      {/* main element adds top padding (pt-20) so content isn't hidden under the fixed Navbar */}
      <main className="pt-20">
        <Routes>
          {/* Define routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/cars" element={<CarList />} /> 
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/auth" element={<AuthPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;