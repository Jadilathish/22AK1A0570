import React from "react";
import UrlCard from "./UrlCard";

export default function UrlList({ urls, deleteUrl }) {
  if (urls.length === 0) return <p className="text-gray-500">No URLs yet</p>;

  return (
    <div className="w-full max-w-xl space-y-3">
      {urls.map((url) => (
        <UrlCard key={url._id} url={url} deleteUrl={deleteUrl} />
      ))}
    </div>
  );
}