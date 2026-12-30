"use client";
import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useNewsData } from "@/hooks/useNewsData";

const ITEMS_PER_PAGE = 5;

export default function NewsList() {
  const { data: newsItems, isLoading, isError, error } = useNewsData();
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const tagParam = params.get("tag") || "";
      if (tagParam) setSelectedTag(tagParam);
    }
  }, []);

  const filteredItems = useMemo(() => {
    if (!newsItems) return [];
    return newsItems.filter((item) => {
      const matchesTag =
        !selectedTag ||
        (Array.isArray(item.tags) &&
          item.tags.some((t) => t.toLowerCase() === selectedTag.toLowerCase()));
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.title?.toLowerCase().includes(q) ||
        item.short_description?.toLowerCase().includes(q) ||
        item.category?.toLowerCase().includes(q);
      return matchesTag && matchesSearch;
    });
  }, [newsItems, selectedTag, searchQuery]);

  if (isLoading) return <p className="text-center py-5">Loading news...</p>;
  if (isError) return <p className="text-center py-5">Error: {error.message}</p>;
  if (!newsItems || newsItems.length === 0) {
    return <p className="text-center py-5">We are launching the blogs soon.</p>;
  }

  // Pagination calculations
  const totalPages = Math.max(1, Math.ceil(filteredItems.length / ITEMS_PER_PAGE));

  const paginatedItems = filteredItems.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // Recent posts (latest 3 by date)
  const recentPosts = [...newsItems]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);

  // Popular tags logic
  const tagCounts = newsItems.reduce((acc, item) => {
    if (Array.isArray(item.tags)) {
      item.tags.forEach((tag) => {
        const lowerTag = tag.toLowerCase();
        acc[lowerTag] = (acc[lowerTag] || 0) + 1;
      });
    }
    return acc;
  }, {});

  // Sort tags by count desc and take top 10
  const popularTags = Object.entries(tagCounts)
    .sort(([, countA], [, countB]) => countB - countA)
    .slice(0, 10)
    .map(([tag]) => tag);

  // Pagination page switcher helper
  const goToPage = (pageNum) => {
    if (pageNum < 1 || pageNum > totalPages) return;
    setCurrentPage(pageNum);
  };

  return (
    <section className="news-standard fix section-padding">
      <div className="container">
        <div className="row g-4">
          {/* Main news list */}
          <div className="col-12 col-lg-8">
            {selectedTag && (
              <div className="mb-4 d-flex align-items-center justify-content-between p-3 bg-light rounded">
                <span>
                  Filtered by tag: <strong>{selectedTag}</strong>
                </span>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-secondary"
                  onClick={() => {
                    setSelectedTag("");
                    setCurrentPage(1);
                  }}
                >
                  Clear filter
                </button>
              </div>
            )}
            <div className="news-standard-wrapper">
              {paginatedItems.length === 0 ? (
                <p>No matching news articles found.</p>
              ) : (
                paginatedItems.map((item) => (
                  <div key={item.id} className="news-standard-items">
                    <div className="news-thumb">
                      <img src={item.image} alt={item.title} />
                    </div>
                    <div className="news-content">
                      <ul className="date-list">
                        <li>
                          <i className="fa-regular fa-user" />
                          {item.author || "Admin"}
                        </li>
                        <li>
                          <i className="fa-regular fa-calendar-days" />
                          {item.date || "Unknown Date"}
                        </li>
                        <li>
                          <i className="fa-solid fa-tag" />
                          {item.category || "General"}
                        </li>
                      </ul>
                      <h3>
                        <Link href={`/news-details/${item.id}`}>
                          {item.title || "Untitled News"}
                        </Link>
                      </h3>
                      <p>{item.short_description || "No description available."}</p>
                      <div className="news-button">
                        <Link href={`/news-details/${item.id}`} className="theme-btn mt-4">
                          read more <i className="fa-regular fa-arrow-right" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))
              )}

              {/* Pagination */}
              {filteredItems.length > ITEMS_PER_PAGE && (
                <div className="page-nav-wrap wow fadeInUp" data-wow-delay=".3s">
                  <ul className="pagination">
                    <li>
                      <button
                        className="page-numbers icon"
                        onClick={() => goToPage(currentPage - 1)}
                        disabled={currentPage === 1}
                        aria-label="Previous Page"
                      >
                        <i className="fa-solid fa-arrow-left" />
                      </button>
                    </li>

                    {Array.from({ length: totalPages }, (_, i) => (
                      <li key={i + 1}>
                        <button
                          className={`page-numbers ${currentPage === i + 1 ? "current" : ""}`}
                          onClick={() => goToPage(i + 1)}
                        >
                          {i + 1}
                        </button>
                      </li>
                    ))}

                    <li>
                      <button
                        className="page-numbers icon"
                        onClick={() => goToPage(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        aria-label="Next Page"
                      >
                        <i className="fa-solid fa-arrow-right" />
                      </button>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="col-12 col-lg-4">
            <div className="main-sidebar">
              {/* Search Widget */}
              <div className="single-sidebar-widget">
                <div className="wid-title">
                  <h3>Search</h3>
                </div>
                <div className="search-widget">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setCurrentPage(1);
                    }}
                  >
                    <input
                      type="text"
                      placeholder="Search here"
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setCurrentPage(1);
                      }}
                    />
                    <button type="submit">
                      <i className="fa-solid fa-magnifying-glass" />
                    </button>
                  </form>
                </div>
              </div>

              {/* Recent Posts */}
              <div className="single-sidebar-widget">
                <div className="wid-title">
                  <h3>Recent Post</h3>
                </div>
                <div className="recent-post-area">
                  {recentPosts.map((post) => (
                    <div className="recent-items" key={post.id}>
                      <div className="recent-thumb">
                        <img src={post.image} alt={post.title} />
                      </div>
                      <div className="recent-content">
                        <ul>
                          <li>
                            <i className="fa-solid fa-calendar-days" />
                            {post.date || "Unknown Date"}
                          </li>
                        </ul>
                        <h6>
                          <Link href={`/news-details/${post.id}`}>{post.title || "Untitled News"}</Link>
                        </h6>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Popular Tags */}
              {popularTags.length > 0 && (
                <div className="single-sidebar-widget">
                  <div className="wid-title">
                    <h3>Popular Tag</h3>
                  </div>
                  <div className="news-widget-categories">
                    <div className="tagcloud">
                      {popularTags.map((tag) => (
                        <Link
                          key={tag}
                          href={`/news?tag=${encodeURIComponent(tag)}`}
                          onClick={(e) => {
                            e.preventDefault();
                            setSelectedTag(tag);
                            setCurrentPage(1);
                          }}
                        >
                          {tag}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
