# IHateGCSE Outcome Story Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reframe the featured IHateGCSE content around Will's motivation, revision outcome, and genuine classmate adoption.

**Architecture:** Keep the existing typed content model, renderer, layout, screenshots, project statistics, links, and technology badges unchanged. Update only the `featuredProject` copy in the central site content file, then verify the statically prerendered production output.

**Tech Stack:** TypeScript, Vite, Bun, static prerendering

---

### Task 1: Rewrite the featured project story

**Files:**
- Modify: `src/content/site.ts:113-141`

- [ ] **Step 1: Replace the summary and description**

Use an outcome-led summary. In the description, explain that Will built the site because he wanted to complete real past papers on a computer, avoid printing and unreliable self-marking, and receive immediate feedback grounded in official mark schemes. State that it became especially useful for science revision and was subsequently used by classmates who requested more content.

- [ ] **Step 2: Replace the three technical feature blocks**

Use these reader-focused titles and subjects:

- `Why I built it`: digital past-paper practice without printing or self-marking.
- `Used by classmates`: students in Will's year used it and requested additional papers or subjects.
- `How it helps`: answers receive immediate feedback based on official mark schemes.

- [ ] **Step 3: Build the production site**

Run: `bun run build`

Expected: Vite and the prerender script complete successfully and produce `dist/index.html`.

- [ ] **Step 4: Inspect the generated content and Git diff**

Run: `rg -n "Why I built it|Used by classmates|How it helps" dist/index.html && git diff --check && git diff -- src/content/site.ts`

Expected: All three feature titles appear in the prerendered HTML, `git diff --check` reports no errors, and only the approved featured-project copy has changed.

- [ ] **Step 5: Commit the implementation**

```bash
git add src/content/site.ts
git commit -m "Reframe IHateGCSE around student impact"
```
