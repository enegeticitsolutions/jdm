// hooks/useSingleNews.js
import { useQuery } from "@tanstack/react-query";
import { normalizeNewsItem } from "./useNewsData";

const fetchSingleNews = async (id) => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL_V1}/news/${id}/`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("News not found");

  const news = await res.json();
  return normalizeNewsItem(news);
};

export const useSingleNews = (id) => {
  return useQuery({
    queryKey: ["news", id],
    queryFn: () => fetchSingleNews(id),
    enabled: !!id, // only run if id is provided
  });
};
