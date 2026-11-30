import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Topo from "@/components/Topo";
import CtaBand from "@/components/CtaBand";
import { ArrowLeft } from "@/components/Icons";
import { formatDate, getPost, listPosts } from "@/lib/blog";
import { site } from "@/lib/site";
import { md } from "@/lib/markdown";
import Breadcrumbs from "@/components/Breadcrumbs";

export const revalidate = 300;
export const dynamicParams = true;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await listPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt ?? undefined,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.excerpt ?? undefined, publishedTime: post.published_at, authors: [post.author] },
  };
}

export default async function PostPage({ params }: Props) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const html = md(post.content_md);
  const ld = {
    "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, description: post.excerpt,
    datePublished: post.published_at, dateModified: post.updated_at, author: { "@type": "Person", name: post.author },
    publisher: { "@id": `${site.url}/#business` }, mainEntityOfPage: `${site.url}/blog/${post.slug}`,
  };
  return (
    <>
      <section className="dark page-hero">
        <Topo />
        <div className="wrap article">
          <Link href="/blog" className="back"><ArrowLeft width={18} height={18} /> All Articles</Link>
          {post.category && <span className="eyebrow">{post.category}</span>}
          <h1 style={{ fontSize: "clamp(32px, 4.6vw, 50px)" }}>{post.title}</h1>
          <div className="article-meta">
            <span>{post.author}</span><span>{formatDate(post.published_at)}</span>{post.read_minutes ? <span>{post.read_minutes} min read</span> : null}
          </div>
        </div>
      </section>
      <section className="section white">
        <article className="wrap article prose" dangerouslySetInnerHTML={{ __html: html }} />
      </section>
      <CtaBand />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <Breadcrumbs items={[{ name: "Insights", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }]} />
    </>
  );
}
