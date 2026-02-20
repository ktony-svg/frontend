import { useState } from "react";
import { Link } from "react-router-dom";
import { CarFront } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Confirmed image paths from your public/images folder
  const featuredCars = [
    { name: "Audi RS7", img: "/images/audirs7.jpg" },
    { name: "Tesla Model S", img: "/images/teslamodels.jpg" },
    { name: "BMW M4", img: "/images/bmwm4.jpg" },
  ];

  // Image carousel logic
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % featuredCars.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + featuredCars.length) % featuredCars.length);

  return (
    <div className="relative flex flex-col items-center justify-center text-center py-24 px-6 min-h-screen bg-white dark:bg-gray-900 transition-all duration-700">
      {/* Header (Welcome to Rodify) */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <div className="flex items-center justify-center gap-3">
          <CarFront size={40} className="text-blue-500" />
          <h1 className="text-5xl font-bold dark:text-white">
            Welcome to <span className="text-blue-500">Rodify</span>
          </h1>
        </div>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
          Drive your way — find the perfect car for any occasion.
        </p>
      </motion.div>

      {/* Image Carousel */}
      <div className="relative w-full max-w-4xl mt-10 h-96 overflow-hidden rounded-xl shadow-lg">
        <AnimatePresence mode="wait">
          <motion.img
            key={featuredCars[currentSlide].img}
            src={featuredCars[currentSlide].img}
            alt={featuredCars[currentSlide].name}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.6 }}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1920' height='1080'%3E%3Crect width='100%25' height='100%25' fill='%234F46E5'/%3E%3Ctext x='50%25' y='50%25' font-size='50' fill='%23FFFFFF' text-anchor='middle' dy='.3em'%3ECar Image Missing%3C/text%3E%3C/svg%3E";
            }}
          />
        </AnimatePresence>
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-gray-800/70 text-white p-2 rounded-full hover:bg-gray-700 transition"
          aria-label="Previous slide"
        >
          ←
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-gray-800/70 text-white p-2 rounded-full hover:bg-gray-700 transition"
          aria-label="Next slide"
        >
          →
        </button>
      </div>

      {/* CTA Buttons */}
      <div className="flex gap-6 mt-10">
        <Link
          to="/cars"
          className="px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg shadow-md hover:bg-blue-600 transition"
        >
          Explore Vehicles
        </Link>
        <Link
          to="/vehicles"
          className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white font-semibold rounded-lg shadow-md hover:bg-gray-300 dark:hover:bg-gray-600 transition"
        >
          Book Now
        </Link>
      </div>

      {/* Footer */}
      <p className="mt-16 text-gray-500 dark:text-gray-400 text-sm italic">
        “Luxury. Performance. Comfort — all in one drive.”
      </p>
    </div>
  );
}