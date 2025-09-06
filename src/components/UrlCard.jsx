import React from "react";

export default function UrlCard({ url, deleteUrl }) {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(url.shortUrl);
    alert("Copied to clipboard!");
  };

  return (
    <div className="bg-white shadow-md p-4 rounded flex justify-between items-center">
      <div>
        <a
          href={url.shortUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 font-semibold"
        >
          {url.shortUrl}
        </a>
        <p className="text-gray-600 text-sm">{url.longUrl}</p>
      </div>
      <div className="flex gap-2">
        <button
          onClick={copyToClipboard}
          className="bg-green-500 px-3 py-1 text-white rounded hover:bg-green-600"
        >
          Copy
        </button>
        <button
          onClick={() => deleteUrl(url._id)}
          className="bg-red-500 px-3 py-1 text-white rounded hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
}