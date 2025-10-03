import { Request, Response } from "express";
import { isValidUrl } from "../utils/validateUrl";
import { createShortUrl, getLongUrl } from "../services/urlService";

 const shortenUrl = (req: Request, res: Response) => {
   
  const { url } = req.body;
  // Basic validation for URL presence and format
  if(!url) {
    return res.status(400).json({ error: "URL is required" });
  }

  if (!isValidUrl(url)) {
    return res.status(400).json({ error: "Invalid URL" });
  }
// Create short URL
  const mapping = createShortUrl(url);
  return res.status(201).json(mapping);
};

 const redirectUrl = (req: Request, res: Response) => {
  const { id } = req.params;
  // valideate id presence
  if(!id) {
    return res.status(400).json({ error: "ID is required" });
  }
  // Retrieve long URL from the service
  const longUrl = getLongUrl(id);

  if (!longUrl) {
    return res.status(404).json({ error: "URL not found" });
  }
// Redirect to the original URL
  return res.redirect(301, longUrl);
};


export { shortenUrl, redirectUrl };