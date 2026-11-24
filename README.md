# portfolio

Build a minimalist personal developer + research portfolio for Sathmi Liyanage

I want you to design and build a highly minimal, editorial personal portfolio for Sathmi Liyanage, a Computer Science undergraduate at Stanford who works across software engineering, information retrieval, applied AI, computational research, and writing.

This should NOT look like a startup landing page, generic developer portfolio, résumé template, or flashy design-agency site.

The core design philosophy is:

quiet, intelligent, editorial, technical, personal.

The site should feel 70% interesting / 30% impressive. The accomplishments should speak for themselves rather than being aggressively marketed.

A major aesthetic reference is adityarakshit.com: especially the extreme restraint, typography, whitespace, simple navigation, and willingness to leave the homepage almost empty.

Do NOT clone that site. Use the same philosophy of restraint to create an original portfolio suited to Sathmi.

1. Identity

The homepage identity should be:

sathmi liyanage

computer science @ stanford. testing whether the automated systems people depend on actually work.

Do not add a longer introduction to the homepage.

Sathmi's work spans several themes:

software engineering

search and information retrieval

applied AI

human-centered technology

computational research

understanding when automated systems fail

information, representation, and trust

storytelling and writing

Do not turn these into a tagline or buzzword list on the homepage.

Let them emerge naturally through the work.

2. Design philosophy

The site should feel more like:

a beautifully typeset personal index

an academic/researcher's personal website redesigned with exceptional taste

a small independent publication

a technical notebook

an editorial portfolio

and less like:

a SaaS landing page

a startup

a conventional portfolio template

LinkedIn

a résumé rendered as a website

The design should communicate confidence through restraint.

Avoid

Do NOT use:

gradients

glassmorphism

large rounded cards

pill-shaped containers everywhere

excessive borders

giant hero sections

oversized marketing headlines

colorful technology badges

skill progress bars

GitHub contribution widgets

statistics counters

testimonial sections

"My Journey" timelines

"What I Do" cards

generic icon grids

floating blobs

decorative illustrations

excessive animations

parallax

carousels

generic CTA buttons

"Let's work together"

"Explore my work"

"Passionate developer..."

"Turning ideas into reality..."

other generic portfolio copy

Do not fill whitespace simply because it exists.

Whitespace is intentional.

3. Visual system

Color

Use a restrained palette:

Background: warm off-white, approximately #FAF9F5

Primary text: very dark charcoal / near-black, not harsh pure black.

Secondary text: warm muted gray.

Accent: extremely pale butter yellow.

The yellow should ONLY appear in subtle interactive states:

hover

text links

underlines

perhaps text selection

Do NOT use yellow for large blocks, buttons, cards, backgrounds, or decorative shapes.

The default page should appear almost monochrome.

4. Typography

Typography is one of the most important parts of this website.

Use a beautiful, highly readable serif for almost everything.

The serif should feel contemporary/editorial rather than old-fashioned.

Possible characteristics:

elegant

slightly literary

excellent lowercase forms

beautiful italics

highly readable body copy

Use a monospace font very sparingly for technical metadata such as:

go · python · information retrieval

or

2026 — present

or small section indexes.

Do NOT make the site primarily monospace.

Use:

lowercase for headings and navigation

normal sentence capitalization for longer prose

Example:

research

but:

I started working on this because...

Do not force long paragraphs into lowercase.

Typography should create most of the visual hierarchy instead of containers.

5. Motion

Animation level: subtle, closer to static than animated.

Allowed:

subtle opacity transitions

subtle text transitions

elegant underline animation

small hover preview appearing/disappearing

extremely subtle page transition if appropriate

Avoid:

scroll-triggered spectacle

large transforms

bouncing elements

text flying into view

dramatic page transitions

animation for animation's sake

Everything should feel immediate.

6. Global navigation

Desktop navigation should be extremely simple.

Something approximately like:

sathmi liyanage

work research writing about now résumé ↗

Keep it visually light.

The résumé link should open the résumé PDF directly.

Do NOT create:

Skills page

Awards page

Contact page

Projects nav item

Internships nav item

Those belong inside other sections.

Mobile navigation should remain equally restrained. Do not create an oversized animated full-screen menu unless absolutely necessary.

7. Homepage /

The homepage should be extremely sparse.

This is critical.

Do NOT turn it into a conventional scrolling portfolio homepage.

It should contain essentially:

sathmi liyanage

computer science @ stanford. testing whether the automated systems people depend on actually work.

Then navigation:

work · research · writing · about · now · résumé ↗

That is essentially the entire homepage.

No:

project cards

selected work

currently section

bio

social icons

headshot

awards

contact form

footer

tech stack

testimonials

giant introduction

scroll prompt

Use generous negative space.

On desktop, the page should feel almost like the opening page of a book.

It is okay if the user initially thinks, "that's it?"

That restraint is intentional.

8. Work /work

The Work page should have two primary sections in this order:

professional

then

selected projects

Do not use cards.

Entries should behave more like an editorial index.

9. Professional experience

conscisys

software engineering intern
2026 — present

Keep this concise.

Relevant work includes:

engineering work on an AI-assisted judicial research platform

added deduplication logic to a court case-metadata ingestion pipeline, preventing duplicate activity records from being embedded/stored

migrated a 12-endpoint distributed case-integration service from SOAP/XML to REST/JSON for county court-record integrations

Do NOT portray Veris as a project Sathmi personally built.

Do NOT create a Veris case study.

The contributions were part of a larger professional engineering effort.

Use restrained language and avoid inflating ownership.

10. Selected projects

Order:

Tried & Told

Somnivore / sleep-scoring classifier validation

Stackd

Each should appear as a simple text entry.

Example visual structure:

tried & told

Search engine for first-person beauty reviews.

go · python · information retrieval

2026

No giant card.

No huge screenshot by default.

11. Work hover interaction

On desktop, create an elegant editorial hover interaction.

When the visitor hovers over a project entry, a small visual preview should quietly appear on the right side of the page.

The left-side text should remain largely unchanged.

The preview could be:

small interface screenshot

architecture fragment

data visualization

representative project image

It should fade in subtly.

When hover ends, it disappears.

No dramatic scaling or movement.

On mobile:

disable this interaction.

Do not attempt to reproduce hover previews on touch screens.

The project list should simply remain beautiful typography.

12. Project case-study template

Each selected project gets a dedicated page.

Use a consistent editorial structure:

01 / why

What problem or question motivated the work?

02 / system

What was built?

Include a minimalist architecture diagram when useful.

03 / engineering

What were the technically interesting components?

04 / decisions

Explain meaningful engineering decisions.

Examples:

why this architecture?

why this retrieval approach?

why this database?

what tradeoffs existed?

05 / results

Concrete outcomes, scale, tests, findings, or evaluation.

06 / reflections

What worked?

What broke?

What was surprising?

What would be done differently?

Include GitHub/live links when appropriate.

The case studies should read more like short engineering papers than product marketing pages.

Do not simply copy résumé bullets into larger font.

13. Tried & Told /work/tried-and-told

Title:

tried & told

Potential subtitle:

finding useful first-person beauty reviews without reading fifty threads.

Tried & Told is a vertical search engine for first-person makeup and skincare reviews.

Technical work includes:

Go

Python

information retrieval

custom crawler

disk-backed inverted index

BM25 ranking

positional phrase search

delta/varint-compressed postings

segment-based garbage collection

HNSW approximate nearest-neighbor semantic retrieval

Reciprocal Rank Fusion

Bloom-filter duplicate detection

SimHash near-duplicate detection

crash-resumable crawling

Go search API

Scale/results:

835 first-person reviews

45 sites

163 automated tests

The case study should emphasize that this is not merely a UI around an existing search API.

The search infrastructure itself was implemented.

Potential architecture diagram:

web → crawler → parsing/deduplication → index → BM25

with semantic branch:

documents → embeddings → HNSW

then:

BM25 + HNSW → reciprocal rank fusion → Go API → interface

Make this diagram extremely minimal.

Black lines.

Serif or monospace labels.

No colorful infrastructure icons.

Use sparse screenshots of the search UI where useful.

14. Somnivore /work/somnivore

Use the research-project title:

when a sleep-scoring classifier fails silently

Subtitle:

validating automated REM detection under pharmacological challenge

This project came from research in Stanford's Heller Laboratory.

The scientific context:

Somnivore is sleep-scoring software in which a human labels a subset of EEG/EMG epochs, the system automatically classifies recordings into Wake/NREM/REM at four-second intervals, and a human can then correct the automated scores.

The study examined an apamin dose-response experiment in mice.

Sathmi's technical/research pipeline included:

building a custom parser for Somnivore's EDF+ output

aligning automated and manually corrected sleep scores

analyzing 47 recordings

quantifying classifier accuracy

analyzing every missed REM epoch and which stage it was incorrectly assigned to

fitting a linear mixed-effects model

subdividing the 5 ng post-injection period into four-hour windows

identifying and excluding a cohort after tracing a data-integrity artifact back to the source files

Central finding:

The classifier appeared reliable from saline through 4 ng but failed sharply under the 5 ng pharmacological condition.

The interesting point is not merely that accuracy dropped.

REM prevalence remained approximately unchanged, while the classifier increasingly mislabeled genuine REM as Wake.

Raw automated scores alone would have changed the interpretation of the experiment at some doses.

This makes the project fundamentally about:

what happens when an automated system fails in a way aggregate metrics can hide?

That theme should be apparent without overselling it as general AI safety work.

Use the actual figures/data from the research poster where appropriate.

Possible case-study progression:

why

Can raw automated sleep scoring be trusted under changing experimental conditions?

system

Explain Somnivore + human correction + data pipeline.

engineering

Parsing, score alignment, error analysis, mixed-effects modeling, time-binned analysis.

failure

Show the classifier collapse.

A key result worth visually emphasizing through typography:

77.9% → 45.7%

Do NOT put this inside a flashy metric card.

Let typography itself make it visually striking.

diagnosis

Show that missed REM increasingly became Wake rather than NREM.

implications

The biological phenomenon had not disappeared; the measurement system had changed behavior.

next

More animals, finer time bins, and EEG/EMG spectral analysis.

Keep the distinction between demonstrated results and proposed mechanisms clear.

15. Stackd /work/stackd

stackd

Stackd is a full-stack product-rating and discovery platform for health products.

The idea is closer to a structured/social rating system than a generic ecommerce application.

Technical work includes:

React

TypeScript

Vite

Supabase

PostgreSQL

authentication

row-level security

product variants

ratings/reviews

search

filtering

ranked/shareable lists

Supabase Edge Functions

OpenAI-powered ingredient analysis

Catalog:

432 product variants

24 brands

The project should be honest about its status.

Do not fabricate traction or users.

If appropriate, mark it:

experiment

or another understated status.

The case study should focus on:

product data modeling

rating structure

ingredient analysis

trust/quality signals

what was learned from building a consumer product

Use sparse screenshots.

16. Project status labels

Projects may use understated statuses such as:

shipped

in progress

experiment

archived

Use them as small monospace metadata.

Do NOT use colorful status badges.

17. Research /research

Research should be a concise editorial archive rather than a set of case-study pages.

Organize it:

research

current

sleep + computational research

Stanford Heller Laboratory

Briefly describe current work involving sleep, automated sleep staging, EEG/EMG data, classifier validation, and experimental analysis.

Link to the Somnivore technical case study where appropriate.

previous

Include earlier research as concise entries.

how representative is human biometric data?

University of Kelaniya · 2023–2025

Craniofacial variation among Sri Lanka's Indigenous Vedda community.

Explain that Sathmi built/analyzed an original craniofacial dataset and examined variation across the population.

Mention that the work resulted in a first-author publication in the International Journal of Morphology.

Do not retrofit the original study into an AI study.

The broader question about representativeness can frame why the work remains relevant to Sathmi.

cultural anthropology

Research involving interviews with Sri Lanka's Indigenous population examining changes and continuities in religion and worldview.

Mention autoethnographic/documentary work where appropriate.

anticancer research

Earlier computational/chemistry research involving arsenoplatins, SwissTargetPrediction, SwissADME, solubility, and potential targets.

Keep this short.

earlier research

Include the Illinois Institute of Technology research internship concisely rather than making it a major feature.

The purpose of keeping earlier research is to show intellectual evolution, not to make every high-school activity look equally important.

18. Writing /writing

Preserve Sathmi's existing blog posts unchanged.

Do not rewrite the actual essays.

Create a minimalist writing archive capable of supporting future writing across several categories.

Possible filters:

all

essays

technical

research

notes

Filters should look like plain text, not pill buttons.

Each writing entry should show something like:

title

short description if one already exists / is later supplied

category · date

No giant thumbnails are necessary.

Individual article routes:

/writing/[slug]

Article pages should prioritize reading.

Use:

narrow readable measure

beautiful serif

generous line height

restrained headings

no unnecessary sidebar

The blog should feel closer to an independent publication than a content-marketing blog.

19. About /about

This is where the personal side of the portfolio should emerge.

Use a small headshot beside the introductory text on desktop.

Do not make the headshot a giant hero image.

On mobile it can move above the text.

Tone:

personal, thoughtful, conversational, but concise.

Do not write this like a résumé summary.

The About page should communicate the unusual path from:

anthropology + biological research + storytelling

toward

computer science + engineering + information systems + AI

without pretending this trajectory was perfectly planned from the beginning.

Sathmi is interested in systems that help people find, understand, and evaluate information, but avoid forcing every past activity into that theme.

20. WHO WE ARE

Include WHO WE ARE prominently enough to matter within About, under a section such as:

outside of code

Sathmi founded WHO WE ARE, a storytelling nonprofit focused on amplifying first-person narratives from historically underrepresented communities.

Relevant details:

founded while in high school

50+ first-person narratives

contributors/voices spanning 7+ countries

writing, video, and audio storytelling

coverage in The Sunday Times

Treat this as a meaningful long-running personal project, not a software project.

Do not put it under selected technical projects.

21. Personal identity

Subtly incorporate other dimensions of Sathmi's background into About.

These can include:

Sri Lankan heritage and long-standing connection to research/storytelling there

writing

poetry

anthropology

karate

teaching

curiosity across fields

Do not create a "fun facts" card grid.

Integrate them naturally into prose.

The goal is for someone to leave thinking:

this is an engineer/researcher with a real intellectual life outside of engineering.

22. Selected distinctions

Near the bottom of About, include a tiny understated section.

a few things i'm proud of

Include:

World Shotokan Karate-do Association Championship — Gold Medalist

Scholastic Art & Writing Awards — 2× Silver Key

Science Olympiad — State Champion

First-author publication — International Journal of Morphology

Do not add every award Sathmi has ever received.

No icons.

No medal graphics.

No giant metrics.

Plain typography.

23. Social/contact links

At the bottom of About:

github ↗ linkedin ↗ email ↗

Use text links rather than icons.

Do not create a contact form.

24. Now /now

Create a tiny /now page.

This is an intentionally lightweight snapshot of what Sathmi is currently doing.

Structure:

now

teaching

CS106A @ Stanford

researching

sleep + computational analysis @ Heller Lab

building

Tried & Told

Potentially leave room for:

reading

...

thinking about

...

Do not invent content for fields where none has been provided.

The page should be easy to manually update later.

Include a small:

last updated — [date]

metadata line.

25. Footer

No footer on the homepage.

Inner pages should have a tiny footer approximately:

© 2026 sathmi liyanage

and

github · linkedin · email

Keep it quiet.

26. URLs

Use clean routes:

/

/work

/work/tried-and-told

/work/somnivore

/work/stackd

/research

/writing

/writing/[slug]

/about

/now

Résumé should link directly to the provided PDF rather than requiring a /resume page.

27. Architecture diagrams

Create reusable components for minimalist technical diagrams.

Diagrams should use:

thin lines

boxes only when necessary

arrows

serif/monospace labels

lots of whitespace

monochrome colors

Do NOT imitate AWS/cloud architecture diagrams.

Do NOT use vendor logos unless essential.

Architecture diagrams should clarify the system rather than decorate the page.

28. Screenshots

Use screenshots sparingly.

A project case study does NOT need an image every few paragraphs.

Prioritize:

architecture diagrams

genuinely useful UI screenshots

data visualizations where relevant

Avoid decorative screenshots that add no information.

29. Responsive behavior

The mobile experience should preserve the minimalism.

Do not simply stack dozens of desktop elements.

Specifically:

remove hover previews

allow navigation to collapse gracefully

maintain comfortable reading margins

keep typography prominent

move About headshot above text if needed

architecture diagrams should resize or horizontally scroll cleanly

project metadata can wrap naturally

The mobile site should still feel editorial rather than app-like.

30. Accessibility

Implement:

semantic HTML

keyboard-accessible navigation

visible but tasteful focus states

appropriate alt text

strong contrast

reduced-motion support

responsive typography

sensible heading hierarchy

Do not sacrifice usability for minimalism.

31. Technical implementation

Use a modern, maintainable React-based architecture appropriate for deployment.

Prioritize:

reusable components

clean routing

simple content management

excellent performance

minimal JavaScript where possible

responsive images

SEO metadata

Open Graph metadata

accessible semantic markup

The content for projects, research entries, writing, and Now should be stored in a way that makes future additions easy.

Do not hard-code every repeated entry into separate bespoke components.

Create reusable content structures.

32. Content editing

Make it easy to:

add a new project

change project status

add research

publish a writing entry

change the Now page

update social links

replace the résumé PDF

replace the headshot

Avoid unnecessary CMS complexity unless required.

33. Final design test

Before considering the design finished, evaluate every element with this question:

"If I remove this, does the website become worse?"

If the answer is no, remove it.

Especially question:

containers

labels

decorative lines

animations

buttons

explanatory copy

images

background treatments

The final portfolio should feel unusually restrained.

A visitor should initially encounter very little.

Then, as they choose to explore, they should discover significantly more technical and intellectual depth than the homepage suggests.

That contrast is intentional.

The desired impression is not:

"Look at everything I've accomplished."

It is:

"Here's what I've been thinking about and building."

Build the first version of the full site following this system.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://mindful-work-archive.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/9cbae994-3f92-42cb-8d4b-08594276432e).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
