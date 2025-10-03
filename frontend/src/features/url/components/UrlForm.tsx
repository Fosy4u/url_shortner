import React, { useState } from "react";
import { isValidUrl } from "../../../utils/validateUrl";
import { shortenUrl } from "../../../services/api";
import { UrlMapping } from "../../../types/url";


interface UrlFormProps {
  onNewUrl: (url: UrlMapping) => void;
}

export const UrlForm: React.FC<UrlFormProps> = ({ onNewUrl }) => {
  const [longUrl, setLongUrl] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!isValidUrl(longUrl)) {
      setError("Please enter a valid URL");
      return;
    }

    setLoading(true);
    try {
      const newMapping = await shortenUrl(longUrl);
      onNewUrl(newMapping);
      setLongUrl("");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <input
        type="text"
        placeholder="Enter long URL"
        value={longUrl}
        onChange={(e) => setLongUrl(e.target.value)}
        className="p-2 border rounded"
      />
      {error && <p className="text-red-500">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
      >
        {loading ? "Shortening..." : "Shorten URL"}
      </button>
    </form>
  );
};
