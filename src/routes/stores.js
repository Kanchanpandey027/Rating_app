import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function StoreList() {
  const [stores, setStores] = useState([]);

  useEffect(() => {
    async function fetchStores() {
      try {
        const res = await api.get("/stores");
        setStores(res.data.stores);
      } catch (err) {
        console.error(err);
      }
    }
    fetchStores();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Stores</h1>
      <ul>
        {stores.map((s, i) => (
          <li key={i} className="border p-3 rounded mb-2">
            <strong>{s.store.name}</strong> - {s.store.address} <br />
            Avg Rating: {s.avgRating ?? "N/A"} | Your Rating:{" "}
            {s.myRating ?? "N/A"}
          </li>
        ))}
      </ul>
    </div>
  );
}