---
name: hard-bitten-softie-design
description: Design and implement the Hard-Bitten Softie website in keeping with its message, audience, editorial visual identity, and Astro conventions.
---

# Hard-Bitten Softie: website design system

The website tag is 'Hard-Bitten Softie' but the domain name is
now richardwbownauthor.com. This is an author site for novelist Richard W. Bown. His years in software are context, not the site's headline or identity. The site is not a consultancy pitch, résumé, or technology publication; it is a literary-author site showcasing Richard's novels and the human concerns behind them. The site is built with Astro and Tailwind CSS, and it is deployed to GitHub Pages.

## 1. Message and purpose

### Core positioning

Author site for Richard W. Bown, a contemporary literary fiction author. The site is designed to make his novels the main focus, then gently introduce readers to the person behind them.

### Who is this site for?

The user is a reader of contemporary literery-leaning fiction. They like to be challenged by what they read and not spoon fed work. They are light hearted, balanced and not too concerned about book genre. The constraint is finding their next favourite new author. someone who can be with them for a long time - someone whose work they return to.

### What the site is for

The user should experience a feeling of contentment and general warmth on landing on the page. The author is a person that they want to get to know through their work, and that his work is subtle, careful and thoughtful. The user should immediately notice that the books are clean, well designed and look competent. The books are the star.

### Themes and voice

Confident, open, literary, human, warm, grounded, understated, personal, and shaped by words and book artwork. The site should feel like a literary-author site rather than a product-marketing site.

## 2. Audience and context

### Primary audience (inferred)

Readers discovering Richard through a novel, a recommendation, or a search. They want to get to know the author and his work and feel
comfortable that they could talk to him.

### Reader context

- Many visitors may arrive directly on a book or author page and may not know Richard or the site beforehand.
- They may be browsing on a phone, scanning between other tasks, or reading closely on a larger screen. Make the main message and book discovery work in both contexts.
- Treat the visitor as a reader, not a lead. Make book and newsletter actions clear, but avoid pressure, urgency tricks, and sales-funnel language.
- Keep newsletter expectations transparent. The current promise is occasional book-related email, with no spam and the ability to unsubscribe.
- Make consent and privacy understandable. Analytics is consent-gated, and declining it should not impair the site.

These are useful working assumptions from the current content and interactions, not claims about measured user research.

## 3. UI principles

### Editorial, not templated

- Build a literary, independent-author atmosphere: understated, personal, and shaped by words and book artwork.
- Give content a clear reading order and generous breathing room. Let a few deliberate typographic moments carry the identity.
- Treat the books as the stars: use their covers, concise hooks, human stakes, and clear paths to their own sites.
- Put the books before the author's portrait and biography. Keep the author introduction concise, personal, and after the books.
- Prefer simple, purposeful page compositions to repeated generic cards,
  dashboards, badges, or product-marketing sections.
- Keep surfaces mostly flat and square-edged. A border or background panel should clarify a section, not make every item look like a component tile.

### Tone and visual restraint

- Warm, grounded, literary, human and confident. Introduce Richard first as an author; keep his technology career in the background.
- Use one fixed warm near-black, off-white, and terracotta palette. Do not add a light/dark theme switch.
- No gradients, excessive rounded cards, generic SaaS styling, excessive
  animation, or decorative icons without a clear purpose.
- Use icons only where they aid a familiar control, such as the mobile menu or search. Do not let them compete with titles, words, or book covers.
- Avoid cold blue product palettes, glossy effects, oversized interface chrome, and unnecessary visual novelty.

### Typography

- Use DM Sans for headings and body text: clear, confident, and consistent.
- Use EB Garamond sparingly for an occasional literary detail, such as a featured-book hook. It should remain an accent, not a second voice.
- Keep heading hierarchy, line length, and line spacing comfortable and breathable. Establish hierarchy with size, weight, and whitespace rather than extra typefaces.
- Avoid introducing another typeface unless there is a specific, compelling editorial reason.

### Color palette

Use one fixed warm-dark theme throughout the site. These are the current tokens
in `src/styles/theme.css`; reuse them rather than adding one-off colors.

| Token             | Value     |
| ----------------- | --------- |
| Background        | `#27231f` |
| Foreground        | `#f1eadf` |
| Accent            | `#e08a68` |
| Accent foreground | `#27231f` |
| Muted surface     | `#474038` |
| Muted text        | `#bdb2a4` |
| Border            | `#6d5e50` |

Avoid cold blue product palettes, pure black and white, and glossy effects.
