// ============================================================
// Build-time markdown renderer.
// Mirrors the approved HTML preview exactly: gray-matter for
// frontmatter, a preprocessor that converts mkdocs `!!!`
// admonitions into styled callouts, then `marked` for the rest.
//
// NOTE: We intentionally use `marked` rather than next-mdx-remote.
// The docs contain mkdocs admonitions (`!!! tip`) and raw `{}`/`<`
// that are invalid MDX and would crash an MDX compiler. This
// pipeline produces output identical to the previewed dashboard.
// Content is first-party (our own docs), so raw-HTML passthrough
// is acceptable; add a sanitizer (e.g. isomorphic-dompurify) if
// you ever render untrusted markdown.
// ============================================================

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

marked.setOptions({ gfm: true, breaks: false });

const CONTENT_DIR = path.join(process.cwd(), "content");

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface RenderedDoc {
  meta: Record<string, unknown>;
  html: string;
  toc: TocItem[];
}

/**
 * Convert mkdocs admonition blocks:
 *   !!! tip "Title"
 *       body line
 * into <div class="admonition adm-tip">…</div>. The inner body is
 * rendered with marked, then injected as a block-level HTML element
 * (marked passes raw block HTML through untouched).
 */
function renderAdmonitions(md: string): string {
  const lines = md.split("\n");
  const out: string[] = [];
  let i = 0;
  while (i < lines.length) {
    const m = lines[i].match(/^(?:!!!|\?\?\?)\s+([\w-]+)(?:\s+"([^"]*)")?\s*$/);
    if (m) {
      const type = m[1].toLowerCase();
      const title = m[2] ?? type;
      i++;
      const body: string[] = [];
      while (i < lines.length && (/^(\s{4}|\t)/.test(lines[i]) || lines[i].trim() === "")) {
        if (lines[i].trim() === "") { body.push(""); i++; continue; }
        body.push(lines[i].replace(/^(\s{4}|\t)/, ""));
        i++;
      }
      while (body.length && body[body.length - 1] === "") body.pop();
      const inner = marked.parse(body.join("\n")) as string;
      const safeTitle = title.replace(/&/g, "&amp;").replace(/</g, "&lt;");
      out.push(`\n<div class="admonition adm-${type}"><div class="adm-title">${safeTitle}</div><div class="adm-body">${inner}</div></div>\n`);
      continue;
    }
    out.push(lines[i]);
    i++;
  }
  return out.join("\n");
}

/**
 * Rewrite mkdocs-style internal links (`[x](shortcuts.md)`,
 * `[y](../core/index.md)`) into Next app routes (`/getting-started/shortcuts`,
 * `/core`). Resolves relative to the current file's directory.
 * External links (http, mailto) and non-.md links are untouched.
 */
function rewriteInternalLinks(html: string, file: string): string {
  const baseDir = path.posix.dirname(file.replace(/\\/g, "/"));
  return html.replace(/href="([^"]+?\.md)(#[^"]*)?"/g, (_m, target: string, hash = "") => {
    if (/^https?:|^mailto:|^\/\//.test(target)) return `href="${target}${hash}"`;
    const resolved = path.posix.normalize(path.posix.join(baseDir, target)).replace(/\.md$/, "");
    const parts = resolved.split("/").filter(Boolean);
    let route: string;
    if (parts.length >= 2) {
      const slug = parts[parts.length - 1];
      const catKey = parts[parts.length - 2];
      route = slug === "index" ? `/${catKey}` : `/${catKey}/${slug}`;
    } else {
      route = `/${parts[0] ?? ""}`;
    }
    return `href="${route}${hash}"`;
  });
}

/** Inject stable ids on h2/h3 and collect a table of contents. */
function injectHeadingIds(html: string): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const next = html.replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (_full, lvl: string, inner: string) => {
    const text = inner.replace(/<[^>]+>/g, "").replace(/¶/g, "").trim();
    const id = `sec-${toc.length}`;
    toc.push({ id, text, level: Number(lvl) as 2 | 3 });
    return `<h${lvl} id="${id}">${inner}</h${lvl}>`;
  });
  return { html: next, toc };
}

/** Read + render a content file (path relative to /content). */
export function getDoc(file: string): RenderedDoc {
  const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf8");
  const { content, data } = matter(raw);
  const pre = renderAdmonitions(content);
  const rendered = marked.parse(pre) as string;
  const linked = rewriteInternalLinks(rendered, file);
  const { html, toc } = injectHeadingIds(linked);
  return { meta: data, html, toc };
}
