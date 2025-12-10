"use client";

import { useState } from "react";

export default function SubmitPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  async function submit() {
    const res = await fetch("https://your-backend-url/submit-grievance", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        description,
        userId: "USER_ID_HERE",
      }),
    });

    const data = await res.json();
    alert("Submitted! ID: " + data.grievanceId);
  }

  return (
    <div className="p-10 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Submit Grievance</h1>

      <input
        className="w-full p-3 mb-4 bg-neutral-800 text-white rounded"
        placeholder="Title"
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="w-full p-3 mb-4 bg-neutral-800 text-white rounded"
        placeholder="Description"
        rows={5}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button
        onClick={submit}
        className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg"
      >
        Submit
      </button>
    </div>
  );
}
