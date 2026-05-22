import { notFound } from "next/navigation";
import Link from "next/link";
import { GradientMesh } from "@/components/GradientMesh";
import { GuideRow } from "@/components/GuideRow";
import { allCategoryParams, getCategory } from "@/lib/content";
import { iconFor } from "@/lib/icons";

export const dynamicParams = false;

export function generateStaticParams() {
  return allCategoryParams();
}

export function generateMetadata({ params }: { params: { category: string } }) {
  const cat = getCategory(params.category);
  return { title: cat ? `${cat.title} — Revit & BIM Vault` : "Revit & BIM Vault" };
}

export default function CategoryPage({ params }: { params: { category: string } }) {
  const cat = getCategory(params.category);
  if (!cat) notFound();

  const Icon = iconFor(cat.key);

  return (
    <div className="relative min-h-screen">
      <GradientMesh />
      <div className="relative z-10 mx-auto max-w-4xl px-6 py-12">

        <nav className="crumb">
          <Link href="/">หน้าหลัก</Link>
          <span className="sep">/</span>
          <span className="text-fg/60">{cat.title}</span>
        </nav>

        <header className="mb-8 flex items-center gap-4">
          <div
            className="flex h-14 w-14 items-center justify-center rounded-2xl"
            style={{ background: `${cat.color}18`, boxShadow: `inset 0 0 0 1px ${cat.color}35` }}
          >
            <Icon size={26} style={{ color: cat.color }} strokeWidth={1.8} />
          </div>
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: cat.color }}>
              {cat.th}
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-fg">{cat.title}</h1>
          </div>
        </header>

        <p className="mb-8 max-w-2xl text-fg/70">{cat.desc}</p>

        <div className="grid gap-2.5">
          {cat.guides.map((g, i) => (
            <GuideRow
              key={g.slug}
              href={`/${cat.key}/${g.slug}`}
              index={i + 1}
              title={g.title}
              color={cat.color}
              delay={0.04 + i * 0.05}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
