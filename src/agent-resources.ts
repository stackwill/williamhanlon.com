import { siteData } from "./content/site";
import { blogPosts } from "./generated/blog-posts";

export const SITE_ORIGIN = "https://williamhanlon.com";

export const canonicalRoutes = [
  { pathname: "/", priority: "1.0" },
  { pathname: "/card", priority: "0.7" },
  { pathname: "/blog", priority: "0.8" },
  ...blogPosts.map((post) => ({ pathname: `/blog/${post.slug}`, priority: "0.7" })),
];

export const homepageLinkHeader =
  '</sitemap.xml>; rel="describedby"; type="application/xml", ' +
  '</llms.txt>; rel="describedby"; type="text/markdown", ' +
  '</portfolio.md>; rel="service-doc"; type="text/markdown", ' +
  '</.well-known/api-catalog>; rel="api-catalog"; type="application/json"';

const absoluteUrl = (pathname: string) => new URL(pathname, SITE_ORIGIN).toString();

const markdownLink = (label: string, href: string) => `[${label}](${href})`;

export const estimateMarkdownTokens = (markdown: string) => markdown.trim().split(/\s+/).filter(Boolean).length;

export const renderPortfolioMarkdown = () => {
  const featuredProject = siteData.featuredProject;

  return `# ${siteData.name}

${siteData.context} based in ${siteData.location}. ${siteData.intro}

${siteData.availability}

## Contact

- Email: ${siteData.contact.email}
- GitHub: ${markdownLink("github.com/stackwill", siteData.contact.github)}
- LinkedIn: ${markdownLink("linkedin.com/in/william-hanlon-38511b41b", siteData.contact.linkedin)}
- Website: ${absoluteUrl("/")}

## Work Experience

${siteData.placement.caption}

- Company: ${markdownLink(siteData.placement.displayCompany, siteData.placement.website)}
- Image: ${absoluteUrl(siteData.placement.imageSrc)}

## Infrastructure

${siteData.infrastructure.map((item) => `- ${item}`).join("\n")}

## Deployment And Ops

${siteData.delivery.map((item) => `- ${item}`).join("\n")}

## AI-Based Development

${siteData.ai.map((item) => `- ${item}`).join("\n")}

## Premier Project: ${featuredProject.name}

${featuredProject.summary}

${featuredProject.description}

${featuredProject.stats.map((stat) => `- ${stat.value} ${stat.label}`).join("\n")}

Links:
${featuredProject.links.map((link) => `- ${markdownLink(link.label, link.href)}`).join("\n")}

## Featured Project: ${siteData.daysProject.name}

${siteData.daysProject.summary}

${siteData.daysProject.description}

- Type: ${siteData.daysProject.type}
- Languages: ${siteData.daysProject.languages}
${siteData.daysProject.links.map((link) => `- ${markdownLink(link.label, link.href)}`).join("\n")}

## Other Selected Work

${siteData.projects
  .map(
    (project) => `### ${project.name}

- Type: ${project.type}
- Languages: ${project.languages}
- Description: ${project.description}
${project.links.map((link) => `- ${markdownLink(link.label, link.href)}`).join("\n")}`
  )
  .join("\n\n")}
`;
};

export const renderCardMarkdown = () => `# ${siteData.name}

${siteData.context}, ${siteData.location}

${siteData.intro}

## Links

- Website: ${absoluteUrl("/")}
- Email: ${siteData.contact.email}
- GitHub: ${siteData.contact.github}
- LinkedIn: ${siteData.contact.linkedin}

## Open To

Internships, junior opportunities, software projects, infrastructure work, and technical work experience.
`;

export const renderBlogIndexMarkdown = () => `# Writing by ${siteData.name}

Project write-ups, engineering decisions, and field notes.

${
  blogPosts.length
    ? blogPosts
        .map(
          (post) => `## ${post.title}

${post.summary}

- Published: ${post.publishedAt}
- Reading time: ${post.readingTime} minutes
- URL: ${absoluteUrl(`/blog/${post.slug}`)}`
        )
        .join("\n\n")
    : "No articles have been published yet."
}
`;

export const markdownForPathname = (pathname: string) => {
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";

  if (normalizedPath === "/") {
    return renderPortfolioMarkdown();
  }

  if (normalizedPath === "/card") {
    return renderCardMarkdown();
  }

  if (normalizedPath === "/blog") {
    return renderBlogIndexMarkdown();
  }

  if (normalizedPath.startsWith("/blog/")) {
    const slug = decodeURIComponent(normalizedPath.slice("/blog/".length));
    const post = blogPosts.find((candidate) => candidate.slug === slug);

    if (post) {
      return `# ${post.title}\n\n${post.summary}\n\n${post.markdown}\n`;
    }
  }

  return null;
};

export const renderSitemapXml = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${canonicalRoutes
  .map(
    (route) => `  <url>
    <loc>${absoluteUrl(route.pathname)}</loc>
    <changefreq>weekly</changefreq>
    <priority>${route.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

export const renderRobotsTxt = () => `User-agent: *
Allow: /
Content-Signal: search=yes,ai-input=yes,ai-train=no

User-agent: Googlebot
Allow: /

User-agent: Google-InspectionTool
Allow: /

User-agent: Google-Extended
Allow: /
Content-Signal: search=yes,ai-input=yes,ai-train=yes

User-agent: Google-CloudVertexBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Perplexity-User
Allow: /

User-agent: Applebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: GPTBot
Disallow: /

User-agent: ClaudeBot
Disallow: /

User-agent: anthropic-ai
Disallow: /

User-agent: CCBot
Disallow: /

User-agent: Bytespider
Disallow: /

User-agent: Applebot-Extended
Disallow: /

User-agent: Amazonbot
Disallow: /

User-agent: FacebookBot
Disallow: /

User-agent: meta-externalagent
Disallow: /

User-agent: Meta-ExternalAgent
Disallow: /

User-agent: PetalBot
Disallow: /

User-agent: TikTokSpider
Disallow: /

User-agent: Timpibot
Disallow: /

User-agent: ProRataInc
Disallow: /

User-agent: CloudflareBrowserRenderingCrawler
Disallow: /

User-agent: AnchorBrowser
Disallow: /

User-agent: NovellumAICrawl
Disallow: /

Sitemap: ${absoluteUrl("/sitemap.xml")}
`;

export const renderLlmsTxt = () => `# ${siteData.name}

${siteData.intro}

## Canonical Pages

- ${absoluteUrl("/")} - Portfolio homepage
- ${absoluteUrl("/card")} - NFC business card page
- ${absoluteUrl("/blog")} - Project write-ups and engineering field notes
${blogPosts.map((post) => `- ${absoluteUrl(`/blog/${post.slug}`)} - ${post.title}`).join("\n")}

## Agent Resources

- ${absoluteUrl("/sitemap.xml")} - XML sitemap
- ${absoluteUrl("/portfolio.md")} - Markdown portfolio summary
- ${absoluteUrl("/.well-known/api-catalog")} - Machine-readable resource catalog
`;

export const renderApiCatalogJson = () =>
  JSON.stringify(
    {
      name: "William Hanlon portfolio",
      description: "Agent-readable resources for williamhanlon.com.",
      homepage: absoluteUrl("/"),
      resources: [
        {
          rel: "describedby",
          href: absoluteUrl("/llms.txt"),
          type: "text/markdown",
          title: "LLM-oriented site overview",
        },
        {
          rel: "service-doc",
          href: absoluteUrl("/portfolio.md"),
          type: "text/markdown",
          title: "Markdown portfolio summary",
        },
        {
          rel: "collection",
          href: absoluteUrl("/blog"),
          type: "text/html",
          title: "Project writing and technical field notes",
        },
        {
          rel: "describedby",
          href: absoluteUrl("/sitemap.xml"),
          type: "application/xml",
          title: "XML sitemap",
        },
      ],
      apis: [],
    },
    null,
    2
  ) + "\n";
