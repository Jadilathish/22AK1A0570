import React, { useState } from "react";

const API_BASE = "http://localhost:5000"; // Change to your backend URL

export default function UrlForm({ addUrl }) {
  const [longUrl, setLongUrl] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!longUrl.startsWith("http")) {
      setError("Enter a valid URL (must start with http/https)");
      return;
    }
    setError("");

    try {
      const res = await fetch(`${API_BASE}/shorten`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ longUrl }),
      });
      const data = await res.json();
      addUrl(data);
      setLongUrl("");
    } catch (err) {
      console.error(err);
      setError("Failed to shorten URL");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input
        type="text"
        value={longUrl}
        onChange={(e) => setLongUrl(e.target.value)}
        placeholder="Enter a long URL"
        className="border p-2 w-80 rounded"
      />
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Shorten
      </button>
      {error && <p className="text-red-500 mt-2">{error}</p>}
    </form>
  );
}