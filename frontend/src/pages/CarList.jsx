// frontend/src/pages/CarList.jsx
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Wrench, Info } from "lucide-react"; 

export default function CarList() {
  const [filter, setFilter] = useState("all");
  const [selectedCar, setSelectedCar] = useState(null);
  const [showHistory, setShowHistory] = useState(false);

  // --- MOCK DATA FOR 19 CARS, IMAGE PATHS MATCH FILENAMES EXACTLY ---
  const cars = [
    // LUXURY / ELECTRIC / SPORTS
    { id: 1, name: "Tesla Model S", type: "Electric", basePrice: 150, mileage: 18000, nextService: 20000, co2: 0, img: "/images/teslamodels.jpg", history: { owners: 1, lastService: "Aug 2025", accidents: "None", rating: "Excellent" } },
    { id: 2, name: "Porsche 911", type: "Sports", basePrice: 350, mileage: 22000, nextService: 25000, co2: 185, img: "/images/porsche911.jpg", history: { owners: 1, lastService: "Jul 2025", accidents: "None", rating: "Excellent" } },
    { id: 3, name: "BMW M4", type: "Sports", basePrice: 220, mileage: 45000, nextService: 50000, co2: 150, img: "/images/bmwm4.jpg", history: { owners: 2, lastService: "Jun 2025", accidents: "Minor scratch", rating: "Good" } },
    { id: 4, name: "Audi RS 7", type: "Luxury", basePrice: 250, mileage: 12000, nextService: 15000, co2: 180, img: "/images/audirs7.jpg", history: { owners: 1, lastService: "Dec 2025", accidents: "None", rating: "Excellent" } },
    { id: 5, name: "Mercedes-Benz S-Class", type: "Luxury", basePrice: 180, mileage: 35000, nextService: 40000, co2: 165, img: "/images/mercedesbenzsclass.jpg", history: { owners: 1, lastService: "Apr 2025", accidents: "None", rating: "Good" } },
    { id: 6, name: "BMW i8 (Hybrid)", type: "Sports", basePrice: 200, mileage: 48000, nextService: 50000, co2: 40, img: "/images/bmw.jpg", history: { owners: 2, lastService: "Jun 2025", accidents: "Minor scratch (2023)", rating: "Good" } },
    
    // NEWLY ADDED CARS (Matching filenames)
    { id: 7, name: "Ford Mustang", type: "Sports", basePrice: 160, mileage: 30000, nextService: 35000, co2: 170, img: "/images/fordmustang.jpg", history: { owners: 1, lastService: "Nov 2025", accidents: "None", rating: "Excellent" } },
    { id: 8, name: "Jaguar XJ", type: "Luxury", basePrice: 190, mileage: 40000, nextService: 45000, co2: 185, img: "/images/jaguarxj.jpg", history: { owners: 2, lastService: "Jul 2025", accidents: "Minor", rating: "Good" } },
    { id: 9, name: "Mercedes-Benz AMG C63", type: "Sports", basePrice: 280, mileage: 15000, nextService: 20000, co2: 195, img: "/images/mercedesbenzamgc63.jpg", history: { owners: 1, lastService: "Dec 2025", accidents: "None", rating: "Excellent" } },

    // SUV / TRUCKS
    { id: 10, name: "Toyota Land Cruiser", type: "SUV", basePrice: 110, mileage: 50000, nextService: 55000, co2: 210, img: "/images/toyotalandcruiser79series.jpg", history: { owners: 3, lastService: "Feb 2025", accidents: "Minor", rating: "Fair" } },
    { id: 11, name: "Mercedes-Benz GLE", type: "SUV", basePrice: 140, mileage: 28000, nextService: 30000, co2: 175, img: "/images/mercedesbenzgle.jpg", history: { owners: 1, lastService: "Oct 2025", accidents: "None", rating: "Excellent" } },
    { id: 12, name: "Ford F-150", type: "Trucks", basePrice: 130, mileage: 60000, nextService: 65000, co2: 250, img: "/images/fordf150.jpeg", history: { owners: 1, lastService: "Sep 2025", accidents: "None", rating: "Good" } },
    { id: 13, name: "Nissan Navara", type: "Trucks", basePrice: 100, mileage: 75000, nextService: 80000, co2: 220, img: "/images/nissannavara.jpg", history: { owners: 2, lastService: "Jan 2025", accidents: "None", rating: "Fair" } },

    // VANS/MPVS
    { id: 14, name: "Toyota Hiace", type: "Vans/MPVs", basePrice: 80, mileage: 120000, nextService: 125000, co2: 190, img: "/images/toyotahiace.jpg", history: { owners: 4, lastService: "Jul 2025", accidents: "Minor dent", rating: "Fair" } },
    { id: 15, name: "Mercedes-Benz V-Class", type: "Vans/MPVs", basePrice: 160, mileage: 25000, nextService: 30000, co2: 170, img: "/images/mercedesbenzvclass.jpg", history: { owners: 1, lastService: "Aug 2025", accidents: "None", rating: "Excellent" } },
    { id: 16, name: "Toyota Noah", type: "Vans/MPVs", basePrice: 70, mileage: 90000, nextService: 95000, co2: 180, img: "/images/toyotanoah.jpg", history: { owners: 2, lastService: "Oct 2025", accidents: "None", rating: "Good" } },

    // ECONOMY
    { id: 17, name: "Mazda Demio", type: "Economy", basePrice: 50, mileage: 85000, nextService: 90000, co2: 95, img: "/images/mazdademio.jpg", history: { owners: 2, lastService: "Mar 2025", accidents: "None", rating: "Good" } },
    { id: 18, name: "Toyota Vitz", type: "Economy", basePrice: 40, mileage: 110000, nextService: 115000, co2: 90, img: "/images/toyotavitz.jpg", history: { owners: 3, lastService: "May 2025", accidents: "Minor", rating: "Fair" } },
    { id: 19, name: "Nissan Note", type: "Economy", basePrice: 45, mileage: 65000, nextService: 70000, co2: 85, img: "/images/nissannote.jpg", history: { owners: 2, lastService: "Mar 2025", accidents: "None", rating: "Good" } },
  ];

  // Predictive pricing logic
  const getDynamicPrice = (base) => {
    const hour = new Date().getHours();
    // Adjust price based on simulated demand
    if (hour >= 18 || hour < 6) return base * 0.9; 
    if (hour >= 6 && hour < 10) return base * 1.2; 
    return base; 
  };

  const filterCategories = ["all", "SUV", "Trucks", "Vans/MPVs", "Sports", "Luxury", "Economy", "Electric", "Hybrid"];

  const filteredCars =
    filter === "all" ? cars : cars.filter((c) => c.type === filter);

  const checkMaintenance = (car) =>
    car.nextService - car.mileage <= 5000 ? ( // Adjusted threshold slightly
      <div className="flex items-center text-yellow-600 text-sm mt-1 dark:text-yellow-400">
        <Wrench size={16} className="mr-1" /> Service soon
      </div>
    ) : null;

  const ecoBadge = (co2) => {
    if (co2 <= 50) return <span className="text-green-600 font-semibold">🌿 Eco-Friendly</span>;
    if (co2 <= 100) return <span className="text-yellow-500 font-semibold">⚡ Moderate Emission</span>;
    return <span className="text-red-500 font-semibold">🔥 High Emission</span>;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-700 p-6 pt-24">
      <h1 className="text-5xl font-extrabold text-gray-800 dark:text-white mb-8 text-center">
        Discover Our Smart Cars
      </h1>

      {/* Filter Buttons */}
      <div className="mb-8 flex flex-wrap justify-center gap-3">
        {filterCategories.map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-4 py-2 rounded-full font-medium text-sm md:text-base ${
              filter === type 
                ? "bg-blue-600 text-white shadow-lg" 
                : "bg-gray-200 dark:bg-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600"
            } transition`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Car Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredCars.map((car) => (
          <motion.div
            key={car.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            whileHover={{ scale: 1.03, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)" }}
            className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-4 transition relative flex flex-col"
          >
            <img
              src={car.img}
              alt={car.name}
              className="w-full h-40 object-cover rounded-lg mb-4"
              onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/400x160/2d3748/ffffff?text=Image+Missing"; }}
            />
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">
              {car.name}
            </h2>
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">{car.type}</p>
            <p className="text-xl font-extrabold mt-2 text-gray-800 dark:text-white">
              ${getDynamicPrice(car.basePrice).toFixed(0)} / day
            </p>
            {checkMaintenance(car)}
            <div className="mt-1 text-xs md:text-sm">{ecoBadge(car.co2)}</div>

            <div className="flex justify-between mt-4 pt-2 border-t border-gray-100 dark:border-gray-700">
              <button
                onClick={() => {
                  setSelectedCar(car);
                  setShowHistory(true);
                }}
                className="flex items-center gap-1 px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 text-sm text-gray-700 dark:text-gray-200 transition"
              >
                <Info size={16} /> History
              </button>
              <Link
                to="/booking"
                state={{ car }}
                className="px-4 py-1 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Book Now
              </Link>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Smart History Modal */}
      <AnimatePresence>
        {showHistory && selectedCar && (
          <motion.div
            className="fixed inset-0 bg-black/50 flex justify-center items-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowHistory(false)}
          >
            <motion.div
              className="bg-white dark:bg-gray-900 rounded-xl p-6 max-w-md w-full shadow-2xl relative"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{selectedCar.name} History</h2>
              <ul className="text-gray-700 dark:text-gray-200 space-y-2">
                <li>🧾 Owners: {selectedCar.history.owners}</li>
                <li>🛠 Last Service: {selectedCar.history.lastService}</li>
                <li>🚧 Accidents: {selectedCar.history.accidents}</li>
                <li>⭐ Condition: {selectedCar.history.rating}</li>
              </ul>
              <button
                onClick={() => setShowHistory(false)}
                className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}