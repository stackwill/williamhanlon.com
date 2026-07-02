# LinkedIn Contact Integration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add William Hanlon's LinkedIn profile to every personal-contact surface on the portfolio.

**Architecture:** Extend the centralized contact data with one LinkedIn URL, then consume it in the existing HTML and machine-readable renderers. Reuse the current contact-button visual system with a local inline SVG so no dependency or remote asset is introduced.

**Tech Stack:** TypeScript, template-string HTML, CSS, Vite, Bun

---

### Task 1: Add LinkedIn to centralized contact data

**Files:**
- Modify: `src/content/site.ts:56-59`

- [ ] **Step 1: Add the LinkedIn URL**

Add this property to `siteData.contact`:

```ts
linkedin: "https://www.linkedin.com/in/william-hanlon-38511b41b/",
```

### Task 2: Render LinkedIn on human-facing contact surfaces

**Files:**
- Modify: `src/render.ts:76-83`
- Modify: `src/render.ts:337-351`
- Modify: `src/render.ts:374-377`
- Modify: `src/render.ts:458-461`
- Modify: `src/styles.css:259-267`

- [ ] **Step 1: Define the decorative LinkedIn SVG**

Add an inline `linkedinLogo` constant beside `githubLogo`, using `currentColor`, `aria-hidden="true"`, and `focusable="false"`:

```ts
const linkedinLogo = `
  <svg class="social-logo" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path
      fill="currentColor"
      d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V8.98h3.42v1.57h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.29ZM5.32 7.41a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.1 20.45H3.54V8.98H7.1v11.47Z"
    />
  </svg>
`;
```

Change the GitHub SVG class to `social-logo`, and replace the GitHub-only selectors with shared social selectors:

```css
.social-link {
  min-width: 2.9rem;
}

.social-logo {
  width: 1.25rem;
  height: 1.25rem;
  flex: 0 0 auto;
}
```

- [ ] **Step 2: Add LinkedIn beside GitHub in the hero and contact section**

Use this external icon link after each existing GitHub link, and update GitHub's class from `github-link` to `social-link`:

```ts
<a class="button-link social-link" href="${escapeHtml(siteData.contact.linkedin)}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">${linkedinLogo}</a>
```

- [ ] **Step 3: Add LinkedIn to the business-card route**

Insert this row after GitHub:

```ts
<a class="business-card-link" href="${escapeHtml(siteData.contact.linkedin)}" target="_blank" rel="noopener noreferrer">
  <span>LinkedIn</span>
  <strong>linkedin.com/in/william-hanlon-38511b41b</strong>
</a>
```

Keep the project-action GitHub class compatible by changing its class name from `github-link` to `social-link`.

### Task 3: Render LinkedIn in machine-readable resources

**Files:**
- Modify: `src/agent-resources.ts:31-36`
- Modify: `src/agent-resources.ts:87-94`

- [ ] **Step 1: Add LinkedIn to both contact lists**

Add the Markdown link to `renderPortfolioMarkdown`:

```ts
- LinkedIn: ${markdownLink("linkedin.com/in/william-hanlon-38511b41b", siteData.contact.linkedin)}
```

Add the URL to `renderCardMarkdown`:

```ts
- LinkedIn: ${siteData.contact.linkedin}
```

### Task 4: Verify and commit

**Files:**
- Verify: `src/content/site.ts`
- Verify: `src/render.ts`
- Verify: `src/styles.css`
- Verify: `src/agent-resources.ts`

- [ ] **Step 1: Run static checks and the production build**

Run:

```bash
bun run check
bun run build
```

Expected: both commands exit successfully; the build prerenders `/` and `/card`.

- [ ] **Step 2: Confirm coverage and inspect the diff**

Run:

```bash
rg -n "linkedin.com/in/william-hanlon-38511b41b|LinkedIn profile" src dist
git diff --check
git diff -- src/content/site.ts src/render.ts src/styles.css src/agent-resources.ts
```

Expected: LinkedIn occurs in centralized data, both visible pages, both machine-readable resources, and generated output; no whitespace errors are reported.

- [ ] **Step 3: Commit the implementation**

```bash
git add src/content/site.ts src/render.ts src/styles.css src/agent-resources.ts docs/superpowers/plans/2026-07-02-linkedin-contact.md
git commit -m "Add LinkedIn across portfolio contacts"
```
