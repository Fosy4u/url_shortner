import React from "react";
import { UrlMapping } from "../../../types/url";

interface UrlListProps {
  urls: UrlMapping[];
}

export const UrlList: React.FC<UrlListProps> = ({ urls }) => {
  if (!urls.length) return null;

  const copyToClipboard = (text: string) => {
    // Copy the short URL to clipboard
    navigator.clipboard.writeText(`http://localhost:8080${text}`);
    alert("Short URL copied!");
  };

  return (
    <div className="mt-6 grid gap-4">
      {urls.map((u) => (
        <div
          key={u.id}
          className="p-4 border rounded shadow hover:shadow-lg transition-shadow flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-6"
        >
          <div className="flex-1 gap-2">
            <p className="text-gray-700 font-medium truncate max-w-xs">
              Original: {u.longUrl}
            </p>
            <p className=" mt-1">
              Short:{" "}
              <a
                href={`http://localhost:8080${u.shortUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-500 hover:underline"
              >
                {u.shortUrl}
              </a>
            </p>
            <p className="text-gray-400 text-sm mt-1">
              Created: {new Date(u.createdAt).toLocaleString()}
            </p>
          </div>
          <button
            onClick={() =>
              copyToClipboard(u.shortUrl)
            }
            className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition-colors text-sm"
          >
            Copy
          </button>
        </div>
      ))}
    </div>
  );
};
