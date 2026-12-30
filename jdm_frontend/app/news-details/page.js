import { redirect } from "next/navigation";

export default function NewsDetails({ searchParams }) {
  const tag = searchParams?.tag;
  if (tag) {
    redirect(`/news?tag=${encodeURIComponent(tag)}`);
  }
  redirect("/news");
}
