# Bookings Playbook: Using Your Agents to Fill the Calendar

`AGENTS_GUIDE.md` covers what each agent is. This file covers one thing: **turning your agents into a system that books parties.** It's built around your real constraints: school until Spring 2027, gigs and shifts, the ASI campaign coming up, and your habit of taking on too much. So it's sandboxed: **about 5 hours a week of business time, and no new side projects until the basics are running.**

---

## 0. The honest starting point

Your agents are good at drafting. They can't create demand, and they can't send anything. Bookings come from you showing up in front of the right people with a fast, clear answer. The agents' job is to remove friction so your 5 hours go to the things only you can do: performing, filming, talking to parents, and hitting send.

Three things are probably costing you bookings right now. Fix them before any marketing push:

### Blocker 1: website inquiries may be going nowhere (check this first)
How the quote form works today (`website/js/app.js` → `netlify/functions/inquiries.js`):
- When a parent submits, the server sends you an email alert **only if `RESEND_API_KEY` is set in Netlify.**
- If it isn't set, the inquiry is saved only in **the parent's own browser** (localStorage). You never see it. The parent still gets a "thank you" page, so they think they've reached you.

**Your 5-minute test:** open partyhardpeoplellc.com on your phone, submit a fake inquiry with your own email, and check whether an alert reaches bookings@partyhardpeoplellc.com.
- If it arrives, great.
- If it doesn't, tell website-developer: *"Inquiries aren't reaching me. Make every form submission reliably land in my inbox, and show me what I need to set in Netlify."* (Setting keys in Netlify is your step.)

### Blocker 2: the profile has TODOs, so quotes are guesses
Every quote booking-concierge writes depends on `business/BUSINESS_PROFILE.md`. Fill in:
- exact table and chair counts, PA model, number of mics
- travel-fee rule (e.g. "free within 15 miles of Fullerton, then $1/mile")
- confirmed prices (host from $400? tables $12? chairs $3? PA-only $150?)

Some of the profile is also out of date: it says "final semester" and a B.A. You're on a B.S., graduating Spring 2027, with Karaoke Club and the Tuffy ambassador role starting in January. Ask any agent to *"update BUSINESS_PROFILE.md with these facts"* and paste them in.

### Blocker 3: no proof
The site has stock photos and (correctly) no fake reviews. Parents book people they can see and trust. **Getting 5 real Google reviews and 10 real photos or clips is the biggest marketing win available to you.** See Play 3.

---

## 1. The booking funnel, and which agent owns each step

```
  Get seen  →  Get the inquiry  →  Quote fast  →  Deposit  →  Great party  →  Review + referral
 content-     website-           booking-        booking-     event-          booking-concierge
 creator,     developer          concierge       concierge    producer        + content-creator
 corporate-
 sales
                        business-strategist watches the whole funnel monthly
```

| Stage | What wins | Agent | Your part |
|---|---|---|---|
| Get seen | Real videos of you performing, Google Business Profile, partners | content-creator, corporate-sales | Film, post, show up |
| Get the inquiry | A form that works, a phone number, a clear "from $400" | website-developer | Deploy, test |
| Quote fast | Reply in under 2 hours (whoever replies first usually wins) | booking-concierge | Paste the inquiry, send the reply |
| Deposit | Clear quote, 7-day expiry, easy payment link | booking-concierge | Send the follow-ups |
| Great party | Calm, prepared, every kid included | event-producer | Perform |
| Review + referral | Asking within 24 hours, making it easy | booking-concierge, content-creator | Send the ask |

The steps most small party businesses skip are **reply speed, follow-ups, and asking for reviews.** None of them cost money, and agents make each one take about 2 minutes.

---

## 2. The plays

### Play 1: speed-to-lead (booking-concierge)
The moment an inquiry comes in, from any channel (website, IG DM, text, Partiful, word of mouth):

> **booking-concierge:** New inquiry, came in via [IG DM / text / site]. Turn it into a quote and a reply I can send in 2 minutes. Keep it short. [paste exactly what they sent]

You get: the missing-info questions, a line-item quote with the 25% deposit and 7-day expiry, and a reply in your voice. **You** send it.

Then, the same day:
> **booking-concierge:** Add this lead to my Todoist "Bookings" project with follow-ups on day 2, day 5 and day 8, each with the message draft in the task.

Do the one-time setup once:
> **booking-concierge:** Set up a Todoist project called "Bookings" with sections: New → Quoted → Deposit Paid → Done → Lost. Ask me before creating anything.

**Save canned replies.** Ask once and keep them in your phone's text replacements or Gmail templates:
> **booking-concierge:** Write my 6 most-used replies, under 60 words each: (1) first response asking for details, (2) quote send, (3) "can you do it cheaper?", (4) date unavailable + referral offer, (5) deposit reminder, (6) "is it still on?" day-before check.

### Play 2: never lose a "maybe" (booking-concierge)
Every Friday, 10 minutes:
> **booking-concierge:** Look at my Todoist Bookings project. Who's gone quiet? Draft a no-pressure nudge for each, and tell me which quotes expire this week.

When you lose one, find out why:
> **booking-concierge:** I lost the [name] party. They said "[reason]". Was it price, speed, or fit? What would you change next time?

### Play 3: reviews and referrals (booking-concierge + content-creator)
The day after every party:
> **booking-concierge:** Draft a thank-you text for [parent first name] after yesterday's party for [kid's age]-year-old, [# kids], [highlight moment]. Include my Google review link and a soft referral line ("if any of the parents asked about me, feel free to share my number").

Set up your Google Business Profile first if you haven't (you do the account setup, since it needs your identity):
> **content-creator:** Write my Google Business Profile description, services list, and the first 4 posts. Also give me a checklist of what to fill in myself.

**Start with your warm list.** Families you've already done parties for, Karaoke Club, friends who've watched you perform. Five reviews in January is realistic.

### Play 4: content that books, not content that's busy (content-creator)
Skip a giant content calendar for now. Aim for **2 posts a week, and every post either shows you performing or tells people how to book.**

Once a month, batch:
> **content-creator:** Give me 8 short-video ideas for January–February I can film solo in under 15 minutes each, from my own gear and setup. Hook in the first 2 seconds, shot list, caption, and a "book at partyhardpeoplellc.com" CTA. No kids' faces unless I have a photo release.

At every party (with permission), shoot 3 clips: setup timelapse, you leading a dance, the birthday moment (wide shot, no faces without a release). Then:
> **content-creator:** Here are 3 clips from Saturday: [describe]. Write the Reel caption, on-screen text, and a CapCut edit order.

Make sure your booking form has a photo-release checkbox:
> **website-developer:** Add an optional photo/video release checkbox to the quote form, worded per compliance-safety.

### Play 5: partners who send you parties every month (corporate-sales)
A single partner (a preschool, a kids' gym, a venue, a party-supply shop, an event planner) can be worth more than a month of posting. Corporate clients usually need a **Certificate of Insurance**, so until insurance is in place, start with partners that may not:

> **corporate-sales:** Find 15 OC partners near Fullerton/Anaheim/Irvine who could refer kids' birthday parties: party-supply stores, indoor play spaces, preschools, dance studios, party-venue halls, event planners. Table: name, why they fit, public contact path, source link. Flag which likely require insurance. Public sources only.

Then, each week, pick 5:
> **corporate-sales:** Draft a short, personal intro for these 5 [paste]. One ask: can I leave flyers / can we set up a referral swap? Under 90 words each.

And give them something to hand out:
> **content-creator:** Make a Canva flyer draft and a QR code card: "Kids' party host + singing + games + tables, chairs & PA. From $400. partyhardpeoplellc.com · 714-609-5261."

**Boundary:** anyone you met through Pure Imagination, check your agreement's non-solicit terms before reaching out. corporate-sales will flag these.

### Play 6: your unfair advantage, campus and community
You have networks most party companies don't: CSUF (Karaoke Club, Center for Healthy Neighborhoods, soon Tuffy), the Boys & Girls Clubs world, Toastmasters. Faculty, staff and alumni have kids and plan department family events.
> **business-strategist:** I have these networks: [list]. Which 2 could realistically send me bookings in the next 60 days without hurting my campus reputation or my ASI campaign? Give me specific asks.

Keep business and ASI separate. Using student-org resources to promote your LLC can create conflict-of-interest problems:
> **compliance-safety:** What are the rules at CSUF about promoting my own business through student orgs or campus roles? Cite the policy.

### Play 7: seasonal timing (content-creator + corporate-sales)
- **Now to January:** companies reset budgets and start planning spring and summer family days. Do corporate research now, even if you can't book corporate until you're insured.
- **February to May:** spring birthdays, Easter egg hunts, school carnivals, graduations. Pitch PTAs and preschools in January and February.
- **June to August:** summer backyard season, HOA and apartment community events.
- **October to December:** Halloween and holiday parties (holiday jazz is a natural fit for you).

> **content-creator:** Map my next 90 days of posts to OC seasonal moments. Max 2 posts a week.

### Play 8: price so you can say yes fast (finance-coach + business-strategist)
> **finance-coach:** Here are my real costs per party: [gas/mileage, supplies, hours incl. setup and drive]. Is $400 for 2 hours actually profitable per hour vs. Pure Imagination and lifeguarding? What should my floor be?

> **business-strategist:** Design 3 packages (good / better / best) from what I actually own, so parents pick instead of haggle. Show me the price logic.

Once you know your floor, you can answer "can you do $300?" in one message without second-guessing.

---

## 3. Your weekly system (about 5 hours, sandboxed)

| When | Time | Agent | What |
|---|---|---|---|
| Every inquiry | 5 min | booking-concierge | Quote and reply, under 2 hours |
| Mon | 60 min | corporate-sales | 5 partner/outreach drafts → you send |
| Wed | 45 min | content-creator | Film 1–2 clips, caption, post |
| Fri | 15 min | booking-concierge | Pipeline sweep and nudges |
| Day after a party | 10 min | booking-concierge | Thank-you, review ask, referral |
| 2 days before a party | 20 min | event-producer | Run-of-show, packing list, client confirmation |
| Sunday | 30 min | life-balance-planner | Fit all of the above around school, shifts, gigs |
| 1st of month | 45 min | business-strategist + finance-coach | Review the numbers (below) and pick one focus |

**Guardrail:** if a week is heavy (exams, campaign, 3 gigs), keep the top two rows only: speed-to-lead and post-party review asks. Those are where the money is.

---

## 4. The 30-day sprint (start whenever you're ready)

**Week 1: fix the pipes**
- [ ] Test the website form (Blocker 1). Fix it with website-developer if it fails.
- [ ] Fill in the profile TODOs and update the stale facts (Blocker 2).
- [ ] Set up the Todoist Bookings project and save the 6 canned replies.
- [ ] Set up or clean up your Google Business Profile.

**Week 2: proof**
- [ ] Ask 5–10 past clients and people who've seen you perform for a Google review.
- [ ] Film 4 clips of you performing with your own gear (no kids needed).
- [ ] Add the photo-release checkbox to the form.

**Week 3: get seen**
- [ ] Post 2 Reels per week from your clips.
- [ ] corporate-sales: build the 15-partner list. Send the first 5 intros.
- [ ] Print the flyer and QR card.

**Week 4: compound**
- [ ] Send the next 5 partner intros. Follow up on week 3.
- [ ] Monthly review with business-strategist: which channel produced inquiries?
- [ ] Pick **one** channel to double down on next month. Drop the weakest.

---

## 5. Track 5 numbers (or you're guessing)

Keep a simple Google Sheet. Ask finance-coach to build the template:
> **finance-coach:** Make me a Google Sheet template for tracking leads: date, source, event date, quote amount, status, deposit paid, lost reason. Plus a monthly summary tab.

1. **Inquiries per month**, by source (IG, Google, referral, partner, website)
2. **Reply time** (goal: under 2 hours)
3. **Quote → deposit rate** (goal: 40%+; if it's lower, the problem is price, speed, or follow-up)
4. **Average booking value**
5. **Reviews collected**

Monthly prompt:
> **business-strategist:** Here's my lead sheet for [month]: [paste]. Where's the leak: not enough inquiries, slow replies, or quotes not converting? One focus for next month.

---

## 6. Getting max output from any agent

1. **Give it the raw material.** Paste the actual message, the actual numbers, the actual clip description. Agents start fresh each time and don't see past chats.
2. **Say the depth:** "2-minute version" vs. "full detail, I'm sitting down with it."
3. **Chain them in one ask:** *"booking-concierge quote this inquiry, then event-producer draft a packing list assuming they book."*
4. **Run them in parallel when the tasks are independent:** *"In parallel: corporate-sales find 10 preschools in Fullerton, content-creator draft a flyer for preschools."*
5. **Push back.** "Too salesy." "Sounds like AI." "Shorter." They're built to revise.
6. **Teach them once.** When you like a reply style, say *"update booking-concierge so replies always sound like this: [example]"* and it's permanent.
7. **Keep the profile current.** New gear, new prices, insurance, the van: update `BUSINESS_PROFILE.md` once and every agent knows.

---

## 7. What stays yours, always

Agents draft. **You** send every message, post every piece of content, approve every price, and make every spending decision (insurance, ads, the van, printing). Email sending is blocked for all agents at the tool level, so a draft can never go out by accident.

## 8. What to deliberately *not* do yet

- **Paid ads.** Wait until the form is verified, you have 5+ reviews, and you know your quote→deposit rate. Otherwise you pay to send people into a leaky funnel.
- **Corporate pitching for paid events.** Wait until insurance is in place. Research and relationship-building are fine now.
- **New services or gear** (bounce houses, lighting). Sell what you own first.
- **Daily posting.** Two strong posts a week beat seven rushed ones.
