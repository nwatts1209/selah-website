"use client";
import Link from "next/link";
import { useState } from "react";

export type PostCard = { slug: string; title: string; excerpt: string | null; category: string | null; meta: string; photo: string };

// Insights: topic buttons (from each post's category) and the newest post shown large.
export default function PostList({ posts }: { posts: PostCard[] }) {
  const cats = ["All", ...Array.from(new Set(posts.map((p) => p.category).filter((c): c is string => !!c)))];
  const [cat, setCat] = useState("All");
  const shown = posts.filter((p) => cat === "All" || p.category === cat);
  return (
    <>
      {cats.length > 2 && (
        <div className="p-filters rv" role="group" aria-label="Filter by topic">
          {cats.map((c) => (<button key={c} type="button" aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>))}
        </div>
      )}
      <div className="p-posts rv">
        {shown.map((p, i) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className={`p-post${i === 0 && cat === "All" ? " feat" : ""}`}>
            <div className="im" style={{ backgroundImage: `url(${p.photo})` }} />
            <div className="bd">
              {p.category && <span className="k">{p.category}</span>}
              <h3>{p.title}</h3>
              {p.excerpt && <p>{p.excerpt}</p>}
              <small>{p.meta}</small>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
