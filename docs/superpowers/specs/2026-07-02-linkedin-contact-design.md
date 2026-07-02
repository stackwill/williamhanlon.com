# LinkedIn Contact Integration

## Goal

Add William Hanlon's LinkedIn profile throughout the portfolio wherever personal contact links are presented.

## Design

- Store the LinkedIn URL in the existing centralized `siteData.contact` object.
- Add a compact LinkedIn icon button beside the existing GitHub icon button in the homepage hero and contact section.
- Match the existing pill styling, hover behavior, focus treatment, external-link behavior, and accessible labelling used by GitHub.
- Add a labelled LinkedIn row to the `/card` business-card page.
- Add LinkedIn to both machine-readable contact resources.

## Accessibility and Behavior

- The icon-only links will use `aria-label="LinkedIn profile"`.
- The LinkedIn logo SVG will be decorative and hidden from assistive technology.
- Every LinkedIn link will open in a new tab with `rel="noopener noreferrer"`.

## Scope

No layout redesign, new dependency, or unrelated content change is included. Existing responsive wrapping will accommodate the additional contact control.

## Verification

- Run the existing TypeScript check and production build with Bun.
- Confirm the generated site contains the LinkedIn URL in the hero, contact section, business-card page, and machine-readable resources.
