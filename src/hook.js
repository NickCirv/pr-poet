import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs'
import { join } from 'path'

export function installHook() {
  const settingsPath = join(process.cwd(), '.claude', 'settings.json')
  const claudeDir = join(process.cwd(), '.claude')

  if (!existsSync(claudeDir)) {
    mkdirSync(claudeDir, { recursive: true })
  }

  let settings = {}

  if (existsSync(settingsPath)) {
    try {
      settings = JSON.parse(readFileSync(settingsPath, 'utf8'))
    } catch {
      settings = {}
    }
  }

  if (!settings.hooks) {
    settings.hooks = {}
  }

  if (!settings.hooks.PostToolUse) {
    settings.hooks.PostToolUse = []
  }

  const hookEntry = {
    matcher: 'Bash',
    hooks: [
      {
        type: 'command',
        command: 'echo "$CLAUDE_TOOL_INPUT" | grep -q "git push" && npx pr-poet || true'
      }
    ]
  }

  const alreadyInstalled = settings.hooks.PostToolUse.some(
    (h) => h.hooks?.some?.((hook) => hook.command?.includes('pr-poet'))
  )

  if (alreadyInstalled) {
    return { installed: false, reason: 'already installed' }
  }

  settings.hooks.PostToolUse.push(hookEntry)
  writeFileSync(settingsPath, JSON.stringify(settings, null, 2))

  return { installed: true, path: settingsPath }
}
