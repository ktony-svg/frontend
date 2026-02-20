import { useEffect, useState } from "react";
import { api } from "../services/api";

export default function AdminVehicles() {
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    api.adminGetVehicles().then(setVehicles);
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">All Vehicles</h1>

      <table className="w-full bg-gray-800 rounded">
        <thead className="bg-gray-700">
          <tr>
            <th className="p-3">ID</th>
            <th className="p-3">Brand</th>
            <th className="p-3">Model</th>
            <th className="p-3">Price/Day</th>
            <th className="p-3">Availability</th>
          </tr>
        </thead>

        <tbody>
          {vehicles.map((v) => (
            <tr key={v.id} className="border-t border-gray-700">
              <td className="p-3">{v.id}</td>
              <td className="p-3">{v.brand}</td>
              <td className="p-3">{v.model}</td>
              <td className="p-3">${v.price_per_day}</td>
              <td className="p-3">{v.availability}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
