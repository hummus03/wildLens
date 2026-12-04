# Prompt: add WildLens to my resume

Paste everything below the line into your AI assistant (Claude, ChatGPT, etc.) and attach this zip, or the files inside it. Add your current resume and, if you have one, the job posting.

---

You are helping me write my resume. Attached is a kit about one of my projects, **WildLens**:

- `PROJECT_FACTS.md`: verified facts about the project, taken from its code. Treat this as the source of truth.
- `images/`: real screenshots of the running app, for a portfolio or a one-page project summary. They don't go on the resume itself.

I've also attached my current resume and possibly a job posting.

## What I want

1. Add WildLens to my **Projects** section in the same format as the rest of my resume: project name, a short stack line, a link, and **2–3 bullet points**.
2. If I gave you a job posting, choose and order the bullets (and the stack keywords) to match what it asks for. Use its words where they truthfully apply.
3. Give me **two versions**: a compact one (2 bullets, for a one-page resume) and a full one (3 bullets).
4. Also write a **one-line project summary** I can use on LinkedIn or my portfolio site.

## Rules: keep it honest

Recruiters and interviewers may open the code, so every claim has to hold up.

- Use only facts from `PROJECT_FACTS.md` or from my answers. Don't invent numbers (users, performance, accuracy, uptime), team sizes, awards or deployments.
- **Before you write anything, ask me the questions in the "Confirm with me" section of `PROJECT_FACTS.md`**, all at once in a short list, and wait for my answers. Change the wording to match. For example, write "Built" only for parts I built myself, and "Collaborated on" or "Contributed to" for team work.
- The ML image check is optional and runs as a separate Flask service that is **not** in this repository. Don't describe it as a model I trained unless I confirm that I did.
- Start every bullet with a strong past-tense verb, keep each one to a single line or two at most, and stress what the work achieved and the engineering behind it, not a list of features.
- Don't use filler like "passionate", "cutting-edge" or "leveraged".

## Output format

```
WildLens | Next.js, TypeScript, Prisma, Google Maps API      [link]
• ...
• ...
• ...
```

After the bullets, add 2–3 sentences explaining which bullets you chose and why, and list any claim you weren't sure about.
