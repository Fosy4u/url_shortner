import { UrlMapping } from "../types/url";


const API_BASE = "http://localhost:8080";

export const shortenUrl = async (longUrl: string): Promise<UrlMapping> => {
    // Send a POST request to the backend to shorten the URL
  const res = await fetch(`${API_BASE}/shorten`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url: longUrl }),
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || "Failed to shorten URL");
  }

  return res.json();
};
