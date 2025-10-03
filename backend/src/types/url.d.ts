export interface UrlMapping {
  id: string;
  longUrl: string;
  createdAt: Date;
  shortUrl?: string; // convenience for API response
}
