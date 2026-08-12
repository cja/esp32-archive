"use client";

import { useState } from "react";
import { PostCard } from "../site-components";
import type { Post } from "../site-data";

const filters = [
  ["all", "Vše"],
  ["esp32-c3", "ESP32-C3"],
  ["esp32-s3", "ESP32-S3"],
  ["t-beam", "T-Beam"],
  ["t3-s3", "T3-S3"],
  ["epd47", "EPD47"],
] as const;

export function PostFilter({ posts }: { posts: Post[] }) {
  const [active, setActive] = useState("all");
  const visiblePosts = active === "all"
    ? posts
    : posts.filter((post) => post.slug === active);

  return (
    <>
      <div className="filter-row" aria-label="Kategorie příspěvků">
        {filters.map(([value, label]) => (
          <button
            className={active === value ? "active" : ""}
            type="button"
            aria-pressed={active === value}
            onClick={() => setActive(value)}
            key={value}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="post-grid" aria-live="polite">
        {visiblePosts.map((post) => <PostCard key={post.slug} post={post} />)}
      </div>
    </>
  );
}
