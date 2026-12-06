import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import * as sessionSdk from '@deepseek-ai/dsh-session'

const require = createRequire(import.meta.url)
const { hosts } = JSON.parse(readFileSync(new URL('../../scripts/dsh-hosts.json', import.meta.url), 'utf8'))

export async function installNativeSession(ctx) {
  if (sessionSdk.default) {
    await ctx.plugin(sessionSdk.default)
    return
  }
  const [{ default: SessionStore }, { default: SessionData }] = await Promise.all([
    import('@deepseek-ai/dsh-session-store'),
    import('@deepseek-ai/dsh-session-data-persisted'),
  ])
  await ctx.plugin(SessionStore)
  await ctx.plugin(SessionData)
}

// Alpha.2 separates tool execution from ToolRuntime. Official host presets own
// that executor; bare SDK fixtures must mount the same public native plugin.
export async function installNativeToolExecutor(ctx) {
  const { version } = require('@deepseek-ai/dsh-tools/package.json')
  const host = hosts.find(host => host.version === version)
  if (!host) throw new Error(`Unverified DSH SDK fixture: ${version}`)
  if (host.nativeToolRegistry) await ctx.plugin(await import('@deepseek-ai/dsh-tool-registry-native'))
  else if (host.nativeToolExecutor) await ctx.plugin(await import('@deepseek-ai/dsh-tool-executor-native'))
}

// The alpha.2 tools service accepts batches. These direct-call fixtures need
// the public per-call pipeline to preserve their nested parent/root identities.
export async function executeNativeCall(ctx, input) {
  const { version } = require('@deepseek-ai/dsh-tools/package.json')
  const host = hosts.find(host => host.version === version)
  if (!host) throw new Error(`Unverified DSH SDK fixture: ${version}`)
  if (!host.nativeToolExecutor && !host.nativeToolRegistry) return ctx.tools.execute(input)
  const { ToolExecutionPipeline } = await import('@deepseek-ai/dsh-tools/pipeline')
  const pipeline = new ToolExecutionPipeline(ctx, { get: (name, agent) => ctx.tools.get(name, agent) })
  const prepared = await pipeline.prepare(input)
  const outcome = prepared.kind === 'dispatch' ? await pipeline.dispatch(prepared.exec) : prepared
  return pipeline.complete(prepared.exec, outcome)
}
