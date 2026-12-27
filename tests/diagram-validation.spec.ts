import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { spawn } from 'node:child_process'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { Context } from '@deepseek-ai/cordis'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import {
  ARCH_DIAGRAM_CHECK_TOOL_NAME,
  ArchModelService,
  DiagramRenderAdapter,
  apply,
  registerArchDiagramCheckTool,
  type ArchDiagramCheckToolDefinition,
} from '../src/index.ts'

const GOOD = 'flowchart TD\n  A --> B\n'
const BAD_PARSE = 'flowchart TD\n  A[broken\n'
const BAD_RENDER = 'mindmap\n  root((X))\n    A\n    B\n'

describe('ArchDiagramCheckTool / DiagramValidation', () => {
  let workspace: string
  let ctx: Context
  let service: ArchModelService

  beforeEach(async () => {
    workspace = await mkdtemp(join(tmpdir(), 'dsh-arch-check-'))
    ctx = new Context()
    service = new ArchModelService(ctx)
    await mkdir(join(workspace, '.arch', 'impl'), { recursive: true })
  })

  afterEach(async () => {
    await ctx.fiber.dispose()
    await rm(workspace, { recursive: true, force: true })
  })

  it('runs parse then render and reports every failure with counts and paths', async () => {
    await writeFile(join(workspace, '.arch', 'good.mmd'), GOOD)
    await writeFile(join(workspace, '.arch', 'parse.mmd'), BAD_PARSE)
    await writeFile(join(workspace, '.arch', 'render.mmd'), BAD_RENDER)
    await writeFile(join(workspace, '.arch', 'impl', 'scope.mmd'), GOOD)
    const before = await readFile(join(workspace, '.arch', 'render.mmd'), 'utf8')

    const report = await service.checkDiagrams(workspace)

    expect(report.status).toBe('failed')
    expect(report.ok).toBe(false)
    expect(report.allPassed).toBe(false)
    expect(report.summary).toEqual({ scanned: 4, passed: 2, failed: 2 })
    expect(report.failures.map(item => ({ path: item.path, stage: item.stage }))).toEqual([
      { path: 'parse.mmd', stage: 'parse' },
      { path: 'render.mmd', stage: 'render' },
    ])
    expect(report.failures[0]?.error.length).toBeGreaterThan(0)
    expect(report.failures[1]?.error.length).toBeGreaterThan(0)
    expect(report.text).toContain('parse.mmd')
    expect(report.text).toContain('[parse]')
    expect(report.text).toContain('render.mmd')
    expect(report.text).toContain('[render]')
    expect(report.text).toContain('扫描 4 张')
    expect(report.text).toContain('失败 2 张')
    expect(await readFile(join(workspace, '.arch', 'render.mmd'), 'utf8')).toBe(before)
  }, 30_000)

  it('supports optional file/directory scopes and reports all-pass explicitly', async () => {
    await writeFile(join(workspace, '.arch', 'good.mmd'), GOOD)
    await writeFile(join(workspace, '.arch', 'parse.mmd'), BAD_PARSE)
    await writeFile(join(workspace, '.arch', 'impl', 'scope.mmd'), GOOD)

    const scoped = await service.checkDiagrams(workspace, 'impl')
    expect(scoped.status).toBe('passed')
    expect(scoped.allPassed).toBe(true)
    expect(scoped.summary).toEqual({ scanned: 1, passed: 1, failed: 0 })
    expect(scoped.text).toContain('全部通过')
    expect(scoped.failures).toEqual([])

    const files = await service.checkDiagrams(workspace, ['good.mmd', '.arch/parse.mmd'])
    expect(files.summary).toEqual({ scanned: 2, passed: 1, failed: 1 })
    expect(files.failures.map(item => item.path)).toEqual(['parse.mmd'])

    const rootWithSlash = await service.checkDiagrams(workspace, '.arch/')
    expect(rootWithSlash.status).toBe('failed')
    expect(rootWithSlash.scope).toEqual([])
    expect(rootWithSlash.summary).toEqual({ scanned: 3, passed: 2, failed: 1 })

    const rootWithoutSlash = await service.checkDiagrams(workspace, '.arch')
    expect(rootWithoutSlash.scope).toEqual([])
    expect(rootWithoutSlash.summary).toEqual({ scanned: 3, passed: 2, failed: 1 })
  }, 30_000)

  it('reports empty workspaces without claiming all diagrams passed', async () => {
    const report = await service.checkDiagrams(workspace)
    expect(report.status).toBe('empty')
    expect(report.allPassed).toBe(false)
    expect(report.summary).toEqual({ scanned: 0, passed: 0, failed: 0 })
    expect(report.text).toContain('未找到可校验图谱')
  })

  it('registers the mandatory host tool and returns its report through execute', async () => {
    await writeFile(join(workspace, '.arch', 'good.mmd'), GOOD)
    const registered: ArchDiagramCheckToolDefinition[] = []
    const dispose = registerArchDiagramCheckTool(
      { register(definition) { registered.push(definition); return () => {} } },
      service.diagramValidation,
    )
    expect(registered).toHaveLength(1)
    const definition = registered[0]!
    expect(definition.name).toBe(ARCH_DIAGRAM_CHECK_TOOL_NAME)
    expect(definition.name).toBe('arch_diagram_check')
    expect(definition.description).toContain('任何架构图')
    expect(definition.description).toContain('arch_diagram_check')
    expect(definition.description).toContain('修复')
    expect(definition.timeoutMs).toBeGreaterThan(0)
    expect(definition.isConcurrencySafe()).toBe(false)
    const result = await definition.execute({ workspaceRoot: workspace }) as {
      status: string
      text: string
    }
    expect(result.status).toBe('passed')
    expect(result.text).toContain('全部通过')
    expect(definition.output.render({}, result)[0]?.text).toContain('全部通过')
    dispose()
  })

  it('applies safely without a tools service and still mounts archModel', async () => {
    const realCtx = new Context()
    expect(() => apply(realCtx)).not.toThrow()
    await new Promise(resolve => setTimeout(resolve, 20))
    expect((realCtx as unknown as { get(name: string): unknown }).get('archModel')).toBeDefined()
    await realCtx.fiber.dispose()
  })

  it('registers through plugin apply when a real tools service is provided', async () => {
    const registered: ArchDiagramCheckToolDefinition[] = []
    const realCtx = new Context()
    realCtx.provide('tools', {
      register(definition: ArchDiagramCheckToolDefinition) {
        registered.push(definition)
        return () => {}
      },
    })
    expect(() => apply(realCtx)).not.toThrow()
    await new Promise(resolve => setTimeout(resolve, 0))
    expect(registered.map(item => item.name)).toContain('arch_diagram_check')
    await realCtx.fiber.dispose()
  })

  it('exposes the same render adapter to host callers without relying on window/document', async () => {
    await writeFile(join(workspace, '.arch', 'good.mmd'), GOOD)
    const adapter = new DiagramRenderAdapter()
    const before = {
      window: Object.getOwnPropertyDescriptor(globalThis, 'window'),
      document: Object.getOwnPropertyDescriptor(globalThis, 'document'),
      mermaid: Object.getOwnPropertyDescriptor(globalThis, 'mermaid'),
      bundle: Object.getOwnPropertyDescriptor(globalThis, '__esbuild_esm_mermaid_nm'),
    }
    expect(await adapter.check(GOOD)).toEqual({ ok: true })
    expect(Object.getOwnPropertyDescriptor(globalThis, 'window')).toEqual(before.window)
    expect(Object.getOwnPropertyDescriptor(globalThis, 'document')).toEqual(before.document)
    expect(Object.getOwnPropertyDescriptor(globalThis, 'mermaid')).toEqual(before.mermaid)
    expect(Object.getOwnPropertyDescriptor(globalThis, '__esbuild_esm_mermaid_nm')).toEqual(before.bundle)
    await adapter.dispose()
  })

  it('terminates a timed-out large render and keeps the next check usable', async () => {
    const large = ['flowchart TD', ...Array.from({ length: 600 }, (_, i) => `  N${i} --> N${i + 1}`)].join('\n')
    const timed = new DiagramRenderAdapter(1)
    const timeout = await timed.check(large)
    expect(timeout.ok).toBe(false)
    if (!timeout.ok) {
      expect(timeout.stage).toBe('render')
      expect(timeout.error).toContain('timed out')
    }
    const fresh = new DiagramRenderAdapter()
    expect(await fresh.check(GOOD)).toEqual({ ok: true })
    await timed.dispose()
    await fresh.dispose()
  })

  it('observes cancellation through the render adapter signal', async () => {
    const adapter = new DiagramRenderAdapter()
    const controller = new AbortController()
    const pending = adapter.check(GOOD, { signal: controller.signal })
    controller.abort()
    const result = await pending
    expect(result.ok).toBe(false)
    if (!result.ok) expect(result.error).toContain('aborted')
    await adapter.dispose()
  })

  it('disposes the worker after success, is idempotent, and rejects further checks', async () => {
    const adapter = new DiagramRenderAdapter()
    expect(await adapter.check(GOOD)).toEqual({ ok: true })
    await adapter.dispose()
    await adapter.dispose()
    const after = await adapter.check(GOOD)
    expect(after.ok).toBe(false)
    if (!after.ok) expect(after.error).toContain('disposed')
  })

  it('keeps the idle renderer reusable across repeated checkDiagrams calls', async () => {
    await writeFile(join(workspace, '.arch', 'good.mmd'), GOOD)
    const first = await service.checkDiagrams(workspace)
    const second = await service.checkDiagrams(workspace)
    expect(first.status).toBe('passed')
    expect(second.status).toBe('passed')
    expect(second.summary).toEqual({ scanned: 1, passed: 1, failed: 0 })
  })

  it('lets a one-shot process exit naturally after a successful adapter check', async () => {
    const adapterUrl = pathToFileURL(join(dirname(fileURLToPath(import.meta.url)), '../src/diagram-render-adapter.ts')).href
    const script = [
      `import { DiagramRenderAdapter } from ${JSON.stringify(adapterUrl)}`,
      `const adapter = new DiagramRenderAdapter()`,
      `const result = await adapter.check(${JSON.stringify(GOOD)})`,
      `if (!result.ok) throw new Error(result.error)`,
      `console.log('render-exit-ok')`,
    ].join('; ')
    const child = spawn(process.execPath, ['--input-type=module', '-e', script], {
      stdio: ['ignore', 'pipe', 'pipe'],
    })
    let stdout = ''
    let stderr = ''
    child.stdout.on('data', chunk => { stdout += String(chunk) })
    child.stderr.on('data', chunk => { stderr += String(chunk) })
    const killer = setTimeout(() => { child.kill('SIGKILL') }, 15_000)
    const exitCode = await new Promise<number | null>((resolve, reject) => {
      child.on('error', reject)
      child.on('exit', code => resolve(code))
    }).finally(() => clearTimeout(killer))
    expect(stderr).not.toContain('Unhandled')
    expect(exitCode).toBe(0)
    expect(stdout).toContain('render-exit-ok')
  }, 20_000)
})
