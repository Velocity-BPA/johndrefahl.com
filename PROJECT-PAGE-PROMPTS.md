# Build prompts for the remaining project pages
One prompt per project on the home page, written to be pasted into a fresh session. Each is self-contained. The BIDLINE page (`projects/bidline.html`) is the reference they all point to.
Suggested order: Node Development Pipeline, MCP Servers, Sales Pipeline, CEO Agent Suite, Claude Conductor, API Change Monitor, Arbitrage, Treasury. Octane and Hello Crypto get no page (see their entries).

## Octane: Fuel Retail Integration Platform

Decided 2026-12-01: no case-study page, no screenshots and no documentation of any kind. Octane is a startup in stealth mode. The home page card links to the company site, https://getoctane.ai/, and that is all. Do not add detail about Octane anywhere on the site.

## Automated Sales and Client Delivery Pipeline

Page: `projects/sales-pipeline.html`

Built 2026-12-05, to a different brief from the prompt below. The n8n workflows were found switched off and had never completed a real order, so the page covers both the first version (diagram only, no canvas screenshots) and nodes.velobpa.com, which replaced it. Site screens are a local copy with demo data. The prompt is kept for reference.

```
You are adding one project case-study page to johndrefahl.com, John Drefahl's personal resume site.

REPO
- ~/Projects/johndrefahl.com (GitHub: Velocity-BPA/johndrefahl.com). Static HTML, no framework, no build step.
- Deploy is `./deploy.sh sync` (S3 + CloudFront). John runs commits, pushes and deploys himself. Do not deploy.
- Work on a branch named `page-sales-pipeline` cut from `main`.

WHAT ALREADY EXISTS (read these first)
- `projects/bidline.html` is the reference page. Copy its structure and class names exactly.
- `assets/project.css` and `assets/project.js` are shared by every project page. Reuse them. Add a class only if no existing one fits.
- `README.md` has the "Project pages" section with the screenshot rules.
- `index.html` is the home page. Its project card for this project is the approved summary; the new page expands it, never contradicts it.

PAGE TO BUILD
- File: `projects/sales-pipeline.html`. Images: `projects/sales-pipeline/img/<section>/`.
- Link to it from this project's card on the home page with `<a href="/projects/sales-pipeline.html">Read the full case study, with screens &rarr;</a>`. Use the full .html name: the CloudFront origin does not resolve directory indexes.
- Sections, in this order: hero (badge, title, lede, facts, links, on-page contents), overview with metrics, one section per surface or component, how it works (numbered flow and an architecture diagram built from the `.arch` classes), operations or results, what I did, stack.
- Phone screenshots go in `.shots-phone` with `.phone` frames (780px wide JPEG). Web screenshots go in `.browser` frames (about 1200 to 1440px wide JPEG). Every image gets `data-zoom`, `loading="lazy"`, width, height and real alt text.

AUDIENCE AND VOICE
- Hiring managers: technical background, not necessarily developers. Explain what each thing is and why it was built that way before naming the technology.
- First person, plain sentences, no hype, no em dashes. Match the tone of bidline.html.
- Every caption says what the screen shows and why it matters. Write captions after you have looked at the image.

SCREENSHOT RULES (not negotiable)
- Demo, test or staging data only. Never a real client, customer, tenant or employer record.
- Before any image goes in the repo, check it for real names, emails, phone numbers, account ids, API keys, cloud identifiers, invoice amounts and client names. Mask in the page before capture where you can; otherwise crop or paint over and say "hidden".
- Crop phone status bars that show personal notifications.
- If a screen cannot be shown safely, describe it or draw a diagram instead. Do not fake a screenshot.
- Drive the browser yourself for captures. Hand back to John only for sign-ins.

ACCURACY
- Every number and claim must be checked against the source (code, workflow, registry, database) in this session. If you cannot verify one, either leave it out or carry the home page's wording and tell John it was not re-measured.
- Never put secrets, keys, tokens or base ids in the page, the repo or the chat.

DONE MEANS
- Page renders with no sideways scroll at 1280px and 390px, in light and dark theme.
- All images load, all on-page links resolve, click-to-zoom works.
- `grep -c shot-pending projects/sales-pipeline.html` prints 0.
- You tell John what was verified, what was carried over unverified, and what you left out and why.
- Give John the git commands one step at a time and wait for the output of each.

N8N ACCESS
- The workflows live in John's n8n Cloud workspace. The n8n-controller MCP can list and read them; screenshots need the n8n editor open in the browser.
- Ask John to sign in to n8n Cloud in the browser at the start. That sign-in is the only thing to hand back; drive the browser yourself after it.
- Screenshot the canvas only, zoomed to fit, plus one or two zoomed-in sections. Do not open nodes that show credentials, API keys, webhook URLs or execution data. Check sticky notes for anything private before capturing.
- Do not activate, run or edit any workflow. They are all inactive today; leave them that way.

THIS PROJECT
- Velocity BPA's sale-to-delivery system: website form, Claude qualification and quoting, Stripe payment, approval gate, build pipeline, then client setup in Airtable and Notion and a welcome email.
- Sources: the n8n workflows (n8n-controller MCP), the velocity-workspace Airtable base (airtable MCP), Notion, Stripe (read only), the home page card.

SURFACES TO SHOW
- The public intake form.
- The n8n workflow canvas for intake and qualification, and for post-payment onboarding.
- A generated quote email.
- The Airtable records and the Notion client page that get created.
- The Telegram approval message.

DUMMY DATA
- Run one clearly fake prospect through the pipeline (for example "Northwind Test Co", an example.com address) in test mode, and screenshot that run only. Use Stripe test mode; do not create a live charge.
- Confirm with John before triggering any workflow that sends email or writes to live records, and clean up the test records afterwards with his go-ahead.

WATCH FOR
- Real client names, emails, quote amounts and Stripe ids in Airtable views, n8n execution data and Notion. Filter views to the test record before capturing.
- Verify each step actually runs unattended before repeating the "no one in the loop" claim.
```

## Operational Intelligence and CEO Agent Suite

Page: `projects/ceo-agent-suite.html`

Built 2026-12-06, to a different brief from the prompt below. The four March 2026 workflows were found switched off with empty run logs, so the page is labelled "Design and rebuild": canvas screenshots of the agent, approvals and invoice chase, why it never ran, and the five-step daily briefing on the self-hosted n8n that replaced it. One internal address was painted out of the agent image. The prompt is kept for reference.

```
You are adding one project case-study page to johndrefahl.com, John Drefahl's personal resume site.

REPO
- ~/Projects/johndrefahl.com (GitHub: Velocity-BPA/johndrefahl.com). Static HTML, no framework, no build step.
- Deploy is `./deploy.sh sync` (S3 + CloudFront). John runs commits, pushes and deploys himself. Do not deploy.
- Work on a branch named `page-ceo-agent-suite` cut from `main`.

WHAT ALREADY EXISTS (read these first)
- `projects/bidline.html` is the reference page. Copy its structure and class names exactly.
- `assets/project.css` and `assets/project.js` are shared by every project page. Reuse them. Add a class only if no existing one fits.
- `README.md` has the "Project pages" section with the screenshot rules.
- `index.html` is the home page. Its project card for this project is the approved summary; the new page expands it, never contradicts it.

PAGE TO BUILD
- File: `projects/ceo-agent-suite.html`. Images: `projects/ceo-agent-suite/img/<section>/`.
- Link to it from this project's card on the home page with `<a href="/projects/ceo-agent-suite.html">Read the full case study, with screens &rarr;</a>`. Use the full .html name: the CloudFront origin does not resolve directory indexes.
- Sections, in this order: hero (badge, title, lede, facts, links, on-page contents), overview with metrics, one section per surface or component, how it works (numbered flow and an architecture diagram built from the `.arch` classes), operations or results, what I did, stack.
- Phone screenshots go in `.shots-phone` with `.phone` frames (780px wide JPEG). Web screenshots go in `.browser` frames (about 1200 to 1440px wide JPEG). Every image gets `data-zoom`, `loading="lazy"`, width, height and real alt text.

AUDIENCE AND VOICE
- Hiring managers: technical background, not necessarily developers. Explain what each thing is and why it was built that way before naming the technology.
- First person, plain sentences, no hype, no em dashes. Match the tone of bidline.html.
- Every caption says what the screen shows and why it matters. Write captions after you have looked at the image.

SCREENSHOT RULES (not negotiable)
- Demo, test or staging data only. Never a real client, customer, tenant or employer record.
- Before any image goes in the repo, check it for real names, emails, phone numbers, account ids, API keys, cloud identifiers, invoice amounts and client names. Mask in the page before capture where you can; otherwise crop or paint over and say "hidden".
- Crop phone status bars that show personal notifications.
- If a screen cannot be shown safely, describe it or draw a diagram instead. Do not fake a screenshot.
- Drive the browser yourself for captures. Hand back to John only for sign-ins.

ACCURACY
- Every number and claim must be checked against the source (code, workflow, registry, database) in this session. If you cannot verify one, either leave it out or carry the home page's wording and tell John it was not re-measured.
- Never put secrets, keys, tokens or base ids in the page, the repo or the chat.

DONE MEANS
- Page renders with no sideways scroll at 1280px and 390px, in light and dark theme.
- All images load, all on-page links resolve, click-to-zoom works.
- `grep -c shot-pending projects/ceo-agent-suite.html` prints 0.
- You tell John what was verified, what was carried over unverified, and what you left out and why.
- Give John the git commands one step at a time and wait for the output of each.

N8N ACCESS
- The workflows live in John's n8n Cloud workspace. The n8n-controller MCP can list and read them; screenshots need the n8n editor open in the browser.
- Ask John to sign in to n8n Cloud in the browser at the start. That sign-in is the only thing to hand back; drive the browser yourself after it.
- Screenshot the canvas only, zoomed to fit, plus one or two zoomed-in sections. Do not open nodes that show credentials, API keys, webhook URLs or execution data. Check sticky notes for anything private before capturing.
- Do not activate, run or edit any workflow. They are all inactive today; leave them that way.

THIS PROJECT
- The workflows that run Velocity BPA's daily administration and report to John on Telegram: twice-daily briefings, overdue-invoice chasing with drafts staged in Outlook, one-tap approvals, and client setup on payment.
- Sources: n8n workflows (n8n-controller MCP), Airtable, the Telegram bot, the home page card.

SURFACES TO SHOW
- A Telegram briefing message and an approve-all message, as phone screenshots.
- The n8n canvas for the briefing workflow and the invoice-chase workflow.
- A drafted chase email in Outlook.

DUMMY DATA
- Briefings and chase emails contain real client names and amounts. Either run the workflows against test records only, or have John send screenshots and mask every client name, invoice number and amount.
- Do not trigger a workflow that emails a real client.

WATCH FOR
- The "under a minute a day" claim is John's; carry it as his statement, do not present it as measured.
- Telegram screenshots: crop the status bar and any other chats.
```

## MCP Server Architecture: 9 Production Servers

Built 2026-12-06 as `projects/mcp-servers.html`. Counted for the page: twelve server repositories, eight connected (277 tools), four not connected. No screenshots, because the code is private: the page shows one real call and result. The home page card now says twelve. The prompt below is kept for reference.

Page: `projects/mcp-servers.html`

```
You are adding one project case-study page to johndrefahl.com, John Drefahl's personal resume site.

REPO
- ~/Projects/johndrefahl.com (GitHub: Velocity-BPA/johndrefahl.com). Static HTML, no framework, no build step.
- Deploy is `./deploy.sh sync` (S3 + CloudFront). John runs commits, pushes and deploys himself. Do not deploy.
- Work on a branch named `page-mcp-servers` cut from `main`.

WHAT ALREADY EXISTS (read these first)
- `projects/bidline.html` is the reference page. Copy its structure and class names exactly.
- `assets/project.css` and `assets/project.js` are shared by every project page. Reuse them. Add a class only if no existing one fits.
- `README.md` has the "Project pages" section with the screenshot rules.
- `index.html` is the home page. Its project card for this project is the approved summary; the new page expands it, never contradicts it.

PAGE TO BUILD
- File: `projects/mcp-servers.html`. Images: `projects/mcp-servers/img/<section>/`.
- Link to it from this project's card on the home page with `<a href="/projects/mcp-servers.html">Read the full case study, with screens &rarr;</a>`. Use the full .html name: the CloudFront origin does not resolve directory indexes.
- Sections, in this order: hero (badge, title, lede, facts, links, on-page contents), overview with metrics, one section per surface or component, how it works (numbered flow and an architecture diagram built from the `.arch` classes), operations or results, what I did, stack.
- Phone screenshots go in `.shots-phone` with `.phone` frames (780px wide JPEG). Web screenshots go in `.browser` frames (about 1200 to 1440px wide JPEG). Every image gets `data-zoom`, `loading="lazy"`, width, height and real alt text.

AUDIENCE AND VOICE
- Hiring managers: technical background, not necessarily developers. Explain what each thing is and why it was built that way before naming the technology.
- First person, plain sentences, no hype, no em dashes. Match the tone of bidline.html.
- Every caption says what the screen shows and why it matters. Write captions after you have looked at the image.

SCREENSHOT RULES (not negotiable)
- Demo, test or staging data only. Never a real client, customer, tenant or employer record.
- Before any image goes in the repo, check it for real names, emails, phone numbers, account ids, API keys, cloud identifiers, invoice amounts and client names. Mask in the page before capture where you can; otherwise crop or paint over and say "hidden".
- Crop phone status bars that show personal notifications.
- If a screen cannot be shown safely, describe it or draw a diagram instead. Do not fake a screenshot.
- Drive the browser yourself for captures. Hand back to John only for sign-ins.

ACCURACY
- Every number and claim must be checked against the source (code, workflow, registry, database) in this session. If you cannot verify one, either leave it out or carry the home page's wording and tell John it was not re-measured.
- Never put secrets, keys, tokens or base ids in the page, the repo or the chat.

DONE MEANS
- Page renders with no sideways scroll at 1280px and 390px, in light and dark theme.
- All images load, all on-page links resolve, click-to-zoom works.
- `grep -c shot-pending projects/mcp-servers.html` prints 0.
- You tell John what was verified, what was carried over unverified, and what you left out and why.
- Give John the git commands one step at a time and wait for the output of each.

THIS PROJECT
- Nine MCP servers John wrote in TypeScript so Claude can operate his business systems (Airtable, n8n, GitHub, AWS, Notion, Stripe, npm statistics, Dropbox and more), with an approval-gate design and a self-hosted gateway (OpenClaw) reachable from Telegram.
- Sources: `~/mcp-servers` on John's Mac (ask him to connect that folder), the Velocity-BPA GitHub org, the home page card.

SURFACES TO SHOW
- An architecture diagram: Claude, the servers, the systems behind them, and the approval gate.
- A table of the servers with what each lets Claude do and how many tools it exposes (count them from the code).
- Claude using two or three tools in a real session, on harmless read-only requests.
- A Telegram approval request, and the gateway in use from the phone.

DUMMY DATA
- Tool calls return live business data. Pick requests whose results are safe (repo lists of public repos, npm download counts) or point the call at test records.

WATCH FOR
- Count the servers and tools from the code; update "9" on the home page if it has changed.
- No API keys, tokens, base ids, account numbers or internal hostnames in any screenshot or code excerpt. Use env var placeholders in excerpts.
- AWS and Stripe screenshots are the riskiest: prefer not to show them.
```

## Node Development Pipeline

Page: `projects/node-pipeline.html`

```
You are adding one project case-study page to johndrefahl.com, John Drefahl's personal resume site.

REPO
- ~/Projects/johndrefahl.com (GitHub: Velocity-BPA/johndrefahl.com). Static HTML, no framework, no build step.
- Deploy is `./deploy.sh sync` (S3 + CloudFront). John runs commits, pushes and deploys himself. Do not deploy.
- Work on a branch named `page-node-pipeline` cut from `main`.

WHAT ALREADY EXISTS (read these first)
- `projects/bidline.html` is the reference page. Copy its structure and class names exactly.
- `assets/project.css` and `assets/project.js` are shared by every project page. Reuse them. Add a class only if no existing one fits.
- `README.md` has the "Project pages" section with the screenshot rules.
- `index.html` is the home page. Its project card for this project is the approved summary; the new page expands it, never contradicts it.

PAGE TO BUILD
- File: `projects/node-pipeline.html`. Images: `projects/node-pipeline/img/<section>/`.
- Link to it from this project's card on the home page with `<a href="/projects/node-pipeline.html">Read the full case study, with screens &rarr;</a>`. Use the full .html name: the CloudFront origin does not resolve directory indexes.
- Sections, in this order: hero (badge, title, lede, facts, links, on-page contents), overview with metrics, one section per surface or component, how it works (numbered flow and an architecture diagram built from the `.arch` classes), operations or results, what I did, stack.
- Phone screenshots go in `.shots-phone` with `.phone` frames (780px wide JPEG). Web screenshots go in `.browser` frames (about 1200 to 1440px wide JPEG). Every image gets `data-zoom`, `loading="lazy"`, width, height and real alt text.

AUDIENCE AND VOICE
- Hiring managers: technical background, not necessarily developers. Explain what each thing is and why it was built that way before naming the technology.
- First person, plain sentences, no hype, no em dashes. Match the tone of bidline.html.
- Every caption says what the screen shows and why it matters. Write captions after you have looked at the image.

SCREENSHOT RULES (not negotiable)
- Demo, test or staging data only. Never a real client, customer, tenant or employer record.
- Before any image goes in the repo, check it for real names, emails, phone numbers, account ids, API keys, cloud identifiers, invoice amounts and client names. Mask in the page before capture where you can; otherwise crop or paint over and say "hidden".
- Crop phone status bars that show personal notifications.
- If a screen cannot be shown safely, describe it or draw a diagram instead. Do not fake a screenshot.
- Drive the browser yourself for captures. Hand back to John only for sign-ins.

ACCURACY
- Every number and claim must be checked against the source (code, workflow, registry, database) in this session. If you cannot verify one, either leave it out or carry the home page's wording and tell John it was not re-measured.
- Never put secrets, keys, tokens or base ids in the page, the repo or the chat.

DONE MEANS
- Page renders with no sideways scroll at 1280px and 390px, in light and dark theme.
- All images load, all on-page links resolve, click-to-zoom works.
- `grep -c shot-pending projects/node-pipeline.html` prints 0.
- You tell John what was verified, what was carried over unverified, and what you left out and why.
- Give John the git commands one step at a time and wait for the output of each.

START HERE (John's instruction, 2026-12-01)
- Begin with screenshots of the relevant n8n workflows. Build the page around them; add the GitHub and npm results afterwards.
- Workflows found on 2026-12-01 (name, id, node count):
  - Node Development Pipeline v3.9 [PRODUCTION], qRShEYkKoweyOeYC, 68 nodes (the centrepiece)
  - Batch Rebuild Scheduler v3.1, fzeTPeIx76A60KiJ, 19
  - Auto-Publish to npm, AdjmcgtfSRRlmsQw, 8
  - Batch Publish to npm, rWqyWuE7nDgxRVaT, 9
  - Custom Node Intake Processor, o9MJRFoXDF3La18H, 14
  - Sibling pipelines worth one line on the page, if John wants them: MCP Server Build Pipeline v1.0 (IjnQCGS9BI9MhiaP, 50), Workflow Template Build Pipeline v1.0 (5SCaWaBIqEx4DHfQ, 53), Make.com Module Build Pipeline (mk4y1YmyFr9EUjMl, 18)
- Things to reconcile with the home page card before writing: it says "a 45-step n8n workflow" and the current pipeline has 68 nodes; the pipeline is marked production but inactive in n8n. Re-measure and ask John before repeating either.

N8N ACCESS
- The workflows live in John's n8n Cloud workspace. The n8n-controller MCP can list and read them; screenshots need the n8n editor open in the browser.
- Ask John to sign in to n8n Cloud in the browser at the start. That sign-in is the only thing to hand back; drive the browser yourself after it.
- Screenshot the canvas only, zoomed to fit, plus one or two zoomed-in sections. Do not open nodes that show credentials, API keys, webhook URLs or execution data. Check sticky notes for anything private before capturing.
- Do not activate, run or edit any workflow. They are all inactive today; leave them that way.

THIS PROJECT
- The n8n workflow that writes, tests and publishes an n8n community node from a service name, using Claude, GitHub and npm under @velocity-bpa.
- Sources: the pipeline workflow in n8n (n8n-controller MCP); `pipeline-v2.2.json` in ~/Projects; the Velocity-BPA GitHub org; npm (npm-stats MCP); the home page card.

SURFACES TO SHOW
- The full workflow canvas, plus one or two zoomed sections (parallel code generation, test and publish).
- A finished run: the execution view with timings.
- The result: a generated repository on GitHub and its package page on npm.
- The catalog: a view of the published packages.

DUMMY DATA
- Everything here is public output (repos, npm packages), so real screenshots are fine. Mask credentials and any private execution data in n8n.

WATCH FOR
- Re-measure the numbers: steps in the workflow, packages published (npm-stats), build time range. Update the home page if they have moved.
- Do not trigger a new build without asking; repo creation must be paced to avoid GitHub abuse detection.
- John plans a rebuild pass of the catalog. Ask whether the page should describe the current pipeline or wait for it.
```

## Claude Conductor: Open Source Desktop App

Page: `projects/claude-conductor.html`

Built 2026-12-06, to a different brief from the prompt below. Labelled "Open source". The three screens are the repository's real React interface run in a browser with demo profiles and a stand-in for the Tauri backend, and the page says so. It reports that secrets are written in plain text to the per-profile launch config, contrary to the README, and that development has stopped. The prompt is kept for reference.

```
You are adding one project case-study page to johndrefahl.com, John Drefahl's personal resume site.

REPO
- ~/Projects/johndrefahl.com (GitHub: Velocity-BPA/johndrefahl.com). Static HTML, no framework, no build step.
- Deploy is `./deploy.sh sync` (S3 + CloudFront). John runs commits, pushes and deploys himself. Do not deploy.
- Work on a branch named `page-claude-conductor` cut from `main`.

WHAT ALREADY EXISTS (read these first)
- `projects/bidline.html` is the reference page. Copy its structure and class names exactly.
- `assets/project.css` and `assets/project.js` are shared by every project page. Reuse them. Add a class only if no existing one fits.
- `README.md` has the "Project pages" section with the screenshot rules.
- `index.html` is the home page. Its project card for this project is the approved summary; the new page expands it, never contradicts it.

PAGE TO BUILD
- File: `projects/claude-conductor.html`. Images: `projects/claude-conductor/img/<section>/`.
- Link to it from this project's card on the home page with `<a href="/projects/claude-conductor.html">Read the full case study, with screens &rarr;</a>`. Use the full .html name: the CloudFront origin does not resolve directory indexes.
- Sections, in this order: hero (badge, title, lede, facts, links, on-page contents), overview with metrics, one section per surface or component, how it works (numbered flow and an architecture diagram built from the `.arch` classes), operations or results, what I did, stack.
- Phone screenshots go in `.shots-phone` with `.phone` frames (780px wide JPEG). Web screenshots go in `.browser` frames (about 1200 to 1440px wide JPEG). Every image gets `data-zoom`, `loading="lazy"`, width, height and real alt text.

AUDIENCE AND VOICE
- Hiring managers: technical background, not necessarily developers. Explain what each thing is and why it was built that way before naming the technology.
- First person, plain sentences, no hype, no em dashes. Match the tone of bidline.html.
- Every caption says what the screen shows and why it matters. Write captions after you have looked at the image.

SCREENSHOT RULES (not negotiable)
- Demo, test or staging data only. Never a real client, customer, tenant or employer record.
- Before any image goes in the repo, check it for real names, emails, phone numbers, account ids, API keys, cloud identifiers, invoice amounts and client names. Mask in the page before capture where you can; otherwise crop or paint over and say "hidden".
- Crop phone status bars that show personal notifications.
- If a screen cannot be shown safely, describe it or draw a diagram instead. Do not fake a screenshot.
- Drive the browser yourself for captures. Hand back to John only for sign-ins.

ACCURACY
- Every number and claim must be checked against the source (code, workflow, registry, database) in this session. If you cannot verify one, either leave it out or carry the home page's wording and tell John it was not re-measured.
- Never put secrets, keys, tokens or base ids in the page, the repo or the chat.

DONE MEANS
- Page renders with no sideways scroll at 1280px and 390px, in light and dark theme.
- All images load, all on-page links resolve, click-to-zoom works.
- `grep -c shot-pending projects/claude-conductor.html` prints 0.
- You tell John what was verified, what was carried over unverified, and what you left out and why.
- Give John the git commands one step at a time and wait for the output of each.

THIS PROJECT
- A free, open-source Mac app (Tauri, Rust, Node.js) that runs several separate Claude Desktop windows side by side, each with its own named profile of MCP connections, with keys held in the macOS Keychain.
- Sources: `~/claude-conductor` on John's Mac (ask him to connect it), github.com/Velocity-BPA/claude-conductor, the home page card.

SURFACES TO SHOW
- The main window with several profiles.
- Creating or editing a profile.
- Running instances with live status and the Focus and Kill buttons.
- Importing an existing configuration.

DUMMY DATA
- Create demo profiles ("Client A", "Development", "Production") with harmless connectors before capturing. Never screenshot a profile showing a real key, token or client name.
- Native app screenshots need John's Mac: use computer use if available, otherwise ask him for captures.

WATCH FOR
- Confirm from the code that keys really go to the Keychain and not to disk before repeating that claim.
- Link the public repo and state the license as it is in the repo.
```

## API Change Monitor

Page: `projects/api-change-monitor.html`

Built 2026-12-06, to a different brief from the prompt below. The workflow ran 15 to 17 February 2026 across 156 integrations and detected nothing, so the page is labelled "First attempt": three canvas screenshots, a table of the 156 records by tier (4, 73, 79; 139 with a stored fingerprint), and the limits. No Airtable screenshot. The prompt is kept for reference.

```
You are adding one project case-study page to johndrefahl.com, John Drefahl's personal resume site.

REPO
- ~/Projects/johndrefahl.com (GitHub: Velocity-BPA/johndrefahl.com). Static HTML, no framework, no build step.
- Deploy is `./deploy.sh sync` (S3 + CloudFront). John runs commits, pushes and deploys himself. Do not deploy.
- Work on a branch named `page-api-change-monitor` cut from `main`.

WHAT ALREADY EXISTS (read these first)
- `projects/bidline.html` is the reference page. Copy its structure and class names exactly.
- `assets/project.css` and `assets/project.js` are shared by every project page. Reuse them. Add a class only if no existing one fits.
- `README.md` has the "Project pages" section with the screenshot rules.
- `index.html` is the home page. Its project card for this project is the approved summary; the new page expands it, never contradicts it.

PAGE TO BUILD
- File: `projects/api-change-monitor.html`. Images: `projects/api-change-monitor/img/<section>/`.
- Link to it from this project's card on the home page with `<a href="/projects/api-change-monitor.html">Read the full case study, with screens &rarr;</a>`. Use the full .html name: the CloudFront origin does not resolve directory indexes.
- Sections, in this order: hero (badge, title, lede, facts, links, on-page contents), overview with metrics, one section per surface or component, how it works (numbered flow and an architecture diagram built from the `.arch` classes), operations or results, what I did, stack.
- Phone screenshots go in `.shots-phone` with `.phone` frames (780px wide JPEG). Web screenshots go in `.browser` frames (about 1200 to 1440px wide JPEG). Every image gets `data-zoom`, `loading="lazy"`, width, height and real alt text.

AUDIENCE AND VOICE
- Hiring managers: technical background, not necessarily developers. Explain what each thing is and why it was built that way before naming the technology.
- First person, plain sentences, no hype, no em dashes. Match the tone of bidline.html.
- Every caption says what the screen shows and why it matters. Write captions after you have looked at the image.

SCREENSHOT RULES (not negotiable)
- Demo, test or staging data only. Never a real client, customer, tenant or employer record.
- Before any image goes in the repo, check it for real names, emails, phone numbers, account ids, API keys, cloud identifiers, invoice amounts and client names. Mask in the page before capture where you can; otherwise crop or paint over and say "hidden".
- Crop phone status bars that show personal notifications.
- If a screen cannot be shown safely, describe it or draw a diagram instead. Do not fake a screenshot.
- Drive the browser yourself for captures. Hand back to John only for sign-ins.

ACCURACY
- Every number and claim must be checked against the source (code, workflow, registry, database) in this session. If you cannot verify one, either leave it out or carry the home page's wording and tell John it was not re-measured.
- Never put secrets, keys, tokens or base ids in the page, the repo or the chat.

DONE MEANS
- Page renders with no sideways scroll at 1280px and 390px, in light and dark theme.
- All images load, all on-page links resolve, click-to-zoom works.
- `grep -c shot-pending projects/api-change-monitor.html` prints 0.
- You tell John what was verified, what was carried over unverified, and what you left out and why.
- Give John the git commands one step at a time and wait for the output of each.

N8N ACCESS
- The workflows live in John's n8n Cloud workspace. The n8n-controller MCP can list and read them; screenshots need the n8n editor open in the browser.
- Ask John to sign in to n8n Cloud in the browser at the start. That sign-in is the only thing to hand back; drive the browser yourself after it.
- Screenshot the canvas only, zoomed to fit, plus one or two zoomed-in sections. Do not open nodes that show credentials, API keys, webhook URLs or execution data. Check sticky notes for anything private before capturing.
- Do not activate, run or edit any workflow. They are all inactive today; leave them that way.

THIS PROJECT
- The system that watches the services behind every published integration for API changes (spec diffs, documentation changes, GitHub releases), has Claude score the breaking risk from 0 to 100, and triggers an automatic rebuild at 60 or above.
- Sources: n8n workflows (n8n-controller MCP), Airtable monitor tables (airtable MCP: monitored projects and monitor settings), the home page card.

SURFACES TO SHOW
- The n8n canvas for detection and for scoring.
- The Airtable view of monitored integrations with their last check and score.
- One real detected change end to end: what changed, the score, the reasoning, and the rebuild it triggered.

DUMMY DATA
- The monitored services are public APIs, so real examples are fine. Mask client-specific builds if any appear.

WATCH FOR
- Verify the three detection methods, the threshold and the count of monitored integrations against the live workflows and tables.
- Find a real example of an automatic rebuild. If none has happened yet, say the system is built and describe the path, without implying a track record.
- Consider proposing to John that this page be combined with the Node Development Pipeline page, since they are one system.
```

## Cross-DEX Arbitrage Bot Suite

Built 2026-12-06 as `projects/arbitrage.html`, labelled "Research project". Five canvas images captured from n8n Cloud (canvas only, no node opened, nothing run). John says it ran in paper-trading mode for about a week; the results were not kept, and the page reports only the seven live rows left in the Airtable base. The prompt below is kept for reference.

Page: `projects/arbitrage-research.html`

```
You are adding one project case-study page to johndrefahl.com, John Drefahl's personal resume site.

REPO
- ~/Projects/johndrefahl.com (GitHub: Velocity-BPA/johndrefahl.com). Static HTML, no framework, no build step.
- Deploy is `./deploy.sh sync` (S3 + CloudFront). John runs commits, pushes and deploys himself. Do not deploy.
- Work on a branch named `page-arbitrage-research` cut from `main`.

WHAT ALREADY EXISTS (read these first)
- `projects/bidline.html` is the reference page. Copy its structure and class names exactly.
- `assets/project.css` and `assets/project.js` are shared by every project page. Reuse them. Add a class only if no existing one fits.
- `README.md` has the "Project pages" section with the screenshot rules.
- `index.html` is the home page. Its project card for this project is the approved summary; the new page expands it, never contradicts it.

PAGE TO BUILD
- File: `projects/arbitrage-research.html`. Images: `projects/arbitrage-research/img/<section>/`.
- Link to it from this project's card on the home page with `<a href="/projects/arbitrage-research.html">Read the full case study, with screens &rarr;</a>`. Use the full .html name: the CloudFront origin does not resolve directory indexes.
- Sections, in this order: hero (badge, title, lede, facts, links, on-page contents), overview with metrics, one section per surface or component, how it works (numbered flow and an architecture diagram built from the `.arch` classes), operations or results, what I did, stack.
- Phone screenshots go in `.shots-phone` with `.phone` frames (780px wide JPEG). Web screenshots go in `.browser` frames (about 1200 to 1440px wide JPEG). Every image gets `data-zoom`, `loading="lazy"`, width, height and real alt text.

AUDIENCE AND VOICE
- Hiring managers: technical background, not necessarily developers. Explain what each thing is and why it was built that way before naming the technology.
- First person, plain sentences, no hype, no em dashes. Match the tone of bidline.html.
- Every caption says what the screen shows and why it matters. Write captions after you have looked at the image.

SCREENSHOT RULES (not negotiable)
- Demo, test or staging data only. Never a real client, customer, tenant or employer record.
- Before any image goes in the repo, check it for real names, emails, phone numbers, account ids, API keys, cloud identifiers, invoice amounts and client names. Mask in the page before capture where you can; otherwise crop or paint over and say "hidden".
- Crop phone status bars that show personal notifications.
- If a screen cannot be shown safely, describe it or draw a diagram instead. Do not fake a screenshot.
- Drive the browser yourself for captures. Hand back to John only for sign-ins.

ACCURACY
- Every number and claim must be checked against the source (code, workflow, registry, database) in this session. If you cannot verify one, either leave it out or carry the home page's wording and tell John it was not re-measured.
- Never put secrets, keys, tokens or base ids in the page, the repo or the chat.

DONE MEANS
- Page renders with no sideways scroll at 1280px and 390px, in light and dark theme.
- All images load, all on-page links resolve, click-to-zoom works.
- `grep -c shot-pending projects/arbitrage-research.html` prints 0.
- You tell John what was verified, what was carried over unverified, and what you left out and why.
- Give John the git commands one step at a time and wait for the output of each.

START HERE (John's instruction, 2026-12-01)
- Begin with screenshots of the relevant n8n workflows. Build the page around them; add the dashboard and Airtable views afterwards.
- Workflows found on 2026-12-01 (name, id, node count). Use these, not the "- Github" duplicates or the older snapshots:
  - [Arbitrage] Cross-DEX Monitor Main, F6oCcWz2fZcQbJ2y, 55 nodes (the centrepiece)
  - [Arbitrage] Gas Threshold Optimizer, DDA65YqgR0lGHgSv, 6
  - [Arbitrage] Portfolio Risk Manager, f3g5BMRzwXusSYrq, 8
  - [Arbitrage] Exchange Performance Analyzer, xH6uvubLrpVS4ycn, 7
  - [Arbitrage] Daily Performance Aggregator, xahUZjvL3HBUBW6m, 6
  - [Arbitrage] ML Threshold, WqilSqgFKiM8tems, 4
  - [Arbitrage] Historical Data Generator for ML, 1E7OjB65TuUiKcno, 11
  - [Arbitrage] Advanced Dashboard, EVJVft5yxPa9cmVi, 13
  - [Arbitrage] Dashboard API - Airtable, QSx8nIbIyatm3iT3, 6
  - [Arbitrage] Frontend Host, spkdPlYl0R5rBgaF, 8
- Things to reconcile with the home page card before writing: it says "eight workflows" (ten distinct ones are listed above), dates the project March 2026 (these were created September to October 2025), and describes the checks in the present tense (every workflow is inactive). Ask John which wording he wants; do not repeat a claim the workflows do not support.

N8N ACCESS
- The workflows live in John's n8n Cloud workspace. The n8n-controller MCP can list and read them; screenshots need the n8n editor open in the browser.
- Ask John to sign in to n8n Cloud in the browser at the start. That sign-in is the only thing to hand back; drive the browser yourself after it.
- Screenshot the canvas only, zoomed to fit, plus one or two zoomed-in sections. Do not open nodes that show credentials, API keys, webhook URLs or execution data. Check sticky notes for anything private before capturing.
- Do not activate, run or edit any workflow. They are all inactive today; leave them that way.

THIS PROJECT
- A research system (paper trading only) that compares prices across decentralized and centralized exchanges, adjusts for changing network fees, tunes its thresholds against history and tracks a simulated portfolio.
- Sources: the eight n8n workflows (n8n-controller MCP), Airtable tables, the dashboard, the home page card.

SURFACES TO SHOW
- The dashboard.
- The n8n canvas for the price scanner, the fee engine and the risk manager.
- An Airtable view of simulated trades.
- A chart of the threshold tuning, if the data exists.

DUMMY DATA
- All trades are simulated, which is the point. Say "paper trading, no real money" in the lede and near every results figure.

WATCH FOR
- No wallet addresses, private keys, exchange API keys or account balances.
- Present results as research findings, not as returns. Nothing on the page should read as trading or investment advice.
- Verify the workflow count, the check intervals and the threshold figure before repeating them.
```

## Enterprise Treasury Automation

Built 2026-12-06 as `projects/treasury.html`, as a design study and not a case study of a running system. All eight workflows are specifications. The page examines intercompany netting, shows the calculator's real output, and reports the two faults found when it was run (the workflow step could not execute; the standalone calculator gave wrong amounts when payment loops shared a debt). Fix and test are in `~/Projects/treasury-netting-fix.patch` for the `n8n-workflows-treasury-ic-netting` repo. The prompt below is kept for reference.

Page: `projects/treasury-automation.html`

```
You are adding one project case-study page to johndrefahl.com, John Drefahl's personal resume site.

REPO
- ~/Projects/johndrefahl.com (GitHub: Velocity-BPA/johndrefahl.com). Static HTML, no framework, no build step.
- Deploy is `./deploy.sh sync` (S3 + CloudFront). John runs commits, pushes and deploys himself. Do not deploy.
- Work on a branch named `page-treasury-automation` cut from `main`.

WHAT ALREADY EXISTS (read these first)
- `projects/bidline.html` is the reference page. Copy its structure and class names exactly.
- `assets/project.css` and `assets/project.js` are shared by every project page. Reuse them. Add a class only if no existing one fits.
- `README.md` has the "Project pages" section with the screenshot rules.
- `index.html` is the home page. Its project card for this project is the approved summary; the new page expands it, never contradicts it.

PAGE TO BUILD
- File: `projects/treasury-automation.html`. Images: `projects/treasury-automation/img/<section>/`.
- Link to it from this project's card on the home page with `<a href="/projects/treasury-automation.html">Read the full case study, with screens &rarr;</a>`. Use the full .html name: the CloudFront origin does not resolve directory indexes.
- Sections, in this order: hero (badge, title, lede, facts, links, on-page contents), overview with metrics, one section per surface or component, how it works (numbered flow and an architecture diagram built from the `.arch` classes), operations or results, what I did, stack.
- Phone screenshots go in `.shots-phone` with `.phone` frames (780px wide JPEG). Web screenshots go in `.browser` frames (about 1200 to 1440px wide JPEG). Every image gets `data-zoom`, `loading="lazy"`, width, height and real alt text.

AUDIENCE AND VOICE
- Hiring managers: technical background, not necessarily developers. Explain what each thing is and why it was built that way before naming the technology.
- First person, plain sentences, no hype, no em dashes. Match the tone of bidline.html.
- Every caption says what the screen shows and why it matters. Write captions after you have looked at the image.

SCREENSHOT RULES (not negotiable)
- Demo, test or staging data only. Never a real client, customer, tenant or employer record.
- Before any image goes in the repo, check it for real names, emails, phone numbers, account ids, API keys, cloud identifiers, invoice amounts and client names. Mask in the page before capture where you can; otherwise crop or paint over and say "hidden".
- Crop phone status bars that show personal notifications.
- If a screen cannot be shown safely, describe it or draw a diagram instead. Do not fake a screenshot.
- Drive the browser yourself for captures. Hand back to John only for sign-ins.

ACCURACY
- Every number and claim must be checked against the source (code, workflow, registry, database) in this session. If you cannot verify one, either leave it out or carry the home page's wording and tell John it was not re-measured.
- Never put secrets, keys, tokens or base ids in the page, the repo or the chat.

DONE MEANS
- Page renders with no sideways scroll at 1280px and 390px, in light and dark theme.
- All images load, all on-page links resolve, click-to-zoom works.
- `grep -c shot-pending projects/treasury-automation.html` prints 0.
- You tell John what was verified, what was carried over unverified, and what you left out and why.
- Give John the git commands one step at a time and wait for the output of each.

N8N ACCESS
- The workflows live in John's n8n Cloud workspace. The n8n-controller MCP can list and read them; screenshots need the n8n editor open in the browser.
- Ask John to sign in to n8n Cloud in the browser at the start. That sign-in is the only thing to hand back; drive the browser yourself after it.
- Screenshot the canvas only, zoomed to fit, plus one or two zoomed-in sections. Do not open nodes that show credentials, API keys, webhook URLs or execution data. Check sticky notes for anything private before capturing.
- Do not activate, run or edit any workflow. They are all inactive today; leave them that way.

THIS PROJECT
- A working prototype of corporate treasury systems settling payments over the XRP Ledger: supplier payments, cash movement, escrow, hedging, netting and reconciliation, each behind an approval step with an audit trail.
- Sources: the eight n8n workflows (n8n-controller MCP), Airtable tables, the home page card.

SURFACES TO SHOW
- An architecture diagram: the treasury systems, the workflow layer, the ledger.
- The n8n canvas for two or three flows (supplier payment, escrow, reconciliation).
- The approval step and the audit trail records.
- A testnet transaction, if the flows run against XRPL testnet.

DUMMY DATA
- Use invented company names and amounts throughout. Enterprise systems (SAP, Workday and the others) are simulated or stubbed: say so plainly on the page.

WATCH FOR
- It is a prototype. Do not imply production use, or endorsement by AbbVie or Ripple. Describe the origin as John's research and conversations, in his words from the home page card.
- Check which integrations are real API calls and which are stubs, and label them honestly.
- No wallet seeds, keys or mainnet addresses.
```

## Client: Hello Crypto

Decided 2026-12-01: no case-study page. This was client work. The home page card links to the client site, https://hellocrypto.app/, instead.
