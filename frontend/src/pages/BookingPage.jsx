// frontend/src/pages/BookingPage.jsx
import { useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { api } from "../services/api";

export default function BookingPage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const car = state?.car;

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/auth");
      return;
    }
  }, [navigate]);

  if (!car) {
    // If user lands here without state, go back to list
    navigate("/");
    return null;
  }

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const USD_TO_KSH = 130;

  const calcDays = () => {
    if (!startDate || !endDate) return 0;
    const s = new Date(startDate);
    const e = new Date(endDate);
    const diff = (e - s) / (1000 * 60 * 60 * 24);
    return diff > 0 ? Math.ceil(diff) : 0;
  };

  const days = calcDays();
  const totalUSD = days * (car.price_per_day || car.basePrice || 0);
  const totalKSH = Math.round(totalUSD * USD_TO_KSH);

  const handleConfirm = async (e) => {
    e.preventDefault();
    setError("");
    if (!startDate || !endDate) {
      setError("Select start and end dates.");
      return;
    }
    if (days <= 0) {
      setError("End date must be after start date.");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        vehicle_id: car.id,
        start_date: startDate,
        end_date: endDate,
        total_cost: totalUSD
      };

      const res = await api.createBooking(payload);

      // backend returns Booking object on success; handle errors
      if (res && res.id) {
        // success: redirect to my bookings
        navigate("/mybookings");
      } else if (res && res.detail) {
        setError(res.detail);
      } else {
        setError("Unexpected response from server.");
        console.error("Booking response:", res);
      }
    } catch (err) {
      console.error(err);
      setError("Network or server error. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-6 dark:bg-gray-900 text-white">
      <div className="max-w-3xl mx-auto bg-gray-800 p-6 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold mb-4">{car.brand} {car.model}</h1>

        <div className="mb-4">
          <img src={car.img} alt={car.name} className="w-full h-64 object-cover rounded-md mb-3" />
          <p className="text-gray-300 mb-2">{car.description}</p>
          <p className="font-semibold">Daily: ${car.price_per_day || car.basePrice || 0}</p>
        </div>

        <form onSubmit={handleConfirm} className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm text-gray-300">Start date</label>
              <input value={startDate} onChange={(e) => setStartDate(e.target.value)} type="date" className="w-full p-3 rounded bg-gray-700"/>
            </div>
            <div className="flex-1">
              <label className="block text-sm text-gray-300">End date</label>
              <input value={endDate} onChange={(e) => setEndDate(e.target.value)} type="date" className="w-full p-3 rounded bg-gray-700"/>
            </div>
          </div>

          <div className="p-4 bg-gray-700 rounded">
            <p>Days: <strong>{days}</strong></p>
            <p>Total (USD): <strong>${totalUSD.toFixed(2)}</strong></p>
            <p>Total (KSH): <strong>KSH {totalKSH.toLocaleString()}</strong></p>
          </div>

          {error && <div className="bg-red-600 p-3 rounded">{error}</div>}

          <div className="flex gap-3">
            <button disabled={loading} type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 py-3 rounded font-semibold">
              {loading ? "Booking..." : "Confirm Booking"}
            </button>
            <button type="button" onClick={() => navigate(-1)} className="flex-1 bg-gray-600 hover:bg-gray-500 py-3 rounded">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
