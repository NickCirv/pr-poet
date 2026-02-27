![Banner](banner.svg)

# pr-poet

> PR descriptions that are actually good. Also: haikus.

[![npm version](https://img.shields.io/npm/v/pr-poet?color=A78BFA&label=npm)](https://www.npmjs.com/package/pr-poet)
[![license](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/NickCirv/pr-poet?style=flat)](https://github.com/NickCirv/pr-poet/stargazers)

## The Problem

PR descriptions are either empty, "fixed stuff", or a copy-paste of the diff. Your reviewers are guessing what changed and why. Your future self can't bisect the history without a archaeology degree.

Reviewers deserve better. Your future self deserves better. Fourteen-line diffs deserve more than "wip".

## Quick Start

```bash
# Generate PR description from your current changes
npx pr-poet

# Haiku mode (for when prose feels too corporate)
npx pr-poet --haiku

# Copy to clipboard — paste straight into GitHub
npx pr-poet --clipboard

# Install as a git hook — runs automatically on git push
npx pr-poet --install-hook
```

Set your API key first:

```bash
export ANTHROPIC_API_KEY=your-key-here
```

## Example Output

### Standard Mode

```
## Summary
- Refactored authentication middleware to use JWT refresh tokens
- Added rate limiting to prevent brute force attacks

## Changes
- **Auth:** New refresh token rotation in `src/auth/tokens.ts`
- **Middleware:** Rate limiter added to `src/middleware/rateLimit.ts`

## Testing
- Run `npm test` — 3 new test cases for token refresh
- Manual: Try logging in 10x rapidly — should get 429 after 5 attempts

## Risks
- Existing sessions will need to re-authenticate (one-time)
```

### Haiku Mode

```
Auth tokens refreshed
Middleware guards each request
Users sleep in peace
```

### Hook Mode (auto-runs on push)

```
[pr-poet] Staged diff detected (147 lines across 4 files)
[pr-poet] Generating PR description...
[pr-poet] Copied to clipboard. Paste into your PR.
```

## Features

- Reads staged changes (`git diff --cached`) or last commit (`git diff HEAD~1`)
- Generates structured PR descriptions with Summary, Changes, Testing, and Risks sections
- Haiku mode for commits that deserve poetry
- Clipboard copy — no more switching windows
- Git hook installer — runs automatically on every push
- Understands context: reads recent commit log to know what this work is part of

## How It Works

1. Reads your staged changes or last commit diff
2. Pulls recent commit log for project context
3. Sends diff + context to Claude
4. Gets back a structured PR description that explains what changed AND why
5. Outputs to terminal, clipboard, or runs silently as a hook

## Requirements

- Node.js 18+
- `ANTHROPIC_API_KEY` environment variable ([get one here](https://console.anthropic.com))
- Must be run inside a git repository

## See Also

- [ai-code-roast](https://github.com/NickCirv/ai-code-roast) — Brutally honest AI code reviews
- [dev-journal](https://github.com/NickCirv/dev-journal) — Auto daily dev journal from your git history
- [vibe-coding](https://github.com/NickCirv/vibe-coding) — Type English. Ship code. Track the ratio.

## License

MIT — [NickCirv](https://github.com/NickCirv)
