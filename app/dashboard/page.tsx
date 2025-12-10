"use client";

import AdminGuard from "@/components/AdminGuard";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [grievances, setGrievances] = useState([]);

  useEffect(() => {
    fetch("/api/grievances") // you will create this route
      .then((res) => res.json())
      .then(setGrievances);
  }, []);

  return (
    <AdminGuard>
      <div className="p-10">
        <h1 className="text-4xl font-bold mb-10">Admin Dashboard</h1>

        <div className="grid grid-cols-3 gap-6">
          {grievances.map((g) => (
            <div key={g.id} className="p-5 bg-neutral-900 rounded-lg">
              <h2 className="font-bold">{g.title}</h2>
              <p className="text-gray-400">{g.description}</p>
              <p className="mt-3 text-sm">
                Category: <b>{g.hfEngine.category}</b>
              </p>
              <p className="text-sm">
                Priority: <b>{g.hfEngine.priority}</b>
              </p>
            </div>
          ))}
        </div>
      </div>
    </AdminGuard>
  );
}
