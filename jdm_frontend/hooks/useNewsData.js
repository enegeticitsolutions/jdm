// hooks/useNewsData.js
import { useQuery } from "@tanstack/react-query";

const formatMediaUrl = (path) => {
  if (!path) return null;
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  const base = process.env.NEXT_PUBLIC_API_URL || "";
  return `${base}${path.startsWith("/") ? "" : "/"}${path}`;
};

export const normalizeNewsItem = (item) => ({
  id: item.id,
  title: item.title,
  tags: Array.isArray(item.tag) ? item.tag : [],
  date: item.date,
  category: item.category || "General",
  image: formatMediaUrl(item.image) || "/assets/img/news/post-4.jpg",
  short_description: item.short_description,
  long_description: item.long_description,
  quote: item.quote || "",
  in_between_image: formatMediaUrl(item.in_between_image),
});

const fetchNewsData = async () => {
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

    return rawData.map(normalizeNewsItem);
  } catch (err) {
    if (err.name === "AbortError") throw new Error("Request timed out");
    throw err;
  }
};

export const useNewsData = () => {
  return useQuery({
    queryKey: ["news"],
    queryFn: fetchNewsData,
    staleTime: 1000 * 60 * 5, // cache for 5 minutes
  });
};
