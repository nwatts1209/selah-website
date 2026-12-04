import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import PageFx from "@/components/pages/PageFx";
import PostList from "@/components/pages/PostList";
import { formatDate, listPosts } from "@/lib/blog";
import { blogPhotos } from "@/lib/site";

export const revalidate = 300;
export const metadata: Metadata = {
  title: "Insights",
  description: "Practical articles on cutting costs, fixing processes and protecting margins in owner-led businesses.",
  alternates: { canonical: "/blog" },
};

export default async function Blog() {
  const posts = await listPosts();
  const cards = posts.map((p, k) => ({
    slug: p.slug, title: p.title, excerpt: p.excerpt, category: p.category,
    meta: `${formatDate(p.published_at)}${p.read_minutes ? ` · ${p.read_minutes} min read` : ""}`,
    photo: blogPhotos[k % blogPhotos.length],
  }));
  return (
    <div className="pg">
      <PageFx />
      <section className="dark page-hero" data-ink>
        <div className="wrap rv">
          <span className="eyebrow">Insights</span>
          <h1>Practical ideas for <em>healthier margins.</em></h1>
          <p className="lead">Short, useful reads on operations, costs and running a better business.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          {cards.length === 0 ? <div className="empty">New articles are on the way. Check back soon.</div> : <PostList posts={cards} />}
        </div>
      </section>
      <CtaBand />
    </div>
  );
}
