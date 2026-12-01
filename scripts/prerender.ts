import { mkdir } from "node:fs/promises";
import {
  renderApiCatalogJson,
  renderCardMarkdown,
  renderLlmsTxt,
  renderPortfolioMarkdown,
  renderRobotsTxt,
  renderSitemapXml,
} from "../src/agent-resources";
import { blogPosts } from "../src/generated/blog-posts";
import { escapeHtml, getPageMetadata, renderPageHtml } from "../src/render";

const indexPath = "dist/index.html";
const siteOrigin = "https://williamhanlon.com";
const indexFile = Bun.file(indexPath);
const indexHtml = await indexFile.text();
const appShell = '<div id="app"></div>';

if (!indexHtml.includes(appShell)) {
  throw new Error(`Could not find ${appShell} in ${indexPath}`);
}

const renderDocument = (pathname: string) => {
  const metadata = getPageMetadata(pathname);

  return indexHtml
    .replace(appShell, `<div id="app">${renderPageHtml(pathname)}</div>`)
    .replace(/<title>.*?<\/title>/, `<title>${escapeHtml(metadata.title)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escapeHtml(metadata.description)}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${escapeHtml(metadata.title)}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${escapeHtml(metadata.description)}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${siteOrigin}${pathname === "/" ? "/" : `${pathname}/`}" />`
    );
};

await Bun.write(indexPath, renderDocument("/"));

await mkdir("dist/card", { recursive: true });
await Bun.write("dist/card/index.html", renderDocument("/card"));

const blogPaths = ["/blog", ...blogPosts.map((post) => `/blog/${post.slug}`)];

for (const pathname of blogPaths) {
  const outputDirectory = `dist${pathname}`;
  await mkdir(outputDirectory, { recursive: true });
  await Bun.write(`${outputDirectory}/index.html`, renderDocument(pathname));
}

await mkdir("dist/.well-known", { recursive: true });
await Bun.write("dist/sitemap.xml", renderSitemapXml());
await Bun.write("dist/robots.txt", renderRobotsTxt());
await Bun.write("dist/llms.txt", renderLlmsTxt());
await Bun.write("dist/portfolio.md", renderPortfolioMarkdown());
await Bun.write("dist/card.md", renderCardMarkdown());
await Bun.write("dist/.well-known/api-catalog", renderApiCatalogJson());
