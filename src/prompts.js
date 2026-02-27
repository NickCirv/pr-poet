export function buildStandardPrompt({ diff, log, branch }) {
  return `You are a senior engineer writing a PR description. Given the git diff and recent commits, write a clear, specific, human PR description.

Branch: ${branch}

Recent commits:
${log}

Git diff:
${diff}

Write the following sections:

## Summary
2-3 bullet points of what changed and WHY (not just what files were touched).

## Changes
Bullet points grouped by area (frontend, backend, config, tests, etc.). Be specific about what each change does.

## Testing
How to test these changes manually or with automated tests.

## Risks
What could go wrong, or "None" if this is a safe change.

Be concise, specific, and human. No fluff. No "updated files to reflect changes." Say what actually happened and why it matters.`
}

export function buildHaikuPrompt({ diff, log }) {
  return `Summarize this git diff as a haiku (5-7-5 syllable structure).
The haiku should capture the essence of what changed — be clever and specific, not generic.
Good examples:
- "Auth tokens refreshed / Middleware guards each request / Users sleep in peace"
- "Database migrated / Foreign keys dance with indexes / Queries fly like wind"

Recent commits:
${log}

Git diff:
${diff}

Return ONLY the haiku, nothing else. No quotes, no labels, just the three lines.`
}
