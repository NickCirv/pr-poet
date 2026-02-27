import { execSync } from 'child_process'
import { program } from 'commander'
import chalk from 'chalk'
import { buildStandardPrompt, buildHaikuPrompt } from './prompts.js'
import { installHook } from './hook.js'

function getGitContext() {
  let diff = ''
  try {
    diff = execSync('git diff --cached', { encoding: 'utf8' })
    if (!diff.trim()) {
      diff = execSync('git diff HEAD~1', { encoding: 'utf8' })
    }
  } catch {
    throw new Error('Not a git repository or no commits found.')
  }

  if (!diff.trim()) {
    throw new Error(
      'No staged changes or recent commits to describe. Stage your changes or make a commit first.'
    )
  }

  const log = execSync('git log --oneline -10', { encoding: 'utf8' }).trim()
  const branch = execSync('git branch --show-current', { encoding: 'utf8' }).trim()

  return { diff, log, branch }
}

async function callAnthropic(prompt) {
  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) {
    throw new Error('ANTHROPIC_API_KEY environment variable is not set.')
  }

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json'
    },
    body: JSON.stringify({
      model: 'claude-haiku-4-5',
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }]
    })
  })

  if (!response.ok) {
    const err = await response.text()
    throw new Error(`Anthropic API error ${response.status}: ${err}`)
  }

  const data = await response.json()
  return data.content[0].text
}

function copyToClipboard(text) {
  try {
    const platform = process.platform
    if (platform === 'darwin') {
      execSync('pbcopy', { input: text, encoding: 'utf8' })
      return true
    } else if (platform === 'linux') {
      execSync('xclip -selection clipboard', { input: text, encoding: 'utf8' })
      return true
    }
  } catch {
    return false
  }
  return false
}

export async function run() {
  program
    .name('pr-poet')
    .description('PR descriptions that are actually good. Also: haikus.')
    .version('1.0.0')
    .option('--haiku', 'Summarize PR as a haiku (5-7-5)')
    .option('--install-hook', 'Install as a Claude Code PostToolUse hook')
    .option('--clipboard', 'Copy output to clipboard')

  program.parse()
  const opts = program.opts()

  if (opts.installHook) {
    const result = installHook()
    if (result.installed) {
      console.log(chalk.green('Hook installed at ' + result.path))
      console.log(chalk.dim('pr-poet will now run on git push inside Claude Code sessions.'))
    } else {
      console.log(chalk.yellow('Hook already installed — nothing to do.'))
    }
    return
  }

  let diff, log, branch
  try {
    ;({ diff, log, branch } = getGitContext())
  } catch (err) {
    console.error(chalk.red(err.message))
    process.exit(1)
  }

  const spinner = chalk.dim('Thinking...')
  process.stdout.write(spinner + '\r')

  let output
  try {
    if (opts.haiku) {
      const prompt = buildHaikuPrompt({ diff, log })
      const raw = await callAnthropic(prompt)
      output = raw.trim()
    } else {
      const prompt = buildStandardPrompt({ diff, log, branch })
      output = await callAnthropic(prompt)
    }
  } catch (err) {
    console.error(chalk.red(err.message))
    process.exit(1)
  }

  process.stdout.write(' '.repeat(spinner.length) + '\r')

  if (opts.haiku) {
    console.log()
    console.log(chalk.italic.cyan(output))
    console.log()
  } else {
    console.log()
    console.log(output)
    console.log()
  }

  if (opts.clipboard) {
    const copied = copyToClipboard(output)
    if (copied) {
      console.log(chalk.dim('Copied to clipboard.'))
    } else {
      console.log(chalk.yellow('Could not copy to clipboard — pbcopy/xclip not available.'))
    }
  }
}
