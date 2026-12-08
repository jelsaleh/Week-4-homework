---
name: accessibility
description: Apply WCAG 2.2 accessibility practices whenever building, reviewing, or changing user interfaces, components, HTML, forms, or styling. Ensures people using screen readers, keyboards, or other assistive technology can use everything.
---

# Accessibility

Enterprise software must be usable by everyone, including people with disabilities. Meet WCAG 2.2 (level AA) and the POUR principles  Perceivable, Operable, Understandable, Robust. Accessibility is legally required (ADA, Section 508, European Accessibility Act) and often gates enterprise and government sales.

## When this applies
Any work on UI: HTML markup, components, forms, styling, colors, images, interactive widgets, or navigation.

## Rules
- **Use semantic HTML first.** Reach for real `<button>`, `<a>`, `<nav>`, `<h1>``<h6>`, `<label>`, `<table>` before `<div>`. Semantics give assistive tech meaning for free.
- **Every image needs alt text.** Meaningful images get descriptive alt; purely decorative ones get empty `alt=""`.
- **Everything works by keyboard.** All interactive elements reachable and operable with Tab/Enter/Space, with a visible focus indicator. Never remove focus outlines without replacing them.
- **Label every form input.** Associate a `<label>` with each field; show clear, specific errors tied to the field.
- **Meet color contrast.** At least 4.5:1 for text (3:1 for large text). Never use color alone to convey meaning  add text or icons.
- **Use ARIA only when needed.** Prefer native HTML; add ARIA roles/attributes only to fill gaps, and keep them accurate.
- **Respect user preferences.** Support reduced motion and text zoom to 200%; don't trap keyboard focus.
- **Structure with headings and landmarks** so screen-reader users can navigate logically.
- **Captions and transcripts** for audio and video.

## Checklist before shipping
- [ ] Works with keyboard only, with visible focus
- [ ] All images have appropriate alt text
- [ ] All form fields have labels and clear errors
- [ ] Color contrast meets 4.5:1 (3:1 large text)
- [ ] Semantic HTML / correct heading order used
