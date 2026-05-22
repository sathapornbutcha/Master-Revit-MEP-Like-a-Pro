// ============================================================
// Content model — mirrors the approved HTML preview structure.
// Titles match the mkdocs.yml nav; files live under /content.
// ============================================================

export interface Guide {
  slug: string;
  title: string;
  /** Path relative to /content, e.g. "mep/conduits-cabletray.md" */
  file: string;
}

export interface Category {
  key: string;
  title: string;
  th: string;
  color: string;
  desc: string;
  /** Show on the homepage grid (Reference is auxiliary). */
  home: boolean;
  guides: Guide[];
}

export const CATEGORIES: Category[] = [
  {
    key: "getting-started", title: "Getting Started", th: "เริ่มต้นใช้งาน",
    color: "#F59E0B", home: true,
    desc: "UI, project setup, keyboard shortcuts, and Worksets for team collaboration.",
    guides: [
      { slug: "index", title: "ภาพรวม (Overview)", file: "getting-started/index.md" },
      { slug: "ui-tour", title: "ทำความรู้จัก UI", file: "getting-started/ui-tour.md" },
      { slug: "project-setup", title: "การตั้งค่าโปรเจกต์เริ่มต้น", file: "getting-started/project-setup.md" },
      { slug: "shortcuts", title: "Keyboard Shortcuts (คีย์ลัด)", file: "getting-started/shortcuts.md" },
      { slug: "worksets", title: "Worksets & การทำงานเป็นทีม", file: "getting-started/worksets.md" },
    ],
  },
  {
    key: "core", title: "Core Commands", th: "คำสั่งหลัก",
    color: "#3B82F6", home: true,
    desc: "Architectural, Structural, Modify, Annotate, and View & Visibility.",
    guides: [
      { slug: "index", title: "ภาพรวม (Overview)", file: "core/index.md" },
      { slug: "architectural", title: "Architectural — สถาปัตยกรรม", file: "core/architectural.md" },
      { slug: "structural", title: "Structural — โครงสร้าง", file: "core/structural.md" },
      { slug: "modify", title: "Modify — แก้ไข & ปรับแต่ง", file: "core/modify.md" },
      { slug: "annotate", title: "Annotate — มิติ & หมายเหตุ", file: "core/annotate.md" },
      { slug: "view-visibility", title: "View & Visibility (VG/Filters)", file: "core/view-visibility.md" },
    ],
  },
  {
    key: "mep", title: "MEP & Systems", th: "ระบบ MEP",
    color: "#FF6B35", home: true,
    desc: "Mechanical, Electrical, Plumbing, Conduits, Cable Tray, System Browser.",
    guides: [
      { slug: "index", title: "ภาพรวมระบบ MEP", file: "mep/index.md" },
      { slug: "mechanical", title: "Mechanical — HVAC & Ducts", file: "mep/mechanical.md" },
      { slug: "electrical", title: "Electrical — Power & Lighting", file: "mep/electrical.md" },
      { slug: "conduits-cabletray", title: "Conduits & Cable Tray", file: "mep/conduits-cabletray.md" },
      { slug: "plumbing", title: "Plumbing & Sprinkler", file: "mep/plumbing.md" },
      { slug: "system-browser", title: "System Browser & Circuits", file: "mep/system-browser.md" },
      { slug: "settings", title: "การตั้งค่า MEP Settings", file: "mep/settings.md" },
    ],
  },
  {
    key: "automation", title: "Automation", th: "ออโตเมชัน",
    color: "#8B5CF6", home: true,
    desc: "Dynamo visual programming, Python scripting, pyRevit, and Revit API.",
    guides: [
      { slug: "index", title: "ภาพรวม Automation", file: "automation/index.md" },
      { slug: "dynamo-basics", title: "Dynamo — Visual Programming", file: "automation/dynamo-basics.md" },
      { slug: "dynamo-workflows", title: "Dynamo Workflows ที่ใช้บ่อย", file: "automation/dynamo-workflows.md" },
      { slug: "python-scripting", title: "Python Scripting ใน Dynamo", file: "automation/python-scripting.md" },
      { slug: "pyrevit", title: "pyRevit Add-in", file: "automation/pyrevit.md" },
      { slug: "revit-api", title: "Revit API เบื้องต้น", file: "automation/revit-api.md" },
    ],
  },
  {
    key: "tips", title: "Tips & Tricks", th: "เคล็ดลับ",
    color: "#10B981", home: true,
    desc: "Productivity hacks, model health & performance, Family best practices.",
    guides: [
      { slug: "productivity", title: "Productivity Hacks", file: "tips/productivity.md" },
      { slug: "performance", title: "Performance & Model Health", file: "tips/performance.md" },
      { slug: "families", title: "Family Best Practices", file: "tips/families.md" },
    ],
  },
  {
    key: "troubleshooting", title: "Troubleshooting", th: "แก้ปัญหา",
    color: "#EF4444", home: true,
    desc: "Common issues, Warnings & Errors, file recovery, and Sync problems.",
    guides: [
      { slug: "common-issues", title: "ปัญหาที่พบบ่อย", file: "troubleshooting/common-issues.md" },
      { slug: "warnings", title: "Warnings & Errors", file: "troubleshooting/warnings.md" },
      { slug: "recovery", title: "การกู้คืนไฟล์ที่เสียหาย", file: "troubleshooting/recovery.md" },
      { slug: "sync-issues", title: "Sync & Workshare ขัดข้อง", file: "troubleshooting/sync-issues.md" },
    ],
  },
  {
    key: "reference", title: "Reference", th: "อ้างอิง",
    color: "#94A3B8", home: false,
    desc: "Glossary, learning resources, and changelog.",
    guides: [
      { slug: "glossary", title: "คำศัพท์ (Glossary)", file: "reference/glossary.md" },
      { slug: "resources", title: "แหล่งเรียนรู้เพิ่มเติม", file: "reference/resources.md" },
      { slug: "changelog", title: "Changelog", file: "reference/changelog.md" },
    ],
  },
];

export const HOME_CATEGORIES = CATEGORIES.filter((c) => c.home);

export function getCategory(key: string): Category | undefined {
  return CATEGORIES.find((c) => c.key === key);
}

/** Number of real guides in a category (excludes the "index" overview). */
export function guideCount(cat: Category): number {
  return cat.guides.filter((g) => g.slug !== "index").length;
}

/** Total guides across the homepage categories (matches preview = 27). */
export const TOTAL_GUIDES = HOME_CATEGORIES.reduce((n, c) => n + guideCount(c), 0);

/** All category route params for generateStaticParams. */
export function allCategoryParams() {
  return CATEGORIES.map((c) => ({ category: c.key }));
}

/** All article route params for generateStaticParams. */
export function allGuideParams() {
  return CATEGORIES.flatMap((c) =>
    c.guides.map((g) => ({ category: c.key, slug: g.slug }))
  );
}
