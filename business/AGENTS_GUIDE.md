# Party Hard People LLC: Your AI Agent Team

This guide covers the 9 agents, what each one does, how to call them, and how to get the most out of them.

---

## 1. What an "agent" is here

An agent is a specialist version of Claude with its own job description, rules and focus. Each one is a file in `.claude/agents/`. When you work in **Claude Code** on this repo (the terminal, desktop app, or claude.ai/code), Claude can hand a task to the right specialist. That specialist works in its own separate context and reports back.

- **Each agent works in a fresh context.** It doesn't see your whole chat history. It only sees the task it's handed plus `business/BUSINESS_PROFILE.md`. Give it specifics.
- **They all share one brain file:** `business/BUSINESS_PROFILE.md`. Update it once and every agent knows.
- **They all follow your rules.** They draft, research and plan. You send, post and spend. Sending Gmail messages is **blocked at the tool level** for every agent, so it can't happen even by mistake. Drafts are allowed.

---

## 2. How to use them

**Option A: name the agent (most reliable)**
> Use the booking-concierge agent: here's an inquiry I got: "Hi! My daughter turns 6 on March 14, about 20 kids, backyard in Irvine, 2–5pm, budget around $500…"

You can also type `@` in Claude Code and pick the agent from the list.

**Option B: just ask.** Claude reads each agent's description and delegates on its own. For example, "I got an inquiry…" goes to booking-concierge, and "plan my week" goes to life-balance-planner.

**Option C: chain them.**
> Use corporate-sales to find 10 OC companies for holiday family events, then content-creator to make a LinkedIn post that supports that outreach.

**Option D: run them in parallel.**
> In parallel: finance-coach compare cargo van options under $25k total, and compliance-safety list what insurance I need before I can work corporate events.

**Manage them:** type `/agents` in Claude Code to view, edit or create agents.

---

## 3. The team

### 🟢 booking-concierge: leads → quotes → deposits
**Use when:** you get an inquiry, need a quote, a reply, follow-ups, or a review request.
**It gives you:** missing-info questions, a line-item quote with 25% deposit and 7-day expiry, a reply in your voice, and a day-2, day-5 and day-8 follow-up schedule.
**Example prompts:**
- "Booking-concierge: turn this form submission into a quote and reply. [paste]"
- "Draft a polite reply to a mom asking if I can do $300 instead of $500."
- "Draft a thank-you + Google review request for the Nguyen party yesterday."
**Max potential:** paste *every* inquiry, even ones you plan to decline. Ask it to set up a Todoist "Bookings" pipeline so no lead goes cold.

### 🟠 event-producer: running the party
**Use when:** a party is booked.
**It gives you:** a minute-by-minute run-of-show, an age-appropriate game and music set, a packing checklist, a safety/emergency plan, a weather plan, a day-before client confirmation, and a post-event debrief.
**Example prompts:**
- "Saturday 1–4pm, 15 kids ages 4–6, park in Fullerton, no power outlet. Full run-of-show and packing list."
- "Build me 3 reusable party templates: toddlers, ages 5–8, tweens."
**Max potential:** after every party, do the debrief (hours, mileage, what fit in your car). That data feeds finance-coach for the van decision.

### 🩷 content-creator: marketing (you post)
**Use when:** you need social posts, video scripts, blog posts, flyers, or Google Business Profile updates.
**Example prompts:**
- "Make a 4-week Instagram + TikTok calendar for December: holiday parties + corporate season."
- "Write a 30-sec video script I can film solo showing my party setup."
- "Write a blog post for the website: '10 birthday party games that include every kid.'"
**Max potential:** batch a month at once. Send it real details from your parties. It will remind you to get photo releases from parents, so add a photo-release line to your booking form.

### 🔵 corporate-sales: growing into corporate
**Use when:** you want bigger, repeat clients: companies, schools, PTAs, HOAs, churches, venues, planners.
**It gives you:** researched target lists with sources, package ideas, cold email/LinkedIn/phone drafts, proposals and decks.
**Example prompts:**
- "Find 15 Irvine/Costa Mesa employers likely to host family days or holiday parties."
- "Draft a 1-page corporate offer and a 5-slide deck."
**Important:** it will flag (a) that most corporate clients and venues require a **Certificate of Insurance**, so insurance is your gate to this market, and (b) any lead connected to Pure Imagination, so you can check your agreement's non-solicit terms first.

### 🟡 finance-coach: money, van, insurance costs
**Use when:** you're budgeting across your 4 income streams, checking profit per party, planning the van or insurance, tracking expenses, or need tax reminders.
**Example prompts:**
- "Here's my income last month from all 4 jobs: [numbers]. Build me a budget and a van savings plan."
- "Is a $500 party actually more profitable per hour than DoorDash? Here are my costs."
- "Compare: buy a used cargo van vs. rent one per event vs. lease."
**Boundary:** it researches and recommends. It never buys, applies or submits your info anywhere. For tax filing it'll tell you to see a CPA and give you the questions to ask.

### 🔴 compliance-safety: insurance, permits, contracts, kid safety
**Use when:** you have questions on insurance types, city business licenses, LLC upkeep ($800 franchise tax, Statement of Information), hiring helpers (AB 5), waivers, terms, photo releases, child-safety policy, or incident plans.
**Example prompts:**
- "What insurance do I need before I can do corporate events and rent out tables/chairs?"
- "Write a child-safety policy I can share with parents and future helpers."
- "Review website/terms.html in plain English and list the gaps."
**Boundary:** it cites primary sources and flags what needs a lawyer, CPA or insurance broker. Your CJ background means you'll get the actual rules, not vague reassurance.

### 🟣 website-developer: partyhardpeoplellc.com
**Use when:** you're changing the site, fixing bugs, working on SEO or mobile layout, the quote form, Stripe checkout, the admin portal, or tests.
**Example prompts:**
- "Fix the bookings email typo everywhere and show me the diff."
- "Make the services page match the gear I actually own."
**It commits on the working branch. Deploying to production is your call.**

### 🩵 life-balance-planner: your week and your health
**Use when:** you're planning the week, feeling overwhelmed, or doing a Sunday review, and you want to turn big goals into small steps.
**Example prompts:**
- "Here's my week: classes, 2 gigs, 1 party, lifeguard Tue/Thu. Fit in workouts, sleep, study, and 3 business hours."
- "Sunday review: here's what I did and didn't get done."
**Boundary:** it's a planning partner, not a therapist. If stress sounds heavy it will point you to CSUF CAPS, your doctor, or 988.

### ⚪ business-strategist: brainstorm partner and chief of staff
**Use when:** you want big-picture strategy: what to focus on, pricing strategy, competitor research, the road to full-time, or the 5-year empathy/youth mental-health mission. It can also combine the other agents' work into one plan.
**Example prompts:**
- "Monthly business review. Here are my numbers. What should I focus on in January?"
- "Brainstorm 5 ways the business could support youth mental health now, on a small budget."
- "Research OC kids' entertainment competitors and find the gap I can own."

---

## 4. A simple weekly rhythm

| When | Agent | Ask |
|---|---|---|
| Sunday | life-balance-planner | "Plan my week" + review last week |
| Sunday | content-creator | "Draft this week's posts" (you post them) |
| Any inquiry | booking-concierge | Quote + reply within 24h |
| 2 days before a party | event-producer | Run-of-show + packing + client confirmation |
| After a party | event-producer → finance-coach | Debrief → log income, hours, mileage |
| Weekly (1 hr) | corporate-sales | 5 new targets + outreach drafts |
| 1st of month | business-strategist + finance-coach | Monthly review + budget |

---

## 5. Tips for best results

1. **Fill in the TODOs in `business/BUSINESS_PROFILE.md` first.** Exact table/chair counts, PA model, travel-fee rule, bookings email. This is the single biggest upgrade, because every quote and checklist gets more accurate.
2. **Be specific.** Dates, ages, headcount, city, budget. Agents don't see past chats.
3. **Say the depth you want:** "quick version" or "full detail, I have time."
4. **Push back.** "That's too salesy" or "redo it in my voice." They're built to revise.
5. **Edit the agents.** They're plain text files in `.claude/agents/`. Change the rules, voice or prices anytime, or ask Claude to ("update content-creator to always include a Spanish version").
6. **Connected tools:** if Gmail, Todoist, Google Drive, Canva or Gamma are connected in your session, agents can create *drafts*, tasks and designs there. Sending email is blocked for all of them.

---

## 6. Issues the agents found in your website (worth fixing soon)

1. **Admin portal is not secure.** `website/admin.html` has the PIN written into the page code, plus a URL that skips the PIN (`?pin=…` / `?auth=admin`). Anyone who views the page source can get in. Fix this with real login before any real customer data goes there.
2. **Email typo:** `bookings@partypeoplellc.com` (missing "hard") appears on 6 places on the site, so customers emailing it may never reach you.
3. **Site vs. reality:** the site advertises bounce houses and lighting, with "starting at" prices of $180–$350, while you own tables, chairs and a PA and charge $400–$800. Mismatches like this create customer disputes.
4. **Placeholder staff** names and emails appear on some pages. Confirm or remove them before you promote the site.

Ask website-developer to fix any of these when you're ready.
