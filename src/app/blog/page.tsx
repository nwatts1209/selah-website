import type { Metadata } from "next";
import Link from "next/link";
import Topo from "@/components/Topo";
import CtaBand from "@/components/CtaBand";
import { formatDate, listPosts } from "@/lib/blog";

export const revalidate = 300;
export const metadata: Metadata = {
  title: "Insights",
  description: "Practical articles on cutting costs, fixing processes and protecting margins in owner-led businesses.",
  alternates: { canonical: "/blog" },
};

export default async function Blog() {
  const posts = await listPosts();
  return (
    <>
      <section className="dark page-hero">
        <Topo />
        <div className="wrap">
          <span className="eyebrow">Insights</span>
          <h1>Practical ideas for healthier margins.</h1>
          <p className="lead">Short, useful reads on operations, costs and running a better business.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          {posts.length === 0 ? (
            <div className="empty">New articles are on the way. Check back soon.</div>
          ) : (
            <div className="grid g3">
              {posts.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="card post-card">
                  {p.category && <span className="cat">{p.category}</span>}
                  <h3>{p.title}</h3>
                  <p>{p.excerpt}</p>
                  <span className="by">{formatDate(p.published_at)}{p.read_minutes ? ` · ${p.read_minutes} min read` : ""}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
