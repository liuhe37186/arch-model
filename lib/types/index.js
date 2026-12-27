/**
 * Host entry for `dsh-harness-arch-model-bundle`: mounts `ctx.archModel`.
 * @module dsh-harness-arch-model-bundle
 */
import { ArchModelService } from "./service.js";
import { registerArchDiagramCheckTool } from "./diagram-check-tool.js";
export { ARCH_DIR_NAME, ArchAmbiguityError, ArchNoWorkspaceError, ArchNotFoundError, ArchPathError, EVOLVE_DIR_NAME, inferDiagramKind, } from "./types.js";
export { ProposalOverlay, ProposalMetadataError, normalizeProposalId, } from "./proposal-overlay.js";
export { ProposalLifecycle, ProposalLifecycleError, } from "./proposal-lifecycle.js";
export { ReviewLedger, } from "./review-ledger.js";
export { ArchModelService, } from "./service.js";
export { ViewQuery, buildArchTreeNodes, } from "./view-query.js";
export { ViewStream, } from "./view-stream.js";
export { RequestBoundary, } from "./request-boundary.js";
export { WorkspaceStore, } from "./workspace-store.js";
export { DiagramRenderAdapter, } from "./diagram-render-adapter.js";
export { DiagramValidation, } from "./diagram-validation.js";
export { ARCH_DIAGRAM_CHECK_TOOL_NAME, createArchDiagramCheckTool, registerArchDiagramCheckTool, } from "./diagram-check-tool.js";
export const name = 'arch-model';
export function apply(ctx) {
    ctx.plugin(ArchModelService);
    // The host tools registry is optional in non-agent contexts (for example
    // client-side or test contexts). Register lazily when it is available; the
    // execute closure resolves the service at call time.
    const tools = ctx.tools;
    if (tools !== undefined) {
        const getService = () => ctx.archModel?.diagramValidation;
        const dispose = registerArchDiagramCheckTool(tools, {
            validate: async (target, scope, signal) => {
                const service = getService();
                if (service === undefined)
                    throw new Error('ArchModelService is not initialized.');
                return await service.validate(target, scope, signal);
            },
        }, getService);
        if (typeof ctx.effect === 'function') {
            ctx.effect(() => () => { dispose(); });
        }
    }
}
//# sourceMappingURL=index.js.map