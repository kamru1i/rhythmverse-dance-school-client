const rawUrl =
  import.meta.env.VITE_api_URL ||
  import.meta.env.VITE_API_BASE_URL ||
  "https://rhythm-verse-dance-school-server.vercel.app";

export const API_BASE_URL = String(rawUrl).replace(/\/+$/, "");
