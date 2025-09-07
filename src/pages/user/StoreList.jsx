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
        console.error(err.response?.data || err.message);
      }
    }
    fetchStores();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">All Stores</h2>
      <div className="grid gap-4">
        {stores.map((s, i) => (
          <div key={i} className="p-4 border rounded shadow bg-white">
            <h3 className="text-lg font-bold">{s.store.name}</h3>
            <p>{s.store.address}</p>
            <p>⭐ Average: {s.avgRating || "No ratings yet"}</p>
            <p>My Rating: {s.myRating || "Not rated yet"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}