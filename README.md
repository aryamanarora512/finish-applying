# Finish applying

A prototype of one change to Handshake's Jobs page: a short list in the sidebar of applications you started on an employer's site but haven't finished.

**Try it:** https://aryamanarora512.github.io/finish-applying/

![The Jobs page with the Finish applying list in the sidebar](cover.png)

**Everything here is made up:** the companies, jobs and student are invented, and it doesn't connect to Handshake. This is a student project, not an official Handshake page.

## The problem

When a job says "Apply externally", you leave Handshake for the employer's site. Handshake can't see what happens there, so it asks "Did you apply to this job?" on the posting. If you haven't, [Emory's career center](https://cpd.emory.edu/resources/handshake-search-for-jobs-internships-tips-best-practices/) tells students to click No, then remember to bookmark the job so they can come back.

So a half-finished application depends on your memory. If you save it, it sits among jobs you were only browsing.

## What it does

1. Click **Apply externally**. The job goes on the **Finish applying** list right away, before you answer anything.
2. Come back and Handshake asks if you applied. **Not yet** keeps the job on the list. **Yes** takes it off.
3. The list sits under Showcase, sorted by deadline. Hover over a job to **Finish** it, which opens the employer's site in the same tab, or **Expand** it to see the due date and what's left. Clicking empty space in the listing expands or closes it too, and clicking the logo opens the job page.

It also has empty, loading and error states, a phone layout, keyboard support, and Undo. Click the **Prototype with made-up data** label to preview each state or start the demo over.

## Run it

Needs Node 23.6 or newer.

```bash
npm install
npm run dev     # open the address it prints
npm test        # tests for the list rules
npm run build   # static site in dist/
```

## How it's built

React 19 and TypeScript, bundled with Vite into a static site. There's no server or database. Every push to `main` runs the tests, then deploys to GitHub Pages.

### How the data is stored

Jobs and applications are kept apart, because they change for different reasons:

- **Jobs** never change, so they're a typed list in [`src/lib/jobs.ts`](src/lib/jobs.ts).
- **Applications** change as you click, so they're saved in the browser's `localStorage` as JSON, under the key `finish-applying/v1`.

Applications are one object keyed by job ID. Each entry looks like this:

```json
{
  "marigold": {
    "jobId": "marigold",
    "startedAt": "2026-12-27T15:04:00.000Z",
    "status": "unfinished",
    "answered": true,
    "done": ["Résumé"]
  }
}
```

- **Keyed by job ID, not a list:** a job can't be added twice, and finding or updating one is a direct lookup.
- **Only the job's ID is stored:** the title, company and deadline come from the jobs list, so there's one copy of each to keep correct.
- **The sidebar list isn't stored:** it's worked out from the applications each time, so it can't disagree with them.
- **`answered` is separate from `status`:** that's how a job can already be on the list while "Did you apply?" is still waiting.

**What happens on a click:** a rule takes the current applications and returns a new copy. React shows the copy, and it's saved to `localStorage`. Because the old copy is never edited, Undo just puts the earlier entry back.

**When things go wrong:** if storage is blocked or the saved data can't be read, the page falls back to sample data. If you have two tabs open, a change in one updates the other through the browser's `storage` event.

**The tradeoff:** data stays in one browser, so it won't follow you from laptop to phone. A real version would keep it in Handshake's database, tied to your account. Only [`src/lib/api.ts`](src/lib/api.ts) touches storage, so most of that change would happen there.

## How I worked with AI

I used Claude Code (Claude Opus 5.6) to brainstorm, write the code and test it in a browser.

- **Mine:** picking this problem from the shortlist, putting it in the sidebar under Showcase, and the design of the list: logo, company and title, with Expand and Finish on hover. I also decided what each click does and cut the parts that felt cluttered.
- **Claude's:** the first list of possible problems, the code, the made-up data, and the first draft of this README.

**Rules I followed working with the agent**

- Give it the full brief and have it follow each requirement.
- Decide the idea and where it goes before any code is written.
- Try each version myself, then send back specific, numbered changes.

**One AI output I changed:** Claude's first version of an open listing had a "Started" date, a "Close" label and a "View job" link, with everything packed close together. It felt cluttered in such a narrow space. I cut the date, swapped "Close" for an arrow, added spacing, and made the company logo open the job instead of a separate link.

## One choice in the code

An application counts as unfinished from the moment you leave, until you say you applied. The other option was to add it only after you answer "Not yet", but people who close the tab and never answer are the ones most likely to forget.

That rule and the others (sorting, undo, keeping progress) are plain functions in [`src/lib/applications.ts`](src/lib/applications.ts), separate from the screens, so they can be tested without a browser. The made-up employer page never writes to the prototype's data, because the real Handshake couldn't see it either.

## Assumptions

- Handshake knows each job's deadline and what the application asks for. Here both are written into `src/lib/jobs.ts`.
- Students tick off the checklist themselves, since employer sites don't report progress.
- The backend is faked in `src/lib/api.ts`, with a short delay so the loading state is real.
- Deadlines are set relative to today so the demo never goes out of date.
- Handshake doesn't already list unfinished external applications. I found no sign of it in public guides, though I couldn't open all of Handshake's help pages.
- I matched colors and spacing to screenshots. The font is Instrument Sans, a free one that looks close to Handshake's.
- Four jobs show at once, with the rest behind "Show more", so the list doesn't take over the sidebar.

## How I'd tell if it works

Show it to half of students and compare the two groups.

- **Main measure:** of the external applications students start, the share they later mark as applied before the deadline.
- **Check on that number:** marking "applied" is self-reported, so I'd compare it with employers whose systems do report back to Handshake.
- **Warning signs:** students removing most items without finishing, or starting fewer new applications.
