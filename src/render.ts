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

const languageBadgeStyles: Record<string, { readonly color: string; readonly logo: string; readonly logoColor: string }> = {
  ansible: { color: "EE0000", logo: "ansible", logoColor: "white" },
  claudecode: { color: "D97757", logo: "claude", logoColor: "white" },
  docker: { color: "2496ED", logo: "docker", logoColor: "white" },
  githubactions: { color: "2088FF", logo: "githubactions", logoColor: "white" },
  go: { color: "00ADD8", logo: "go", logoColor: "white" },
  linux: { color: "FCC624", logo: "linux", logoColor: "171717" },
  lua: { color: "2C2D72", logo: "lua", logoColor: "white" },
  kubernetes: { color: "326CE5", logo: "kubernetes", logoColor: "white" },
  nodedotjs: { color: "5FA04E", logo: "nodedotjs", logoColor: "white" },
  proxmox: { color: "E57000", logo: "proxmox", logoColor: "white" },
  python: { color: "3776AB", logo: "python", logoColor: "white" },
  javascript: { color: "F7DF1E", logo: "javascript", logoColor: "171717" },
  bun: { color: "282421", logo: "bun", logoColor: "white" },
  sqlite: { color: "003B57", logo: "sqlite", logoColor: "white" },
  rust: { color: "CE422B", logo: "rust", logoColor: "white" },
  typescript: { color: "3178C6", logo: "typescript", logoColor: "white" },
};

const heroTechnologies = ["Linux", "Proxmox", "Docker", "Codex", "Claude Code", "Python", "Kubernetes", "GitHub Actions", "Ansible"];

const getBadgeStyle = (label: string) => {
  const slug = label.toLowerCase().replace(/\./g, "dot").replace(/[^a-z0-9]+/g, "");
  return {
    badge: languageBadgeStyles[slug] ?? {
      color: "655F58",
      logo: "code",
      logoColor: "white",
    },
    slug,
  };
};

const renderBadgeImage = (label: string, className: string) => {
  const { badge } = getBadgeStyle(label);

  if (label === "Codex") {
    return `
      <img
        class="${className}"
        src="/codex-badge.svg"
        alt="Codex"
        loading="lazy"
        decoding="async"
      />
    `;
  }

  const src = `https://img.shields.io/badge/${encodeURIComponent(label)}-${badge.color}?style=flat-square&logo=${encodeURIComponent(badge.logo)}&logoColor=${encodeURIComponent(badge.logoColor)}`;

  return `
    <img
      class="${className}"
      src="${escapeHtml(src)}"
      alt="${escapeHtml(label)}"
      loading="lazy"
      decoding="async"
    />
  `;
};

const renderLanguageBadges = (languages: string) =>
  `<ul class="language-badge-list">${languages
    .split(",")
    .map((language) => language.trim())
    .filter(Boolean)
    .map((language) => `<li>${renderBadgeImage(language, "language-badge")}</li>`)
    .join("")}</ul>`;

const renderFeaturedProject = (project: FeaturedProject) => `
  <section class="section-block featured-project folio-page${project.layout === "media-left" ? " featured-project--media-left" : ""}" id="${escapeHtml(project.id)}" aria-labelledby="${escapeHtml(project.id)}-heading" data-scroll-progress data-folio-section="${escapeHtml(project.id)}">
    <div class="featured-project-copy" data-scroll-reveal>
      <p class="eyebrow">${escapeHtml(project.eyebrow)}</p>
      <h2 id="${escapeHtml(project.id)}-heading">
        <span class="featured-project-title-text" data-title="${escapeHtml(project.name)}">${escapeHtml(project.name)}</span>
      </h2>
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
      ${renderLanguageBadges(project.languages)}
      <div class="featured-project-actions">
        ${renderFeaturedProjectActions(project.links)}
      </div>
    </div>

    <div class="featured-project-media" data-scroll-reveal>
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
                  <span class="featured-screenshot-zoom" aria-hidden="true">
                    <span></span>
                    View
                  </span>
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
  `<ul class="tech-badge-list">${technologies
    .map((technology) => `<li>${renderBadgeImage(technology, "tech-badge")}</li>`)
    .join("")}</ul>`;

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
      (project, index) => `
        <article class="project-item" data-scroll-reveal>
          <div class="project-meta">
            <div class="project-kicker-row">
              <p class="project-kicker">${escapeHtml(project.type)}</p>
              <span class="project-number" aria-hidden="true">0${index + 1}</span>
            </div>
            <h3>${escapeHtml(project.name)}</h3>
          </div>
          <div class="project-body">
            ${renderLanguageBadges(project.languages)}
            <p>${escapeHtml(project.description)}</p>
            ${renderLinks(project.links)}
          </div>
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
      <h1 id="blog-heading">Notes from<br>the build.</h1>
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
                        <span class="post-read-more">Read article <span aria-hidden="true">↗</span></span>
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
          : `<div class="blog-empty"><p class="eyebrow">In progress</p><h2>The first note is being written.</h2><p>Check back soon for project write-ups and technical field notes.</p></div>`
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
      <h1>That note isn't here.</h1>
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
    <header class="hero folio-page" id="intro" data-folio-section="intro">
      <div class="hero-copy" data-scroll-reveal>
        <p class="eyebrow">Portfolio</p>
        <h1>${escapeHtml(siteData.name)}</h1>
        <p class="hero-context">
          <span class="hero-stamp">${escapeHtml(siteData.context)}</span>
          <span class="hero-separator" aria-hidden="true">·</span>
          <span>${escapeHtml(siteData.location)}</span>
        </p>
        <p class="hero-intro">${escapeHtml(siteData.intro)}</p>
        <p class="hero-availability">${escapeHtml(siteData.availability)}</p>
        <div class="hero-actions">
          <a class="button-link primary-link" href="mailto:${escapeHtml(siteData.contact.email)}">Email me</a>
          <a class="button-link social-link" href="${escapeHtml(siteData.contact.github)}" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">${githubLogo}</a>
          <a class="button-link social-link" href="${escapeHtml(siteData.contact.linkedin)}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">${linkedinLogo}</a>
        </div>
        <div class="hero-tech" aria-label="Technologies I use or am interested in">
          <div class="hero-tech-heading">
            <p class="eyebrow">Technologies</p>
          </div>
          ${renderHeroTechnologies(heroTechnologies)}
        </div>
      </div>
      <section class="hero-media" aria-label="Placement image carousel" data-scroll-reveal>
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
      <a class="scroll-cue" href="#ihategcse">
        <span>My best work <em>(yet)</em></span>
        <svg class="scroll-cue-arrow" width="20" height="28" viewBox="0 0 20 28" fill="none" aria-hidden="true">
          <path d="M10 2v23m-7-7 7 7 7-7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </a>
    </header>

    ${renderFeaturedProject(siteData.featuredProject)}

    <section class="overview-grid folio-page" id="overview" aria-label="Core experience summary" data-folio-section="overview">
      <article class="info-panel" data-scroll-reveal>
        <div class="section-heading compact">
          <p class="eyebrow">${escapeHtml(siteData.placement.eyebrow)}</p>
          <h2>${renderMissionGlobalDisplayText()}</h2>
        </div>
        <p class="panel-copy">${renderMissionGlobalText(siteData.placement.caption)}</p>
      </article>

      <article class="info-panel" data-scroll-reveal>
        <div class="section-heading compact">
          <p class="eyebrow">Systems</p>
          <h2 id="infrastructure-heading">Infrastructure</h2>
        </div>
        ${renderBulletList(siteData.infrastructure.slice(0, 5), "panel-list")}
      </article>
    </section>

    ${renderFeaturedProject(siteData.daysProject)}

    <section class="overview-grid folio-page" id="capabilities" aria-label="Delivery and development summary" data-folio-section="capabilities">
      <article class="info-panel info-panel--delivery" data-scroll-reveal>
        <div class="section-heading compact">
          <p class="eyebrow">Delivery</p>
          <h2 id="delivery-heading">Deployment and ops</h2>
        </div>
        ${renderBulletList(siteData.delivery, "panel-list")}
      </article>

      <article class="info-panel info-panel--ai" data-scroll-reveal>
        <div class="section-heading compact">
          <p class="eyebrow">Focus</p>
          <h2 id="ai-heading">AI-based development</h2>
        </div>
        ${renderBulletList(siteData.ai, "panel-list")}
      </article>
    </section>

    <section class="section-block sticky-section projects-scene folio-page" id="projects" aria-labelledby="projects-heading" data-scroll-progress data-folio-section="projects">
      <div class="section-heading section-header sticky-heading" data-scroll-reveal>
        <p class="eyebrow">Projects</p>
        <h2 id="projects-heading">Other selected work</h2>
        <p class="mobile-swipe-note">Swipe to browse</p>
      </div>
      <div class="project-list">
        ${renderProjects(siteData.projects)}
      </div>
    </section>

    <section class="section-block contact-section sticky-section folio-page" id="contact" aria-labelledby="contact-heading" data-scroll-progress data-folio-section="contact">
      <div class="section-heading section-header sticky-heading" data-scroll-reveal>
        <p class="eyebrow">Contact</p>
        <h2 id="contact-heading">Get in touch</h2>
        <p class="section-note">Best first step: email me directly.</p>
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
