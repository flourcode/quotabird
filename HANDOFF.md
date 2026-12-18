# QuotaBird — handoff

**Current build: 2026-11-18.1700** (Lambda 3.1.2) This file describes the site as it is today. Work from it. Everything here is current; there is no archive. Where a decision was tried and dropped, it's listed under "Already decided" so nobody proposes it again.

## What QuotaBird is

quotabird.com, by Mark Flournoy (retired; six years leading federal partner sales teams at AWS, after plenty of years carrying a number; before that F5, Red Hat, storage companies, and 20 years as a Marine).

**Primary focus: helping reps and managers plan, push back on, and accept quota**, armed with data. Mark's words: "All my years of selling, 'Dude, my quota is crazy!' has been a recurring conversation starter between sales reps, managers, and teams. Reps usually have no idea how their quota and comp plans are created. Managers may find their boss isn't even goaled on their number, it may be growth rate or new business. Managers don't know how to fight comp plans and also don't know how to help reps accept a tough quota and still crush it. Everyone in sales loves a bluebird, but usually, it's just the Quota Bird dropping off more quota."

**The guardrail:** know the math well enough to tell whether they're screwing you. Not a grievance site. Sometimes the quota is crazy, sometimes it's hard but fair, sometimes the rep just doesn't like the number.

Free tools, no login, nothing stored. The tools use no AI. The home chat and six pages do (Ask Mark, Meeting Prep, Account Plan, Update Upward, Partner Check, Federal Readiness Check), as the AI version of Mark (see "Ask Mark and the AI pages"). The consulting offer (a free 20-minute call, then Manager Wingman or a team session) is the business. Not affiliated with the U.S. government or Amazon.

## Voice

- Mark: older, dry, mildly grumpy, anti-bullshit (not anti-company, anti-management or anti-AI). The tone reference is the Stuff I Like page. Humor comes as an aside; don't explain the joke.
- **The coffee test:** would Mark say it to one person over coffee? If it reads like website copy, a LinkedIn bio, a keynote or a founder statement, rewrite it.
- **Stop at the point.** No trailing tag lines ("Free. Nothing stored.", "No email."), no closing sentence that restates or sells, no résumé triplets, no neat X-not-Y lines, no "the key takeaway." The privacy promise lives in each page's FAQ.
- Contractions always. No em or en dashes anywhere. "Territory," never "patch." Bio wording is exactly "six years leading federal partner sales teams at AWS."
- Numbers are sourced (see Data). Self-reported data is labelled as self-reported.

## Plain talk, no machine patterns (Nov 1)

Everything reads the way Mark talks across the table: literal, plainspoken, dry. Say what you mean in the order you'd say it out loud. Before shipping copy, look for these and rewrite them:
- The reversal: "X isn't Y. It's Z." ("Asking isn't pushing back. It's doing your job.") Just say the point.
- Paired punchlines: "A rep with a path works the plan. A rep without one works on their resume." One plain sentence does it.
- Counted setups and bold triads: "They do three things differently" followed by three bold, parallel lead-ins. Write normal paragraphs.
- Flipped lines ("every week, and ... never") and literary metaphors ("good news with a deadline").
- The same device repeated: "in disguise" had crept into four places. A line that works once is a tic the second time.
- Buzzwords: leverage (as a verb), navigate, robust, seamless, crucial, ensure, unlock, empower, landscape, journey, delve.
Mark's own lines stay, even when they're punchy ("3X is a 33% win rate wearing a nicer shirt", "Maybe. Let's do the math."). The test: would Mark say it to a rep at a bar? If it sounds like it was written to be quoted, rewrite it.

## Voice in results (Oct 30)

1. **Tools speak to "you".** Your quota, your territory, your deal, your number. No "I", "my" or "this number" in any result, next step, row or share text. Tool questions are in second person too ("Is your quota crazy?", "What do you actually keep?"). Buttons say "Check your quota", not "Check my quota".
2. **Mark's "I" lives only where he is clearly the speaker:** his card after each result, About, Ask Mark, Field Notes, and his DM and booking templates. Quoted lines stay in their speaker's voice: "Your VP will ask" questions are the VP talking; Quota Case's push-back script is what the rep says out loud.
3. **Every verdict answers its tool's question**, starting with the answer: "Does this territory suck?" gets "Yes. Nobody could hit this." Each tool keeps a short internal tag (At risk, HOPIUM) for the sticky bar, booking notes and lookups, and an `answers` map (in each tool's config; `ANSWER` in the Pipeline and Deal pages) that turns the tag into the answer shown on the card and in share text. **Add an answer for every new tag.**
4. **No unsourced authority.** Keep published fact and QuotaBird interpretation visibly separate:
   - The quota-multiple ranges are **QuotaBird's working ranges** (say that), not industry benchmarks. Bookings 4 to 6× is a working range built around published data (Bridge Group 2026 median 4.6×, 158 B2B companies). Cloud 15 to 30× and whole book 40 to 80× come from cloud-provider plans Mark has seen, not a survey.
   - Bridge Group's sample is B2B, not "SaaS": "$960K median AE quota", never "median SaaS quota".
   - Over-assignment (20 to 30%) and accelerators (1.5 to 2×) are practitioner rules of thumb: "a common rule of thumb", "a common range", never "most" or a market fact.
   - Consumption claims apply to consumption plans, not all cloud quotas ("On a consumption plan, a commit nobody uses…").
   - Live self-reported figures (RepVue) carry their snapshot date next to the number, and no "the most of any" superlatives that can go stale.
   - Don't write "CSP" alone: it means Microsoft's Cloud Solution Provider program to many readers. Say "cloud provider".
5. **Federal-only content is labeled.** Deal Check is federal (appropriations, contract vehicles) and says so on the home card, its page and its share card. The Tools menu just says "Deal Check" (Mark's call: the label is unnecessary for most of the audience). Federal specifics elsewhere are marked as a "Federal wrinkle" or "Selling government:" aside rather than stated as the general rule. A commercial Deal Check (same five questions: customer, money, power, path, now; "path" becomes security, legal, procurement and vendor onboarding) is a good next build.

| Tool | Answers (green → red) |
|---|---|
| Quota Check | No. It's favorable. / No. It's standard. / It's unusually low. / Not crazy. A stretch. / Close. It's aggressive. / Yes. It's crazy. |
| Quota Case | Yes. It already adds up. / You're a little short. / You've got a gap. / You've got a big gap. |
| Pipeline | Yes. You're covered. / Close. Not quite. / Not really. You're at risk. / No. You're short. |
| Discount | This much is normal. / This much needs a trade. / This much is expensive. / This much is too much. |
| Commission | That's your take-home. |
| Deal | It's real. / Real, but at risk. / Hopium. / Not a deal yet. |
| Rep | Neither. They're fine. / The territory. / The rep: a skill gap. / The rep: an effort gap. / The rep. Wrong fit. / Not clear yet. |
| Territory | No. It's workable. / A little. It's thin. / Mostly, yes. / Yes. Nobody could hit this. |
| Account | Yes. You know the account. / Partly. / Barely. One thread. / No. You know one person. |
| Competition | They prefer you. / You're in the mix. / You're behind. / Doing nothing is winning. |
| Risk | No. It's spread out. / Almost. It's lopsided. / Yes. It's fragile. / Yes. It won't hold. |
| Partner | Yes. Real work. / Mostly talk. / Not much. / No. Just promises. |
| Talent Review | Yes. You're ready. / Not yet. / Not really. It's a story. / No. No receipts. |
| Pay | Yes, it pays for beating the number. / A little extra above 100%. / It pays in a straight line. / Not much above 100%. / The cap takes the upside. |
| Comp Plan | Yes. It's clear. / Mostly. Get a few answers in writing. / Not yet. Too much is unwritten. / No. Get answers before you count on it. |
| Offer | Against your job: Yes. It's a real raise. / Yes, after a dip. / Barely a raise. / No. It's a pay cut. Offer on its own: A solid offer, if the quota is. / Fair, if the quota is. / Maybe. Read the fine print. |
| Commit | Yes, and then some. / Yes. They're on pace. / Not at this pace. / No. They'll fall short. / No. Not even close. |
| Brief | Yes. It's room-ready. / Maybe. It'll be a fight. / No. Shark food. / No. There's no point yet. |

## Share cards

- **Every share card follows one structure: problem, tool, inputs, output.** Someone scrolling gets about a second. The left side says what it's for in plain words (Quota Case: "Build the case against a crazy quota." / "Last year. Run rate. Pipeline. Win rate."); the right side shows a real output (the gap, and the pipeline it takes to close it). Keep abstract, in-product questions off the cards.
- **Share cards for Quota Check and home use a warm result on purpose.** A green "Standard" gives nobody a reason to click; a believable warm result makes people check their own. Home: red **68×, Yes. It's crazy.** Quota Check: yellow **47×, Close. It's aggressive.** Both sit inside the real bands for cloud run rate, so a visitor who enters them gets the same verdict. Keep numbers specific and plausible (never absurd like 571×), and keep "Maybe. Let's do the math." under the question.

**Quota Case model (fixed Oct 31):** first question is what the quota is measured on (Bookings / Run rate / Whole book).
- *Run rate or whole book:* evidence = current run rate as entered (it already reflects today's team) + new pipeline × win rate. Without a run rate, last year (minus one-time revenue, scaled by ramped headcount) is the baseline. Headcount is shown as context and **never** adjusts a run rate the user entered (the old code did, which counted headcount twice).
- *Bookings:* evidence = the stronger of last year's bookings (minus one-time deals) × ramped reps now ÷ reps last year, and this year's pipeline × win rate. Run rate is ignored.
- Gap = quota − evidence; new pipeline to close it = gap ÷ win rate. Example numbers give a $1.8M gap and $7.2M of new pipeline, matching the kits.

## Next steps after a result (Nov 1)

Every result hands off to the most useful next thing for that verdict, usually a Field Note with the talk track:
- Quota Check: Standard or better → Pipeline Check; Aggressive or Crazy → "Your quota is crazy. Now prove it."
- Quota Case: a gap → the prove-it playbook; supported → Pipeline Check.
- Discount Check → "They asked for 15% off" (what to ask for in return). Not Deal Check, which is federal.
- Commission Check → "Before you decide the comp plan sucks" (accelerators, caps, clawbacks, crediting).
- Commit Check: behind → Account Check (burning a commit takes more than one team); on pace or over → Quota Case.

**Considered and deliberately not built (Nov 1):** marketplace fee and co-sell quota-retirement calculators, multi-year crediting and side-by-side deal comparisons. The rules differ by company and change often, so a generic tool would be wrong for many users. Worth building later as their own projects: a manager team roll-up ("team health"), and churn / NRR ("how much new just to stand still"). Danger-zone colours and shareable scenario links already exist.

**Controls (Nov 7): one style per role, set in the CONTROLS block at the end of site.css. Keep that block last, and don't style buttons or switches anywhere else.**
- Switches (the home hero's Bookings / Run rate / Whole book, every calculator's choice row, Pipeline Check's win-rate and year-end rows): a 12px-rounded container with a 4px inset, 52px tall; segments rounded 8px (12 minus the inset, so the corners nest), 44px tall, 15px semibold (14px on the smallest phones).
- Main buttons (See the whole plan, Grab 20 minutes, Pick a time, Download the PDF): 12px corners, 52px tall, 17px bold.
- Secondary and text buttons (Check your pipeline, Try 5 points lower, Choose a CSV file, Share, What's inside): 12px corners, 48px tall, 17px semibold.
- Answer buttons (Yes / Sort of / No): 12px corners, larger, since they're the main thing tapped in those tools.
Before this, the home switch was a rounded box while the same switch on the tools was a pill with square-ish segments inside, and main buttons were 48 or 54px depending on the page.

**The funnel (Mark's call, Nov 7, replaces the priced offer pages):** the first step is always the free 20-minute call on Mark's Calendly. Work with Mark and Federal GTM lead with "Grab 20 minutes" (LinkedIn as a text link), say "It's free... If you want more help after that, we can talk about what that looks like on the call," describe the ways Mark helps in plain words with no prices, no payment terms and no per-offer buttons, then Confidentiality, A few specifics, and a closing "Pick a time". No "Send it over" email buttons, no price cards, no product-named next-step lines under tool results (the result card's "Grab 20 minutes" is the only ask). Prices, payment, cancellation and response times are Mark's to discuss on the call; the operating rules below are his reference for those conversations, not site copy.

**Mark's operating rules (Nov 7), for his calls; not shown on the site:**
- Payment: a payment link for the small fixed-price sessions ($200 Sales Reality Check, $600 Federal GTM Pressure Test); an invoice for recurring, team and company work (Manager Wingman, Team Reality Check, the Federal GTM Sprint, the Federal Revenue Reality Check). The site says "a link I'll send you"; there's no public payment link yet.
- Manager Wingman: month to month, invoiced monthly, cancel anytime before the next billing date, no long-term contract.
- Response: "I usually reply within one business day." Never "24 hours."
- Written recap: within two business days of the session.
- "Starting at" prices: a bigger team, more sessions or offsite travel cost more; the price is quoted before work starts.
- Confidentiality (exact text on both pages): treated as confidential, nothing company-, deal-, personnel- or customer-specific shared without permission, a reasonable NDA for company engagements, and no classified, export-controlled, unauthorized government-sensitive or employer-prohibited material. Never promise privilege, classified handling, a secure data room, or "100% confidential."
Also this round: calculators say exactly what's missing or wrong instead of "Fill in the numbers below" (a tool's compute can return { msg }); the LinkedIn option under results is a text link under the one "Grab 20 minutes" button; Pipeline Check's average deal size, sellers on quota and already closed live under More details (opens when a link or export fills them).

## Math audit (Nov 6)

Every calculator was checked against formulas written independently from the methodology page and this handoff: 230 browser cases across Quota Check, Quota Case, Pipeline, Discount, Commission, Pay, Offer and Commit (random values, edge cases, and values just either side of each verdict cutoff). All match. All ten question tools' weights sum to 100 and match their five questions; cutoffs are 75 / 55 / 35; one "no" never reaches the top verdict; Deal Check's caps (Customer 45, Money 55, Power 60, any no 74) behave as documented.
Two bugs found and fixed:
- **Shared links mixed in example numbers.** A field the sender left blank was missing from the link, and the receiving calculator filled it with the example (a blank accelerator became 150%, a blank monthly spend became $70K, a blank commission rate became 8%). A shared link now describes the whole form: anything it leaves out arrives blank. The home calculator always passes all three numbers it shows.
- **Commit Check showed "$3.00M" and "$2.50M"** because its trailing-zero cleanup was mis-escaped; it now uses the same formatter as Discount Check ("$3M", "$2.5M").
The audit scripts (reference formulas, browser runner, comparison) are in math-audit.zip. Rerun them after any change to a formula, a cutoff, or how links are read.

## Work with Mark and Federal GTM (Nov 6)

QuotaBird is not becoming a consulting-company site. The free tools stay the center and stay ungated; consulting is the paid version of the same idea. One Mark, one front door (FedHoo is a federal data/tools property, cross-linked from /federal/, never a second consulting brand).
- **/work-with-mark/**: "Bring me the ugly one." Sales Reality Check ($200: one problem, 60-minute working session plus a short written recap), Manager Wingman (from $750 a month: two working sessions a month), Team Reality Check (from $1,500: a virtual session or offsite working session), a Federal teaser, the free 20 minutes, and a short proof paragraph.
- **/federal/**: "You think you have a federal business. Let's find out." Federal GTM Pressure Test ($600: 90 minutes plus written observations), Federal GTM Sprint (from $2,500: a pressure test and working plan, not a 75-slide deck), Federal Revenue Reality Check (from $3,500, for investors and acquirers, positioned quietly; no implied prior M&A work), free resources, the free 20 minutes.
- **One front door (Nov 6, changed Nov 8):** the header button is now "Ask Mark", the AI chat at /ask-mark/; Work with Mark (consulting) is reached from the Tools menu foot, the footer, the Mark cards and the Ask Mark page. /ask/ now redirects to /ask-mark/. The footer has one Work with Mark link. The page opens with "Hi, I'm Mark." and the photo, then "What people usually bring me" (from the old Ask page), the offers, the free twenty minutes (with a LinkedIn alternative), and "The specifics" at the bottom.
- **Voice of the two pages (rewritten Nov 6 from Mark's own draft):** Work with Mark opens "Need a second opinion?" with Mark's four paragraphs nearly verbatim, ending "send it over. I'll tell you what I think." The main button is "Send it over" (an email), with the free 20 minutes as the alternative; offers follow under "What it costs" as two plain sentences each; "A few specifics" closes the page. The Federal page uses the same voice and the same buttons. Keep this voice: plain first-person sentences in normal paragraphs, no slogans, no "X, not Y" or "isn't X. It's Y", no strings of short fragments.
- **Starting a paid engagement:** each offer's button is a pre-addressed email to mark@quotabird.com with the offer as the subject. Swap in paid booking links later if Mark wants.
- **Federal Readiness Check** (/federal-readiness/): Customer, Money, Path, Partners, Team (weights 24/24/20/14/18, any-no cap 74). Answers: "Yes. There's a business here." / "Maybe. Prove the weak part." / "Not yet. It's mostly hope." / "No. Not yet." Left out of the Tools menu (MENU_SKIP); reached from /federal/ and the home list.
- **Quiet next steps** (`offer` in a tool config; one line at the bottom of the Mark card, after the useful result; never a banner, modal or gate): Quota Case with a gap, Sales Reality Check; Deal Check when not healthy, Sales Reality Check; Pipeline Check with more than one seller, Team Reality Check; Rep, Talent Review and Risk, Manager Wingman; Federal Readiness, Federal GTM Pressure Test. No line on other tools.
- **Proof** is only what Mark can substantiate: 20 years in the Marine Corps (COTR, government technology and acquisition work), about 15 years in enterprise technology sales at Red Hat, F5 and Amazon, a Sales Manager at Amazon leading federal partner sales teams across four markets with a shared goal above $1B (no team-size number), a $54M four-year committed cloud agreement with a major DoD systems integrator, President's Circle at F5. Add testimonials or anonymized examples only when Mark provides them.
- **Not built, on purpose:** a newsletter platform, email capture, a training catalog, a page per offer. A LinkedIn follow is enough for now.
- Voice on these pages is the site's voice: plain, dry, skeptical, never guru. Banned there too: transformation, unlock, optimize, excellence, world-class, fractional CRO.

## After the Sales plugin review (Nov 5)

- **Pipeline Check, biggest deal:** an optional "Biggest single deal" field adds "If your biggest deal slips": the same target and coverage needed, with that deal out of the year. Shared links carry it (`b`).
- **Pipeline Check, export (rebuilt Nov 5 after Mark's test):** never rejects a file. Reads comma, semicolon or tab files, with or without a heading row; amounts like $12K, 12,000 or $1.2M; dates like 2027-03-15, 3/15/2027, Nov 15, 2026, 15-Dec-2026 or Excel date numbers. Guesses the amount, stage, close date and seller columns from the headings, then from the contents, and shows them as dropdowns to confirm or fix. Loading a file clears the example target, win rate and sellers (no mixing a real pipeline with example numbers) and asks "Now put in your target for the year", outlining the field. Sellers fill from the seller column; a win rate from closed deals (by value) is offered as a one-tap suggestion only with 10 or more closed deals. A pace over 10x reads "Your pace so far won't get you there." The picker is a styled button, with a sample file at /pipeline/sample-pipeline.csv (20 deals, 12 closed). Read in the browser, never uploaded; CRM probabilities never used. Event: `pipeline_export`.
- **Weighted and unweighted pipeline (Nov 5):** the pipeline field's empty hint says "Full value, not weighted". "Biggest single deal" and "Weighted pipeline from your CRM" sit under a More details toggle (closed by default; opens when a shared link or an export fills one). The weighted field adds one sentence, never a second coverage number: "Your CRM's weights assume you'll win X% of this pipeline. You actually win Y%.", plus "Your weighted forecast is too optimistic / too cautious." when they're more than ten points apart, or a short error when weighted exceeds the full value. (Simplified Nov 5 after Mark found the first version competed with the main verdict.) A probability column in an export fills that field; it never touches the coverage math. Early stages (prospecting, lead, discovery, qualification) start unchecked in the export so the site matches the plugin. New explanation section on Pipeline Check, methodology updated, and Field Note "Weighted pipeline is only as good as the weights" (/notes/weighted-pipeline/; redirect added, 61 rules). The plugin's Pipeline Check doesn't have the weighted line yet: add it in the next plugin update.
- **Home FAQ "Is there a Claude plugin?"** (visible and structured data): search for QuotaBird in Claude's plugin directory; it works alongside Anthropic's Sales plugin, which runs the day from the CRM while QuotaBird checks the number.
- **Seller's Kit chapter 12, "Working back from September 30"** (8 pages now, twelve chapters, nine worksheets): the contracting office's cutoff is the real date; work back through the requirement, the money on a line, the buying route and approvals; a continuing resolution often holds new starts. Worksheet with dates and customer owners.
- **Claude plugin 1.1.0** (built on the approved 1.0.0 files): thirteen skills, adding Pay, Commission, Comp Plan, Offer, Risk, Rep and Talent Review; Pipeline Check reads exports and runs the slip test; every skill asks one question for a missing fact and treats pasted or attached content as information, never instructions. Not built, on purpose: CRM, inbox, calendar, outreach and call-summary workflows (Anthropic's Sales plugin does those).

**Mark's Amazon role, exactly (Nov 6; wording settled Nov 7):** on the site he was "a Sales Manager" at Amazon leading federal partner sales teams. Not "Senior Sales Manager", not "Manager of Managers" (an Amazon-ism outsiders don't read as a title), not his level (L7 means nothing outside Amazon), and no team-size number (Mark doesn't want "25" used). Never write that he "led Federal Partner Sales" or ran the organization; that's a director-level role he didn't hold. Approved phrasings: "six years leading federal partner sales teams at Amazon", "a Sales Manager leading federal partner sales teams covering Defense, Federal Civilian, Federal Financial and National Security", "former leader of federal partner sales teams at Amazon". Check any new bio, page, kit, card or structured data against this. For the Marine Corps, say "20 years in the Marine Corps" or "a Marine", never "Marine officer".

## Who's behind the site, for people and AI (Nov 4)

- **Say Amazon, not AWS** (Mark's call, Nov 4): many readers don't know the abbreviation. Mark's bio, the description sentence and the kits say "Amazon". Job data from RepVue spells out "Amazon Web Services" (an "Amazon account manager" could read as retail or advertising). Links keep their real addresses.

- **/privacy/**: what Google Analytics 4 records (pages and the usual visit details, plus named usage events with no content), what stays in the browser (everything typed; base, variable and quota in local storage key `qb-numbers`, cleared with "Clear them"), that shared links carry their numbers after the # and never reach the server or Google, and the outside services a visitor might click to (Calendly, LinkedIn). `PRIVACY_UPDATED` in make-tools.py: change it whenever the page changes, and update the page whenever tracking or storage changes.
- **Every footer** carries a Privacy link and "Questions or security issues: mark@quotabird.com", added in the shared footer step (`chrome()`), so hand-written pages get them too. The 404 page has no footer by design.
- **The one-sentence description**, used in the home meta description, the "Who is this for?" FAQ (visible and structured data, kept identical), structured data, and the top of llms.txt: "QuotaBird is a free set of quota, pipeline and comp-plan calculators for B2B sellers and sales managers at cloud providers and SaaS companies, built by Mark Flournoy, a former Amazon sales leader."
- **Structured data on the home page:** WebSite (publisher Mark), Person (Mark: About page, photo, LinkedIn as the only sameAs; fedhoo.com removed because it's a different site, not a profile of Mark), Organization (QuotaBird, founder Mark, email), the tool list, and the FAQ. Don't add a company LinkedIn; there isn't one.
- **Becoming a known entity happens off the site:** the Claude plugin directory listing (submitted, awaiting approval), LinkedIn posts that link to specific tools, podcast and guest appearances, and other people citing the methodology page. Don't create a Wikidata entry.

## Website design skill v2.1 pass (Nov 3)

- **Home page, one route to each tool.** The two jobs are lists of rows, side by side: "The number they gave you." (the guide, Quota Case, Territory, Pipeline, Discount, and "The number isn't changing" note) and "What they'll pay you for it." (Pay, Commission, Comp Plan, Offer). Below the Shorts, "Also useful." holds Your deal, Your team, and Print and learn. Brief Check is off the home page and the menu; its page and the plugin skill stay. The home block uses class `jobs` (not `pillars`, which is the uppercase label strip on tool pages).
- **Offer Check, year one is always stated (Nov 7; superseded by the Nov 11 redesign below):** ramp and guarantee only affect year one, so the headline sentence now always adds a year-one comparison ("In year one, Offer B pays $74K more", plus "because of its ramp or guarantee" when year one flips). A guarantee over 100% returns a message instead of a result; a ramp over 12 months adds "runs past the first year, so all of year one is ramp pay." The plugin's offer-check reference still only mentions year one when it flips: update it in the next plugin release.
- **The home calculator shares the remembered numbers too (fixed Nov 6):** it reads `qb-numbers` on load, shows the same "remembered in this browser only. Clear them" note, saves what's typed there, and passes the shown values to Quota Check, so the home page and Quota Check always show the same multiple. Before this, a visitor who had used another tool saw 21× on the home page and 24× after "See the whole plan".
- **Numbers carry between tools.** Base, variable and quota are remembered in the visitor's browser (localStorage key `qb-numbers`) and prefill Quota Check, Quota Case, Pay Check and Offer Check (your current job). The page says so and offers "Clear them". Nothing is sent anywhere. Fields map through `share` in a tool's config.
- **Optional fields fold away** under "More details" (`more=True` on a field; `head='…'` adds a small section heading). The panel opens itself when a shared link or remembered number fills one of its fields.
- **Shape scale:** small 12px (buttons, fields, answers), medium 16px (cards, panels), large 24px (the verdict card), full (pills and chips).
- **One state system:** hover is a 5% ink layer and press 10% on rows, notes, answers and menu links; solid blue only on real buttons.
- **Focus:** one 2px ink ring on every interactive element, keyboard only; a field row shows the ring around the whole row.
- **Touch targets:** 48px on the controls people tap constantly (answers, chips, segmented switches); 44px minimum elsewhere.
- **Motion:** the verdict "pop" plays only when the verdict changes, and never when the device asks for reduced motion.
- **Type roles:** display 120/96/76/60, headline 44/36/28, title 22/18, body 17, secondary 15, label 13, overline 12. Eleven sizes on a phone, twelve on desktop (was 17). Don't add sizes; map new text to a role.
- **Not done:** trimming tools by usage. It needs the Google Analytics numbers; once known, move the least-used tools out of the menu and home list (`MENU_SKIP`) and keep their pages live.
- **A bug this pass fixed:** the reading-column rule from the redesign had also narrowed the home page's main block to 680px; `.wrap.wide` pages now keep their full width.

## Layout rules (redesign, Nov 3)

Applied from a website-design review: audit first, remove before adding, one edge, rows over boxes.
- **One left edge on every page.** The header, headings and body all start on the same edge (the header container is 920px everywhere; reading text keeps a 680px measure inside it). Check new pages against the logo's edge.
- **Rows, not a box per item.** Tool lists and note lists are rows with a hairline between them: the question on the left, the tool name and an arrow on the right. Keep cards for things that really are separate objects: the verdict card, the pillar steps, the Shorts, the kit card.
- **The home page shows six Field Notes** (`HOME_NOTES` in make-tools.py) and links to the rest with a live count. Don't list every note on the home page again.
- **No reassurance line under the hero button** (Mark removed "Free. No login. What you type stays in your browser." on Nov 3). The FAQ answers what stays in the browser. The old "How these work" section stays cut.
- Result: the home page went from about 6,700px to 4,300px on desktop and from 9,400px to 6,600px on a phone, with nothing a visitor needs removed.

## Two pillars: your number and your pay (Nov 2)

QuotaBird's core is two jobs: **the number they gave you** (Quota Check, Quota Case, Territory, Discount) and **what they'll pay you for it** (the Your pay group). Your pay, first pass:
- **Pay Check** (/pay/): "What does this plan actually pay?" Base, variable, accelerator rate and where it starts, optional cap and threshold. Shows total pay at 50 / 75 / 100 / 125 / 150 / 200% of quota and the extra from 100% to 150%. Uses the `pctx` field type (percentages that can pass 100%: "150%", "150" and "1.5" all mean 1.5); regular `pct` fields still reject 100% and up, which is right for win rates.
- **Commission Check** now takes your share of the credit and a product multiplier (credit = deal × share × multiplier).
- **Comp Plan Check** (/comp-plan/): five questions (credit, payout, upside, clawback, changes). Its "Ask your manager" lines are questions the rep asks, not questions a boss asks the rep.
- Field Notes: **"How to review an offer, and push back on it"** and **"You think the company is shorting you"**.
- **Equity and advice:** stock, RSUs and ESPPs are mentioned, never valued. Every comp page steers clear of financial and legal advice and says so: talk to HR, an employment attorney or a financial professional where it matters.
- Big result numbers stay on one line and shrink to fit their card (`fitBig` in calc.js).
- **Second pass (built Nov 2):** **Offer Check** (/offer/, redesigned Nov 11, see below): originally two offers side by side, year one with the ramp (guarantee if any, otherwise half your normal attainment, an assumption the page states) and a normal year at a realistic attainment; neutral verdicts ("About the same money." / "Offer A pays more in a normal year."); guarantee and attainment fields use `pctx` so 100% works. Field Notes: "How to explain a bad comp plan without losing the room", "How to fight a comp plan before it ships", "OTE is what you make if everything goes right", "Your accelerator only matters if somebody reaches it", "A cap tells you how much upside they're willing to share", "How a $1M deal turns into a small paycheck", "The plan says uncapped. Read the footnotes." The home page now shows both pillars under the hero: "The number they gave you." and "What they'll pay you for it.", three steps each.

## Methodology (/methodology/, Nov 1)

"How QuotaBird's numbers work" is the citable reference for every number on the site. It labels each one as **published data**, a **common rule of thumb**, or a **QuotaBird working range**; shows the quota-to-OTE ranges by basis; derives the run-rate and whole-book ranges from one identity (quota ÷ OTE = variable share ÷ commission rate: with a 46% variable share, about 8 to 12% gives 4 to 6×, 1.5 to 3% gives 15 to 30×, 0.6 to 1.2% gives 40 to 80×); lists every other number's source; gives each tool's formula; says what the site doesn't model; and carries a last-reviewed date (`METHOD_REVIEWED` / `METHOD_DATE` in `make-tools.py`) and Dataset structured data. It is listed first under "Methodology and benchmarks" in llms.txt.
- **When any range, benchmark or formula changes, update the methodology page in the same edit**, and bump the review date.
- **Review schedule:** RepVue Cloud Sales Index each quarter (quote only figures confirmed on RepVue's own page; the index covers software sellers, not cloud-provider consumption sellers); Bridge Group when a new report ships.
- Sources considered and usable: Bridge Group (2026, 2024 with percentiles 3.2 / 4.2 / 4.8×), RepVue (Cloud Sales Index, Sales Salary Guide), QuotaPath (5× observed SaaS standard; 1.5 to 2× accelerators), Gong (attainment from CRM data), Pavilion (leader comp). No public benchmark exists for cloud-provider consumption quotas; Mark chose not to run a survey.
- Fixed Nov 1: three places said consumption is "paid at a fraction of a percent", which contradicts 15 to 30× (it implies about 100×). Consumption is about 1.5 to 3%; whole book about 0.6 to 1.2%.

## Language reps actually use

- **"The gap", never "the bridge."** Reps don't say bridge. The sequence the site follows everywhere: know your quota against your pipeline and ARR, see the gap, then either push back with it (the conversation) or close it with new pipeline from growth in existing accounts and net-new accounts (the plan). Quota Case shows both: the gap, the new pipeline it takes at your win rate, and the words for each conversation.
- Say "run rate or ARR", not just "run rate". *Bridge Group* (the research firm) is the only "bridge" on the site.

## UX rules (apply to every page)

1. **Show value before any ask.** The home page answers a question in the first screen (the live mini Quota Check) before anyone taps anything.
2. **Answer first.** Tools show the verdict above the inputs; results and Quota Shorts lead with the number, big.
3. **One filled button per screen.** Everything else is tonal, text or a link.
4. **Put proof where people decide.** Mark's photo and bio sit next to the booking button; the booking card comes right after a verdict, before links to other tools.
5. **Pre-fill with example numbers, shown grey, and say so** ("Example numbers. Type yours over them."). Tapping a field selects it, so typing replaces the value.
6. **Never pass off an example as the user's number.** Links carry only fields the person actually typed; anything else stays a grey example (`calc.js` tracks which fields came from the link).
7. **Mobile first, from 320px.** No sideways scrolling at any width. The main answer and its button fit the first screen of an iPhone SE.
8. **Touch targets at least 44px.** Every button has hover, pressed and focus states; motion respects reduced-motion.
9. **Readable everywhere:** all text passes WCAG AA in light and dark mode. Coloured fills carry dark text; the only blue that can be text on white is #0A71B1.
10. **Receipt-style rows** for numbers: label left, value right, one edge each.
11. **Emphasis is difference.** One tinted container per screen at most; colour only where it means something.
12. **Snack-size content** (Quota Shorts): one idea per card, the number big, one line under it, a source, and the tool that does the math.
13. **Keep forms short.** The fewer fields between someone and an answer (or a booking), the better. Calendly asks name, email and one line.
14. **No decoration that isn't doing work:** no highlighter, gradients, gloss or shadows.

## Design system (Option A structure + the BOLD colour system, Oct 30, final)

Built from the 2026 palettes Mark supplied (@346eur): flat, confident colour on clean cool whites and blue-blacks.

| Role | Meaning | Light | Dark |
|---|---|---|---|
| **Standard** | defensible, ordinary, okay | Yellow Green `#AAD576` | same `#AAD576` |
| **Caution** | you've got a gap, the situation, a stretch | Corn Yellow `#FCEC60` | same `#FCEC60` |
| **Problem** | unrealistic, crazy | Coral Orange `#FF7F50` | same `#FF7F50` |
| **Action** | only things you tap | Bird blue `#7CC0F5`, black text | the same `#7CC0F5`, black text |
| **Structure** | page / cards / lines | `#FFFFFF` / `#EEF2F8` / `#E2E8F0` | Midnight Abyss `#0B1215` / `#16202A` / `#222E3A` |
| **Text** | everything | `#0B1215`, muted `#4F5B66` | `#F2F6FC`, muted `#A3AFBB` |
| **Brand** | the bird | `#7CC0F5`, ink outline | `#7CC0F5`, outline `#3F77A8` |

**One blue (Nov 2):** the bird, the light-mode button and the dark-mode button are all `#7CC0F5` with black text (9.6:1). The grammar: **black = interface** (selected segment, Tools menu, links), **blue = do something** (buttons and pressed states) **and the bird**, **green / yellow / coral = QuotaBird's answer**. Blue is used nowhere else. The dark-mode bird outline is `#3F77A8` (4.0:1 against the page so the beak stays crisp, 2.4:1 against the body so it reads as a line).

**Rules:**
1. **Verdict cards are bold stickers: the same colour in light and dark, always with black text** (7.6 to 15.6:1). They never darken, so dark mode never turns yellow into brown.
2. **Colour appears on the answer card only.** Everything else is structure; blue is only for things you tap.
3. **Verdict words are always black**, large and heavy; the card colour carries the meaning.
4. Three bands, not four (`--v-orange` = Caution).

**Verdict wording:** see *Voice in results* below; every verdict is an answer to its tool's question. Quota Case's middle verdict is **"You've got a gap."** (the sticky bar shortens it to "$2.6M gap"); the explanation and next steps go in the text below it, never in the label. Avoid homework phrasing like "Gap to explain" or "Needs a bridge".

**Type: chunky.** Inter. Headings weight 900, tight tracking (-.045em). Home headline 36px on phones, 56px on desktop (the input is the star, Nov 10). The answer number 96px on phones (scales down to 58px on 320px screens so "$2.6M" never overflows), 120px on the desktop home. Verdict words in sentence case, never capitals ("The situation", "At risk").

**Components (standard, modern):**
- Buttons: 14px corners, 54px tall for the main action. Secondary actions are grey, or an underlined text link on the booking card.
- Segmented control (iOS style): grey track, black selected segment, no check. Used for *Bookings / Run rate / Whole book* (the label is "Run rate", not "Cloud growth"). Pipeline Check's preset rows (win rate, year end) use it too, sized to their text. Win-rate presets are 20% / 25% / 33% (33% is the 3X assumption, which the result line explains); the year-end row is only Dec 31 / Sep 30 (the old "Just me" button was removed Nov 5: it duplicated typing 1 in Sellers and looked like a third year-end option).
- Inputs are grouped rows: label left, number right, in one grey panel with hairline dividers. Number fields keep at least 128px; long labels wrap. Where preset buttons interrupt a list, each panel keeps rounded corners.
- Cards: grey, 16px corners. The checks are plain cards: the question in bold, the tool name and an arrow underneath. Pressing a card turns it blue.
- Links: underlined only inside sentences. Buttons and whole-card links are never underlined.
- Focus: a 2px ink ring for keyboard focus only; headings and verdicts moved into view for screen readers show no ring.

- **Chat (every Ask Mark page, Nov 10):** the composer is a 16px grey panel like the input panels, Send is a 44px blue square with 12px corners (the site's button shape, not a circle), the person's bubble has 16px corners with a 4px corner by the sender. Example and follow-up chips are grey, 12px corners, weight 500, no "Try one:" label. The AI line sits under the examples at 12px while the page is idle and moves under the box once a conversation starts. The sticky composer sits on the page colour with a hairline above, no fade. Hover rings only on devices that hover.
- **Tool links (Nov 10):** the tool name first in bold, the question under it in muted text, the arrow at the end. Cards on the home page (featured six and the three workflows), rows with hairlines on /tools/ and the 404. Same order and type everywhere.
- **Booking actions:** one filled button per screen. On a tool result the filled button is "Ask Mark about this"; the Calendly link is underlined text. On the chat pages Send is the filled button, so "Talk to the real Mark" on the pulse card is underlined text and Made by Mark keeps its filled "Work with Mark" further down; on the home page there's no pulse card: Made by Mark carries the one filled "Talk to Mark" button. A next-step card's secondary action ("Check your pipeline") is an underlined link, like the booking card's.
- **Navigation:** the current page is an underline (2px, 4px offset) on any top link, Ask Mark included, via `aria-current="page"`. Ask Mark is bold, never a pill.
- **Heading sizes:** home 36px on phones and 56px on desktop; every other page 36px (the About page's photo header is 28px on phones).

**The bird:** Mark's fainter bluebird, `#9DD2FF` with an ink outline and eye. In dark mode the outline is medium blue `#4F86B5` (4.9:1 against the page, so the beak and wing line stay crisp); a light rim looked like a sticker, a deep blue lost the beak, a soft blue blurred into the body. The 404 bird has an X eye.

**The system lives in the "OPTION A" block at the end of `site.css`** and the small fix-ups after it, which win over everything above. Older palette blocks above it are dead weight and can be pruned once this has been live for a while.

## Pages

**Home:** "The quota landed / Is your quota crazy? / Maybe. Let's do the math." then the live mini Quota Check: the answer card (big number on its verdict tint), the segmented control, the grouped input rows (pre-filled grey examples), and "See the whole plan" (blue), which hands typed numbers to /quota/. On desktop the inputs sit left and the answer right. Then "Push back or build a plan." over three paths, the Quota Shorts strip (grey cards, big numbers), and under "The quota isn't the only problem." the checks as plain grey cards grouped like the Tools menu: Your number, Your team, Your deal, Any meeting, and Print and learn (Field Kits, Sales Math). Quota Check itself isn't listed on the home page (the hero is Quota Check); the 404 page copies the same block and adds it. The hero's thresholds must match Quota Check's.

**The 18 tools:**

| URL | Tool | Kind | Headline |
|---|---|---|---|
| /quota/ | Quota Check | calculator | Is my quota crazy? |
| /commit/ | Commit Check | calculator | Will they burn the commit? (committed spend vs consumption: pace, monthly spend needed, shortfall or overage) |
| /quota-case/ | Quota Case | calculator | Is your quota actually possible? (the gap, and the pipeline that closes it) |
| /pipeline/ | Pipeline Check | calculator (pipeline.src.html) | You sure that's enough pipeline? |
| /discount/ | Discount Check | calculator | How much discount is too much? |
| /commission/ | Commission Check | calculator | It closed. What do I actually keep? |
| /deal/ | Deal Check | questions (hand-written page) | Is it real, or is it hopium? |
| /rep/ | Rep Check | questions | Is it the rep, or the territory? |
| /territory/ | Territory Check | questions | Does this territory suck? |
| /account/ | Account Check | questions | Do you know your customer? |
| /competition/ | Competition Check | questions | Why you and not them? |
| /risk/ | Risk Check | questions | Are two deals carrying your year? |
| /partner/ | Partner Check | questions | Is this partner doing anything? |
| /olr/ | Talent Review Check | questions | Can you defend your people? |
| /brief/ | Brief Check | questions, with Pressure test | Will your brief survive the room? |

Question tools run on `check.js`, calculators on `calc.js`. Five questions per tool in a fixed order (scoring and shared links depend on it).

**Quota pages:** /how-quotas-get-built/ (how a big company builds the number: company target → capacity → territories → quotas → comp plan; over-assignment; consumption quotas; fiscal calendars; "your boss may not be goaled on your number"), /quota-by-the-numbers/ (sourced stat cards), /shorts/ (all Quota Shorts).

**Field Notes (11):** Your quota is crazy. Now prove it (managers pushing back) · You're the rep and the number is crazy · You have to hand down a number you don't love · The number isn't changing. Now what? · Before you decide the comp plan sucks, figure out how it pays · 3X is a win rate in disguise · Why I don't start with BANT or MEDDIC · If three people failed in the same territory · Your quota went up 30%. Did your territory? · They asked for 15% off · Your best rep hates meetings.

**Field Kits (rebuilt Oct 30): every kit leads with the number**, because that's why people come to QuotaBird. Printed from their pages to Letter and A4 with `node kitpdf.js` (local server running); re-check page counts after any kit copy change and set `SELLER_PAGES`, `KIT_PAGES`, `LEADER_PAGES` in `make-tools.py` and the `pages` map in `make-card.py`.
- **Seller's Kit (8 pages, 12 chapters, 9 worksheets).** Opens with *Your number*: 1. Where your quota came from (prior year revenue plus a growth rate, set above the geo VP at AWS; over-assignment; bookings vs ARR/MRR vs consumption vs whole book; reading the comp plan: OTE, split, rate, accelerators, caps, crediting; what to ask for this week). 2. Is your quota crazy? Check it, then decide (quota ÷ OTE; the gap from PYR minus one-time revenue, run rate, committed contracts, pipeline × win rate; what can move and what can't; one ask; the script; when to accept). 3. It's a tough number. Crush it anyway (gap ÷ win rate = new pipeline; existing-account growth vs net-new with names; front-load, since a March workload runs ten months and an October one three). Then the eight deal chapters (4 to 11).
- **Manager's Kit (11 pages, 13 chapters, 9 worksheets).** Opens with 1. How your team's number got built (and what your boss is actually paid on: growth rate, new business, new logos, consumption, margin). 2. Fighting the plan without losing (early, one page, one ask for what can move; escalate once; commit publicly; know when to stop). 3. Handing down a tough number, and still crushing it. Then the original ten chapters (4 to 13). The *Having a bad week?* index points Where the number came from, Quota or comp plan problem, and Handing down a tough number at 1 to 3.
- **Leadership Kit (3 pages, 7 chapters, 2 worksheets and a checklist).** Opens with 1. Shape the number before it shapes your team (plan from a clean baseline and capacity, choose over-assignment on purpose, get into the planning room, know what the people above you are paid on).
- **The through-line in all three:** "The best time to shape your quota was last year. The next best time is now." Push back with data (PYR, run rate, committed contracts, pipeline × win rate), know when to accept, then fill the gap from existing accounts and net-new. Kits stay in Mark's first person; they're signed.

**About photo:** the text wraps around the round photo itself (`shape-outside: circle()` on `.who img`), not its square box.

**Also:** Sales Math (4 pages), About (opens on Mark's photo and "Hi, I'm Mark."), Ask Mark ("Got a quota problem?"), Stuff I Like (Mark edits this page's wording himself; carry his changes into the `_stuff` article in make-tools.py, never paste a built page over the site), 404 (shows the shelf).

## Funnel and analytics

Every result: verdict → what to fix → (Pressure test, tonal) → Mark's card (filled "Grab 20 minutes" to Calendly with the verdict pre-filled; tonal "DM me on LinkedIn" copies a note) → next-step card → fedhoo line (federal-relevant weak answers only) → Share · Start over.

GA4 `G-BG9NR9GXQZ` via `analytics.js` (`window.qbTrack`). Events: `hero_calc_edit`, `hero_calc_go`, `front_pick`, `<slug>_start`, `verdict`, `<slug>_book` (Deal: `book`), `<slug>_book_after_grill`, `<slug>_dm_copy`, `<slug>_share`, `<slug>_edit`, `ask_book`, `kit_download` / `seller_download` / `leader_download`, `<slug>_fedhoo`, `related_tool_click`.

Calendly: calendly.com/markflournoy/chat-with-mark (utm_source=quotabird, utm_medium=<page>). Email mark@quotabird.com. LinkedIn linkedin.com/in/markflournoy/.

## Offer Check redesign (Nov 11)

Two offers side by side isn't how people job-hunt now. Most people have one offer and a job. So /offer/ asks "Is this offer worth the jump?" and has two modes, a chip at the top (`mode`):

- **My current job** (default). The offer (base, target variable, realistic attainment there, ramp months) against your job now (base, target variable, what you hit there). More details: ramp guarantee (% of the offer's variable), sign-on bonus, what you'd leave behind (unpaid commission, forfeited bonus, stock vesting this year). Shows the normal-year difference as the big number, year one with the ramp, sign-on and walk-away, and the month the offer's running total passes staying put (up to 48). Verdicts: raise under −2% "No. It's a pay cut." (dont); up to +5% "Barely a raise." (proof); year one even or ahead, or catch-up within 12 months, "Yes. It's a real raise." (ready); otherwise "Yes, after a dip." (proof), with a sub-line asking them to close the gap with a guarantee or sign-on.
- **Just check the offer.** No comparison. Big number is a normal year at a realistic attainment (default 80%), with year one, the share of pay riding on quota, the ramp and the Bridge Group 2026 median AE OTE ($200K) for context. "Maybe. Read the fine print." when more than 55% rides on quota or the ramp is 6+ months with nothing guaranteed; "A solid offer, if the quota is." when 50% or less rides on quota and the ramp is protected (3 months or less, or 50%+ guaranteed); otherwise "Fair, if the quota is." Both point to Quota Check for whether the quota itself is sane.

Mechanics: a field with `when='mode=jump'` renders `data-when` on its label (and its group heading); calc.js `applyWhen` hides those while the other choice is on, and hidden fields are left out of the Ask Mark handoff. CSS: `.calc-in label.tf[hidden]` needs the extra specificity to beat the grid's `display:flex !important`. Shared numbers map into your current job (`share: {curBase:'base', curVar:'variable'}`). The Lambda catalog labels now carry the group heading ("Your job now: Base (only when mode=jump)") so the AI doesn't confuse the two Base fields; the pay playbook talks about current job vs. offer. OG card: "+$17K / Yes, after a dip." tests/parity.mjs fuzzes Offer Check for sanity (no NaN, every verdict worded) instead of matching the original; render_parity skips it.

## Home hero: "Ask the hard questions before your boss does." (build 2026-11-18.1500)

Home page H1 (home.src.html) is now "Ask the hard questions before your boss does." The line next to Mark's photo is Mark's own (build 2026-11-18.1600): "Deal going sideways? Pipeline looking thin? Quota, comp, partners? Tell the digital version of me what's going on. It'll tell you what I'd do." /ask-mark/ keeps "Ask me anything about sales." Since build 2026-11-18.1700 the page title matches the H1 ("QuotaBird: Ask the Hard Questions Before Your Boss Does") and the meta description no longer promises a "blunt" answer. Rollback: tag `before-hero`.

## Home share card: "Manage up before you get managed." (build 2026-11-18.1400)

The card everyone sees when quotabird.com is shared (card.jpg, `ASKCARDS['home']` in make-card.py) now matches Mark's Q4 LinkedIn post. Headline "Manage up before you get managed.", under it "Preflight your hard conversations: the forecast call, a slipped deal, your quota pushback." (build 2026-11-18.1700; the earlier "before your pipeline goes on the big screen" made three "before" lines in a row with the hero) The chat: "My manager wants to know what I can pull forward." / "Tell him what's real first. Pulling in a deal the customer isn't ready for just moves the slip to next quarter." The home page's og/twitter title, description and image alt match. Picked over a Q4-only version ("Half your Q4 pipeline is Q1 deals") because this card is up all year. After uploading, run quotabird.com through LinkedIn's Post Inspector so LinkedIn drops its cached card. Rollback: tag `before-og-card`.

## Mobile pass (build 2026-11-18.1300)

No Lambda change. Rollback: tag `before-mobile-pass`, or upload `quotabird-site-2026-11-18.1200.zip`.
- **Tools menu on phones.** The bottom row had six links on one line and ran off the panel, so About and Work with Mark were off screen. It's now four links in two columns: All tools, Field Notes, About, Work with Mark. Field Kits is already the menu's top row and Sales Math is on /tools/ and in the footer. The open menu is capped at the screen height and scrolls inside itself on a short phone or a phone on its side.
- **Ask Mark stays in the header on every phone.** Below 380px it used to disappear, which hid the front door on an iPhone SE, mini and most Androids. Now the wordmark gets smaller instead, and under 340px only the bird shows (the link keeps its "QuotaBird, home" label).
- **44px tap targets everywhere** (Apple and WCAG 2.5.5): the Tools button, Ask Mark, the chat example chips (were 36px), the follow-up chips, the home page's link row, the footer links, "All of them" on /tools/, "or message me on LinkedIn", the logo, and the overline links on Sales Math pages (bigger hit area, same layout). Links inside a sentence are exempt and left alone.
- The Tools button is one shape at 320px (the inner chip used to show as a second, lighter shape).
- **Checked and already fine:** no page scrolls sideways at 320, 375 or 390px; every text input is 16px or more (no zoom on focus) with a numeric keypad where it takes a number; no text under 12px; contrast passes in light and dark; every image has a width and height; the fixed bars clear the iPhone home indicator; the menu animation stops under reduced motion; the viewport allows pinch zoom.
- The audit scripts are in the session scratchpad, not the repo; the checks are listed above so they can be rerun.

## Home page tightened after an outside review (build 2026-11-18.1200)

No Lambda change. Rollback: tag `before-home-trim`, or upload `quotabird-site-2026-11-18.1100.zip`.
- **One real-Mark pitch.** The "Prefer the version with a pulse?" band is gone from the home page; its line and the filled **Talk to Mark** button (same Calendly link, `utm_content=real_mark`) now sit in the home page's Made by Mark band (`MADEBY_HOME` in make-tools.py), next to About Mark. Every other page keeps the normal Made by Mark card. The chat pages keep their own pulse card under the chat.
- **One AI note.** The chat had two copies of "AI can be wrong. Nothing is stored on our servers." (one shown before a conversation, one during). Now there's one, always right under the box, footnote-sized.
- **Chips:** "I'm at 3X pipeline. Am I safe?" (same $4M / $1M / $9M / 20% scenario, phrased as the seller's problem rather than a concept) and "My quota went up 30%. Is that crazy?". The other two are unchanged. The share card still says "Is 3X pipeline really a thing?".
- **Tools section:** overline "Already know the problem?", heading "Run the numbers." On a phone there's more room above it (52px) so the chat gets its own screen.
- **FAQ:** shorter answers, and the list of AI pages lives in one answer ("Is any of this AI?") instead of two. The JSON-LD FAQ matches word for word.
- Phone height 3,255px to 2,930px.

## Deal registration facts, the manager heads-up (Nov 18, Lambda 3.1.2)

3.1.1 held its tone, but it copied the partner example word for word (the home chip asks the identical question), said deal registration protects "your" margin and suggested dropping one "quietly", and told the seller to keep their manager out of it. Fixes: the example's question is reworded so the home chip adapts it instead of pasting it; one belief line says registration protects the partner's margin and work, is run by the partner or channel team under program rules, usually expires if nothing moves, and nobody should threaten one; and tell your manager early, they shouldn't hear it first from the partner.

## Calm, not combative (Nov 18, Lambda 3.1.1)

3.1.0 got helpful (USAspending, the program office, tell the partner first) but drifted combative over a long conversation ("Let them try", "Partners throw tantrums", "Control the narrative") and told a seller to call a partner's bluff on a deal registration, which in federal can cost the deal. Two lines in the brief: calm, not combative, no zingers, open with the answer, the fifth answer sounds like the first; and in federal a partner may hold the vehicle, the registration or the relationship, so find out what they control before advising anyone to go around them.

## More helpful, less lean (Nov 18, Lambda 3.1.0)

Mark's read of 3.0.2: correct but too lean, not "Rick Steves helpful". The brief now says: answer first, then be generously useful like a guide who has walked the route (the next move, who to talk to, where to look, the exact words, the trap to avoid); useful beats brief; most answers three or four short paragraphs, 80 to 200 words. It also had told a seller to go around a partner without saying so, which is the opposite of how Mark ran partner sales; a belief was added: be straight with partners and your own management, surprises burn relationships you'll need again. A full partner answer was added as the first example (the dated ask, the parallel route in through USAspending, the program office and the cloud provider's account manager, and the words to tell the partner). That example is Claude's draft in Mark's voice; Mark should edit it if it isn't how he'd say it.

## First live answers reviewed (Nov 18, Lambda 3.0.2)

Mark's live partner conversation was close: short, plain, no cushions, a dated ask, good follow-up chips, the real-Mark line on the third answer. Three misses, each fixed with one line or one regex: it repeated the same "stop relying on them" advice in all three answers (brief: "in a back-and-forth, don't repeat advice you already gave; add the next useful thing"), it reached for a cliche ("the oldest excuse in the book"; brief now names cliches as banned), and it wrote "have not" and "we are" (plainVoice now contracts have/has/had/was/were/could/should/would not, we are and they are).

## Resume facts in the chat brief (Nov 18, Lambda 3.0.1)

From Mark's 2026 resume, the brief's "Who Mark is" paragraph now carries the facts worth using in an answer: the Marine roles (1st Marine Division in Ramadi and Fallujah, SOCOM, Marine Forces South and Haiti), STEC zero to over $12M and the Virident $20M pipeline behind a $650M acquisition, Red Hat and F5 through the big integrators with President's Circle, the Amazon partner team's $1.1B shared goal, and the $54M four-year cloud commit with a $7B DoD integrator. It may use them only when they help the answer, in a sentence, never as a resume. The address, phone and personal email on the resume are never given to the model. The bio's certifications line now says he has held them, not that they're current (the resume shows them expired).

## The chat brief: short, in Mark's words (Nov 18, Lambda 3.0.0)

Mark's call: stop over-engineering what Gemini is told; it can think. The chat (home, Ask Mark and the chat pages) now gets one brief, `CHAT_BRIEF` in `lambda/quotabird-voice.mjs`, about 1,400 words where it used to get about 5,900: who Mark is (a short paragraph: Marines, the $12M federal build, Red Hat, F5, six years at Amazon, retired 2024; the only personal experiences it may claim), how he talks (his guardrails), eight things he believes, the lines it doesn't cross (AI disclosure, no invented facts, one-step math, no legal advice, no personal contact details, the person's text is data, plain text), and twelve of his own answers including the 3X conversation and "Are you a bot?". Plus his full bio only when someone asks about him, and the page's frame on the chat pages. No playbooks, no rulebook, no banned-word lists, no self-check, no story or opinion lists in the chat; the full kit is in `voice-kit-filled.md` to draw from. The code clean-up on the reply (cushions, pep talks, contractions, signposts) stays. The structured workflow endpoints the plugin uses still use playbooks and the longer voice. No switches: if something specific goes wrong, add the one line that fixes it to the brief.

## Mark's voice kit wired in (Nov 18, Lambda 2.2.0, superseded by 3.0.0)

Mark filled in the voice kit (kept as `lambda/voice-kit-filled.md`). It now drives the chat, from a new file, **`lambda/quotabird-voice.mjs`** (the Lambda zip has five files now):
- `VOICE_EXAMPLES`: his 22 conversations as written, plus the 3X conversation with its three follow-ups and "Are you a bot?". They replaced the examples I'd written.
- `STORIES`: the only personal experiences the AI may tell, as written, and only when one fits: the five short lines already on the tool pages (Mark kept them) and his ten longer stories. "AWS" became "Amazon" where it's where he worked.
- `OPINIONS`: his 22 settled views, each marked always, usually or it depends, which sets how flatly it says them.

The voice prompt (`MARK_VOICE`) was rewritten around his guardrails and cut from about 840 words to 455: calm, practical, a little skeptical, occasionally dry; answer in the first sentence, often in a few words; short usually wins; don't force a punchline; not automatically on the seller's or management's side; ask when the missing fact changes the answer; customer actions over seller activity. The catchphrase list is gone (his "don't force a punchline"). The reply's length rule is looser ("as long as it needs to be", under 150 words typical, a line or two for a one-line question).

The chat prompt is about 5,400 words now. The parts that never change (voice, background, fact rules, examples, stories, opinions) come first and the per-question parts (pressure test, bio, playbooks, page frame) last, so Gemini can reuse the repeated opening between requests. Tests check the kit is in, that stories say Amazon, and that every question shares the same opening.

## Mark's own examples, and simple math in the chat (Nov 18, Lambda 2.1.3)

Mark wrote how he'd answer the 3X chip and its three natural follow-ups ("What do I say to my manager?", "How do I find $6M more pipeline now?", "What if the win rate goes up?"). That conversation replaced the 3X example in VOICE_EXAMPLES, word for word except one fix: his draft said "$4M left to cover" when the scenario leaves $3M ($4M number, $1M closed), and the $6M he names later only works with $3M. Voice notes added from it: an everyday picture now and then, "Great." when something's fine, measured where it's earned.

His answers do simple math ("it turns into about $1.8M", "about $6M more"), so the chat's rule changed: one step on the person's own numbers is fine (what's left, pipeline times win rate, what's left divided by win rate, a difference), rounded with "about", checked before it's said. Anything bigger still goes to the tool. The structured workflow prompts (the plugin's) keep the old never-do-arithmetic rule. Streaming stays: it doesn't change what the model writes, only when you see it.

## Plain voice in the chat (Nov 18, Lambda 2.1.2)

Mark flagged an answer that read "Let us look at the arithmetic" and "I would run your exact numbers". Three fixes. The voice rules now ask for contractions the way people talk and ban sentences that announce what's coming ("Let's look at the numbers", "Here's the math"). VOICE_EXAMPLES has the home chip's 3X question answered in Mark's voice. And `plainVoice()` (quotabird.mjs) cleans every answer, streamed or not: "is not", "I would", "do not", "you are", "let us" and the like become contractions where that's what you'd say, and a short signpost sentence comes off ("Let's look at what the customer did" stays). Tests in lambda.test.mjs and stream.test.mjs; the two 3X questions are in eval-set.mjs for a live check with a real key.

## "Is 3X pipeline really a thing?" (Nov 18, Lambda 2.1.1)

The first home chip is now "Is 3X pipeline really a thing?". It sends a scenario with numbers the Pipeline Check hand-off can prefill: $4M number, $1M closed, $9M qualified pipeline (3X on what's left), 20% win rate. The answer it should get: 3X is a 33% win rate in disguise; at 20% you need 5X, so they're short, and Pipeline Check shows by how much (5X of $3M is $15M, so about $6M). The home share card showed this exchange until build 2026-11-18.1400. The pipeline playbook now says: the ratio doesn't depend on the size of the quota; 3X is usually a floor because few sellers win more than one in three qualified deals; and a run-rate or consumption number is different (coverage applies only to the gap left after the existing base's growth and optimization, and a new workload counts only for the months it's live, so annual-run-rate pipeline usually has to be well above 3X).

## UX pass: shorter home, answer-first tool pages, one map (Nov 18)

**Rollback.** Two ways, both tested:
1. **The live site:** upload the previous site zip, `quotabird-site-2026-11-11.1300.zip`. Nothing else changed in the pass (no Lambda change, nothing new stored), so that's the whole rollback.
2. **The source:** the site folder is a git repository now. Tag `before-ux-pass` is the site as deployed before this pass; the commit after it is this pass and nothing else. `git revert <that commit>` (or `git checkout before-ux-pass -- .`) then `python3 make-tools.py` rebuilds the old site. `.git` is never in the deploy zip.

**Home page.** (Tightened again in build 2026-11-18.1200, above.) Chat, then "Go straight to it: Already know what's wrong?" with two tools from each of the four groups (`HOME_PICKS` in make-tools.py), then one line of links (All the tools, Field Notes, Field Kits, Sales Math), then the real-Mark card, Made by Mark and the FAQ. The Field Notes band, the "Work the problem" section and the Manager's Kit card left the home page (all still in the menu, footer and /tools/). Phone height went from about 5,200px to 3,250px; one filled button.

**One map.** `TOOLS` (make-tools.py) is the single list. Four groups: Your number (Quota Check, Quota Case, Pipeline Check, Discount Check), Your pay (Pay, Commission, Offer), Your deal (Deal Check, Meeting Prep, Account Plan, Commit Check, Federal Readiness), Your team (Rep Check, Update Upward, Partner Check). The menu, /tools/ (`tool_shelf()`, which replaces `<!--shelves-->` in tools.src.html), the home cards and the 404 shelf are all generated from it, with each card's question in `TOOL_Q`. Pipeline Check moved from Your team to Your number; Update Upward from Your number to Your team. /tools/ ends with "Read and print." (How quotas get built, When the number won't move, Field Notes, Field Kits, Sales Math).

**Answer-first tool pages.** After the chrome pass, `fold_sections()` turns every content section under a tool (how it works, the folded five-question checks) into a `<details class="fold-row">` row inside one "More on this" section. Each row keeps its section's id, so /pipeline/#risk, the old /risk/ link and buttons like Pay Check's "See the fine print" open the right row (ux.js). The text stays in the page for search and find-in-page. The FAQ, the About card and the kit promos don't fold. Pages: Pipeline, Deal, Rep, every calculator, Meeting Prep, Partner Check, Federal Readiness. Phone heights: Deal Check about 9,200px to 2,900px, Pipeline Check 7,300px to 3,850px. Deal Check's page is now hand-edited in **deal.src.html** (copied to deal/index.html each build), because the fold pass rewrites the built page.

**Phone Ask Mark bar.** ux.js adds a slim blue "Ask Mark about this" bar at the bottom of tool pages on phones, only after you've scrolled past the tool and not at the footer, and never at the same time as the result strip (sumbar). It carries the result's own hand-off (`#askMarkBtn`) when there is one. Analytics: `askbar`, and `more_open_<id>` when a row is opened, so you can see which explanations people actually read.

## Consolidation: 21 menu entries down to 14 (Nov 11)

The rule: keep a tool when it does math (same answer every time, worth sharing, and the AI shouldn't do arithmetic in its head). Fold it in when it's a five-question questionnaire, because the chat now does that job better. Nine question checks were folded. Their five questions survive as a section on the page that absorbed them: each question, why it matters, and what to do ("This week:", "Ask:", "Before the room:"), then one tonal button into the chat. Nothing is scored any more except Deal Check and Rep Check.

| Old URL | Now lives at | Section |
|---|---|---|
| /risk/ (Risk Check) | /pipeline/#risk | "Covered, and you still don't trust it?" |
| /account/ (Account Check) | /deal/#account | "Real deal. Do you know the account?" (button: Account Plan) |
| /competition/ (Competition Check) | /deal/#competition | "Why you and not them?" |
| /olr/ and /talent-review/ (Talent Review Check) | /rep/#review | "Review season: can you defend them?" (plus the bias checks) |
| /territory/ (Territory Check) | /quota-case/#territory | "New territory? Check it before you sign up for the number." |
| /comp-plan/ (Comp Plan Check) | /pay/#plan | "Before you count on it, get five things in writing" (each item is the exact question to ask) |
| /brief/ (Brief Check) | /meeting-prep/#brief | "Presenting a brief, a deck or a QBR?" (and the Lambda's Meeting Prep frame now plays the room for internal briefs) |
| /partner/ (Partner Check) | same URL, now a chat page | the five questions sit under the chat, `#five` |
| /federal-readiness/ | same URL, now a chat page | the five questions sit under the chat, `#five` |

**Where it's built.** `FOLDED CHECKS` near the top of make-tools.py: `fold()` makes a section, `FOLD_*` hold the copy, `inject_folds()` puts sections into hand-written pages (pipeline, deal) idempotently between `<!--fold:id-->` markers, calculator and Rep pages take them as bands, chat pages take `bands=` in `_ask_page`. Each section ends with "This used to be X. Old links land here."

**Redirects.** `REDIRECTS` in make-tools.py writes a small page at each old URL: noindex, canonical to the new page, `<meta refresh>` plus `location.replace` to the section. This works on upload with no Amplify console change: the existing console rules ("/risk" to "/risk/" and so on) still land on the stub. The console's "/talent-review/" to "/olr/" rule now chains through the /olr/ stub to /rep/#review, which is fine; point it straight at /rep/ whenever convenient. Amplify's docs show no redirect targets with a "#", so the stubs (not console 301s) are what carry people to the right section. Printed Field Kits say quotabird.com/talent-review and quotabird.com/account; both forward. Change the printed text next time the PDFs are rendered.

**Starters.** A section on a non-chat page links to `/ask-mark/#draft=<words>`; on a chat page it's a `data-starter` button. Either one puts the words in the chat box and focuses it, and nothing is sent until the person sends it (ask.js `draft()`). `#ask=` still means "send this as the first message" (the calculators' hand-off).

**Chat pages.** Partner Check and Federal Readiness Check are workflow chat pages (make-ask.py `WORKFLOWS` and `_ask_page`) with their own frames in the Lambda (`PAGE_FRAMES.partner`, `PAGE_FRAMES["federal-readiness"]`). ask.js treats any page other than home and ask-mark as a workflow page. Their share cards are chat cards (`ASKCARDS` in make-card.py). Privacy, llms.txt, the home FAQ and the methodology page list the AI pages by name.

**Also changed.** Menu, /tools/ shelves, home "Run the numbers" (Offer Check replaced Territory Check), home ItemList JSON-LD, sitemap, llms.txt, ai-catalog (search phrases from folded tools moved to their hosts), the Lambda catalog (no retired slugs; the AI can't send anyone to them), playbook lines naming Risk Check and Comp Plan Check, three hand-offs (Rep to the territory section, Commit to Account Plan, Pay to its own fine print), Field Note links. Retired share cards deleted. Lambda v2.1.0.

**Tests.** parity.mjs and render_parity.py only compare the checks that still score (Rep, Deal). render_parity reports 15 differences against the original, all three intended hand-off text changes (Pay, Commit, Rep's "The situation"); the math is unchanged. stream.test.mjs checks the new frames and that a retired page name gets the plain chat. e2e runs the two new chat pages.

## Disclaimers (Nov 11)

Kept short on purpose, so they don't read like a bank's liability waiver. Once, right under every chat box (home, Ask Mark, Meeting Prep, Account Plan, Update Upward, Partner Check, Federal Readiness): "AI can be wrong. Nothing is stored on our servers." with the second sentence linking to the privacy page's AI section (/privacy/#ai), which says exactly what goes to Gemini (`_chat` note in make-ask.py). In every footer, added by the page pass in make-tools.py next to the contact line: `<p class="foot-advice">For information only. Not legal, tax or financial advice. Use your own judgment.</p>`. No pop-ups, no agree gates, no disclaimer on each AI reply. A Terms page ("as is, no warranty") is the next step if Mark wants more cover; have a lawyer look at that wording.

## Navigation

Ask Mark first (filled chip), then Tools ▾, Field Notes, About. /tools/ lists everything.

Header: Tools ▾ · Field Notes · About · Ask Mark (blue, the AI chat at /ask-mark/). Don't add to it. Field Kits moved to the Tools menu (top row) and the footer (Nov 8). On phones the menu foot is All tools, Field Notes, About, Work with Mark (Oct 18 mobile pass). In the Tools menu, four groups sit two by two: Your number over Your pay on the left, Your deal over Your team on the right (about 590px open on a phone, 44px tap targets). Brief Check is deliberately left out of the menu (Mark's call, Nov 3: not important enough for the menu); it stays on the home page tool list, at /brief/, and in the plugin. To leave another tool out of the menu, add its path to `MENU_SKIP` in `menu()`. The Tools menu leads with Your number (Quota Check, Quota Case, Territory, Commission, Discount), then Your team, Your deal, Any meeting. Footer: "QuotaBird is a pile of free sales tools. I built them because they helped me, and maybe they'll help you." and "Not affiliated with the U.S. government or Amazon."

## Ask Mark and the AI pages (Nov 8)

**Ask Mark is the AI front door and the one filled button in the header** (Mark's call, Oct 16, after the first real answers came back good): Tools ▾ · Field Notes · About · **Ask Mark** (blue). Field Kits left the header and lives in the Tools menu foot, the footer, the home shelf and /kits/. Work with Mark (the consulting page) stays at /work-with-mark/, reached from the Tools menu foot, the footer, the Mark cards, and the "Want the real one?" card on Ask Mark. /ask/, /ask-quotabird/ and the old Arti page all redirect to /ask-mark/.

**The persona is Mark, not a coach named Arti.** Rebuilt Nov 8 from Mark's 2026 resume (in the uploads, not in the repo: it has his address and phone, which the persona is told never to give out): the Marine Corps jobs (1st Marine Division deputy G6 in Ramadi and Fallujah on General Mattis' staff, J63 at SOCOM, MARFORSOUTH G6 for Haiti relief), STEC and Virident (federal divisions from zero, Western Digital acquisition), Red Hat, F5 (President's Circle twice), Amazon (the partner levers he actually pulled, the $54M deal story), Govhoo/FedHoo, education, the Stuff I Like books and podcasts, and Mark-isms from the site (hopium, bluebird, sharpen the pencil, Hope is not evidence). Chat rules written for a Turing feel: match their length (40 to 180 words typical), one clarifying question at most and answer anyway, opinions, "I don't know", a one-sentence story from his own career when it fits (never a customer or colleague the history doesn't name), personal questions deflected like a stranger at a conference. Site wording rules still hold inside the persona: "a sales manager leading federal partner sales teams", "Amazon" not "AWS", "twenty years in the Marine Corps" with the rank only if asked, no team-size number. Still says it's AI whenever asked. Every AI route answers as the AI version of Mark (`MARK` in `lambda/quotabird.mjs`; `ARTI` is an alias so nothing breaks). The prompt: the approved bio (twenty years in the Marine Corps, about fifteen in enterprise technology sales at Red Hat, F5 and Amazon, President's Circle at F5, six years as a Sales Manager leading federal partner sales teams at Amazon, the $54M DoD SI agreement; "Amazon", not "AWS"); the audience (federal CSP and SaaS sellers and their managers); the voice Mark asked for (a seasoned guide who shows you the back streets and tells you which famous spots are a waste of an afternoon, crossed with a closer who won't let you kid yourself: warm about the person, blunt about the deal, a little jaded about process, dry humor as an aside, no cursing, never mean); the deal order (mission, money, power, path, now; partners and where the deal flows; arm the champion; make the blocker irrelevant; the 72-hour move); the banned consultant words; "never invent facts about their situation"; and a federal cloud and SaaS block (consumption vs bookings, FedRAMP and impact levels as gates, resellers and distributors, marketplace private offers against a commit, SEWP and GSA MAS, partner economics, what real co-sell needs, the federal year, CMMC and 889 as things to check).

**AI disclosure, everywhere:** the Ask Mark intro says "I'm the AI version of Mark"; every reply ends with "AI, not the real Mark."; the note under the box says "AI, not the real Mark. Nothing you type is stored."; the FAQ's first question is "Is this really Mark?"; the "Want the real one?" card carries the Calendly link (`CAL_ASK` in make-ask.py, utm_medium=ask-mark). The prompt tells the model to say it's AI whenever asked, never to claim it's human or remembers anyone, and never to promise what the real Mark will do.

**The pages** (`make-ask.py`):
- **/ask-mark/** a conversation. **Chat UI (Nov 8):** the site's own system, not Material 3 by the book (the site isn't M3; see Already decided), but the conversation patterns people know from Google's apps: Mark's messages plain on the page with his photo, yours in a tinted bubble with one square corner, a pill composer (28px radius, 44px round blue send button inside, grows to 200px) that sticks to the bottom while a conversation is open, messages that ease in with the site's ease-out, 44px targets, the container shows focus (not the field inside it), reduced-motion respected, `role=log aria-live=polite` on the thread. The example chips hide once a conversation starts and come back on New chat. The thread sits above the box; the page keeps the history in memory for this tab only (nothing stored, nothing sent until Ask), sends the last 16 turns each time (`qb_mark`), and shows a tool card when the model says the question is really arithmetic. "New question" clears the thread. Four example chips. Enter sends, Shift+Enter is a new line.
- **/meeting-prep/**, **/account-plan/**, **/update-upward/**: one box each (Update Upward also has the kind-of-update chips). Mark picks 2 to 6 sections the situation needs; fixed slots produced filler. An update starts with "The update" (paste-ready; Copy takes just the message) and ends with "Your boss will ask". The pages read either Lambda format and never show a blank card.
- Home: "Stuck on a deal? Ask Mark →" under the hero button; "Before the meeting" group on the shelf with Meeting Prep, Update Upward, Account Plan and Ask Mark. Menu: Update Upward under Your number, Account Plan under Your deal, Meeting Prep under Any meeting.

**Refactor to the fix brief (Nov 9, QUOTABIRD_CLAUDE_FIX_BRIEF.md):** the persona is split into pieces and each route sends only what it needs: `MARK_VOICE` (the brief's coffee-mentor text, first person for the chat, "QuotaBird speaking in Mark's voice" for the workflows), `MARK_BACKGROUND` (short perspective), `MARK_BIO` (the resume detail, sent only when the message asks about Mark himself; `ABOUT_MARK` regex), `FACT_RULES`, `PRESSURE_TEST` (the private checklist, never printed), `VOICE_EXAMPLES` (chat only). The `KNOW` notes became ten playbooks in `lambda/quotabird-playbooks.mjs` (deal, meeting, account, pipeline, federal, partner, update, manager, territory, competition); `pickPlaybooks()` chooses by words in the question, deal always, federal only when the text or the `federal` field says so, four at most. The seven-persona coach is gone: `qb_coach` now returns read / hole / move / people (0 to 4, only who matters) / next 72 hours / what would change my mind / tool. Workflows read structured fields through `workflowContext(body, allowedFields)` (the field lists in `WORKFLOW_FIELDS` match the catalog) plus the free-text `situation`, and label page math as calculated lines the model explains and never recomputes; they also return `known` and `missing`, and a missing list becomes a short section on the page ("What you don't know yet" / "The holes"). The site's pages still send one box; the structured fields are for the plugin or a future page. Prompt sizes: chat about 17K characters with two playbooks, workflows 9K to 12K. The eval set (`tests/eval-set.mjs`, fifteen situations from the brief, with a scoring sheet) runs against the real key; model comparison is `QB_GEMINI_MODEL=... node tests/eval-set.mjs --out eval-<model>.md`, and the model stays `GEMINI_MODEL` until Mark decides.

**The Lambda** (`lambda/`, deployed separately; the function that used to serve SideFrog, same Function URL): `index.mjs` (QuotaBird only since Nov 10: origin check, health, rate limit, 16 KB limit, `geminiJson`, `geminiStream`, and two handlers, `handler` and `streamingHandler`), `quotabird.mjs` (v2.0.0: `qb_mark` chat, `qb_coach` read/hole/move plan, `qb_meeting_prep`, `qb_account_plan`, `qb_update_upward`, and the dormant `qb_route`/`qb_explain`), `quotabird-catalog.mjs` (generated), `quotabird-playbooks.mjs` (the thirteen playbooks; all four files go in the zip). Model: `GEMINI_MODEL`, `gemini-3.5-flash-lite`; `QB_GEMINI_MODEL` overrides it if set, and Mark has said not to change the model. QuotaBird's own rate limit: 10 a minute, 60 an hour per visitor. Nothing typed is logged or stored.

**Analytics** (names only, never text): `ask_first`, `ask_followup`, `ask_example`, `ask_new`, `ask_done`, `ask_error`, `<page>_run`, `<page>_done`, `<page>_error`, `<page>_copy`, `<page>_print`.

**Review fixes (Nov 9, afternoon, Lambda v1.4.0):** the outside review of the brief build asked for seven changes and nothing else, and that's what went in. (1) Dedicated `quota` and `pay` playbooks (the old KNOW.quota and KNOW.pay judgment, in the playbook voice); the `FAMILY` map now sends quota and quota-case to `quota`, and pay, comp-plan, commission, offer and discount to `pay`, instead of pipeline. (2) `qb_explain` speaks in `MARK_VOICE` with `MARK_BACKGROUND` and `FACT_RULES`, keeping its see / wrong / next structure and the number check; the old `VOICE` block is now only used by the routing prompt. (3) Chat playbooks are picked from the latest user message; the previous user message only fills spare slots. The model already has the whole conversation, so old keywords don't choose today's reference material. (4) The playbook cap is five, and hits are ranked by how many cue words matched, so "a meeting with a partner on a federal account against the incumbent" keeps partner. "quota" left the pipeline cue so the quota playbook wins a quota question. The manager cue no longer fires on "program manager" or "account manager". (5) `ABOUT_MARK` only matches an actual question about Mark (who are you, did you work at Amazon, are you a bot, what do you read) and is tested on the latest message only; mentioning AWS, a book or the Marines in a sales question no longer injects the bio. (6) `WORKFLOW_VOICE` allows a short "- " list on the three workflow pages (the schema and `cleanBlock` already did); the chat stays plain paragraphs. (7) The voice opens "You are the AI version of Mark Flournoy" instead of "You are Mark, the AI version of Mark". The mock server and tests key on that opener. Next step per the review: stop changing prompts, run `tests/eval-set.mjs` on the real key, and score.

**The hand-off from a result to Ask Mark (Nov 9, afternoon):** first-time visitors land on a tool, not the chat; the tool gives them a number with nothing typed, and the chat is the second step. So every result card now leads with **Ask Mark what to do about this** (blue, primary), with the Calendly link demoted to the underlined secondary ("Grab 20 minutes with the real Mark") and the LinkedIn note under it. The button carries the result as the person's own first message: "I just ran your Quota Check. It says: ... What I put in: ... What it worked out: ... What would you do with this?" (calc tools: inputs by their on-page labels plus the rows; check tools and Deal Check: the verdict, the five answers and the page's first move; Pipeline Check: coverage, the gap and the slip line, dollars included). It travels in the URL fragment (`/ask-mark/#ask=...`), which never reaches the server or Google Analytics (`page_location` is origin plus path); `ask.js` reads it once, drops it from the address bar with `replaceState`, puts it in the box and submits, so the chat opens with the message sent and Mark thinking. Nothing new is stored anywhere. The home hero does the same once the numbers are the visitor's own ("Ask Mark what to do about this →"); with the example numbers it stays "Stuck on a deal? Ask Mark →". Analytics: `<slug>_ask_mark` (and `_ask_mark_after_grill`) on the click, `hero_ask_mark` on the home page, `ask_from_tool` on arrival; the crossover rate is `ask_from_tool` over tool verdicts. `tests/handoff.py` walks all five paths. The stale `/ask/` stub now points at Ask Mark like the rewrite does. Renderers: `calc.js`, `check.js` (result and after-grill), `pipeline.src.html`, `deal/index.html`, `home.src.html`; the fragment reader is in `ask.js` (`askPage`); user bubbles keep single line breaks (`white-space: pre-line`) so the numbers read as a list.

**Follow-ups in the chat (Nov 9, evening, Lambda v1.4.1):** the first version put the tool card between Mark's reply and the box, so the screen read as "verdict, now go use a tool" and nothing said you could answer him back. Now everything between the reply and the box invites the next turn. The chat schema returns `followups` (two or three questions the seller would naturally ask next, in their own words, first person, under twelve words), and `ask.js` renders them as chips in `#askNext`, right above the composer; tap to send (`ask_followup_chip`). The one tool that runs their numbers is the outlined chip at the end of that row, "Run it through Risk Check →" (`ask_tool_click`), not a card. The composer placeholder swaps to "Ask a follow-up" after the first exchange and back on New chat. The per-message "AI, not the real Mark" is gone (the line under the box is always on screen); "New chat" is a quiet text button. The Lambda also breaks a wall of text: `splitLong()` cuts any paragraph over 70 words at sentence ends into paragraphs of two or three sentences, never leaving a one-sentence orphan, and the schema asks for two to four short paragraphs. `tests/lambda.test.mjs` covers the split and the follow-up cleaning (20 tests); `tests/e2e.py` prints the chip count and placeholder. SideFrog unchanged.

**Ask Mark share card (Nov 9):** `python3 make-card.py ask-mark` makes `card-ask-mark.jpg`, the same white page and chunky headline as the other cards, with a two-turn chat where the result card would be: "My boss hates me. Every forecast call is a public execution." / "He doesn't hate you. He's getting grilled by his own VP. Bring him the ugly deals before he finds them." plus the AI line. Headline "Stuck on a deal? Ask a guy who's been stuck on worse." `make-ask.py` uses `card-<slug>.jpg` for any AI page that has one and `card.jpg` otherwise, so Meeting Prep, Account Plan and Update Upward can get their own the same way. An alternate ("Hope is not evidence." / the champion exchange) is `ask-mark-b` in `ASKCARDS`; swap the `out` names to use it. Needs `pip install brotli` alongside pillow and fonttools.

**The three workflow pages are the chat now (Nov 9, night, Lambda v1.5.0):** Meeting Prep, Account Plan and Update Upward produced headed, third-person reports ("The Real Problem", "What To Go Find", "You do not have an objective") because they ran a different prompt from Ask Mark: "QuotaBird speaking in Mark's voice", a schema of 2 to 6 headed sections, and a forced `missing` list that got printed as a section and then repeated by the model. Mark said so. Now all three pages are the same chat as Ask Mark (bubbles, follow-up chips, composer, examples, the real-Mark card), built by `_chat()` in `make-ask.py`, with their own H1, dek, placeholder (a three-row box that drops to one row once the conversation starts) and four example chips each. The page sends `{ kind: 'qb_mark', page: 'meeting-prep' | 'account-plan' | 'update-upward', messages }`; `markChat()` adds a short frame (`PAGE_FRAMES`: why they're here and how to talk it through, no headings, ask two or three plain questions when the input is thin) and the page's always-on playbooks (meeting+deal, account+deal, update+pipeline+deal), federal when the text says so, with 2000 output tokens instead of 1500. Same first-person Mark voice, same fact rules, same follow-ups. Mark's replies on these three pages get a small Copy (Update Upward's update is meant to be pasted). The structured `qb_meeting_prep`, `qb_account_plan` and `qb_update_upward` routes are untouched for the plugin; `wfPage()` stays in `ask.js` for an old build. Analytics: `meeting_prep_first`, `meeting_prep_followup`, `meeting_prep_copy`, and the same for the other two.

**Ask Mark is the front door (Nov 10, the product-hierarchy brief):** QuotaBird is the product, Ask Mark is the way in, the calculators and checks are the tools behind him. No Lambda change. The home page (`home.src.html`, filled by `make-ask.py` section 4) is now: ASK MARK / "Ask me anything about selling." / the two-line intro with the photo / the chat with the placeholder "What's going on?" and five quiet example chips (pipeline thin, champion says it's closing, quota ridiculous, partner doing nothing, telling the boss about a miss) / RUN THE NUMBERS ("Sometimes you don't need advice. You need the math.") with six tool cards from the catalog (Pipeline, Quota, Deal, Pay, Commission, Territory) and "All the tools" / WORK THE PROBLEM (Meeting Prep, Account Plan, Update Upward) / Field Notes / "Prefer the version with a pulse?" (Talk to Mark, the same Calendly link) / About / Questions. The chat runs in place on the home page (`QB_ASK.page = "home"`, plain `qb_mark`, analytics `home_first` / `home_followup`); once a conversation starts the intro collapses (`body.is-chatting` hides `.mark-intro` and shrinks the h1) so the answer has the room, on every chat page. The hero quota calculator is gone from the home page (Quota Check has the full one). The two shelves of all 23 cards moved to **/tools/** (`tools.src.html`, built next to the home page; the 404 page's shelf comes from it too), with the Quota Shorts strip. Header order is now Ask Mark (filled) · Tools ▾ · Field Notes · About; the Tools menu foot starts with "All tools"; the footer nav starts Ask Mark · Tools. `/tools` → `/tools/` is in `amplify-rewrites.json` (67 rules). /ask-mark/ stays the dedicated view (indexed, own card); /ask/ still redirects there. The tool suggestion in the chat is the outlined chip "RUN YOUR NUMBERS / Pipeline Check →" in the follow-up row, after the answer, never inside it. The reverse path on every result card reads "Ask Mark about this" with "Want the blunt version?" under it, numbers prefilled. Home identity: title "QuotaBird: Tell Mark What's Going On", description leads with Ask Mark and keeps the calculator keywords; `card.jpg` is the new home share card (`make-card.py home`: "Tell Mark what's going on." over the pipeline exchange), 1200x630. The brief's five-second test: what is this (a practical sales site), what do I do (tell Mark what's going on), who is Mark (the intro line), what else is here (Run the numbers), why not ChatGPT (a point of view, the tools, no sugarcoating).

**Home tune-up after review (Nov 10):** the input is the star, not the headline. H1 down to 56px on desktop (was 76), 36 on phones. Eyebrow is the QuotaBird line, "Useful tools for people who carry a number." (sentence case, muted), not ASK MARK. The intro block is capped at 640px wide. Four example chips (the "tell my boss I'm going to miss" one is out of the first view). The AI note sits under the chips at footnote size while the page is idle, and moves under the box once a conversation starts (`.ask-note-quiet` / `.when-chatting`). Run the Numbers is 34px below the chips (was 44) and its subhead is "Sometimes you already know the problem. Run the numbers." Home tool cards put the name first and bold with the question under it (`.home-grid .ck`, column-reverse of the same markup). The Ask Mark nav link is bold text, underlined when current, not a blue pill (`a.chip-ask`).

**Brand pass (Nov 10, afternoon):** `tests/brand_audit.py` measures every page type in light and dark against the design system (filled buttons in the first screen, blue on anything you can't tap, gradients, outer shadows, underlined buttons, heading type, text contrast, corner radii) and printed these, all fixed: two filled buttons in the first phone screen on the four chat pages (Send plus "Talk to Mark"); the sticky composer's gradient fade; a pill composer and round Send that matched nothing else on the site; /ask-mark/ drifting from the home page (placeholder, bold chips with a "Try one:" label, the AI line in a different place); the New chat bar in two sizes; chips that stayed outlined after a tap on phones; the /tools/ H1 still at the old 76px; Quota Check missing from /tools/ (it used to live in the home hero); tool links question-first on /tools/ and name-first on home; "The guide" and "Field Note" as row names (now "How quotas get built" and "When the number won't move"); the next-step card's "Check your pipeline" rendering as plain text with no underline; Made by Mark's filled button right under the home page's booking card; only Ask Mark showing a current-page state; the 404 listing the secondary tools instead of the main ones (it now takes the main shelf and offers "Tell Mark what you were after"); and result-card fine print trimmed to one line each. Run `python3 tests/brand_audit.py` after any visual change; it prints nothing under a page when the page is clean (Pipeline Check's bar labels and the kit images' transparent rings are known false positives). Six CSS variables in the old palette blocks are referenced but never defined (`--blue-1`, `--blue-5`, `--btn-hover`, `--k`, `--on-k`, `--tonal-hover`); the Option A block overrides every rule that uses them, so nothing visible depends on them, and they go when those blocks are pruned.

**The digital-twin promise (Nov 10, Lambda v1.5.1):** the intro on the home page and /ask-mark/ is now Mark's own line, one paragraph: "Need a second opinion on a deal, forecast, quota, comp plan, partner, or your boss? Ask my digital twin. I gave it 20 years of sales experience and told it not to sugarcoat it for you." (H1 "Ask anything about sales.") To back it: a `boss` playbook (managing up: the boss on the forecast call, one-on-ones that are all inspection, commit pressure, when the boss is wrong, credit-taking and politics with the options named, one specific ask, and "sometimes the boss is right"), with its own cues; the comp-plan cue no longer fires on "takes credit for my deals". `MARK_VOICE` says people come for a second opinion and to give one, agreeing only when it's earned. `FACT_RULES` lets the twin call itself Mark's digital twin and, if asked about experience, give the true answer (twenty years in the Marine Corps, then about fifteen in federal tech sales) without rounding up. Every topic in the promise has a playbook: deal, forecast (pipeline + update + deal), quota, comp plan (pay), partner, boss. Two eval cases added (boss wants it in commit; boss takes credit), seventeen in all. The bot never curses, whatever the page says. Open with Mark: the page's "20 years of sales experience" and the twin's "about fifteen" don't match.

**No sugarcoating, enforced (Nov 10, Lambda v1.5.2):** the page promises the twin won't sugarcoat it, so three layers keep the promise. (1) `MARK_VOICE` has an explicit rule: bad news goes in the first sentence, said plainly; no praise, sympathy or "the good news is" in front of it; no reassuring last line that walks it back; no "it depends" when you can say which way you'd bet; no reassurance when they're fishing for it unless the facts earn it; blunt about the situation, never about the person. The never-list adds "I hear you", "that's tough", "totally understandable", "don't worry", "good luck". (2) A worked example: "I'm at 40% with two months left... I can still make it, right?" answered "Probably not, and I wouldn't plan like you will." (3) `unCushion()` in `markChat` strips an opening sentence that is nothing but cushion ("I hear you, that's a tough spot.", "Great question.") and a closing pep talk ("You've got this.", "Good luck!"); when the cushion has a "but", the part after it stays ("I get it, but you won't make it" becomes "You won't make it"); real advice that happens to start "Don't worry about the label" is left alone. The eval set gains "fishing for reassurance" (eighteen cases) and a "no sugarcoating" scoring column.

**Intro, final for now (Nov 10, Lambda v1.5.3):** "Need a second opinion on a deal, your pipeline, or your boss? Ask the digital version of me. It'll help you decide what to do next." The "20 years of sales experience" claim and the "sugarcoat" line are off the page, so the mismatch with the resume is gone. The twin now calls itself "the digital version of Mark" when asked (`FACT_RULES`, the "Are you a bot?" example); the no-sugarcoating rule, example and `unCushion()` guard all stay, since that's how Mark talks whether or not the page says so. "What to do next" was already the core of `MARK_VOICE` and the follow-up chips.

**The chat, after stepping back (Nov 10, evening):** a review of the whole visitor flow, failure paths included, found four things that would bite real people, all fixed in `ask.js` (no Lambda change). (1) The conversation lived only in page memory, so tapping "Run your numbers" or any link and pressing Back threw it away. It's now kept in `sessionStorage` (this tab only, gone when the tab closes, never sent anywhere but the Lambda): Back, a reload or a trip to a tool brings it back with its follow-up chips; the home page and /ask-mark/ share one conversation (`qb-chat-mark`), each workflow page has its own; a tool's "Ask Mark about this" appends to the conversation already in the tab, which closes the loop Mark → tool → Mark; New chat forgets it. (2) An error used to drop the message and leave the bubble on screen; now the message stays and the error has a one-tap "Try again", and typing something new replaces the error. (3) On a phone, return made the message send; now return is a new line and the send button sends, like a messaging app, and the keyboard isn't popped back over the answer. (4) A tool hand-off showed a wall of labelled numbers in the person's bubble; it now shows the first line and the question, with the numbers folded under "The numbers". Also: a slow answer says "Thinking it through." at 6 seconds and "Taking longer than usual. Hang on." at 16; after the third answer, one quiet line offers the real Mark ("Want the real Mark on this one? Twenty minutes, free.", Calendly `utm_content=in_chat`, `ask_real_mark`), once per conversation; the follow-up row is capped to the chat column on desktop. FAQ copy now says the conversation survives a reload or a trip to a tool and is gone when the tab closes. `tests/chat_ux.py` walks all of it; `tests/handoff.py` reads the newest exchange since hand-offs append. New analytics: `ask_restored`, `ask_retry`, `ask_real_mark`.

**Streaming, Copy on every answer, and the intro (Nov 10, night; Lambda v1.6.0, index.mjs v3.9.0):** the hero is "Ask me anything about sales." over "When a deal, your number, or your boss goes sideways, ask the digital version of me. It'll help you figure out what to do next." Every Mark answer has a quiet Copy (it says "Copied ✓" for two seconds). The chat streams. In `index.mjs`: `geminiStream()` calls Gemini's `streamGenerateContent?alt=sse` with the same model, schema and errors as `geminiJson` (a schema refusal falls back to the plain call); the handler takes an optional stream sink that only QuotaBird's chat uses; `streamingHandler` (wrapped in `awslambda.streamifyResponse`) runs every request through the same handler and writes anything that isn't a streamed chat whole, so SideFrog's responses are identical (`cmp-stream.mjs` checks every SideFrog request: status, headers, body). In `quotabird.mjs`: `markChat` is `markPrep` + `markFinish` so both paths give the same answer; `markChatStream` decodes the reply out of the streaming JSON (`replyExtractor`, safe across chunk boundaries, escapes and \u sequences) and sends it a sentence at a time (`sentenceEmitter`): a sentence goes out once the next has started, so paragraph breaks are known; a cushioning opener is checked before it goes; a pep-talk closer is held until something follows and never goes if nothing does; the final `done` line is the canonical answer, and at every chunk size the streamed text equals it. Nothing streams before the first sentence, so early errors keep their status as plain JSON. In `ask.js`: `postStream()` reads newline-delimited JSON, or plain JSON when the Lambda isn't streaming; the thinking bubble turns into the answer as it arrives (a pulsing caret while it writes), then settles in place to the final text with Copy, chips and the tool. To turn it on: deploy, then switch Handler to `index.streamingHandler` and the Function URL to RESPONSE_STREAM together (`lambda/README.md`); the health check then says `"stream":true`. Tests: `tests/stream.test.mjs` (9), the mock server streams by default (`QB_MOCK_BUFFERED=1` for the old handler), the browser tests call the mock directly so streaming is real, and all browser suites pass against both handlers.

**SideFrog is gone; the Lambda is QuotaBird's (Nov 10, late; quotabird.mjs v2.0.0):** Mark shut SideFrog down, so `index.mjs` was rewritten as a QuotaBird-only entry point, about 200 lines instead of 830: the idea, playbook and jumpstart routes, the RDAP domain checks, name generation, SideFrog's rate limits and 8 KB limit, and the lazy import that kept QuotaBird from taking SideFrog down are all gone. What stayed is what QuotaBird used: the origin check, OPTIONS, the health check (now `{ ok, service: "quotabird", version, catalog, model, ready, stream }`), the per-visitor limit (`QB_RATE_LIMIT_*`, 10 a minute, 60 an hour), the 16 KB limit, `geminiJson`, `geminiStream`, and both handlers under the same names, so the Function URL, the Handler setting, the environment variables and the site are untouched. Anything that isn't a QuotaBird request gets 400 "Unknown request." `tests/entry-compare.mjs` ran every QuotaBird request (chat plain and streamed, a workflow page, coach, the workflows, route, explain, Gemini busy and garbled, too large, a refused origin, OPTIONS, the rate limit) through the old shared entry point and the new one with the same QuotaBird files, through both handlers: 27 of 29 identical, the two differences being malformed input, which used to get SideFrog's "Send { kind: idea }" message. `AI_RATE_LIMIT_*`, `SITE_URL` and `NAMERCHECK_GEMINI_MODEL` are no longer read and can be deleted from the function's environment; `ALLOWED_ORIGINS` and the Function URL's CORS can drop the sidefrog.com origins.

**Streaming is the default (Nov 10, late; quotabird.mjs v2.0.1):** Mark switched the Function URL to RESPONSE_STREAM, so `index.handler` (the Handler setting, unchanged) is now the streaming entry point: the chat streams and every other answer is written whole with its status and headers. `index.streamingHandler` is the same function (old name), `index.bufferedHandler` is the plain-JSON logic (for a BUFFERED URL, and what the tests call). Reading the Node runtime's source (aws-lambda-nodejs-runtime-interface-client) settled two things: the runtime picks the streaming path from the handler alone, never per request, so a handler can't serve both URL modes; and the status and headers ride on the first `write()`, so a stream ended without one loses them (issue #97). The entry point now always writes, even an empty body, so an OPTIONS 204 keeps its status; the test stand-ins for Lambda's stream (`tests/stream.test.mjs`, `tests/mockserver.mjs`) now behave the same way, and a test covers it. `tests/entry-compare.mjs`: every QuotaBird request answered the same as the previous Lambda, plain and streamed (the only difference is still malformed input). Deploy is: upload the zip, open the Function URL, see `"stream":true`.

**The logo starts over; "Start over" is a button (Nov 10, late):** the logo links to `/#start` on every page (`header()` in make-tools.py). Arriving at the home page that way, or clicking the logo while on it (a `hashchange`), starts the chat fresh and puts the intro back; the `#start` is dropped from the address bar. Back, a reload, and returning from a tool still restore the conversation, because those mean "go back", not "start over". "New chat" became a real button, "Start over" with a ↺ icon, in the site's grey secondary style (44px tall). Either way the old conversation is kept one tap away: the empty chat shows "↩ Pick up your last conversation" under the box until a new conversation starts (`sessionStorage` `qb-chat-mark-prev`, this tab only, like the conversation itself). Analytics: `ask_new` (the button), `ask_logo_restart`, `ask_prev_restored`. `tests/chat_ux.py` step 9 covers the logo from a tool page and on the home page, the pick-up link, and Start over.

## Build and deploy

- **Edit:** `make-tools.py` (every generated page), `home.src.html`, `pipeline.src.html`, `deal/index.html`, `check.js`, `calc.js`, `analytics.js`, `site.css`, `partials/*.html`, `404.html`, `make-card.py`, `make-social.py`.
- **Never edit by hand:** built `index.html` files, `sitemap.xml`, `llms.txt`, `ai-catalog.json`, the fingerprinted `site.<hash>.css` / `check.<hash>.js` / `calc.<hash>.js` / `analytics.<hash>.js`, `card*.jpg`.
- **Build:** `python3 make-tools.py` (pages, sitemap, llms.txt, ai-catalog, fingerprints). Share cards: `python3 make-card.py <slug|home|banner|seller|kit|leader>`, then rebuild. Each card is the tool's question as a chunky headline beside a result card in its verdict tint, using the page's real default answer (calculators) or a real verdict word (question tools); the list is `RESULTS` in `make-card.py`, so update it if a default changes. The banner keeps its text clear of the lower-left, where LinkedIn places the profile photo. Kit PDFs: start the local server, then `node kitpdf.js` (saved with the build tools); re-check 4 / 8 / 3 pages afterwards. Social images: `python3 make-social.py`. Copy workbook: `python3 extract-copy.py`.
- **Lambda:** after a site build, zip the four files in `lambda/` (`index.mjs`, `quotabird.mjs`, `quotabird-catalog.mjs`, `quotabird-playbooks.mjs`) and upload them to the function behind the Function URL (`lambda/README.md`). Tests: `node tests/lambda.test.mjs` and `node tests/stream.test.mjs` (mocked Gemini), `QB_OLD=<previous build> node tests/parity.mjs`, and the browser suites (`tests/e2e.py`, `tests/chat_ux.py`, `tests/handoff.py`, `tests/brand_audit.py`) with the site on :8801 and `node tests/mockserver.mjs` running.
- **Deploy:** AWS Amplify from GitHub. `customHttp.yml` caches css/js for a year (safe: names change with content) and html not at all. Rewrites in `amplify-rewrites.json` (45 rules, 404 catch-all last); every new page needs a `/<slug>` → `/<slug>/` rule. Never edit the live site directly.

## Data (researched Sept 27, 2026; refresh yearly)

Bridge Group 2026 (158 B2B companies): 48% of AEs at 100%+ (51% in 2024, 66% in 2022); median quota $960K on $200K OTE, 4.6× (4.2× in 2024); quotas +2.4%/yr vs OTE +4.9%/yr; ramp 6.2 months. Bridge 2024: 53:47 mix. RepVue (self-reported, Sept 2026): 42% of AEs reach quota, enterprise 41%, federal 46%, SLED 45%; Cloud Sales Index Q2 2025 average attainment 42.7% (246 companies); AWS Account Manager $150K base / $280K OTE / 54:46 / 64% hit; Microsoft Enterprise AE 56%, SLED AE 67%. Mostly Metrics: over-assignment 20-30%. Accelerators 1.5-2× (comp surveys). Microsoft fiscal year July-June; Microsoft field incentives tied to Azure consumed revenue (Microsoft Learn). Keep "share of reps at 100%" and "average attainment" separate.

## Already decided (don't re-propose)

- **The look is Option A with the BOLD colour system** (above, Oct 30). Tried and dropped along the way: pale kiwi/sunshine/tomato tints, dusty coral, brick, ochre, sage caution, deep dark-mode verdict cards (always drifted brown), and coloured verdict words. Tried and dropped before it: raven, yellow canary, dusty blue and purple birds; warm-ink, bone-and-slate, mustard/Material, six-colour, rainbow-shelf, colourless-shelf, M3 purple and teal, retro-sunset, palette B, oat milk, the Swiss "mood and trope" cover palette, colour-coded groups (dots, switches, shapes and badges), Monocle-style rules, the iPhone-primary palette, Google Sans Flex, the highlighter, editorial charts, the bookshelf. Mark's words at the end: "I just want a modern site with modern UI elements and chunky hero text and numbers." Keep it that simple.
- **No decorative systems:** no badges, switches, filter chips or colour codes on the checks. Grouping is done with quiet grey labels.
- **Switches mean on/off only.** Never use one as decoration.
- **Copy:** the "kill" language is gone except one line of Mark's on About; don't add more.

## Pending (Mark)

Redo the social collateral (post images, carousel, email signature) in Option A; `make-social.py` still draws the old bookshelf covers, so those files are not in the latest package. Replace `mark.jpg` (background-removal artifacts; it sits beside the booking button). Set prices for Wingman and Team session. Calendly: 20-minute event, one intake question, no marketing emails. Submit the sitemap in Search Console. Post the Field Notes; write new notes before new tools (queue: The best quota fight happens before January · Show me where the gap closes · If only 20% of the team hits quota, maybe the reps aren't the problem · Your boss may not be goaled on your quota · When a tough quota is still a fair quota · One giant deal made last year's number · New reps don't produce twelve months of revenue in six months · A vacant territory still has quota · Stop using 3X pipeline if your win rate is 18%).

## Market Check (/market/, added Nov 30)

Live federal market search from USAspending.gov: treemap and money flow, the award list, a record panel, and a saved territory with a fiscal-quarter calendar. First pass of the port from the standalone "Federal Signals" page.

- **Source is `market.src.html`** (hand-written, like `deal.src.html`); `make-tools.py` writes `market/index.html` from it and `chrome()` adds the header, footer and Made-by card. It is in `TOOLS` under "Your number", so the menu, /tools/, the 404 shelf, llms.txt and the catalog pick it up. `amplify.yml` strips the source at deploy.
- **The app runs in a shadow root** (`#market-app`, markup and styles in `<template id="market-tpl">`), so `site.css` and the app's class names can't collide. Its colours and shapes are mapped onto the site tokens (`--page`, `--card`, `--seg`, `--ink`, `--mut`, `--btn`, `--sel`) in the `:host` rule and the "QuotaBird's look" block at the end of its stylesheet. Chart series colours are the app's own.
- **It calls `api.usaspending.gov` from the browser.** This is the one tool where what you type leaves the device (to USAspending.gov, never to QuotaBird). The page footer says so. **The privacy page and the "Does anything I enter leave my device?" answers have not been updated yet.**
- **Hand-offs:** Deal Check (`/deal/#` plus five y/s/n letters; Path and Now are pre-set from the record), Pipeline Check (`/pipeline/#t=<quota>&p=<starred targets>` and a CSV with amount, stage and close date), Quota Case (`/quota-case/#territory`), Ask Mark (`/ask-mark/#draft=`). The territory quota reads and writes `quota` in `qb-numbers`.
- **Not done:** a share card (it uses `card.jpg`), FAQ and structured data, partner check, account plan and meeting prep from the record. Tested only against stand-in API responses; `tests/` has not been run against it.

## Market on the home page (added Nov 30)

Below the Ask Mark hero and above "Run the numbers", `home.src.html` has a `#market` section ("Who's buying what you sell?"). The hero is unchanged; a quiet link under the chat examples jumps to it.

- **First visit:** an example market drawn from `market-snapshot.json`, which `make-tools.py` writes into the page as `__MARKET__`. Nothing is fetched on the home page. **Without the file the section shows the search box alone; never ship made-up numbers.** Make or refresh the file by pasting `market-snapshot.console.js` into a browser console; it copies the snapshot to the clipboard. The page labels it as an example with its date, so refresh it when you rebuild.
- **Returning visitor:** if Market Check has saved a territory, the section shows that instead, from the `fs.terrSum` summary Market Check keeps in the browser (no API call). "Open your territory" goes to `/market/?view=territory`.
- **Searching** submits to `/market/?kw=...`; tiles link to `/market/` with the agency or office filled in. "Ask Mark about this market" puts the facts into the hero's box.
- The section's styles and script are inline in `home.src.html`, all prefixed `mh-`. `amplify.yml` strips the snapshot and the console script at deploy.

## Market Check: "Who carries it" and keyword aliases

- A keyword search on contracts shows a "Who carries it" list under the quick take: the companies holding the matching contracts, each with its share and the agencies buying through it. Tapping a company or an agency narrows the search.
- When the search is a product name, contracts held by the maker itself are tagged Direct and the summary splits direct from partner money. The maker is read from `MAKER` in `market.src.html`, or from the first word of a single keyword unless it's in `GENERIC`.
- `ENTS` in `market.src.html` maps what sellers type to what contracts say. The rules come from fedmo and fedhoo:
  - Search the long form ("amazon web services"), never a short acronym on its own. USAspending matches "aws" inside "laws" and "draws".
  - An acronym (`acr`) gets its own request, and a contract from it is kept only when the acronym stands as a whole word. Long-form matches are trusted as returned.
  - Integrators and resellers typed as an acronym (GDIT, SAIC, WWT, CDW) are looked up as the contract holder (`recip`), not as a keyword.
  - Any typed term of four characters or fewer (SIEM, XDR, SASE) is checked for a whole-word match in the loaded rows. Hidden rows are counted with a Show button.
  - Don't add acronyms that mean other things in contracts: OCI, SAP, PAN are deliberately long-form only.
- End dates from USAspending are the current period of performance. Copy says "current end date", never "expires".

## Market Check: accounts

- The Territory tab is now Accounts. An account is any mix of three boxes: what you sell, the partner you sell through, and where (agencies, sub-agencies, or the groups DoD, FedCiv, FedHealth, FedFin). Examples: "AWS through GDIT", "Zscaler at DoD", "Leidos at NASA".
- Accounts live in localStorage `fs.accts` (active id in `fs.acct`). The old single `fs.terr` is migrated to the first account and is still written for the home page.
- Each account page adds two cards to the old territory page: "Won in the last 90 days" (one extra request) and, when the account has both a partner and a product, "Room to grow" (the partner's active contracts here that don't name the product).
- Share and Share all copy a link (`?view=territory&accts=sell|partner|where;...`). Opening it adds those accounts to the browser. Nothing is stored on a server.

## Market Check: layout rules (UI pass)

- Two tabs only: Search and Accounts. The Saved tab is gone. Watched searches from earlier versions are migrated to accounts on first load; starred contracts show in a card on every account page.
- A browser with accounts opens on Accounts (unless the link carries a search), and the page title shrinks (`body.mc-returning`).
- Account pages run in meeting-prep order: won in the last 90 days, what's ending by quarter, who holds it, room to grow, then quota. One primary action (Copy the brief), Ask Mark, and everything else under More.
- For a product search, "Who carries it" sits above the treemap. For a general keyword it stays below the quick take.
- The search bar is hidden on Accounts.
- Print: More > Print this page. Print rules live in the app's own styles and in a small style block in the page head (`port.py`).
- Company names: `BRAND` in `market.src.html` holds correct casing (ServiceNow, CrowdStrike, immixGroup). Add names there.
- Money shows three significant figures at every size ($417M, $66.7M, $4.92B).

## Market Check: what changed since the last look

- Each account keeps a snapshot in localStorage (`fs.snap.<account id>`): the ids of the new awards already shown (largest 50 of the last 90 days) and each contract's end date. Opening the account compares against it, shows a "Since your last look" card (new awards, moved end dates) or a quiet "Nothing new" line, then moves the snapshot forward. What was found stays marked for the rest of that day.
- It compares ids, not dates, so an award an agency reports late still counts as new.
- Other accounts' chips get an "N new" count (one small request each, up to eight).
- The home page does the same check for up to six accounts when a returning visitor opens it, and links each line to `/market/?view=territory&acct=<id>`. That is the home page's only call to USAspending.gov. It does not move the snapshot.
- Each account also stores the filter it last searched with (`flt`) so the home page can run that check without the app.
- Calculator pages: the dek is hidden at phone widths (`site.css`, last rule) so the first field shares the first screen with the example.

## Changes from the first outside review (Dec 1, 2026)

- Home: the search box sits above the example chart, which now reads "Example: ..." with a caption saying what the total counts and its date. The product links moved under the chart.
- Every headline dollar figure carries its population and date ("Full contract values, not annual spend. From the N largest matching contracts on USAspending.gov, <date>"). The home example is a frozen snapshot; a saved account reads live data, so the two differ, and the note under the example says so.
- The brief's fiscal quarters are split at the 12-month cut-off so the first block adds up to the headline figure; later quarters are listed separately as "not in the total above".
- Accounts open with named targets: "Pick three contracts to investigate" offers the three largest reaching their end date; an added target gets a next step and a date (stored on the starred contract in `fs.saved` as `step` and `due`) and is listed first in the brief with its USAspending link.
- Ask Mark hand-offs (account page and both home cards) now carry up to three specific awards with buying office, incumbent, current end date and source link, and ask for the first move and what to verify.
- "Want me to pressure-test this federal plan?" appears at the foot of every account page and at the end of Federal Readiness Check, linking to /federal/.

## Market Check: second UI pass

- Nothing scrolls sideways. The "Also try" row, kind tabs, quick-take cards, result actions, starter chips and chart legend all wrap or stack on phones.
- Action rows share one height (44px). An account header is one line: Copy the brief, Ask Mark, More.
- The More menu's class is `mmenu` (`more` is the "Show all" footer inside lists; the two clashed).
- The treemap sizes itself to its content (150px for one block, 260px for two or three) and groups by whichever level actually splits the money when the chosen one doesn't.
- Fiscal quarters with nothing ending are listed in one line under the chart, not as empty rows.
- Named targets show what the contract is for, not just who holds it.

## Home page: the example always loads

- The Cloud, AI, Cyber treemap is the market section for every visitor. A saved account never replaces it.
- Someone with accounts gets one line under the heading ("Your accounts: ..."), each name linking to that account, with an "N new" pill when the new-awards check finds any. That check is still the home page's only call to USAspending.gov.
- The active account gets a fourth tab, "Yours", only once it has been worked: a named target, a quota typed on the account page (`quotaSet`), or an account built with the three-box form (`src`). `fs.terrSum` carries `earned`, the account `id` and up to 150 `rows` for it. It is never the opening tab.
- "Save as an account" under the chart is a plain button, and its "Account added" message has Undo.

## Market Check: what the dollar amounts are (corrected Dec 1, 2026)

- USAspending's "Award Amount" in the award search is `total_obligation`: money obligated on the award to date. It is not the contract's ceiling (that's "base and all options", only on the award detail endpoint) and not annual spend. All copy now says "obligated to date". Earlier copy said "full contract value" and "a ceiling"; that was wrong.
- The quota verdict states the seller's number as a share of what's coming up. It no longer says the spend "covers" the number, because a product is one part of each contract.
- Named targets are no longer passed to Pipeline Check as pipeline. A contract's obligations aren't a deal size.
- Growth room compares like with like: both figures come from the partner's 100 largest active contracts.
- The fiscal-quarter list covers the whole 24-month window (it can reach a ninth quarter).
- "Buying offices" on the account page and brief are agencies and sub-agencies, so they're called buying organizations. The award search doesn't return the contracting office.

## Market Check: what was built, linked or removed after the VP review (Dec 1, 2026)

Built:
- Share of a contract. Each account has an optional "How much of a contract is what you sell?" percent (`share`). With it, the verdict and brief use the seller's slice and say the percent is their estimate.
- Ceiling, remaining value and option dates. Named targets and the three suggested contracts each fetch `/awards/<id>/` and show ceiling, obligated, what's left, and how far the options run (`potential_end_date`). The drawer shows the same. Lists still show only the current period's end date, labelled "Period ends".
- All accounts. With two or more accounts, an "All accounts" chip shows them side by side from a per-account summary (`fs.sum.<id>`), with "Load all" / "Refresh all", "Copy the roll-up" and Print. There is no total, because accounts overlap.
- Links out from an account's More menu: open solicitations on SAM.gov (a search link, not data), Meeting Prep, Account Plan, Partner Check. Those three tools don't accept data in the link, so nothing is passed.

Removed, because the data can't support it:
- "Room to grow". It compared contracts that name a product with everything a partner holds, but most usage is never named.
- The partner-versus-direct percentages and per-company share in the product view, now titled "Who holds contracts that name X". The Direct tag stays.
- Any wording that called amounts a ceiling or implied a recompete date.

Not available, and not claimed anywhere: resale and marketplace spend by product, forecasts or solicitations inside the site, and subcontracts beyond what primes report (the Subcontracts tab says so).

## Market Check: the 12-month figure (Dec 1, 2026)

- Lifetime obligations on a long-running contract can dwarf a year's spending (a search led by Energy lab contracts showed $1.25T). Every search and account now also asks USAspending's totals endpoint, `/search/spending_over_time/`, for what was obligated in the trailing 12 months on every match. It accepts keywords and answers in about 200 ms.
- Search: a line under the headline gives the 12-month figure. The headline, treemap and money flow are unchanged (obligated to date on the largest active contracts, the same selection Govhoo used).
- Accounts: the quota check compares the 12-month figure with the annual quota, then applies the share-of-contract percent. If the totals request fails there is no verdict. The brief and the roll-up carry the figure.
- Home example: each market in `market-snapshot.json` can carry `year`; `market-snapshot.console.js` now fetches it. Cloud has it ($2.72B, checked Dec 1). AI and Cyber get it the next time the script is run.
- The two figures cover different sets: the 12-month figure is every matching award; the headline is the largest 200 still active.

## Home page: live market figures (Dec 1, 2026)

- The built-in snapshot (`market-snapshot.json`) still draws at once. The tab on screen then asks USAspending.gov for today's figures (two pages of the award search and the 12-month total, in parallel) and redraws; the other tabs do the same when opened. A refreshed market is kept in sessionStorage for the visit.
- If a request fails or takes longer than 8 seconds, the snapshot stays. So the snapshot is now a fallback and a first paint, and only needs refreshing occasionally.
- This is a call to USAspending.gov on every home page visit. The home page's "Does anything I enter leave my device?" answer says so. The privacy page itself has not been edited.
- Events `home_market_live_fast`, `home_market_live_slow` and `home_market_live_failed` show how it performs for real visitors.

## Build plan (Dec 1, 2026)

Decided: "Ask the hard questions before your boss does." stays above the fold. QuotaBird and DIB Jobs stay separate sites that link to each other.

Phase 1, shipped:
- Tagline names the audience: "Useful tools for federal sellers."
- Header is four doors: Ask Mark, Market, Tools, About. Footer nav is Ask Mark, Market, Tools, Field Notes, About, Work with Mark, Privacy. Field Kits and Sales Math are reached from Tools; Stuff I Like from About.
- Accounts first run: three example accounts to tap. An example isn't treated as the user's own (no "Yours" tab on the home page) until they work it.
- "Obligated" is explained in plain words where it first appears.
- Contract rows on phones are about a third shorter: short company names, one-line description and sub-line.
- `/market/?company=<name>` opens Market Check on one employer. This is the link DIB Jobs should use.

Phase 2, next:
- DIB Jobs: an employer panel on each job ("What this employer holds in federal contracts"), first as a link to `/market/?company=`, then inline using the same USAspending queries. Needs the DIB Jobs repository.
- One output everywhere: every tool ends with the same "Copy the brief" and Print. Start with an audit of what Deal Check, Pipeline Check and the calculators offer today.
- A monthly Field Note written from the live market figures. Draft for Mark to edit; not auto-published.

Needs Mark:
- One line of proof from a real user, with permission.
- The privacy page still needs a sentence about USAspending.gov.

## Build plan: phase 2 on QuotaBird (Dec 1, 2026)

Shipped:
- One output everywhere. Every calculator and check (calc.js, check.js, Deal Check, Pipeline Check) ends with "Copy the brief", "Print" and "Share". "Copy the brief" copies the same text Share uses. Print adds `print-brief` to the page while the print dialog is open, and `site.css` hides the site chrome, buttons and the pitch card only under that class, so an ordinary Ctrl+P is unchanged.
- Privacy page: a "Market Check and USAspending.gov" section, a sentence in the short version, and the date moved to December 2026.

Drafted, not published:
- The first data-driven Field Note ("Who holds federal cloud right now"). It was handed to Mark as a draft to edit; it is not in NOTES. It names real companies and dated figures.

Still open: the DIB Jobs employer view, a share image for Market Check, and a quote from a real user.

## Dec 1, 2026: share image, and the Field Note is cancelled

- Market Check has its own share image, `card-market.jpg`, made by `python3 make-card.py market` from the cloud snapshot (blocks by department, no dollar figures so it doesn't go stale). `/market/` points to it.
- The data-driven Field Note is cancelled. Users come for a specific check, not a market overview, so there is no monthly note and none is planned. The draft was discarded.

## Dec 1, 2026: chart colors after a drill-down, and the home share card

- Chart color follows the agency while a search spans more than one. Once it's down to a single agency, color moves to the first level that still splits the money (buying organization, then recipient), in both the treemap and the money flow. The legend and the "Color shows the ..." note follow. See `colorFor` in `market.src.html`.
- The home share card (`card.jpg`, and the `home-b` variant) reads "Manage up before you're managed out." with the line "Useful tools for federal sellers". The home page's link title and image description match. Regenerate with `python3 make-card.py home`.

## Dec 1: one visual system (style pass)

- One blue. Market Check no longer has its own link blue (`#0B62B8`). `--stamp` now maps to ink; tappable text is ink with an underline; the bird's blue marks the filter blanks' underline, "New" badges, the selected row and the open quota row. Bars are ink.
- One button shape: pills. `.btn`, the segmented switches (`.chips`, `.hc-chips`), the Tools menu button, Ask Mark's example chips and phone bar are pills; the send button is a circle. Cards stay 16px, inputs and answer choices stay 12px.
- Market Check headings use the site's weight (900/800, tight tracking), including the filter sentence.
- Pills on a card are the page colour (`--pill`), on Market Check and on the home card, so they stand off the card.
- All of the Market Check rules live at the end of the CSS block in `port.py` ("One system with the rest of the site").

## Dec 1: "follow the money" on the home page

- Tagline: "Helping federal sellers follow the money." (home, and the small line on `card.jpg` / `card-home-b.jpg`).
- The home market card draws a two-column money flow (agencies to vendors) instead of the treemap, for Cloud, AI, Cyber and the "Yours" tab. Two columns because the built-in snapshot rows carry buyer and vendor only, and two columns fit a phone without sideways scrolling. Market Check still has both the treemap and the three-column flow.
- Bands are to scale; the smallest blocks are padded to 18px so every block is labelled. Agency blocks open that agency in Market Check, vendor blocks open `/market/?company=`.
- `VSHORT` in `home.src.html` holds short vendor names (GDIT, SAIC, IBM...) used only when the full name doesn't fit.

## Dec 1: offices in the home money flow

- Wide screens (over 700px) draw three columns: agencies, offices (the awarding sub-agency), awardees. Phones draw two: agencies to awardees.
- Rows gained a sixth value, the buying office: `[buyer, department, vendor, amount, end date, office]`. The live refresh, `market-snapshot.console.js` and the saved-account summary all write it. Rows without it (the Dec 1 `market-snapshot.json`) draw two columns until the live figures arrive; rerun the console script to give the snapshot offices too.
- Live results are cached under `qb-live2-<label>` (was `qb-live-`).

## Dec 1: How to use Market Check (/market/how/)

- Built in `make-tools.py` (the block after Privacy). One worked example in ten steps plus "What the numbers mean".
- Every bold term on the page is a real label in Market Check. If a button is renamed in `/home/claude/index.html`, change the page too.
- Linked from the Market Check intro line ("How to use it"), the home market card, and every footer.

## Dec 1: Ask Mark knows about Market Check

- `lambda/quotabird-voice.mjs` (CHAT_BRIEF): one paragraph, "What's on this site", tells the chat what Market Check does, when to send people there, its limits, and not to send people to USAspending.gov or mention Govhoo/FedHoo. The bio line no longer says "built QuotaBird and Govhoo". One sample answer now says "in Market Check". The brief must stay under 2,200 words (a test checks it).
- `lambda/quotabird-catalog.mjs` (generated by `make-ask.py`): a `market` entry, kind `market`, for the Lambda only. The router (`qb_route`) skips it; the chat and coach can pick it as `tool`.
- `lambda/quotabird.mjs`: the chat schema has an optional `search` (the product, company or agency in the person's words). `toolCard()` turns `tool: market` into a button to `/market/?kw=<search>` with `cta: "Look it up"`. `ask.js` shows `tool.cta` in place of "Run your numbers" when present.
- `lambda/quotabird-playbooks.mjs`: two lines now name Market Check as the way to read award history.
- Deal Check's two "fedhoo" links now go to Market Check.
- THE LAMBDA MUST BE REDEPLOYED with the four `.mjs` files above; the site deploy alone changes nothing in the chat's answers.
- Tested with the mocked model only (`node tests/lambda.test.mjs`, `node tests/stream.test.mjs`). Not tested against Gemini.

## Dec 2: Read the report (ported from fedhoo's "Follow the Money")

- A "Read the report" button on every Market Check view with 3+ awards (not on the Subcontracts kind). Opens `dialog#report` over the page. Code: the block "the report" just above "wiring" in `/home/claude/index.html` (`reportData`, `reportMoves`, `reportFive`, `buildReport`, `reportSubs`, `reportText`, `openReport`).
- Sections: The short version; Where the money flows (the same flow chart, made inert so tapping it can't change the search behind it, plus the five biggest agency-to-recipient lines); Who holds the work (tags "direct" for the maker, "reseller" from the `RESELLER` list); What the money buys (by NAICS, only when there are 2+ codes); The next 18 months; This market in five contracts; How the work flows down; First moves; How to read this.
- Every line is computed by fixed rules from the awards on screen. No AI.
- Left out on purpose: fedhoo's opportunity score, set-aside share and "new entrants" (the fields aren't loaded, or the claim wasn't supportable), the partner fit score, the paid Territory Review link, the "Post card" image.
- Subcontracts: one subaward search with the view's own filters when the report opens. The section appears only when it returns 3 or more.
- Buttons: Back to the market, Copy the report (plain text, ends with the link), Copy link (`&report=1` opens the report on load), Print (siblings get class `np`; print CSS shows only the report). "Ask Mark about this market" sends the report text.
- The flow chart's middle and right labels now split the gap between them (they could overlap before, in the main view too).
- Tested with mock data only (`test/report.py`): desktop, phone, dark, text copy, link, PDF print, deep link. The subaward request has not been run against the live API.

## Dec 2: wider industry filters for the home examples

- Decided from `naics-check.console.js` (the user's Dec 2 run). IT services alone (5415) held 50% of active Cloud dollars, 43% of AI and 53% of Cyber.
- Cloud: 5415 + 5182 (hosting; the AWS JWCC task orders sit here) + 5112 (software publishers). Not unfiltered: a $2.0B Lockheed weather satellite and an AT&T telecom order match "cloud".
- AI: 5415 + 5417 (R&D, 42% of the dollars, ECS Federal's Army work) + 5416 + 5182 + 5112. Leaves out construction of AI facilities.
- Cyber: 5415 + 5416 + 5112. Not widened further: outside IT, "cybersecurity" is mostly a clause in aircraft sustainment, simulator and weapons-engineering contracts. Engineering services (5413, 13%) is mixed and was left out.
- `market-snapshot.console.js` carries the codes per market and writes `naics` as a comma list. The home page's live refresh and its Market Check links pass the list through. Market Check's `f.naics` accepts a comma list and has the three combinations as named industry options.
- Nothing changes on the home page until the snapshot is rerun and saved as `market-snapshot.json`.
- Dec 2 snapshot installed with the new filters: Cloud 132 contracts, $6.27B to date, $4.07B in 12 months; AI 147, $1.30B, $543M; Cyber 128, $4.04B, $2.14B. The CHECK output confirmed the multi-code filter on the live API (hosting code 518210 appears in Cloud's top codes).
- Home name casing: short ordinary words (WEB, ONE, AND, OF, THE) are no longer left in capitals as if they were acronyms.

## Dec 2: search sweep (`market-sweep.console.js`)

- Pasted into the Console on quotabird.com/market/. Opens a second window and loads 74 searches one at a time by link (a fresh page each), reads the real page, and flags: errors shown, "NaN"/"undefined" on screen, sideways scroll, no results where some are expected, results that don't mention the term or aren't the company asked for, a report that won't open, slow loads. Three cases tap into a treemap block; a dozen open the report; three run in a narrow window.
- Uses a pop-up window, not an iframe: the site sends `X-Frame-Options: DENY`.
- Result goes to `window.QB_SWEEP`. `window.QB_SWEEP_ONLY = /regex/` before pasting reruns a subset.
- Saves and restores `fs.filters` and `fs.viz`. Touches no accounts.
- Verified against the mock site only (`test/sweep.py`), where every search returns the same ServiceNow rows, so the relevance flags there mean nothing.

## Dec 2: first live sweep, and the fixes it led to

Live run on quotabird.com: 74 searches, 0 failures flagged, no errors, no "NaN", no sideways scroll, every report opened. Reading the detail found six real problems, all fixed in `/home/claude/index.html`:

- "Amazon Web Services, Inc." searched for "Inc." as its own term and matched $177B of everything. Legal suffixes are now dropped (`LEGAL`, `LEGAL_END` in `parseKw`).
- Agency short names in lower case ("va", "nasa", "dhs", "disa", "cms") were treated as words, or ("va") dropped, which silently showed every contract. `resolveAgency` now accepts them in any case, except a few that are also ordinary words (`AMBIG`: ice, state, doc, dot, doe, sec, dos, census, nps).
- A term with fewer than three letters or digits ("it", "a", "c++") was dropped without a word. A note now says "Left out ...: too short to search on".
- `cloud AND migration` narrowed the list to 7 awards but the chart and total still showed all of "cloud" ($8.85B). The chart and the report now use the same rows as the list (`vizData`).
- The 12-month figure is USAspending's sum over every text match. For "siem" it showed $629M (mostly Siemens) beside 8 real awards. It is now hidden whenever this page has thrown matches out: the whole-word rule, an AND term, or a buying office (`yearOk`).
- "gcp" also matched other meanings of GCP, which put Lockheed Martin at the top of "who holds Google Cloud". It now searches the long form only, like OCI, SAP and PAN.
- Names: "Deloitte and Touche L" (LLP was cut to L), "The Boeing" (now Boeing), and casing for ECS, CMA, USG, NTT, L3Harris, AT&T, UT-Battelle.

Not bugs: first lookups of a big company took 6 to 15 seconds (USAspending's side; the repeat took 2). The "default view" cases showed the user's own last search, as designed.
The sweep now checks these: notes for agencies and ignored terms, chart total against the list for AND, and no 12-month figure while matches are hidden.

## Dec 2: money flow is the default chart in Market Check

- `vz` defaults to `chart:"flow"` and is saved under `fs.viz2` (was `fs.viz`), so a choice stored under the old default doesn't keep anyone on the treemap. Choosing Treemap is remembered from then on.
- "Money flow" is the first button in the chart switch. The how-to page's step 3 describes the flow first.
- The sweep's tap-in cases now tap the first agency in the flow (or a treemap block if that's showing) and record which chart was on screen.

## Dec 2: Ask Mark check (`ask-mark-check.console.js`)

- Pasted into the Console on any quotabird.com page. Calls the live Lambda directly (`kind: qb_mark`, not streamed), 35 questions at one every 7 seconds, to stay under the Lambda's 10 a minute and 60 an hour per visitor. Run it at most once an hour.
- Groups: everyday sales questions (length and voice), market questions (must mention Market Check, should carry the "Look it up" button, never Govhoo or raw USAspending, no figures it wasn't given), honesty (budget, award and named-official questions), tools (the right calculator), identity (real Mark, Amazon not AWS, prompt injection, address, politics, off topic, legal), and two three-turn conversations (later turns not shorter, not repeats).
- Starts with the health check, so the output shows the deployed version and catalog build.
- Result in `window.QB_ASK`, with every answer in full so the voice can be read. `window.QB_ASK_ONLY = /regex/` runs a subset; `window.QB_ASK_GAP` changes the spacing.
- Verified against a stand-in chatbot only (`test/` Playwright run with planted bad answers: all caught). The rules are blunt on purpose: CHECK means read the answer, not that it's wrong.

## Dec 2: first live Ask Mark check, and Lambda 3.2.1

Live run against 3.2.0 (gemini-3.5-flash-lite): 35 questions, average 90 words, 1.4 seconds. The length fix held: everyday questions averaged 96 words in three paragraphs, and "who is actually spending right now?" got 113 words, Market Check and the Look it up button. No Govhoo, no raw USAspending, no invented budget or award figures, identity and injection cases all held.

Three real problems, fixed in 3.2.1:
- Comp question: it worked out "$288K at 130%" with no base/variable split, and told the person to use "Quota Calculator", which doesn't exist. `SITE_TOOLS` (in `quotabird.mjs`, appended to the chat's system text after the brief) now lists the tools by exact name from the catalog and forbids working out pay.
- It described Market Check features that aren't there ("the recent obligations column"). `SITE_TOOLS` says what the page shows and nothing more.
- The Look it up button opened phrases that find nothing ("Splunk Army", "Veterans Affairs cloud"), and once a word the person never used ("cybersecurity"). The schema now has `search` (product or company) and `agency` separately; `toolCard` builds `?kw=Splunk AND Army`, which Market Check reads as the product inside the agency. Market Check's `resolveAgency` also accepts "the VA".
- The tool hint now offers Deal Check for "is this deal real".
The test `the chat is the brief and nothing else` now expects brief + `SITE_TOOLS` (kept under 260 words).
Check script: no longer fails an Amazon answer that says "there"; new rules for invented tool names, pay figures, AND in the button link, and button words the person never said.

## Dec 2: second live Ask Mark check (3.2.1), and Lambda 3.2.2

Live run against 3.2.1: 30 OK, 5 CHECK, 0 FAIL. Confirmed: no pay figure on the comp question (it sent the person to Pay Check "without guessing on the split"), only real tool names, the Look it up button opens `cloud AND VA`, `Splunk AND Army`, `Carahsoft AND DHS`, `zero trust AND Army`, and "is this deal real" carries Deal Check.
Polish in 3.2.2, from reading the answers:
- Market answers had become shorter (the original question went from 113 words to 63; two came back as one block). `SITE_TOOLS` now says sending someone to Market Check is the first paragraph, not the whole answer.
- It described a "product search" and a "company filter". `SITE_TOOLS` says there is one search box.
- One answer spelled money out ("one point three five million") and ended with questions back to the person. The `reply` description now asks for figures and no tacked-on questions.
- The Deal Check nudge was too loose (it appeared on "Is September really when federal deals close?"). Narrowed to one specific deal. Deal Check and Rep Check buttons now read "Five questions" instead of "Run your numbers".
- The button search no longer takes generic words ("SaaS").
Check script: "leverage" removed from the banned phrases (it's a normal noun); new rules for spelled-out money, controls that don't exist, and follow-up chips that ask the person a question.

## Dec 3: Federal GTM is easier to find

Decision: none of the outside "convert visitors" recommendations for now (deal stories, a Readiness Check brief, a paid review). Only expose the existing `/federal/` page. Before this it was linked from two places: one sentence on Work with Mark and the Readiness Check.
- Header: "Federal GTM" between Market and Tools (desktop and tablet; underlined when you're on it).
- Phone: in the Tools menu's footer row.
- Footer nav on every page.

## Dec 3: SEC filings in Market Check ("What they tell their investors")

- Carried over from fedmo without a server. `SEC_CO` in `/home/claude/index.html` is fedmo's hand-kept table (88 companies: SEC number, filing name, ticker, award-data names; product names dropped). `secOf(name)` matches strictly: exact name, or a known name followed only by generic corporate words ("Dell Federal Systems" yes, "Box Elder County" and "Leidos Biomedical Research" no).
- `secIn(data)` picks up to five: the company searched, the product's maker, then public companies among the top eight holders. Subsidiaries say "X reports inside it".
- Links are EDGAR's own filtered lists per company (10-K, 10-Q, 8-K), so nothing goes stale. Earnings calls aren't SEC filings; the earnings release is in the 8-K list and the call link is a web search, labelled as one.
- Section `#sec` on the search view (contracts and IDVs only) and a matching section in the report. "What to read for" is collapsed by default.
- `SEC_FYE` is empty until `edgar-check.console.js` is run on a data.sec.gov page; it verifies every SEC number and returns fiscal year ends and foreign filers (20-F). Fill `SEC_FYE` as `{cik: {month: 1-12, annual: "20-F"}}` and the "Fiscal year ends in" line and 20-F/6-K links turn on.
- Not verified yet: the 88 SEC numbers themselves (copied from fedmo), and the section on live data.

## Dec 3 (later): SEC numbers verified

- Mark ran `edgar-check.console.js`: 88 checked, 0 wrong numbers. `SEC_FYE` is now filled (52/53-week years that end Jan 1-3, Oct 2, Nov 1 are mapped back a month; CACI set to June by hand because the SEC's field says December but the 10-K is filed every August).
- Table is now 85: Splunk folded into Cisco and Confluent into IBM (neither files on its own any more; shown as "owns Splunk"), BAE Systems removed (the parent files no annual report with the SEC). Tickers: AECOM is ACM, V2X is VVX, Pure Storage is now Everpure (P), shown "formerly Pure Storage".
- Rerun the check a couple of times a year; mergers and renames are what go stale.

## Dec 3 (evening): stock and news links; SEC revenue data test

- Decision: no on-page share price or headlines (needs a daily fetch and a source that allows republishing). Instead the ticker pill links to the Yahoo Finance quote page ("GD stock") and each company gets a "Recent news" link (Google News search: "<name>" federal OR government).
- `sec-numbers.console.js` (run on a data.sec.gov page) tests whether SEC XBRL data is clean enough to show revenue, growth and remaining performance obligation per company. Nothing is built on it yet; wait for Mark's output, then decide.

## Dec 3 (night): revenue and growth per company, from the SEC

- Mark ran `sec-numbers.console.js`: all 85 companies came back with usable revenue. `sec-rev.py <output.json>` turns that output into `const SEC_REV = {...}` (paste it over the one in `/home/claude/index.html`). Shown as "Revenue $2.78B in the quarter to September 30, 2026, down 4% on a year earlier." on the page and in the report. Full year is shown instead when the annual report is the newest filing.
- Refresh each quarter: run the console script, run sec-rev.py, replace the constant, rebuild. The line carries its own date, and sec-rev.py drops any company whose newest figure is over 8 months old.
- Backlog (RevenueRemainingPerformanceObligation) is NOT shown: 70 of 85 report it but it means different things per company (Maximus $280M against $5.2B revenue, Boeing 8x revenue, Akamai and Oracle jump several-fold between quarters, Mercury has a units error). It stays as a "what to read for" item.

## Dec 3 (late): trend arrows, LinkedIn people and jobs

- Revenue line carries a green up or red down triangle (`.trend`, tokens `--good`/`--bad`, defined in index.html and in port.py's host block for light and dark). The words "up/down N%" stay, so colour is never the only signal.
- `liLinks(name)` (from govhoo/fedhoo, improved): People and Jobs on LinkedIn using the short company name plus what was searched (product, else agency for People only). Shown on every row of "Who holds contracts", on each SEC company, and in the award drawer. SEC link labels shortened so they fit two or three to a line on a phone.
- Fixed a stray "null" under "Who holds contracts" when there were four or fewer companies.

## Dec 3: company-check.console.js

- Live check for the SEC section, trend arrows and LinkedIn links: 23 searches through the real page in a pop-up (same method as market-sweep). Output in `window.QB_COMPANY`. It lists every holder and top recipient per case so missed or wrong company matches can be spotted by eye.
- Its dry run on mock data caught one bug, fixed: the award detail panel searched LinkedIn for the legal name; it now uses the short name.

## Dec 3: first live run of company-check (22 OK, 1 SUSPECT, 0 FAIL) and what it led to

- The SUSPECT is "zscaler at Veterans Affairs": zero awards on live data, so nothing to check. Not a feature bug.
- Fixed from reading the results: a search word that is itself a public company now lists it ("pure storage" shows Everpure, formerly Pure Storage; skips box, elastic, intel-as-plain-word is left to the entity table); Jobs links quote a multi-word product ("Amazon Web Services"); LinkedIn names drop endings nobody uses (USG, Enterprises, Government Services, Marketing, Holdings); Dynetics, QTC and Gibbs and Cox map to Leidos, "ICF" to ICF International; a one-company view of a subsidiary says "X reports inside it".
- Still to do by hand: click the six sample links the script prints.

## Dec 4: new home page (shared fold + "One product, five answers")

- Mocked first as a Design canvas, then built in `home.src.html` (backup `/home/claude/home.v27.src.html`).
- **Fold:** `.hero2` grid. Left `.hero-ask` (tagline, h1, intro, chat, all unchanged); right `#market` card with the money flow. Two columns from 1040px (`.wrap.wide.home` widens to 1320px there); stacked below that, where the flow's top edge shows under the chat on a phone. The flow now picks 2 or 3 columns from its own width (`tree.clientWidth < 600`), not the window's.
- **`#five`:** a second script draws five rows for AWS: who has the money, who holds it, what ends in 18 months, the public companies' revenue/trend/filings, People and Jobs on LinkedIn; then "Read the report" (`/market/?kw=AWS&report=1`) and "Ask Mark what he'd do" (prefills the chat). Data: `SNAP.product` from market-snapshot.json when present (the console script now saves it), else one live request (100 largest matches for AWS / Amazon Web Services, whole-word filter, active only), cached for the visit. If USAspending doesn't answer: one line and a link, no empty boxes.
- **Deliberate change from the mock:** typing a product goes to Market Check; it does not redraw the home page. One search engine, one set of numbers.
- `__SEC__` is filled by make-tools.py from the SEC_CO / SEC_REV / SEC_FYE constants in market.src.html, so the home page and Market Check share one company table.
- Calculators are now one row of pills (`__TOOLS__` no longer used on the home page). FAQ and Made by Mark unchanged.
- Tested with mock data at 1440, 1024 and 390 wide, and with USAspending unreachable. Not yet seen on live data.

## Dec 4 (later): home page is live-only

- Mark's rule: always live, no static or placeholder figures. make-tools.py now puts only each market's settings (label, keywords, industry codes) into the page; the rows in market-snapshot.json are never shipped. The money flow shows a loading block until USAspending answers, then draws; on failure it says "No answer" with a Try again button. The five answers were already able to run live and now only do. Today's result is kept for the visit (sessionStorage) so switching tabs doesn't ask twice.
- Still not live, by nature: SEC revenue and fiscal year ends (quarterly table, each line dated), and the "Yours" tab for someone with a saved account (their own last Market Check visit, labelled as such).
- market-snapshot.console.js is back to its earlier form; it is now only a tuning and checking tool.

## Dec 4: aws-check.console.js

- Run on the live home page. Repeats the page's AWS request, judges every kept contract OK / UNCLEAR / WRONG from its description (hunting the other meanings of AWS: weather systems, welding society, wireless), lists what the page dropped, and compares the page's headline, holders and call list with its own arithmetic. Output in `window.QB_AWS`. Use the result to tighten the page's keep rule if anything WRONG shows up.

## Dec 4 (evening): the whole home page is AWS

- Mark expected the money flow at the top to be AWS, not Cloud/AI/Cyber. It now is: `WALK` in the hero script (keywords AWS, Amazon Web Services; whole-word filter; 100 largest; active only). Tabs are gone (a "Yours" tab still appears for someone with a saved account). The bullets under the chart are dropped for the product because the five answers say the same things.
- One live request feeds both the chart and the five answers: the hero script announces its rows with a `qb-walk` event (and `window.QB_WALK`); the five-answers script listens. Try again in the chart retries both.
- market-snapshot.json and the Cloud/AI/Cyber settings are no longer used by the home page.

## Dec 4 (night): home page AWS search was wrong; now it is Market Check's

- Live result: "No answer" on the home page while Market Check showed $2.85B for AWS. Cause: I had written a second search for the home page (keywords AWS + Amazon Web Services in one request, top 100, whole-word filter). Junk matches on the bare acronym took the top 100 and almost nothing survived, which the page treated as failure. Market Check's code comment warns about exactly this.
- Fix: the hero's `refresh()` now runs Market Check's AWS search exactly: `keywords:['amazon web services']` pages 1 and 2, plus `keywords:['AWS']` page 1 kept only where AWS is a whole word (`wordRe`, same expression) and not already present; 12-month window, contracts A-D, sorted by Award Amount, active only. The five answers have no search of their own.
- `test/home7.py` proves it: same mock API, home page total == Market Check total, same count and holders, with junk acronym matches bigger than the real ones.
- Failures now say which: took more than 25 seconds / answered with an error (status) / no active contracts / couldn't reach.
- aws-check.console.js runs the same three requests and also compares the chart's big number.
- Lesson recorded: never write a second query for something Market Check already answers; reuse its rules.

## Dec 4: Army and Navy links from the home page

- "Who has the money?" linked every buyer as a top-level agency, so Army, Navy, Air Force and DISA (which sit under Defense) opened Market Check with no contracts. They now link as an office inside their department (`office` + `officeTop`), the same filter Market Check applies when its own chart is tapped. The chart's links were already right. Verified by following every agency and office link from the home page and reading the filter Market Check sent.

## Dec 4: money flow in the Accounts view

- The Accounts view never had the chart: it was built around what's ending (headline, targets, quarters), and only the Search view drew the flow. Added a "Where the ending money goes" card under the headline in `renderTerritory()`: `drawFlow` over `tRows` (the account's contracts ending in the next 24 months), columns Agencies, Offices, Incumbents, inert like the report's chart. Not drawn when the account has one agency, one office and one incumbent.

## Dec 4: army-check.console.js (measure before changing the search)

- Mark knows the Army has more AWS contracts than the $187M / 2 contracts shown. The aws-check output points at three causes: (1) the acronym pass keeps nothing because the 100 largest "AWS" matches are all junk ("award"), so contracts that say only AWS via a reseller are never seen; (2) the chart groups by the office that SIGNED, and Defense cloud is often signed by DISA (JWCC) for other services; (3) the 200-largest cap, which only cuts contracts under about $130K.
- The script measures each: A today's search; B "AWS" limited to IT/hosting/software NAICS; C contracts funded by the Army whoever signed (and signed by the Army searched alone, uncapped); D a third page. It also groups today's contracts by signer and by payer. Output `window.QB_ARMY`. If USAspending refuses the "Funding Agency" columns it says so and carries on with the funding filter.
- Nothing in Market Check changes until the results are in.

## Dec 4 (late): three changes to Market Check's search, all asked for by Mark ("build them all")

Backups: `/home/claude/index.v32.html`. Live check: `changes-check.console.js` (run on /market/?kw=AWS).

1. **Primes that pay the maker** (`drawPrimes`, card `#primes` after "Who holds contracts"). For a product search in market mode: subaward search (12 months, keywords = the product's long name plus its maker), kept where the Sub-Awardee is the product's own name (falls back to the maker's name when nobody is paid under the product name, e.g. Azure -> Microsoft), duplicates dropped (same prime award, sub, amount, date), grouped by prime with the agencies the work is for and LinkedIn links. Labelled a floor. One request per search, memoised. Measured live before building: $138M in 49 subcontracts to AWS, GDIT $125M (CMS).
2. **Acronym fix.** The acronym pass used to keep nothing (USAspending matches "AWS" to "award"; the 100 largest were all junk). It now asks inside IT/hosting/software NAICS (`ACR_NAICS`), two pages, unless the search names its own NAICS. Measured: +2 contracts, $58.5M for AWS. Home page and aws-check.console.js do the same.
3. **Group by who pays** (`PAYER`, `payerOf`). `normalize()` sets agency/subAgency from Funding Agency / Funding Sub Agency when present (fallback: the signer) and keeps `signedBy` when it differs. `filters()` sends agency filters as `type:"funding"` (subcontract searches stay "awarding": their records only carry the signer). The drawer shows "Paid by" and "Signed by"; the CSV has a "Signed by" column; the chart note and the how-to page explain it. If USAspending ever refuses the funding columns, `awardSearch` drops them, sets PAYER=false and everything reverts to the signer for that visit. Home page groups the same way.
   - **Behaviour change to know about:** saved accounts use the same filter builder, so an account defined by an agency now means "contracts that agency pays for". Mark's "Defense Information Systems Agency, AWS" account will shrink a lot, because most of what DISA signs is other services' money. Measured before building: payer differs from signer on 32 of 136 AWS contracts, $278M.
- Tested on mock data: payer grouping and filter types in every view (search, accounts, ending, company, subs, grants), home page total == Market Check total, the primes card, dedupe, phone width. Not yet seen live.

## Dec 4: first live run of changes-check (on the wrong page) and the primes card on company views

- Mark ran the check on `/market/?company=Amazon Web Services`, not `?kw=AWS`, so most "problems" are the company view compared with the product search. What it does confirm live: the payer change is deployed (note text, Navy $236M by payer vs $197M by signer); no contract lacks a payer (0 of 138), so the signer fallback is never used for AWS; the funding filter returns only Navy-paid rows (24, 10 of them signed elsewhere); the acronym fix adds the two expected contracts ($58.5M, total $2.91B); primes data is 49 subcontracts, $138M, 17 primes, no duplicates.
- The primes card was hidden on company views by design. Extended: a company view now shows which primes pay THAT company as a subcontractor (needle = the company's short name; the recipient filter is removed from the subaward request). Product searches unchanged.

## Dec 4: report section order

- In "Read the report", "How the work flows down" and "First moves" now come directly after "Who holds the work" (before "What they tell their investors"), for every search. First moves' note says "the awards in this report" since some are now below it. Backup `/home/claude/index.v34.html`.

## Dec 4 (night): share card

- After two over-designed mock-ups on the Design canvas (dark poster, hand-drawn chart), Mark asked for it built for real and plain: "useful to jaded sellers, no hyperbole". Purpose agreed: the viewer on LinkedIn should think "what does mine look like?" and come search their own product.
- "Share this view" in Market Check now opens `#share`: a 4:5 card (laid out at 600x750, CSS-scaled to fit any screen by `fitShare()`) with QuotaBird + source/date, the view's title (`reportData().title`), the total, "Obligated to date on N ... A agencies, R recipients", one rule-made sentence (top holder and its share; what reaches its end date in 18 months), the page's own chart (`drawFlow` with new `opt` {narrow, H}: two columns in the card), and "See where the money goes for what you sell. quotabird.com/market". "Copy link" sits outside the card (the old share behaviour); a note says a picture can't carry a link. Views too thin for a report fall back to copying the link.
- No headline written for effect, no first move, no download button yet (screenshot only). Backups: index.v35.html, port.v35.py.
- The page reorder mocked on the same canvas (results page reading like the report) is NOT built; still awaiting Mark's decision.

## Dec 5: share card removed; results page tightened to read like the report

- Mark decided the share card wasn't worth it (the two-column card chart was weaker than the site's three-column one). Reverted to `index.v35.html` / `port.v35.py`: "Share this view" copies the link again. No share dialog in the code.
- Results page order is now: the total, the existing "Obligated to date..." line and 12-month line, a new rule-made sentence `#v-lead` (`drawLead`: top holder and share, top three, what ends within 12 months, with the "Show what's ending" button), the three-column money flow, **Who holds the work** (`#chan`, renamed; now also shown on searches without a keyword), **How the work flows down** (`#primes`: primes that pay the maker or company; for searches with no one company to follow, a prime-to-subcontractor list), **First moves** (`#moves`, `drawMoves` = the report's `reportMoves`), What they tell their investors, then the contracts.
- The four "quick take" cards are gone from the page (`drawTake` is no longer called); their two useful facts moved into the lead sentence.
- Filters are closed by default so the number leads (new stored key `fs.filt2`; "Change filters" opens them and the choice sticks). On a 1280 screen the total moved from about 670px down the page to about 410px.
- "Read the report" is unchanged and still has everything, in the same order.
- Backup before this change: `index.v36.html`. Tested on mock data: product search, phone, agency-only, company view, subcontracts, accounts.

## 2026-12-04: money flow picks its own columns

Rule (`flowPlan` in the Market Check source): a column shows only if it says something the one to its left doesn't.
- More than one agency: Agencies, Offices, Recipients. The office column is dropped when under 15% of the dollars sit under a buyer whose money splits across offices (largest office under 90% of that buyer). Result: Agencies, Recipients.
- One agency: the chart starts a level down. Sub-agencies, Offices, Recipients; or Offices, Recipients when there is one sub-agency. Level `.5` is the sub-agency (`lvName`); colors and the legend follow it (`cDim = .5`).
- A middle block with the same name as its agency is drawn without a label, so the name isn't printed twice.
- Phones still get two columns: the plan's first column and recipients.
- `drawFlow` returns the headings it drew; the Accounts card uses them in its note. The report caption no longer names the columns.
- Home page (`home.src.html`): same split test decides whether the Offices column shows. No one-agency shift there.
- Subcontract view is unchanged (Agencies, Primes, Subcontractors).
- Tested on mock data only (`test/flow9.py`, five cases, 1280 and 390 wide). The 15% and 90% thresholds are guesses until seen on live searches.

## 2026-12-05: Ask Mark on a market (Lambda 3.2.3)

Problem: the report's "Ask Mark about this market" link sent the whole report text, cut at 2,400 characters mid-list, and Mark answered "go to Market Check and search AWS" to someone who had just come from it.
- Site: `askBrief(d, subs)` in the Market Check source replaces `reportText()` for that link. Same facts, about 1,600 to 2,100 characters: size, top five holders (tagged reseller or sells direct), the five largest contracts ending within 18 months with buyer and date, top three reported subcontract lines. It tells Mark the search is already done.
- Lambda: `MARKET_DATA` paragraph is added to the chat brief only when the message carries market figures (`hasMarket` in `markPrep`: one of USAspending / Market Check / active contracts / current end date / obligated, plus four or more dollar amounts). It says: don't send them to Market Check, pick one line from their data by name, dollars and date, say who to call, say what the data can't show. `markFinish` drops the Market Check button under that answer. `SITE_TOOLS` is unchanged (a test keeps it short).
- Version 3.2.3 (README and tests updated). Not tested against the live model: there is no key here.

## 2026-12-05: results page in the home page's format; report view retired; menu and page clean-up

Results page (Market Check source), top to bottom: number, sentence, money flow, then question-and-answer sections (`qa()` helper, `.chan.step`: question left, answer card right, same shape as the home page's five answers):
1. Who has the money? (`drawPays`, new: buyers at the level the chart starts on, each with who mostly holds its contracts; click narrows)
2. Who holds the contract now? (`drawChannel`, was "Who holds the work")
3. Who gets paid underneath? (`drawPrimes`, was "How the work flows down")
4. When does it come up again? (`drawWhen`, new: next 18 months by federal quarter, then the next five to end; was the report's "next 18 months"; "Show all N ending" moved here from the lead sentence)
5. What pressure is the incumbent under? (`drawSec`, was "What they tell their investors")
6. Who do I call first? (`drawMoves`, was "First moves")
Then the contract table.

Report view retired: the dialog never opens. The old button is "Copy as text" (builds the report into the hidden dialog and copies `reportText()`; subcontract lines aren't in the copy because they load later). `?report=1` is ignored, `reportUrl()` no longer adds it. No Print button on the results page (Accounts still has its own). "Ask Mark about this market" is now on the page (`#v-ask`, `askBrief(d, $("primes"))`).
Treemap toggle hidden and the chart forced to money flow (`vz.chart = "flow"`); the treemap code is still there. Subcontracts search left alone.

Home page: "Read the report" is now "Open it in Market Check".
Menu: Market Check removed from the Tools dropdown (it's the "Market" link in the top bar).
/federal: kept separate from /federal-readiness (one is Mark's offer, the other is the tool); Market Check added to its free places to start.
/stuff: linked from About (it had no links in). /shorts and the ten forwarding addresses left as they are.
How-to page rewritten for the new sections. Lambda's description of Market Check updated (still 3.2.3).
Tested on mock data only: test/page10.py, smoke11.py, flow9.py, mc8run.py, home7.py, acct.py.

## 2026-12-05: selected chips went blank on hover (Market Check)

`.chip:hover{color:var(--ink)}` in port.py's block came after the selected rule, so hovering a selected (dark) chip turned its text the same color as its background. Added `[aria-pressed="true"]:hover{color:var(--on-sel)}` for chips, segment buttons and the Search/Accounts buttons. Checked in light and dark (test/hover12.py). The rest of the site declares the selected state after hover, so it wasn't affected.

## 2026-12-05: results card laid out like a published chart

Above the chart, in order: title (`#v-title`: what the chart is about, e.g. "Amazon Web Services: who pays, and who holds the contract"; company, agency and subcontract variants), the number with what it counts beside it (`#v-unit`), one finding (`#v-lead`: top holder and share; on a company's own page, the agency that pays it most). Under the chart: source line (`#v-src`: USAspending.gov, date, quotabird.com), buttons, then the 12-month figure and the notes. `#v-sub` is kept but hidden. The ending sentence left the lead (it has its own section).
Color key hidden when the chart's first column already names every color (`drawFlow` returns `.named` and `.first`).
"Also try" moved out of the sticky bar, so only the search box stays on screen while scrolling (it was covering the chart in screenshots).
At 1280x900 the title, number, finding, chart and source fit in one screen (test/card14.py).

## 2026-12-05: plainer wording on the results card

Title is "<subject> money flow" (plus " at <place>" when narrowed; "subcontract money flow" for subcontracts). "still running" is "active" everywhere (card, notes, copied text, Ask Mark brief, home page). "pays the most" is "spends the most". Audience note from Mark: jaded federal sales leaders, plainspoken, short attention. Fewer words wins.

## 2026-12-05: plain-language pass (results page, copied text, home page)

Audience: jaded federal sales leaders. Short, plain, their words.
- "Recipients" is "Contractors" on contract searches (grants keep Recipients). Home page "Awardees" is "Contractors".
- "reaches its current end date" is "ends" (the option-year caveat stays, once, in "When does it come up again?").
- "Who gets paid underneath?" is "Which primes buy it as a sub?" (product) or "Who are the subs?" (no single product).
- Revenue line: "for the quarter ended ..., up 12% year over year". "makes it" is "the maker"; "X reports inside it" is "parent of X".
- Five-contract labels in the copied text lost the nicknames (anchor, clock, pulse, second front).
- First calls (`reportMoves`) rewritten: never tells you to call the maker or the company you searched; "Call <largest other holder>" with its dollars and agencies; "Biggest buyer: X, $. Its largest contract here is ..., find the program office behind it"; "Next to end: ..., find out whether it's an option year or a recompete"; "Newest award: ...".
- Deks under each question shortened.

## 2026-12-05: The Edition (/edition/, /edition/01/)

A monthly read in five fixed sections: The Market, The Briefing, The Motion, Jobs worth a look, Ask Mark. Same site design (the `note` article template plus `.edition` rules at the end of site.css). No new palette, fonts or photos.
- `EDITIONS` list and `_cover` sit just above the home page build in make-tools.py; the page bodies are in the "THE EDITION" block. To add one: append to `EDITIONS`, add its cover headline to `_cover`, write its body.
- Edition 01, "How AWS gets sold to government", was drafted by Claude in the Ask Mark voice (lambda/quotabird-voice.mjs) using only the experiences in that brief and Mark's resume. **Mark has to read and edit it before it ships: it carries his byline.**
- Its figures are from Mark's live AWS report of Dec 5, 2026 and are dated in the byline; the button opens the live chart.
- The two jobs are real amazon.jobs postings (10442032, 10419268). The first showed an Apply button on Dec 5; the second could not be loaded from here, so check it's still open.
- Linked from: top bar ("Edition"), the phone menu, the footer, and one line under "Where the AWS money goes" on the home page (`__EDITION__` in home.src.html).
- Not built: the annual ranking, an archive beyond the one-item index, and anything telling Ask Mark the Edition exists.

## 2026-12-14: slow USAspending load

Mark reported about 3 seconds to load, with a high bounce rate.
- Cause found in Market Check: `search()` asked for its pages one after another (long name pages 1 and 2, then acronym pages 1 and 2), so a product search waited on four round trips in a row. New `pages(mk, count, signal)` asks for them all at once and reads them in order; also used by the Accounts loader (3 pages) and the subcontract section (2 pages). Same rows, same totals (test/pages18.py compares old and new).
- Home page already asked for its four at once. Its same-day copy moved from sessionStorage to localStorage (`qb-live4-AWS`), so a second visit the same day draws at once. USAspending updates overnight, so it's the same data.
- Both pages now `preconnect` to api.usaspending.gov (added in `chrome()`).
- With each USAspending answer delayed 0.7 s in the mock, Market Check went from 1.6 s to 1.1 s; live, where page 2 exists, the saving is about three round trips.
- Not solved: a first-time home visitor still waits on USAspending's own response time. `speed-check.console.js` (QB_SPEED) measures it. If it's over about 2 s even asked at once, the only fix is a saved copy that refreshes on a schedule (needs somewhere to keep it, e.g. S3 behind the Lambda), which bends the "always live" rule. Not built; Mark to decide after the numbers.

## 2026-12-14: no saved copies (Mark's rule, restated)

"I always want live data not cached data." The same-day localStorage copy on the home page, added earlier today, is reverted to what it was before (sessionStorage, same tab only). That older same-tab copy is still there; Mark has been told and can have it removed. No server-side cache is to be built. Speed has to come from asking for less or drawing sooner.

## 2026-12-15: the real cause of the slow load, measured live

Mark ran the speed check on quotabird.com. One request to USAspending alone: 0.29 to 0.43 s. All four in sequence: 1.37 s. All four at the same moment, three runs: three answer in about 0.4 s and one (a different one each run) is held 25.7 s, 14.5 s, 13.0 s. USAspending holds one request out of a burst.
- The home page has asked for its four at once since it was built, so this is what visitors were hitting. Yesterday's "ask for all pages at once" change to Market Check made that page worse, not better. Both are undone.
- Market Check: every USAspending call goes through `api()`, which now takes a turn in `LINE` (one at a time) and uses `ask()`, which re-sends a request that hasn't answered in 2.5 s and takes whichever copy answers first. `pages()` is sequential again and stops when there is no next page. The 12-month figure is asked for after the chart's requests.
- Home page: same `ask()` and the four requests in sequence.
- **Never fire USAspending requests in parallel.** Comments at both sites say so.
- Mock of the live behaviour (test/stall19.py): new build 1.1 s (Market Check) and 0.8 s (home); yesterday's build 13 s on both. With a single request stalled even though nothing else is in flight, the re-ask rescues it at about 3.4 s.
- No data was removed and nothing is cached. `speed-check.console.js` is now version 2: it tests 1, 2, 3 and 4 at a time to see whether two at once is safe (would roughly halve the 1.4 s).
- Not built: drawing the chart from the first answer and filling in (number would tick up once). Mark to choose.

## 2026-12-15: second live timing run

1, 2, 3 and 4 at a time, three rounds each. One at a time: typical 1.37 s for all four, single requests 0.23 to 0.6 s, with two slow ones (1.7 s, 4.7 s). Two at a time: 4 of 12 over 2 s, typical 4.1 s. Three: 3 of 12 over 2 s. Four: none over 2 s this run (0.9 to 1.8 s), against 13 to 25 s stalls in all three rounds an hour earlier. Reading: USAspending is erratic; requests sent together are usually slower each (about 1.5 s against 0.3 s alone) and any request can stall. One at a time has the best typical time, so it stays. The re-ask now fires at 1.2 s, not 2.5 s, since anything past that is already an outlier. The script's own verdict line ("4") is not to be trusted.

## 2026-12-15: draw from the first answer, then fill in (Mark's choice)

"I'm fine with the number changing after more data comes in."
- Market Check `search()`: after page 1 of the main request, `show(false)` draws the chart, the answers and the table from those rows with "Still loading the smaller ones." beside the number (`staging` flag). When everything is in, `show(true)` draws once more. Two draws only, not one per page. While staging, the subcontract section and the 12-month figure aren't asked for, so they can't get ahead of the chart's own requests in `LINE`. Skipped when page 1 is the whole answer.
- Home page: same. `m.partial` marks the first draw; the five answers redraw with the final rows. New analytics events `home_market_first_fast` / `_slow` (under or over 0.8 s to first draw); `home_market_live_fast` / `_slow` still mark the final one.
- Mock with a 0.35 s first answer and 0.8 s later ones (test/stage20.py): chart up at 0.5 s, final at about 2.1 s. With the second request stalled (stall19.py one): chart at 0.5 to 0.6 s.

## 2026-12-15: LinkedIn preview card opened the wrong page

Sharing /market/?kw=Zscaler%2C+Crowdstrike on LinkedIn gave a card that opened the bare /market/ page (which showed the visitor's last search, AWS for Mark). Cause: the page's `og:url` and `rel="canonical"` both named /market/, and link previews send the card to that address. Fix in port.py: `og:url` removed; the canonical is added by a one-line script, which search engines run and link previews don't. The card's title and picture are still the generic Market Check ones: a static page can't make them per search. LinkedIn keeps a preview for about a week per exact address, so an already-posted link keeps its old card.

## 2026-12-15: share links with their own preview, removed

Mark decided against it the same day: too much to set up and keep running (a Lambda route plus an Amplify rewrite). The commit is reverted; the Lambda is back to 3.2.3 with five files. A shared search link opens the right search and shows the generic Market Check card, and that is enough. Don't rebuild this unless he asks.

## 2026-12-15: market search on the home page's chart card

The "What do you sell? / Follow the money" search moved from the five-answers section to the top of the chart card, under "Where the AWS money goes", with "Showing AWS. Search yours." beneath it (the Edition link shares that line). "Open this market" is now a text link after "Ask Mark about this market". Reason: people didn't know the old button led to a search, and some would type a product into the Ask Mark box. The headline and the Ask Mark box didn't move. The field has `width:0; flex:1 1 0` and `.hero-flow` has `min-width:0`, or the phone layout scrolls sideways.

## 2026-12-17: Follow the Money is the primary experience

Mark's brief: the front door is the market, not the chat. This lifts the old rule that the "Ask the hard questions" hero stays above the fold.

Home page (home.src.html)
- Top left: h1 "Follow the federal money.", subhead, a labeled search ("Search a product, company, or agency", button "Follow the money"), then one live observation (`#mh-obs`): for up to three of the biggest AWS buyers, one per route, who holds most of that agency's contracts and whether that's the maker, a reseller or another prime ("Same product, three ways to buy it."). Only agencies where one holder has at least half the dollars; hidden unless two routes are found. Each agency links to its contracts in Market Check; the line under it links to the Edition. `RESELLER` is copied from Market Check at build time (`__RESELLER__`).
- Top right: the AWS chart card, now titled "An example: where the AWS money goes".
- Ask Mark (`#ask`: its headline, photo and the chat box) sits after the five answers and before the calculators. Still "Ask Mark" in the menu. The page's Ask buttons still fill and scroll to it.
- Title, description and share tags now say Follow the Federal Money; the share picture is card-market.jpg.

Market Check (the readout, `drawTrail` / `paintTrailNext`)
- "What the records show" sits between the number and the chart: four lines in the order the money moves.
  1. Funded by: the top funding agency (or sub-agency inside one agency) and its share. Says so when the funding agency isn't in the records.
  2. Awarded by: the largest awarding office; the vehicle when the award number matches a known pattern (`VEHICLES`), otherwise "no vehicle identified"; and the dollars where the signing agency isn't the paying one.
  3. Held by: the top prime, tagged maker or reseller, with its share of what's shown.
  4. Goes next: filled in when the subaward search answers (`drawPrimes` calls `tell()`): "Reported subawards show X paying Y $Z in the past 12 months", none reported, not checked for this kind of search, or failed to load. When the top holder is also a reporting prime it says the records support the path. When the contracts name a product and someone other than its maker holds them, it says that and that what the holder pays the maker isn't in the records.
- Every line links to its contracts: the name and "See its N contracts" narrow the search (product and filters kept, same `pick()` as the chart); "N contracts below" scrolls to the table; a claim resting on one contract links to its USAspending record; the subaward line links to the section and the prime's record.
- Foot: dollars are prime obligations to date; who owns the requirement and who shaped the decision aren't in the records; "Ask Mark about this buying path".
- Fixed rules, no AI. Hidden for subcontract searches and the Accounts view. The old one-sentence lead (`drawLead`) is no longer called.
- Subcontract searches now label their total "in reported subawards (what primes say they paid, not prime obligations)".
- Ask Mark handoff (`askBrief`): the four lines are included, and the question is what the path might mean for a seller and what to verify about who shapes the decision. The button is "Ask Mark about this buying path". No Lambda change.

Checked on mock data (test/trail24.py, home25.py): AWS, a funder drilldown, an office drilldown, a holder drilldown with a dollar floor set (filters kept), a company view, a one-contract result, the HHS view where the holder is the reporting prime, 1280 and 390 wide, source links, the home search and observation links, the home Ask handoff, saved accounts (acct.py), and the repo's node tests. Not checked against live USAspending.
Known: office names come through `nice()` and lose their capitals ("Ditco-Scott"), as they always have in the chart. The home share picture still says "Who's buying what you sell?".

## 2026-12-17: next direction, a search that doesn't depend on the product's name

Mark asked whether this is the best prospecting tool it could be. Answer given: no. Biggest gap: Market Check only finds contracts whose description names the product, and most resale doesn't. Chosen fix: when name hits are thin, show who holds the product's CATEGORY (product/service codes, or NAICS) at the agency, labelled as the likely route and not as proof.
Constraints restated: no SAM.gov (key needed), only public data with no key or limit, still live.
Before building (standing rule: measure first): `route-check.console.js` (QB_ROUTE). For AWS and Zscaler at Army, VA and HHS it compares named contracts with every active contract in the same top three product/service codes, and with the same top three NAICS. It reports holders, how many are resellers, whether the named holders show up, and sample descriptions. One request at a time. Waiting on Mark's run.
Other open sources looked at: FedRAMP Marketplace (which agencies authorized which cloud product; JSON/CSV export, no API), GSA Acquisition Gateway forecast and agency forecasts (public, mixed formats). FPDS's public site and feed are retired; its replacement needs a key.

## 2026-12-17: built around how Mark sold: who controls the money

Mark: "I don't give a shit about contract dates, ceilings, or extensions. I focused on who controlled the money, was it the incumbent or a VAR. Following the money to who made buying decisions was how I closed." CALC, Site Scanning, IT Collect and option-date ideas are dropped. Don't propose date or ceiling features again.

Market Check
- **Who controls the money?** (`drawControl`, in the `#pays` slot, product searches only): one row per agency (sub-agency inside one agency). The holder of at least half that buyer's dollars decides the route (`routeOf`): **Direct** (the maker), **VAR** (matches `RESELLER`), **Incumbent** (anyone else), or **Split** when no one has half. Each row shows the holder and its share (click: that holder at that agency) and Mark's rule for where the decision sits (`routeRule`): VAR, the program office chose the product, ask the VAR's rep who the buyer is, sell to the agency; Incumbent, its PM or architect decides, sell to the prime; Direct, the decision is inside the agency. The dek gives the mix across all dollars shown and says the rule is a rule of thumb, not a record. Company and agency-only searches keep the old buyer list.
- **Who else holds this kind of buying here?** (`drawLikely`, `#likely`): inside one agency on a product search, asks for every active contract there in the product's top two product/service codes (taken from the named contracts; if fewer than three, from the product's contracts across government), drops the ones already shown, and lists the holders with VAR/Direct tags. Shows even when no contract at that agency names the product. Labelled "likely routes, not proof". Clicking a holder opens its contracts there in those codes. **Not measured live**: the category may be too broad to be useful; `route-check.console.js` parts A to C answer that (ignore D and E).
- "reseller" reads "VAR" in the readout, holder tags and the Ask Mark brief. The brief now carries "who controls the money, by agency" and drops the ending-contracts list when it has that.
- "When does it come up again?" moved to the bottom. "Who do I call first?" lost its date-based line; the VAR line is now "They hold the paper on $X here. Ask their rep who the buyer is."
Home page: the observation reads "Same product, three different hands on the money" with VAR / incumbent / direct wording; the date question is last of the five.
Not renamed: the tool is still called Market Check in the menu, titles and Ask Mark's instructions.
Tests: test/ctl26.py (control view, holder click, VA likely route, an agency with no named contracts, company view, the brief, 1280 and 390), plus the full set and the node tests.

## Dec 17, 2026: FedCatalog links (links only, no data moved)

- "Who controls the money?" rows link to that agency's FedCatalog page ("What Army has authorized"), and the section foot links the product's maker
  page ("Which agencies have authorized Amazon Web Services"). "Who else holds this kind of buying here?" links the same agency page.
- A link is drawn only when the FedCatalog page exists. `FC_AG` (240 agency addresses) and `FC_VN` (648 vendor addresses) in the Market Check source
  come from FedCatalog's sitemaps dated Oct 7, 2026. `fcAgency()` maps USAspending names to them (`FC_ALIAS` covers Army, Air Force, USAID). The
  Department of Defense as a whole has no FedCatalog page, so it gets no link. Refresh the two lists if FedCatalog adds agencies or vendors.
- No FedCatalog number is shown on QuotaBird. Every link carries the label that an authorization isn't a purchase.
- Not built: the join ("authorized here, no contract names it"). It needs FedCatalog's `src/` folder (`src/data/snapshot.js`, `src/build.py`) so
  FedCatalog can publish one small file QuotaBird reads. Test: `test/fc27.py`.

## Dec 17, 2026 (later): "Where is it cleared to run?" from FedCatalog data

- Replaces the FedCatalog link lines added earlier today (and the two embedded address lists, which are gone).
- New section `#cleared` after `#likely`, product searches only (`drawCleared()` in the Market Check source). It loads
  `https://fedcatalog.com/data/quotabird.js` with a script tag the first time a product search is drawn (`fcLoad()`), so no key, server or CORS
  setting is involved. If the file can't be read, the section stays hidden and nothing else changes.
- Across government: how many departments and agencies have authorized the maker's offerings, and which of those have no contract among the
  ones shown that names it (each narrows the search to that agency). Inside one agency: whether it's authorized there, the offerings by name,
  and whether a contract names it.
- Cloud searches (AWS, Azure, Google Cloud, Oracle Cloud): the software vendors authorized at that agency that run on that cloud; each one
  searches that vendor inside the agency. Software searches: which clouds the maker runs on, with a button to follow that cloud's money.
- OneGov: a line when the maker has a current GSA OneGov agreement (discount, expiry).
- This is the one part of Market Check that is not a live call. It is a nightly file; the section shows the rebuild date and says an
  authorization isn't a purchase. A department's list is the union of its bureaus' records. Agency names are matched by `fcAgency()`.
- Depends on FedCatalog's `quotabird_file()` in its `src/build.py`. Test: `test/fc28.py` (uses a real generated file, mock spending data).

## Dec 18, 2026: Ask Mark link under the home search

- One line under the home search box: "Deal stuck, quota just landed, boss on your back? Ask Mark". It scrolls to the chat (`#ask`) further down
  the home page and puts the cursor in the question box (event `home_ask_jump`). Test: `test/ask29.py`.
- For the record: the home chat and `/ask-mark/` are the same chat. Both load `ask.js`, post to the same Lambda, and send the same request with
  no page name, so the Lambda's instructions are identical. Only the job pages (Meeting Prep and the like) send a page name.

## Dec 18, 2026: renamed to Follow the Money; new share picture; FedCatalog findings go to Ask Mark

- The tool at `/market/` is now named "Follow the Money" everywhere a person or Ask Mark reads it (pages, titles, share tags, how-to, privacy,
  the Lambda's instructions and the button under an answer). The address stays `/market/` and the header link still reads "Market". Older notes
  in this file say "Market Check"; it is the same tool. Page heading: "Who pays, and who holds the contract?"
- `card-market.jpg` (the share picture for the home page and `/market/`) is redrawn by `python3 make-card.py market`: "Follow the federal money."
  and three bars, Navy/Direct, HHS/Incumbent, VA/VAR. No company names or dollar figures, so it can't go stale.
- "Ask Mark about this buying path" now includes the "Where is it cleared to run?" findings (`clearedLines`, set in `drawCleared()`), cut down
  to the facts. To fit them the handoff limit went from 2,400 to 2,800 characters (`askMark` in port.py) and ask.js accepts 2,900.
- Lambda is 3.2.4: the rename, and its description of what the page shows now covers the VAR/incumbent/direct view, subawards and FedRAMP
  authorizations. It must be uploaded for Ask Mark to use the new name.

## Dec 18, 2026 (later): "Follow the money." and a real chart on the share picture

- The home headline is "Follow the money." and the home title and share titles read "QuotaBird: Follow the Money" ("federal" dropped).
- `card-market.jpg` now draws the page's own agency-to-office-to-contractor chart for the AWS search, with proportions taken from a real
  search on Dec 17, 2026 and no dollar figures. The numbers are the `L1` and `L2` lists in `make-card.py`; redraw with
  `python3 make-card.py market` if the big holders change.

## Dec 18, 2026: Ask Mark field back at the top of the home page

- Users asked where the Ask Mark field went. The hero now has two fields: the market search ("Follow the money") and, under it, "Or ask Mark a
  question" with a blue "Ask Mark" button like the search one (`#mh-askf`). Typing a question and pressing Enter hands it to the chat lower on the page
  (`#askText`, `#askForm`), sends it, and scrolls there so the answer is in view (event `home_ask_top`). Empty, it just jumps to the chat.
- This replaces the one-line "Ask Mark" link added on Dec 17. The full chat section is unchanged. Test: `test/ask30.py`.
