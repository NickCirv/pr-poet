![Banner](banner.svg)

# pr-poet

> PR descriptions that are actually good. Also: haikus.

## Quick Start

```bash
# Generate PR description from your current changes
npx pr-poet

# Haiku mode
npx pr-poet --haiku
# Output: "Auth tokens refreshed / Middleware guards each request / Users sleep in peace"

# Copy to clipboard
npx pr-poet --clipboard

# Install as Claude Code hook (auto-runs on git push)
npx pr-poet --install-hook
```

## Example Output

### Standard Mode

> ## Summary
> - Refactored authentication middleware to use JWT refresh tokens
> - Added rate limiting to prevent brute force attacks
>
> ## Changes
> - **Auth:** New refresh token rotation in `src/auth/tokens.ts`
> - **Middleware:** Rate limiter added to `src/middleware/rateLimit.ts`
>
> ## Testing
> - Run `npm test` — 3 new test cases for token refresh
> - Manual: Try logging in 10x rapidly — should get 429 after 5 attempts
>
> ## Risks
> - Existing sessions will need to re-authenticate (one-time)

### Haiku Mode

> *Database migrated*
> *Foreign keys dance with indexes*
> *Queries fly like wind*

## Requirements

- Node.js 18+
- `ANTHROPIC_API_KEY` environment variable
- Must be in a git repository

## How It Works

pr-poet reads your staged changes (`git diff --cached`) or the last commit (`git diff HEAD~1`) and sends the diff + recent commit log to Claude. It gets back a PR description that actually explains what changed and why — not a list of file names.

## Related

- [ai-code-roast](https://github.com/NickCirv/ai-code-roast) — Brutal code reviews
- [dev-journal](https://github.com/NickCirv/dev-journal) — Auto daily journal

## License

MIT — NickCirv
