# Project memory

## Product intent & audience

- "Olive & Ember" — premium/fine-dining restaurant marketing site, agency-polished feel.
- Audience: potential diners on desktop, laptop, tablet, and mobile; goals are viewing menu/gallery and reaching the reservation/contact flow.
- Fully fictional demo site: no real business info, no payments, no login, no database.
- Approved scope: beverages are strictly non-alcoholic (mocktails, fresh juices); all info stays fictional; no fake sending, no fake real-world map; no sections may be removed.

## Brand personality & voice

- Luxury, elegant, warm, inviting — refined but not cold.
- Fire/ember + olive motif: wood-fired, seasonal, rustic-refined positioning.
- Copy concise and refined; all business details, testimonials, and contact info clearly labeled as demo placeholders.

## Visual design & UX direction

- Palette: warm olive greens, deep charcoal, ember-orange accents, soft cream backgrounds, thin gold divider lines.
- Typography: elegant serif display headlines, clean readable sans-serif body.
- Layout: generous white space; two-column About with layered imagery; uneven editorial gallery grid; features strip with Lucide icons (private dining, seasonal produce, events, premium mocktails/fresh juices).
- Nav: transparent over hero → solid dark with shadow on scroll; smooth scrolling with active-section highlight; mobile hamburger → full-screen menu; keyboard-accessible.
- Hero: full-screen food photo, large serif title, tagline, dual CTAs ("Reserve a Table", "View Menu").
- Menu: category tabs (Starters, Mains, Desserts, Drinks) with name/description/price, clearly sample content; zero-alcohol drink descriptions only.
- Reservation modal: focus moves into form on open, focus trapped while open, focus returns to trigger on close; Escape and backdrop-click close; demo-mode notice associated with the form for screen readers.
- Contact: fictional demo details, demo-mode form with confirmation notice stating no message was sent, illustrative demo map, WhatsApp button that shows a "demo placeholder — no number connected" notice instead of opening a chat; placeholder number kept (no real number, stored nowhere).
- Social links: rendered as non-navigating demo buttons (no placeholder hrefs) with a visible "demo" note plus screen-reader labels.
- Footer: logo, quick links, hours, social icons, demo copyright.
- Quality bar: no overlap, no horizontal scroll, all images load, accessible nav/buttons/forms, semantic/SEO-friendly structure, fast loading; verify all breakpoints and every interactive element.

## Decisions, constraints & rationale

- Stack constraints: Vite + React, JSX, Tailwind, lucide-react icons, `@/` path alias; no extra UI/icon packages (per `.bolt/prompt`).
- Strict demo-content policy (user-requested): no real WhatsApp number, no fake message sending or chat opening, no fake real-world map location, no payment functionality — all placeholders explicitly marked and non-misleading.
- Alcohol-free content policy: any alcoholic beverage mentions (e.g., wine-based descriptions) replaced with non-alcoholic alternatives.
- Design is approved and locked: fixes must not change the visual design or remove sections.
- Verification gates: `npm run build`, `npm run lint`, `npm run typecheck` must pass; as of last run all three passed.

## Open questions & assumptions

- No real business details will be supplied for now; placeholders are intentional, not pending replacements.
- Real backend/booking integration remains a possible future step.
- Final imagery choices may benefit from client input later.