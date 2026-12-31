# Project memory

## Product intent & audience

- "Olive & Ember" — premium/fine-dining restaurant marketing site, agency-polished feel.
- Audience: potential diners on desktop, laptop, tablet, and mobile; goals are viewing menu/gallery and reaching the reservation/contact flow.
- Fully fictional demo site: no real business info, no payments, no login, no database.
- Plan approved with five adjustments: beverages (mocktails, fresh juices) replace wine selection; all info stays fictional; WhatsApp uses a clearly marked placeholder (no real number); contact form stays in honest demo mode (no pretend sending); map is an illustrative demo visual, not a fake real-world location.

## Brand personality & voice

- Luxury, elegant, warm, inviting — refined but not cold.
- Fire/ember + olive motif: wood-fired, seasonal, rustic-refined positioning.
- Copy concise and refined; all business details, testimonials, and contact info clearly labeled as demo placeholders.

## Visual design & UX direction

- Palette: warm olive greens, deep charcoal, ember-orange accents, soft cream backgrounds, thin gold divider lines.
- Typography: elegant serif display headlines, clean readable sans-serif body.
- Layout: generous white space; two-column About with layered imagery; uneven editorial gallery grid; features strip with Lucide icons (private dining, seasonal produce, events, premium mocktails/fresh juices/beverages).
- Nav: transparent over hero → solid dark with shadow on scroll; smooth scrolling with active-section highlight; mobile hamburger → full-screen menu; keyboard-accessible.
- Hero: full-screen food photo, large serif title, tagline, dual CTAs ("Reserve a Table", "View Menu").
- Menu: category tabs (Starters, Mains, Desserts, Drinks) with name/description/price, clearly sample content.
- Testimonials: placeholder reviews with star ratings, labeled as samples.
- Contact: fictional demo details, demo-mode form with confirmation notice stating no message was sent, illustrative demo map, floating WhatsApp button with marked placeholder number.
- Footer: logo, quick links, hours, social icons, demo copyright.
- Quality bar: no overlap, no horizontal scroll, all images load, accessible nav/buttons, semantic/SEO-friendly structure, fast loading; test all breakpoints.

## Decisions, constraints & rationale

- Stack constraints: Vite + React, JSX, Tailwind, lucide-react icons, `@/` path alias; no extra UI/icon packages (per `.bolt/prompt`).
- Strict demo-content policy (user-requested): no real WhatsApp number, no fake message sending, no fake real-world map location — all placeholders explicitly marked.
- No auth, database, or payment functionality.

## Open questions & assumptions

- No real business details will be supplied for now; placeholders are intentional, not pending replacements.
- Real backend/booking integration remains a possible future step.
- Final imagery choices may benefit from client input later.