/**
 * Host entry for `dsh-harness-arch-model-bundle`: mounts `ctx.archModel`.
 * @module dsh-harness-arch-model-bundle
 */

import type { Context } from '@deepseek-ai/cordis'
import { ArchModelService } from './service.ts'
import { registerArchDiagramCheckTool } from './diagram-check-tool.ts'

export {
  ARCH_DIR_NAME,
  ArchAmbiguityError,
  ArchNoWorkspaceError,
  ArchNotFoundError,
  ArchPathError,
  EVOLVE_DIR_NAME,
  inferDiagramKind,
  type ArchComplexityLedger,
  type ArchEdgeDecision,
  type ArchEdgeVerdict,
  type ArchEvolveStrategy,
  type ArchModelChangeEvent,
  type ArchModelChangeReason,
  type ArchLocation,
  type ArchLocationState,
  type ArchProposalApproveResult,
  type ArchProposalFileStatus,
  type ArchProposalStatus,
  type ArchProposalSummary,
  type ArchTree,
  type Diagram,
  type DiagramKind,
  type TreeNode,
} from './types.ts'

export {
  ProposalOverlay,
  ProposalMetadataError,
  normalizeProposalId,
  type ProposalConvergenceSnapshot,
  type ProposalDiagramSelection,
  type ProposalLifecycleRecord,
  type ProposalMetadata,
  type ProposalTreeState,
  type ResolvedCandidateDiagram,
  type ResolvedProposalDiagram,
} from './proposal-overlay.ts'

export {
  ProposalLifecycle,
  ProposalLifecycleError,
  type ProposalWorkspacePort,
  type ProposalLifecycleOverlay,
  type ProposalLifecycleState,
} from './proposal-lifecycle.ts'

export {
  ReviewLedger,
  type AddAnnotationInput,
  type ArchAnnotation,
  type ArchAnnotationKind,
  type ArchAnnotationReply,
  type ArchAnnotationStatus,
  type ReviewMutation,
  type ReviewReadPort,
  type ReviewWriteOperations,
  type ReplyAnnotationInput,
} from './review-ledger.ts'

export {
  ArchModelService,
} from './service.ts'

export {
  ViewQuery,
  buildArchTreeNodes,
  type ViewQueryOperations,
} from './view-query.ts'

export {
  ViewStream,
  type ViewStreamErrorPayload,
  type ViewStreamFrame,
  type ViewStreamFrameType,
  type ViewStreamOpenOptions,
  type ViewStreamSubscription,
} from './view-stream.ts'

export {
  RequestBoundary,
  type BoundaryErrorCode,
  type BoundaryFailure,
  type ProposalLifecycleOperations,
  type RequestOperations,
} from './request-boundary.ts'

export {
  WorkspaceStore,
  type ArchLocatorFactory,
  type ArchModelListener,
  type ArchStoreFactory,
  type ResolvedDiagramRoot,
  type ResolvedTreeRoot,
  type TreeBaselineInspection,
  type WorkspaceStoreOptions,
  type WorkspaceTarget,
} from './workspace-store.ts'

export {
  DiagramRenderAdapter,
  type DiagramFailureStage,
  type DiagramRenderResult,
} from './diagram-render-adapter.ts'

export {
  DiagramValidation,
  type DiagramCheckFailure,
  type DiagramCheckReport,
  type DiagramCheckSummary,
} from './diagram-validation.ts'

export {
  ARCH_DIAGRAM_CHECK_TOOL_NAME,
  createArchDiagramCheckTool,
  registerArchDiagramCheckTool,
  type ArchDiagramCheckToolDefinition,
  type ArchDiagramCheckToolExec,
  type ArchDiagramCheckToolRegistrar,
} from './diagram-check-tool.ts'

export const name = 'arch-model'

function archModelOf(ctx: Context): ArchModelService | undefined {
  // `ctx.get` is the inject-free service lookup; property access on `ctx`
  // requires an explicit inject declaration for that service name.
  return (ctx as unknown as { get(name: string): unknown }).get('archModel') as ArchModelService | undefined
}

export function apply(ctx: Context): void {
  ctx.plugin(ArchModelService)
  // `tools` is optional: load tool registration in a child fiber that waits
  // for the service, without making the core archModel plugin or wire pending.
  // Access to `child.tools` is valid because this child declares the inject.
  ctx.inject(['tools'], (child) => {
    const tools = (child as unknown as {
      tools: import('./diagram-check-tool.ts').ArchDiagramCheckToolRegistrar
    }).tools
    const getService = () => archModelOf(ctx)?.diagramValidation
    const dispose = registerArchDiagramCheckTool(tools, {
      validate: async (target, scope, signal) => {
        const service = getService()
        if (service === undefined) throw new Error('ArchModelService is not initialized.')
        return await service.validate(target, scope, signal)
      },
    }, getService)
    child.effect(() => () => { dispose() })
  })
}
