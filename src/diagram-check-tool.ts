/**
 * Host tool `arch_diagram_check`: the mandatory read-only validation entry
 * point for any architecture diagram change.
 * @module dsh-harness-arch-model-bundle/diagram-check-tool
 */

import type {
  DiagramCheckReport,
  DiagramValidation,
} from './diagram-validation.ts'
import type { WorkspaceTarget } from './workspace-store.ts'

export const ARCH_DIAGRAM_CHECK_TOOL_NAME = 'arch_diagram_check'

export interface ArchDiagramCheckToolExec {
  readonly agent?: {
    readonly session?: { readonly id?: string }
  }
  readonly cwd?: string
  readonly signal?: AbortSignal
}

interface ToolParameterProperty {
  readonly type: string
  readonly description?: string
  readonly items?: { readonly type: string }
}

interface ToolParametersSchema {
  readonly type: 'object'
  readonly properties: Record<string, ToolParameterProperty>
  readonly required?: readonly string[]
  readonly additionalProperties?: boolean
}

export interface ArchDiagramCheckToolDefinition {
  readonly name: string
  readonly description: string
  readonly parameters: ToolParametersSchema
  readonly timeoutMs?: number
  readonly output: {
    readonly schema: unknown
    readonly render: (args: unknown, value: unknown) => readonly { readonly type: 'text'; readonly text: string }[]
  }
  readonly isConcurrencySafe: () => boolean
  readonly execute: (
    args: Record<string, unknown>,
    exec?: ArchDiagramCheckToolExec,
  ) => Promise<unknown>
}

export interface ArchDiagramCheckToolRegistrar {
  register(definition: ArchDiagramCheckToolDefinition): () => void
}

function renderToolText(_args: unknown, value: unknown): readonly { readonly type: 'text'; readonly text: string }[] {
  return [{
    type: 'text',
    text: typeof value === 'object' && value !== null && typeof (value as { text?: unknown }).text === 'string'
      ? (value as { text: string }).text
      : JSON.stringify(value),
  }]
}

function stringArg(args: Record<string, unknown>, key: string): string | undefined {
  const value = args[key]
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : undefined
}

function scopeArg(args: Record<string, unknown>): readonly string[] | undefined {
  const single = stringArg(args, 'path') ?? stringArg(args, 'scope')
  if (single !== undefined) return [single]
  const paths = args['paths']
  if (Array.isArray(paths)) {
    const values = paths.filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
    if (values.length > 0) return values.map(item => item.trim())
  }
  return undefined
}

function targetArg(
  args: Record<string, unknown>,
  exec: ArchDiagramCheckToolExec | undefined,
): WorkspaceTarget {
  const workspaceRoot = stringArg(args, 'workspaceRoot')
  if (workspaceRoot !== undefined) return { workspaceRoot }
  const sessionId = exec?.agent?.session?.id
  if (typeof sessionId === 'string' && sessionId.trim().length > 0) return { sessionId: sessionId.trim() }
  if (typeof exec?.cwd === 'string' && exec.cwd.trim().length > 0) return { workspaceRoot: exec.cwd }
  return {}
}

function errorText(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}

export function createArchDiagramCheckTool(
  validation: Pick<DiagramValidation, 'validate'>,
  getService?: () => Pick<DiagramValidation, 'validate'> | undefined,
): ArchDiagramCheckToolDefinition {
  return {
    name: ARCH_DIAGRAM_CHECK_TOOL_NAME,
    description: [
      '强制校验 `.arch/**/*.mmd` 架构图（只读）。任何架构图新增、修改、删除后都必须调用 arch_diagram_check；',
      '逐图先执行 Mermaid 解析校验，再执行渲染校验，一次收集并报告全部失败项。',
      '失败后必须由 AI 按报告修复图谱并再次调用本工具复验；不得用其它检查或肉眼检查替代。',
      '可选 path/scope/paths 参数限定到某个 `.mmd` 文件或目录（相对 `.arch/`），默认扫描全部 `.arch/**/*.mmd`。',
    ].join(''),
    parameters: {
      type: 'object',
      properties: {
        path: {
          type: 'string',
          description: '可选：单个 `.mmd` 文件或目录，相对 `.arch/`（也可带 `.arch/` 前缀）。',
        },
        scope: {
          type: 'string',
          description: '可选：校验范围，同 path，单个文件或目录。',
        },
        paths: {
          type: 'array',
          items: { type: 'string' },
          description: '可选：多个 `.mmd` 文件或目录范围。',
        },
        workspaceRoot: {
          type: 'string',
          description: '可选：工作区根目录；宿主调用通常由会话自动解析，无需传入。',
        },
      },
      additionalProperties: false,
    },
    output: {
      schema: { type: 'object', additionalProperties: true },
      render: renderToolText,
    },
    // The renderer owns a serialized worker; concurrent calls are intentionally
    // not declared safe and are queued/terminated independently.
    isConcurrencySafe: () => false,
    timeoutMs: 60_000,
    execute: async (args, exec) => {
      const service = getService?.() ?? validation
      try {
        return await service.validate(
          targetArg(args, exec),
          scopeArg(args),
          exec?.signal,
        )
      } catch (error) {
        const message = errorText(error)
        const report: DiagramCheckReport = {
          ok: false,
          passed: false,
          allPassed: false,
          status: 'error',
          scope: scopeArg(args) ?? [],
          failures: [],
          summary: { scanned: 0, passed: 0, failed: 0 },
          text: `架构图校验无法执行：${message}`,
        }
        return report
      }
    },
  }
}

export function registerArchDiagramCheckTool(
  tools: ArchDiagramCheckToolRegistrar,
  validation: Pick<DiagramValidation, 'validate'>,
  getService?: () => Pick<DiagramValidation, 'validate'> | undefined,
): () => void {
  return tools.register(createArchDiagramCheckTool(validation, getService))
}
