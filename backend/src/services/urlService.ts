import crypto from "crypto";
import urlStore from "../models/urlStore";
import { UrlMapping } from "../types/url";

 const createShortUrl = (longUrl: string): UrlMapping => {
  const id = crypto.randomBytes(3).toString("hex"); // short 6-char id
  const mapping :UrlMapping= {
    id,
    longUrl,
    createdAt: new Date(),
    shortUrl: `/${id}`, // convenience for API response
  }
  urlStore[id] = mapping;
  return mapping;
};

const getLongUrl = (id: string): string | null => {
  return urlStore[id]?.longUrl || null;
};

export { createShortUrl, getLongUrl };