import {
  siteData,
  type CarouselSlide,
  type FeaturedProject,
  type LinkItem,
  type ProjectItem,
} from "./content/site";
import { blogPosts, type BlogPost } from "./generated/blog-posts";

export const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (character) => {
    switch (character) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      case "'":
        return "&#39;";
      default:
        return character;
    }
  });

export const renderMissionGlobalText = (value: string) => {
  const company = escapeHtml(siteData.placement.company);
  const website = escapeHtml(siteData.placement.website);
  const companyLink = `<a class="inline-link" href="${website}" target="_blank" rel="noopener noreferrer">${company}</a>`;

  return escapeHtml(value).split(company).join(companyLink);
};

export const renderCarouselOutcome = (slide?: CarouselSlide) => {
  if (!slide) {
    return "";
  }

  return `
    <div class="carousel-outcome">
      <p class="carousel-outcome-kicker">${escapeHtml(slide.outcomeLabel)}</p>
      <p class="carousel-outcome-headline">${escapeHtml(slide.outcomeHeadline)}</p>
      <p class="carousel-outcome-detail">${renderMissionGlobalText(slide.caption)}</p>
    </div>
  `;
};

const renderMissionGlobalDisplayText = () => {
  const company = escapeHtml(siteData.placement.company);
  const displayCompany = escapeHtml(siteData.placement.displayCompany);
  const website = escapeHtml(siteData.placement.website);

  return displayCompany.replace(
    company,
    `<a class="inline-link" href="${website}" target="_blank" rel="noopener noreferrer">${company}</a>`
  );
};

const renderLinks = (links: readonly LinkItem[]) =>
  `<ul class="project-links">${links
    .map(
      (link) => `
        <li>
          <a class="inline-link" href="${escapeHtml(link.href)}" target="_blank" rel="noopener noreferrer">
            ${escapeHtml(link.label)}
          </a>
        </li>
      `
    )
    .join("")}</ul>`;

const renderBulletList = (items: readonly string[], className = "detail-list") =>
  `<ul class="${className}">${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;

const githubLogo = `
  <svg class="social-logo" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path
      fill="currentColor"
      d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.93.58.1.79-.25.79-.56v-2.01c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.47.11-3.05 0 0 .97-.31 3.16 1.18.92-.25 1.9-.38 2.88-.39.98 0 1.96.13 2.88.39 2.19-1.49 3.15-1.18 3.15-1.18.63 1.58.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.43-2.69 5.39-5.26 5.68.42.36.79 1.07.79 2.16v3.18c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
    />
  </svg>
`;

const linkedinLogo = `
  <svg class="social-logo" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path
      fill="currentColor"
      d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V8.98h3.42v1.57h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.29ZM5.32 7.41a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.1 20.45H3.54V8.98H7.1v11.47Z"
    />
  </svg>
`;

const linkLogo = `
  <svg class="button-link-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path
      fill="none"
      stroke="currentColor"
      stroke-linecap="round"
      stroke-linejoin="round"
      stroke-width="2"
      d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
    />
  </svg>
`;

const renderFeaturedProjectActions = (links: readonly LinkItem[]) =>
  `<ul class="featured-action-list">${links
    .map((link) => {
      const isGitHub = link.label.toLowerCase() === "github";
      const className = isGitHub ? "button-link social-link" : "button-link primary-link";
      const label = isGitHub
        ? githubLogo
        : `${linkLogo}<span>${escapeHtml(new URL(link.href).hostname.replace(/^www\./, ""))}</span>`;
      const ariaLabel = isGitHub ? ` aria-label="${escapeHtml(link.label)}"` : "";

      return `
        <li>
          <a class="${className}" href="${escapeHtml(link.href)}" target="_blank" rel="noopener noreferrer"${ariaLabel}>
            ${label}
          </a>
        </li>
      `;
    })
    .join("")}</ul>`;

const mainWebsiteUrl = "https://williamhanlon.com/";

const heroTechnologies = ["Linux", "Proxmox", "Docker", "Codex", "Claude Code", "Python", "Kubernetes", "GitHub Actions", "Ansible"];

// Projects that actually run on William's own hardware get the status line.
const hostingNotes: Record<string, string> = {
  ihategcse: "Self-hosted on my homelab",
  days: "Running on my Proxmox homelab",
};


// Flat cut-paper shapes printed behind the photo and screenshots. They overlap
// with multiply blending so crossings read like a riso misregistration.
const blobPaths = {
  a: "M191.0 88.0C190.5 109.5 181.9 156.0 163.3 169.6C144.7 183.2 103.2 170.4 79.4 169.8C55.6 169.2 29.5 181.9 20.4 166.0C11.3 150.1 11.2 100.2 24.8 74.4C38.4 48.6 78.5 16.8 102.1 11.2C125.7 5.6 151.6 27.8 166.4 40.6C181.2 53.5 191.5 66.5 191.0 88.0Z",
  b: "M192.3 97.8C191.2 126.2 158.4 163.8 139.4 179.4C120.5 194.9 97.8 195.7 78.8 191.0C59.9 186.4 36.9 175.1 25.7 151.6C14.4 128.1 4.8 71.1 11.5 50.1C18.2 29.0 43.5 32.1 65.9 25.2C88.4 18.3 125.1 -3.3 146.2 8.8C167.2 20.9 193.5 69.4 192.3 97.8Z",
  c: "M196.1 83.7C196.6 105.1 168.2 153.7 150.8 173.3C133.4 192.9 114.5 209.1 91.6 201.2C68.7 193.4 23.9 149.0 13.4 126.3C2.9 103.6 20.4 82.3 28.4 65.3C36.4 48.3 41.4 27.8 61.3 24.4C81.2 21.0 125.4 35.1 147.9 45.0C170.3 54.9 195.7 62.3 196.1 83.7Z",
  d: "M171.0 105.0C174.8 126.1 173.2 141.5 155.9 155.9C138.6 170.3 88.6 197.6 67.4 191.4C46.2 185.1 34.2 138.4 28.7 118.4C23.2 98.4 28.0 88.7 34.5 71.6C41.0 54.4 51.4 22.8 67.8 15.7C84.2 8.7 115.8 14.4 133.0 29.2C150.2 44.1 167.2 83.9 171.0 105.0Z",
  e: "M175.9 93.3C172.5 117.2 157.2 145.6 141.1 160.4C125.1 175.2 98.3 182.9 79.7 182.2C61.0 181.5 40.0 172.9 29.2 156.1C18.4 139.2 8.1 101.6 14.7 81.1C21.3 60.7 44.2 43.9 68.6 33.2C93.0 22.6 143.2 7.1 161.1 17.2C179.0 27.2 179.2 69.4 175.9 93.3Z",
} as const;

const squigglePath = "M4 14C18 4 30 4 42 12S66 22 80 12S106 2 120 10S146 20 156 12";

type SplashShape = { readonly blob: keyof typeof blobPaths; readonly tone: string; readonly slot: string };

const splashSets: Record<string, readonly SplashShape[]> = {
  hero: [
    { blob: "a", tone: "ochre", slot: "hero-1" },
    { blob: "b", tone: "sage", slot: "hero-2" },
    { blob: "e", tone: "coral", slot: "hero-3" },
  ],
  ihategcse: [
    { blob: "c", tone: "coral", slot: "shots-1" },
    { blob: "d", tone: "ochre", slot: "shots-2" },
  ],
  days: [
    { blob: "d", tone: "sage", slot: "shots-1" },
    { blob: "a", tone: "sky", slot: "shots-2" },
  ],
};

const renderSplash = (set: string, withSquiggle = false) => {
  const shapes = splashSets[set] ?? [];

  return `
    <div class="splash splash--${escapeHtml(set)}" aria-hidden="true">
      ${shapes
        .map(
          (shape) =>
            `<svg class="splash-shape" data-slot="${shape.slot}" data-tone="${shape.tone}" viewBox="0 0 200 200" preserveAspectRatio="none" focusable="false"><path d="${blobPaths[shape.blob]}" /></svg>`
        )
        .join("")}
      ${withSquiggle ? `<svg class="splash-squiggle" viewBox="0 0 160 24" focusable="false"><path d="${squigglePath}" /></svg>` : ""}
    </div>
  `;
};

const projectTones: Record<string, string> = { ihategcse: "coral", days: "sage" };

const splitList = (value: string) =>
  value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

const renderStackLine = (languages: string) =>
  `<p class="stack-line"><span class="visually-hidden">Built with </span>${splitList(languages)
    .map((language) => `<span>${escapeHtml(language)}</span>`)
    .join('<span class="stack-sep" aria-hidden="true">/</span>')}</p>`;

const expandIcon = `
  <svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
  </svg>
`;

const renderFeaturedProject = (project: FeaturedProject) => `
  <section data-tone="${projectTones[project.id] ?? "ochre"}" class="section-block featured-project${project.layout === "media-left" ? " featured-project--media-left" : ""}" id="${escapeHtml(project.id)}" aria-labelledby="${escapeHtml(project.id)}-heading" >
    <div class="featured-project-copy" data-scroll-reveal>
      <p class="eyebrow">${escapeHtml(project.eyebrow)}</p>
      <h2 id="${escapeHtml(project.id)}-heading">${escapeHtml(project.name)}</h2>
      <p class="featured-project-summary">${escapeHtml(project.summary)}</p>
      <p class="featured-project-description desktop-project-description">${escapeHtml(project.description)}</p>
      <details class="mobile-project-details">
        <summary>How it works</summary>
        <p class="featured-project-description">${escapeHtml(project.description)}</p>
      </details>
      ${project.stats.length ? `<dl class="featured-stats" aria-label="${escapeHtml(project.name)} project metrics">
        ${project.stats
          .map(
            (stat) => `
              <div>
                <dt>${escapeHtml(stat.value)}</dt>
                <dd>${escapeHtml(stat.label)}</dd>
              </div>
            `
          )
          .join("")}
      </dl>` : ""}
      <div class="featured-spec">
        ${hostingNotes[project.id] ? `<p class="status-line"><span class="status-dot" aria-hidden="true"></span>${escapeHtml(hostingNotes[project.id])}</p>` : ""}
        ${renderStackLine(project.languages)}
      </div>
      <div class="featured-project-actions">
        ${renderFeaturedProjectActions(project.links)}
      </div>
    </div>

    <div class="featured-project-media" data-scroll-reveal>
      ${renderSplash(project.id)}
      <div class="featured-screenshot-stack">
        ${project.screenshots
          .map(
            (screenshot, index) => `
              <figure class="featured-screenshot" data-shot="${index + 1}">
                <button
                  class="featured-screenshot-button"
                  type="button"
                  aria-label="Open ${escapeHtml(screenshot.caption)} full screen"
                  data-lightbox-src="${escapeHtml(screenshot.src)}"
                  data-lightbox-alt="${escapeHtml(screenshot.alt)}"
                  data-lightbox-caption="${escapeHtml(screenshot.caption)}"
                >
                  <img
                    src="${escapeHtml(screenshot.previewSrc ?? screenshot.src)}"
                    alt="${escapeHtml(screenshot.alt)}"
                    ${screenshot.width && screenshot.height ? `width="${screenshot.width}" height="${screenshot.height}"` : ""}
                    loading="${project.id === "ihategcse" && index === 0 ? "eager" : "lazy"}"
                    decoding="async"
                  />
                  <span class="featured-screenshot-zoom" aria-hidden="true">${expandIcon}</span>
                </button>
                <figcaption>${escapeHtml(screenshot.caption)}</figcaption>
              </figure>
            `
          )
          .join("")}
      </div>
    </div>

  </section>
`;

const renderHeroTechnologies = (technologies: readonly string[]) =>
  `<ul class="tool-list">${technologies.map((technology) => `<li>${escapeHtml(technology)}</li>`).join("")}</ul>`;

const renderCarouselSlides = (slides: readonly CarouselSlide[]) =>
  slides
    .map(
      (slide, index) => `
        <article class="carousel-slide" data-active="${index === 0}">
          <img
            src="${escapeHtml(slide.src)}"
            alt="${escapeHtml(slide.alt)}"
            class="carousel-image"
          />
          ${
            slide.callout
              ? `
                <div class="carousel-callout" data-variant="${escapeHtml(slide.callout.variant)}" aria-hidden="true">
                  <span class="carousel-callout-ring"></span>
                  <span class="carousel-callout-text">${escapeHtml(slide.callout.label)}</span>
                </div>
              `
              : ""
          }
        </article>
      `
    )
    .join("");

const renderCarouselDots = (slides: readonly CarouselSlide[]) =>
  slides
    .map(
      (_, index) => `
        <button
          class="carousel-dot"
          type="button"
          aria-label="Show slide ${index + 1}"
          aria-current="${index === 0}"
          data-index="${index}"
        ></button>
      `
    )
    .join("");

const renderProjects = (projects: readonly ProjectItem[]) =>
  projects
    .map(
      (project) => `
        <article class="project-item" data-scroll-reveal>
          <div class="project-meta">
            <h3>${escapeHtml(project.name)}</h3>
            <p class="project-kicker">${escapeHtml(project.type)}</p>
          </div>
          <div class="project-body">
            <p>${escapeHtml(project.description)}</p>
            ${renderStackLine(project.languages)}
          </div>
          ${renderLinks(project.links)}
        </article>
      `
    )
    .join("");

const formatPostDate = (date: string) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));

const renderPostMeta = (post: BlogPost) => `
  <div class="post-meta">
    <time datetime="${escapeHtml(post.publishedAt)}">${escapeHtml(formatPostDate(post.publishedAt))}</time>
    <span aria-hidden="true">·</span>
    <span>${post.readingTime} min read</span>
  </div>
`;

const renderTagList = (tags: readonly string[]) =>
  tags.length
    ? `<ul class="post-tags" aria-label="Topics">${tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join("")}</ul>`
    : "";

const renderBlogNav = (label = "Portfolio", href = "/") => `
  <nav class="blog-nav" aria-label="Primary navigation">
    <a class="blog-wordmark" href="/">WH<span aria-hidden="true">/</span><small>Field notes</small></a>
    <a class="quiet-nav-link" href="${href}"><span aria-hidden="true">←</span> ${label}</a>
  </nav>
`;

const renderBlogIndexHtml = () => `
  <main class="blog-shell blog-index" aria-labelledby="blog-heading">
    ${renderBlogNav()}
    <header class="blog-masthead">
      <p class="eyebrow">Writing</p>
      <h1 id="blog-heading">Notes from the build</h1>
      <p>Project write-ups, engineering decisions, and things I learned by making them work.</p>
    </header>
    <section class="post-index" aria-label="Published articles">
      ${
        blogPosts.length
          ? blogPosts
              .map(
                (post, index) => `
                  <article class="post-preview${index === 0 ? " post-preview-featured" : ""}">
                    <a class="post-preview-link" href="/blog/${escapeHtml(post.slug)}" aria-label="Read ${escapeHtml(post.title)}">
                      <div class="post-preview-copy">
                        <p class="post-number" aria-hidden="true">${String(index + 1).padStart(2, "0")}</p>
                        ${renderPostMeta(post)}
                        <h2>${escapeHtml(post.title)}</h2>
                        <p class="post-summary">${escapeHtml(post.summary)}</p>
                        ${renderTagList(post.tags)}
                        <span class="post-read-more">Read article <span aria-hidden="true">→</span></span>
                      </div>
                      ${
                        post.coverImage
                          ? `<figure class="post-preview-image"><img src="${escapeHtml(post.coverImage)}" alt="${escapeHtml(post.coverAlt ?? "")}" loading="${index === 0 ? "eager" : "lazy"}" decoding="async"></figure>`
                          : ""
                      }
                    </a>
                  </article>
                `
              )
              .join("")
          : `<div class="blog-empty"><p class="eyebrow">In progress</p><h2>The first note is being written</h2><p>Check back soon for project write-ups and technical field notes.</p></div>`
      }
    </section>
    <footer class="blog-footer"><span>William Hanlon</span><span>Ely, UK</span></footer>
  </main>
`;

const renderBlogPostHtml = (post: BlogPost) => `
  <main class="blog-shell article-shell">
    ${renderBlogNav("All writing", "/blog")}
    <article class="blog-article" aria-labelledby="article-heading">
      <header class="article-header">
        <p class="eyebrow">Project note</p>
        <h1 id="article-heading">${escapeHtml(post.title)}</h1>
        <p class="article-deck">${escapeHtml(post.summary)}</p>
        <div class="article-details">
          ${renderPostMeta(post)}
          ${renderTagList(post.tags)}
        </div>
      </header>
      ${
        post.coverImage
          ? `<figure class="article-cover"><img src="${escapeHtml(post.coverImage)}" alt="${escapeHtml(post.coverAlt ?? "")}" loading="eager" decoding="async"><figcaption>${escapeHtml(post.coverAlt ?? "")}</figcaption></figure>`
          : ""
      }
      <div class="blog-prose">${post.html}</div>
      <footer class="article-footer">
        <p>Thanks for reading.</p>
        <a class="quiet-nav-link" href="/blog"><span aria-hidden="true">←</span> Back to all writing</a>
      </footer>
    </article>
  </main>
`;

const renderBlogNotFoundHtml = () => `
  <main class="blog-shell blog-not-found">
    ${renderBlogNav("All writing", "/blog")}
    <div>
      <p class="eyebrow">404</p>
      <h1>That note isn't here</h1>
      <p>It may have moved, or the address may be incomplete.</p>
      <a class="button-link primary-link" href="/blog">Browse all writing</a>
    </div>
  </main>
`;

const renderCardHtml = () => `
  <main class="card-page" aria-labelledby="card-name">
    <section class="business-card" aria-label="William Hanlon business card">
      <div class="business-card-header">
        <div class="business-card-heading">
          <div>
            <p class="business-card-label">Business card</p>
            <h1 id="card-name">${escapeHtml(siteData.name)}</h1>
          </div>
          <figure class="business-card-photo">
            <img
              src="/card-photo-v2.jpg"
              alt="William Hanlon"
              loading="eager"
              decoding="async"
            />
          </figure>
        </div>
        <div class="business-card-intro">
          <p class="business-card-role">${escapeHtml(siteData.context)}</p>
          <p class="business-card-summary">${escapeHtml(siteData.intro)}</p>
        </div>
      </div>

      <div class="business-card-links" aria-label="Contact links">
        <a class="business-card-primary" href="${mainWebsiteUrl}">williamhanlon.com</a>
        <a class="business-card-link" href="mailto:${escapeHtml(siteData.contact.email)}">
          <span>Email</span>
          <strong>${escapeHtml(siteData.contact.email)}</strong>
        </a>
        <a class="business-card-link" href="${escapeHtml(siteData.contact.github)}" target="_blank" rel="noopener noreferrer">
          <span>GitHub</span>
          <strong>github.com/stackwill</strong>
        </a>
        <a class="business-card-link" href="${escapeHtml(siteData.contact.linkedin)}" target="_blank" rel="noopener noreferrer">
          <span>LinkedIn</span>
          <strong>linkedin.com/in/william-hanlon-38511b41b</strong>
        </a>
        <div class="business-card-link" aria-label="Location">
          <span>Location</span>
          <strong>${escapeHtml(siteData.location)}</strong>
        </div>
      </div>

      <div class="opportunity-card" aria-label="Opportunity interests">
        <p class="opportunity-card-title">Open to</p>
        <p>Internships, junior opportunities, software projects, infrastructure work, and technical work experience.</p>
      </div>
    </section>
  </main>
`;

export const renderAppHtml = () => `
  <main class="page-shell">
    <header class="hero" id="intro">
      <div class="hero-copy">
        <p class="hero-context">
          <span>${escapeHtml(siteData.context)}</span>
          <span class="hero-separator" aria-hidden="true">·</span>
          <span>${escapeHtml(siteData.location)}</span>
        </p>
        <h1>${escapeHtml(siteData.name)}</h1>
        <p class="hero-intro">${escapeHtml(siteData.intro)}</p>
        <p class="hero-availability">${escapeHtml(siteData.availability)}</p>
        <div class="hero-actions">
          <a class="button-link primary-link" href="mailto:${escapeHtml(siteData.contact.email)}">Email me</a>
          <a class="button-link social-link" href="${escapeHtml(siteData.contact.github)}" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">${githubLogo}</a>
          <a class="button-link social-link" href="${escapeHtml(siteData.contact.linkedin)}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">${linkedinLogo}</a>
        </div>
        <div class="hero-tech" aria-label="Technologies I use or am interested in">
          <p class="eyebrow">Tools I use</p>
          ${renderHeroTechnologies(heroTechnologies)}
        </div>
      </div>
      <section class="hero-media" aria-label="Placement image carousel">
        ${renderSplash("hero", true)}
        <div class="carousel-shell">
          <div class="carousel-viewport">
            ${renderCarouselSlides(siteData.carouselSlides)}
          </div>
          <div class="carousel-controls">
            <div class="carousel-dots" role="tablist" aria-label="Carousel pagination">
              ${renderCarouselDots(siteData.carouselSlides)}
            </div>
            <p class="carousel-status">
              <span class="carousel-status-value">1/${siteData.carouselSlides.length}</span>
            </p>
          </div>
          <div class="carousel-outcome-host">${renderCarouselOutcome(siteData.carouselSlides[0])}</div>
        </div>
      </section>
    </header>

    ${renderFeaturedProject(siteData.featuredProject)}

    <section class="overview-grid" id="overview" aria-label="Core experience summary">
      <article class="info-panel" data-tone="ochre" data-scroll-reveal>
        <div class="section-heading compact">
          <p class="eyebrow">${escapeHtml(siteData.placement.eyebrow)}</p>
          <h2>${renderMissionGlobalDisplayText()}</h2>
        </div>
        <p class="panel-copy">${renderMissionGlobalText(siteData.placement.caption)}</p>
      </article>

      <article class="info-panel" data-tone="sage" data-scroll-reveal>
        <div class="section-heading compact">
          <p class="eyebrow">Systems</p>
          <h2 id="infrastructure-heading">Infrastructure</h2>
        </div>
        ${renderBulletList(siteData.infrastructure.slice(0, 5), "panel-list")}
      </article>
    </section>

    ${renderFeaturedProject(siteData.daysProject)}

    <section class="overview-grid" id="capabilities" aria-label="Delivery and development summary">
      <article class="info-panel info-panel--delivery" data-tone="sky" data-scroll-reveal>
        <div class="section-heading compact">
          <p class="eyebrow">Delivery</p>
          <h2 id="delivery-heading">Deployment and ops</h2>
        </div>
        ${renderBulletList(siteData.delivery, "panel-list")}
      </article>

      <article class="info-panel info-panel--ai" data-tone="coral" data-scroll-reveal>
        <div class="section-heading compact">
          <p class="eyebrow">Focus</p>
          <h2 id="ai-heading">AI-based development</h2>
        </div>
        ${renderBulletList(siteData.ai, "panel-list")}
      </article>
    </section>

    <section class="section-block sticky-section" id="projects" aria-labelledby="projects-heading">
      <div class="section-heading section-header sticky-heading" data-scroll-reveal>
        <p class="eyebrow">Projects</p>
        <h2 id="projects-heading">Other selected work</h2>
      </div>
      <div class="project-list">
        ${renderProjects(siteData.projects)}
      </div>
    </section>

    <section class="section-block contact-section sticky-section" id="contact" aria-labelledby="contact-heading">
      <div class="section-heading section-header sticky-heading" data-scroll-reveal>
        <p class="eyebrow">Contact</p>
        <h2 id="contact-heading">Get in touch</h2>
        <svg class="heading-squiggle" viewBox="0 0 160 24" aria-hidden="true" focusable="false"><path d="${squigglePath}" /></svg>
        <p class="section-note">Email is the quickest way to reach me</p>
      </div>
      <div class="contact-grid" data-scroll-reveal>
        <p class="contact-copy">If you'd like to talk about internships, junior roles, software, DevOps, sysadmin work, infrastructure or AI, email me.</p>
        <div class="hero-actions">
          <a class="button-link primary-link" href="mailto:${escapeHtml(siteData.contact.email)}">${escapeHtml(siteData.contact.email)}</a>
          <a class="button-link social-link" href="${escapeHtml(siteData.contact.github)}" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">${githubLogo}</a>
          <a class="button-link social-link" href="${escapeHtml(siteData.contact.linkedin)}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">${linkedinLogo}</a>
        </div>
      </div>
    </section>
  </main>
`;

export const renderPageHtml = (pathname = "/") => {
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";

  if (normalizedPath === "/card") {
    return renderCardHtml();
  }

  if (normalizedPath === "/blog") {
    return renderBlogIndexHtml();
  }

  if (normalizedPath.startsWith("/blog/")) {
    const slug = decodeURIComponent(normalizedPath.slice("/blog/".length));
    const post = blogPosts.find((candidate) => candidate.slug === slug);
    return post ? renderBlogPostHtml(post) : renderBlogNotFoundHtml();
  }

  return renderAppHtml();
};

export const getPageMetadata = (pathname = "/") => {
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";

  if (normalizedPath === "/blog") {
    return {
      title: `Writing — ${siteData.name}`,
      description: "Project write-ups, engineering decisions, and field notes from William Hanlon.",
    };
  }

  if (normalizedPath.startsWith("/blog/")) {
    const slug = decodeURIComponent(normalizedPath.slice("/blog/".length));
    const post = blogPosts.find((candidate) => candidate.slug === slug);

    if (post) {
      return { title: `${post.title} — ${siteData.name}`, description: post.summary };
    }
  }

  if (normalizedPath === "/card") {
    return { title: `${siteData.name} — Business card`, description: siteData.intro };
  }

  return {
    title: siteData.name,
    description: `Portfolio site for ${siteData.name}, a ${siteData.context} interested in software, infrastructure, Linux systems, and AI.`,
  };
};
