import React, { useState, useEffect } from "react";
import UrlForm from "./components/UrlForm";
import UrlList from "./components/UrlList";

const API_BASE = "http://localhost:5000"; // Change to your backend URL

export default function App() {
  const [urls, setUrls] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE}/urls`)
      .then((res) => res.json())
      .then((data) => setUrls(data))
      .catch((err) => console.error("Error fetching URLs:", err));
  }, []);

  const addUrl = (url) => {
    setUrls([url, ...urls]);
  };

  const deleteUrl = async (id) => {
    await fetch(`${API_BASE}/urls/${id}`, { method: "DELETE" });
    setUrls(urls.filter((u) => u._id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold mb-4 text-blue-600">URL Shortener</h1>
      <UrlForm addUrl={addUrl} />
      <UrlList urls={urls} deleteUrl={deleteUrl} />
    </div>
  );
}