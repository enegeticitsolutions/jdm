// hooks/useCareers.js or useCareers.ts]
import { useQuery } from "@tanstack/react-query";

const fetchJobs = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL_V1}/jobs/`, {
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Failed to fetch career data");
  const data = await res.json();

  console.log("Fetched Jobs Data:", data);
  return data.map((job) => ({
    id: job.id,
    title: job.title || "Untitled Position",
    location: job.location || "Unknown Location",
    type: job.type || "Full-Time",
    description: job.description || "No description available.",
    key_points: Array.isArray(job.key_points)
      ? job.key_points
      : typeof job.key_points === "string" && job.key_points.trim()
      ? [job.key_points]
      : [],
    applyLink: job.applyLink || job.apply_link || job.url || "#",
  }));
};

export const useCareers = () => {
  return useQuery({
    queryKey: ["careers"],
    queryFn: fetchJobs,
    staleTime: 0,//instantly reload statues
    refetchOnWindowFocus: true,//instantly reload statues
  });
};
