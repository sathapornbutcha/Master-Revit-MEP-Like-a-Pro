import { notFound } from "next/navigation";
import Link from "next/link";
import { GradientMesh } from "@/components/GradientMesh";
import { allGuideParams, getCategory } from "@/lib/content";
import { getDoc } from "@/lib/mdx";

export const dynamicParams = false;

export function generateStaticParams() {
  return allGuideParams();
}

export function generateMetadata({ params }: { params: { category: string; slug: string } }) {
  const cat = getCategory(params.category);
  const guide = cat?.guides.find((g) => g.slug === params.slug);
  return { title: guide ? `${guide.title} — Revit & BIM Vault` : "Revit & BIM Vault" };
}

export default function ArticlePage({ params }: { params: { category: string; slug: string } }) {
  const cat = getCategory(params.category);
  if (!cat) notFound();
  const guide = cat.guides.find((g) => g.slug === params.slug);
  if (!guide) notFound();

  const { html, toc } = getDoc(guide.file);

  return (
    <div className="relative min-h-screen">
      <GradientMesh />
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-12">

        <nav className="crumb">
          <Link href="/">หน้าหลัก</Link>
          <span className="sep">/</span>
          <Link href={`/${cat.key}`}>{cat.title}</Link>
          <span className="sep">/</span>
          <span className="text-fg/60">{guide.title}</span>
        </nav>

        <div className="article-grid">
          {/* Sidebar — guides in this category */}
          <aside className="sidebar">
            <div className="side-cat" style={{ color: cat.color }}>{cat.th}</div>
            {cat.guides.map((g) => (
              <Link
                key={g.slug}
                href={`/${cat.key}/${g.slug}`}
                className={`side-link${g.slug === guide.slug ? " active" : ""}`}
                style={g.slug === guide.slug ? { borderLeftColor: cat.color } : undefined}
              >
                {g.title}
              </Link>
            ))}
          </aside>

          {/* Content */}
          <div className={toc.length > 2 ? "article-main has-toc" : "article-main"}>
            <article className="glass rounded-2xl px-8 py-8">
              <div className="md" dangerouslySetInnerHTML={{ __html: html }} />
            </article>

            {toc.length > 2 && (
              <div className="toc">
                <div className="toc-h">บนหน้านี้</div>
                {toc.map((t) => (
                  <a key={t.id} href={`#${t.id}`} className={t.level === 3 ? "h3" : "h2"}>
                    {t.text}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
