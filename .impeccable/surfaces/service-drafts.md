---
version: 1
slug: "service-drafts"
primary_target: "drafts/websites/index.html"
related_targets: ["drafts/web-apps/index.html", "drafts/services.css", "drafts/services.js"]
---

# Service page drafts

Mode: Persuade. Service pages for Exeter and Devon business owners. Local enquiries preview what would be sent without storing or sending anything.

## Direction contract

THESIS: A visitor can see the sort of work Jonjo does and how they’d pay for it before getting in touch.

OWN-WORLD: Inherit the portfolio’s blue Onest headlines, warm paper, thin rules, coloured fields behind real work and flat lilac close.

STORY: Recognise a job a Devon business might need done, see examples, then use the website estimator or describe an app project in a short enquiry. Give all examples the same caption treatment: what it is and what it does, without status labels such as “example” or invented client or launch claims. Unreleased projects are not lead proof.

FIRST VIEWPORT: The offer, payment details and two actions sit left of the example spread on desktop and above it on mobile. One large example leads two smaller examples. Each example site opens its full-page screenshots in a viewer with desktop and phone views; retake them with `npm run screenshots` when an example changes. Below, each "What I can build" item has a 4:3 crop of a separate example screen that shows exactly what its text describes: four columns on desktop, two on tablets and one on phones, always with the picture above the text. Design every example screen from real references found with the `ui-taste` skill and the project's Inspo MCP server, and check it against Jonjo's anti-slop checklist (https://gist.github.com/birep/bb865b2799d3f86d55fde62d7911afbb) at the sizes it is shown: about 259px wide on desktop and 350px on phones. Each picture shows only the part its text names (a booking form, a quote form, a sign-in page, a day's schedule), built at normal sizes in a normal 1280px window or 390px phone screen and cropped. Never enlarge the type or squeeze a whole page in to make it fit. Then a numbered timeline on a lilac band explains what the client sees at each step; it runs across on desktop and down on phones.

FORM: A service spread using the existing portfolio design. seed: none (pinned) - “keep the current design and draft them as local previews with real project examples, ballpark prices, and an estimator”.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Pricing

Websites show a build-price range. Apps & software quotes a setup fee, a fixed monthly price starting at launch, and the full cost of the 12-month minimum. Monthly app prices depend on the job, so visitors can describe what they need for a rough estimate. The enquiry can include an upfront budget, a monthly budget or both. A lower monthly support fee is available after the first year.

## Enquiry setup

The Formspree endpoint is configured in `drafts/services.js`. Check that `jonjo@jonjomckay.com` is the verified notification recipient, reCAPTCHA is off, and built-in spam filtering is on. The form also submits a hidden `_gotcha` field for bot filtering. The form submits only on the public HTTPS site and includes the service page, any website estimate the visitor chooses to attach, and any app budget they enter.

`.assetsignore` publishes the service pages and their screenshots while keeping `drafts/examples/` local. After deployment, send one test from each service page and check inbox delivery and reply-to.
