// hooks/useRecentNews.js
import { useQuery } from "@tanstack/react-query";
import { normalizeNewsItem } from "./useNewsData";

const fetchRecentNews = async () => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000); // Timeout after 8s

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL_V1}/news/`, {
      cache: "no-store",
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!res.ok) throw new Error("Failed to fetch news data");

    const rawData = await res.json();
    if (rawData.error) throw new Error(rawData.error);

    return rawData.map(normalizeNewsItem).slice(0, 3);
  } catch (err) {
    if (err.name === "AbortError") throw new Error("Request timed out");
    throw err;
  }
};

export const useRecentNews = () => {
  return useQuery({
    queryKey: ["recent-news"],
    queryFn: fetchRecentNews,
    staleTime: 1000 * 60 * 5, // cache for 5 minutes
  });
};
