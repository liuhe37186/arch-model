window.__ModuleLoader__.load({id:`dsh-harness-arch-model-bundle`,factory:require=>{var module={exports:{}};var exports=module.exports;"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

// lib/types/ui/index.js
var ui_exports = {};
__export(ui_exports, {
  ARCH_MODEL_KIND: () => ARCH_MODEL_KIND,
  ARCH_MODEL_TAB_ID: () => ARCH_MODEL_TAB_ID,
  apply: () => apply,
  inject: () => inject,
  name: () => name
});
module.exports = __toCommonJS(ui_exports);

// lib/types/ui/ArchHeaderAction.js
var import_jsx_runtime2 = require("react/jsx-runtime");

// lib/types/ui/ArchIcon.js
var import_jsx_runtime = require("react/jsx-runtime");
function ArchDiagramIcon({ size = 16, className }) {
  return (0, import_jsx_runtime.jsxs)("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", strokeLinejoin: "round", className, "aria-hidden": "true", children: [(0, import_jsx_runtime.jsx)("rect", { x: "8.5", y: "2.5", width: "7", height: "4.5", rx: "1.2" }), (0, import_jsx_runtime.jsx)("rect", { x: "2.5", y: "16.5", width: "6.5", height: "4.5", rx: "1.2" }), (0, import_jsx_runtime.jsx)("rect", { x: "15", y: "16.5", width: "6.5", height: "4.5", rx: "1.2" }), (0, import_jsx_runtime.jsx)("path", { d: "M12 7v4.5M5.75 16.5v-2.25a1.5 1.5 0 0 1 1.5-1.5h9.5a1.5 1.5 0 0 1 1.5 1.5v2.25" })] });
}
function EvolveBranchIcon({ size = 13, className }) {
  return (0, import_jsx_runtime.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", className, "aria-hidden": "true", children: [(0, import_jsx_runtime.jsx)("circle", { cx: "4.5", cy: "3.5", r: "1.75" }), (0, import_jsx_runtime.jsx)("circle", { cx: "4.5", cy: "12.5", r: "1.75" }), (0, import_jsx_runtime.jsx)("circle", { cx: "11.5", cy: "6.5", r: "1.75" }), (0, import_jsx_runtime.jsx)("path", { d: "M4.5 5.25v5.5M4.5 9.5c0-1.6 1.2-2.2 3-2.5l2.25-.4" })] });
}
function ChatPanelIcon({ size = 13, className }) {
  return (0, import_jsx_runtime.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", className, "aria-hidden": "true", children: [(0, import_jsx_runtime.jsx)("path", { d: "M2.5 3.75A1.75 1.75 0 0 1 4.25 2h7.5A1.75 1.75 0 0 1 13.5 3.75v6A1.75 1.75 0 0 1 11.75 11.5H6.4L3.5 13.8V11.5h-.25A.75.75 0 0 1 2.5 10.75v-7Z" }), (0, import_jsx_runtime.jsx)("path", { d: "M5.5 5.75h5M5.5 8.25h3.2" })] });
}
function MicIcon({ size = 13, className }) {
  return (0, import_jsx_runtime.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", className, "aria-hidden": "true", children: [(0, import_jsx_runtime.jsx)("rect", { x: "5.75", y: "1.75", width: "4.5", height: "7.5", rx: "2.25" }), (0, import_jsx_runtime.jsx)("path", { d: "M3.25 7.5a4.75 4.75 0 0 0 9.5 0M8 12.25v2M5.75 14.25h4.5" })] });
}
function StopSquareIcon({ size = 12, className }) {
  return (0, import_jsx_runtime.jsx)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "currentColor", className, "aria-hidden": "true", children: (0, import_jsx_runtime.jsx)("rect", { x: "3.5", y: "3.5", width: "9", height: "9", rx: "1.75" }) });
}
function VoiceStopIcon({ size = 12, className }) {
  return (0, import_jsx_runtime.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", className, "aria-hidden": "true", children: [(0, import_jsx_runtime.jsx)("circle", { cx: "8", cy: "8", r: "5.5" }), (0, import_jsx_runtime.jsx)("path", { d: "M6 8h4" })] });
}
function ImagePlusIcon({ size = 13, className }) {
  return (0, import_jsx_runtime.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", className, "aria-hidden": "true", children: [(0, import_jsx_runtime.jsx)("rect", { x: "2.5", y: "3", width: "8.5", height: "8", rx: "1.4" }), (0, import_jsx_runtime.jsx)("path", { d: "m3.5 9.3 2.1-2.1 1.8 1.8 1.4-1.4 2 2M12.5 4.75v4M10.5 6.75h4" })] });
}
function SendArrowIcon({ size = 13, className }) {
  return (0, import_jsx_runtime.jsx)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", className, "aria-hidden": "true", children: (0, import_jsx_runtime.jsx)("path", { d: "M8 12.75V3.5M4.25 7 8 3.25 11.75 7" }) });
}
function SlidersIcon({ size = 12, className }) {
  return (0, import_jsx_runtime.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", className, "aria-hidden": "true", children: [(0, import_jsx_runtime.jsx)("path", { d: "M2.5 4.5h7M12 4.5h1.5M2.5 11.5h2M7 11.5h6.5" }), (0, import_jsx_runtime.jsx)("circle", { cx: "10.75", cy: "4.5", r: "1.4" }), (0, import_jsx_runtime.jsx)("circle", { cx: "5.75", cy: "11.5", r: "1.4" })] });
}
function FileTargetIcon({ size = 12, className }) {
  return (0, import_jsx_runtime.jsxs)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round", className, "aria-hidden": "true", children: [(0, import_jsx_runtime.jsx)("path", { d: "M4 2.25h5.25L12.5 5.5v8.25a.75.75 0 0 1-.75.75H4a.75.75 0 0 1-.75-.75V3A.75.75 0 0 1 4 2.25Z" }), (0, import_jsx_runtime.jsx)("path", { d: "M9 2.25V5.5h3.5" })] });
}
function CheckSmallIcon({ size = 11, className }) {
  return (0, import_jsx_runtime.jsx)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", className, "aria-hidden": "true", children: (0, import_jsx_runtime.jsx)("path", { d: "M3.5 8.5 6.5 11.5 12.5 4.75" }) });
}
function CloseSmallIcon({ size = 13, className }) {
  return (0, import_jsx_runtime.jsx)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", className, "aria-hidden": "true", children: (0, import_jsx_runtime.jsx)("path", { d: "M4 4l8 8M12 4l-8 8" }) });
}
function TerminalSmallIcon({ size = 11, className }) {
  return (0, import_jsx_runtime.jsx)("svg", { width: size, height: size, viewBox: "0 0 16 16", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", className, "aria-hidden": "true", children: (0, import_jsx_runtime.jsx)("path", { d: "M3 4.5 6.5 8 3 11.5M8 11.5h5" }) });
}
function GuideArtworkArch() {
  return (0, import_jsx_runtime.jsxs)("svg", { width: "40", height: "40", viewBox: "0 0 40 40", fill: "none", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [(0, import_jsx_runtime.jsx)("rect", { x: "14", y: "5", width: "12", height: "7", rx: "2" }), (0, import_jsx_runtime.jsx)("rect", { x: "4", y: "27", width: "11", height: "7", rx: "2" }), (0, import_jsx_runtime.jsx)("rect", { x: "25", y: "27", width: "11", height: "7", rx: "2" }), (0, import_jsx_runtime.jsx)("path", { d: "M20 12v7M9.5 27v-4a2 2 0 0 1 2-2h17a2 2 0 0 1 2 2v4" })] });
}

// lib/types/ui/ArchWebView.module.css
var ArchWebView_default = {
  root: "ArchWebView_root",
  chatDock: "ArchWebView_chatDock",
  threadPopover: "ArchWebView_threadPopover",
  toolbar: "ArchWebView_toolbar",
  toolbarGroup: "ArchWebView_toolbarGroup",
  pathBreadcrumb: "ArchWebView_pathBreadcrumb",
  liveDot: "ArchWebView_liveDot",
  liveDotOn: "ArchWebView_liveDotOn",
  btn: "ArchWebView_btn",
  btnActive: "ArchWebView_btnActive",
  btnDiffActive: "ArchWebView_btnDiffActive",
  segmented: "ArchWebView_segmented",
  segBtn: "ArchWebView_segBtn",
  segBtnActive: "ArchWebView_segBtnActive",
  diffDot: "ArchWebView_diffDot",
  zoomLabel: "ArchWebView_zoomLabel",
  body: "ArchWebView_body",
  treePane: "ArchWebView_treePane",
  treeHeaderRow: "ArchWebView_treeHeaderRow",
  treeHeaderTitle: "ArchWebView_treeHeaderTitle",
  treeFilterGroup: "ArchWebView_treeFilterGroup",
  treeFilterBtn: "ArchWebView_treeFilterBtn",
  treeFilterBtnActive: "ArchWebView_treeFilterBtnActive",
  treeList: "ArchWebView_treeList",
  treeRow: "ArchWebView_treeRow",
  treeRowSelected: "ArchWebView_treeRowSelected",
  treeChevron: "ArchWebView_treeChevron",
  treeName: "ArchWebView_treeName",
  gitBadgeAdded: "ArchWebView_gitBadgeAdded",
  gitBadgeModified: "ArchWebView_gitBadgeModified",
  gitBadgeDir: "ArchWebView_gitBadgeDir",
  toolbarDiffAdded: "ArchWebView_toolbarDiffAdded",
  toolbarDiffModified: "ArchWebView_toolbarDiffModified",
  kindTag: "ArchWebView_kindTag",
  kindOverview: "ArchWebView_kindOverview",
  kindDomain: "ArchWebView_kindDomain",
  kindFlow: "ArchWebView_kindFlow",
  kindSequence: "ArchWebView_kindSequence",
  kindState: "ArchWebView_kindState",
  kindClass: "ArchWebView_kindClass",
  kindData: "ArchWebView_kindData",
  dirImplTag: "ArchWebView_dirImplTag",
  viewerPane: "ArchWebView_viewerPane",
  stageShell: "ArchWebView_stageShell",
  stage: "ArchWebView_stage",
  stagePanning: "ArchWebView_stagePanning",
  stageWholeSelected: "ArchWebView_stageWholeSelected",
  selectionBar: "ArchWebView_selectionBar",
  selectionBarLabel: "ArchWebView_selectionBarLabel",
  selectionBarBtn: "ArchWebView_selectionBarBtn",
  stageInner: "ArchWebView_stageInner",
  svgWrap: "ArchWebView_svgWrap",
  basic: "ArchWebView_basic",
  "label-container": "ArchWebView_label-container",
  navNotice: "ArchWebView_navNotice",
  sourceWrap: "ArchWebView_sourceWrap",
  sourceCode: "ArchWebView_sourceCode",
  diffWrap: "ArchWebView_diffWrap",
  diffHeaderBar: "ArchWebView_diffHeaderBar",
  diffRefLabel: "ArchWebView_diffRefLabel",
  diffStatAdd: "ArchWebView_diffStatAdd",
  diffStatDel: "ArchWebView_diffStatDel",
  diffNodeCount: "ArchWebView_diffNodeCount",
  diffLinesBox: "ArchWebView_diffLinesBox",
  diffLine: "ArchWebView_diffLine",
  diffLineAdd: "ArchWebView_diffLineAdd",
  diffLineDel: "ArchWebView_diffLineDel",
  diffLineNum: "ArchWebView_diffLineNum",
  diffLineSign: "ArchWebView_diffLineSign",
  diffLineText: "ArchWebView_diffLineText",
  removedNodesStrip: "ArchWebView_removedNodesStrip",
  removedNodesTag: "ArchWebView_removedNodesTag",
  removedNodeChip: "ArchWebView_removedNodeChip",
  errorBanner: "ArchWebView_errorBanner",
  errorTitle: "ArchWebView_errorTitle",
  errorDetail: "ArchWebView_errorDetail",
  emptyState: "ArchWebView_emptyState",
  emptyTitle: "ArchWebView_emptyTitle",
  emptyBody: "ArchWebView_emptyBody",
  headerBtn: "ArchWebView_headerBtn",
  btnAnnotateActive: "ArchWebView_btnAnnotateActive",
  btnPrimary: "ArchWebView_btnPrimary",
  toolbarCountBadge: "ArchWebView_toolbarCountBadge",
  reviewBadge: "ArchWebView_reviewBadge",
  reviewBadgeDir: "ArchWebView_reviewBadgeDir",
  stageAnnotate: "ArchWebView_stageAnnotate",
  svgWrapAnnotate: "ArchWebView_svgWrapAnnotate",
  composerBar: "ArchWebView_composerBar",
  composerRow: "ArchWebView_composerRow",
  composerTargets: "ArchWebView_composerTargets",
  targetChip: "ArchWebView_targetChip",
  targetChipDiagram: "ArchWebView_targetChipDiagram",
  linkBtn: "ArchWebView_linkBtn",
  composerHint: "ArchWebView_composerHint",
  kindPills: "ArchWebView_kindPills",
  kindPill: "ArchWebView_kindPill",
  kindPillActive: "ArchWebView_kindPillActive",
  composerInput: "ArchWebView_composerInput",
  replyInput: "ArchWebView_replyInput",
  voiceInput: "ArchWebView_voiceInput",
  diagramNoteStrip: "ArchWebView_diagramNoteStrip",
  diagramNoteChip: "ArchWebView_diagramNoteChip",
  diagramNoteTag: "ArchWebView_diagramNoteTag",
  diagramNoteAuthor: "ArchWebView_diagramNoteAuthor",
  diagramNoteMsg: "ArchWebView_diagramNoteMsg",
  popoverHeader: "ArchWebView_popoverHeader",
  popoverCloseBtn: "ArchWebView_popoverCloseBtn",
  popoverBody: "ArchWebView_popoverBody",
  popoverFooter: "ArchWebView_popoverFooter",
  popoverActionRow: "ArchWebView_popoverActionRow",
  replyList: "ArchWebView_replyList",
  replyItem: "ArchWebView_replyItem",
  replyText: "ArchWebView_replyText",
  replyCountPill: "ArchWebView_replyCountPill",
  replyInputRow: "ArchWebView_replyInputRow",
  reviewPanel: "ArchWebView_reviewPanel",
  reviewPanelHeader: "ArchWebView_reviewPanelHeader",
  reviewPanelTitleGroup: "ArchWebView_reviewPanelTitleGroup",
  reviewPanelTitle: "ArchWebView_reviewPanelTitle",
  reviewSummary: "ArchWebView_reviewSummary",
  reviewPanelActions: "ArchWebView_reviewPanelActions",
  reviewList: "ArchWebView_reviewList",
  reviewEmpty: "ArchWebView_reviewEmpty",
  reviewItem: "ArchWebView_reviewItem",
  reviewItemActive: "ArchWebView_reviewItemActive",
  reviewItemResolved: "ArchWebView_reviewItemResolved",
  reviewIndex: "ArchWebView_reviewIndex",
  reviewItemBody: "ArchWebView_reviewItemBody",
  reviewItemMeta: "ArchWebView_reviewItemMeta",
  reviewKindPill: "ArchWebView_reviewKindPill",
  reviewAuthorPill: "ArchWebView_reviewAuthorPill",
  authorHuman: "ArchWebView_authorHuman",
  authorAi: "ArchWebView_authorAi",
  reviewTargetPill: "ArchWebView_reviewTargetPill",
  reviewMessage: "ArchWebView_reviewMessage",
  reviewItemActions: "ArchWebView_reviewItemActions",
  miniBtn: "ArchWebView_miniBtn",
  miniBtnDanger: "ArchWebView_miniBtnDanger",
  annKindProposal: "ArchWebView_annKindProposal",
  annKindImpl: "ArchWebView_annKindImpl",
  annKindDrift: "ArchWebView_annKindDrift",
  annKindCommonality: "ArchWebView_annKindCommonality",
  annKindAccidental: "ArchWebView_annKindAccidental",
  annKindDesign: "ArchWebView_annKindDesign",
  annKindQuestion: "ArchWebView_annKindQuestion",
  btnEvolve: "ArchWebView_btnEvolve",
  btnEvolveActive: "ArchWebView_btnEvolveActive",
  evolveDrawer: "ArchWebView_evolveDrawer",
  evolveDrawerHeader: "ArchWebView_evolveDrawerHeader",
  evolveDrawerTitle: "ArchWebView_evolveDrawerTitle",
  evolveFieldRow: "ArchWebView_evolveFieldRow",
  evolveFieldLabel: "ArchWebView_evolveFieldLabel",
  evolveScopeChips: "ArchWebView_evolveScopeChips",
  evolveScopeChip: "ArchWebView_evolveScopeChip",
  evolveScopeChipActive: "ArchWebView_evolveScopeChipActive",
  evolveLeverPills: "ArchWebView_evolveLeverPills",
  evolveLeverPill: "ArchWebView_evolveLeverPill",
  evolveLeverPillActive: "ArchWebView_evolveLeverPillActive",
  evolveHintBadge: "ArchWebView_evolveHintBadge",
  lensBar: "ArchWebView_lensBar",
  lensTabs: "ArchWebView_lensTabs",
  lensTab: "ArchWebView_lensTab",
  lensTabActiveCurrent: "ArchWebView_lensTabActiveCurrent",
  lensTabActiveProposal: "ArchWebView_lensTabActiveProposal",
  lensApprovedBadge: "ArchWebView_lensApprovedBadge",
  lensActions: "ArchWebView_lensActions",
  btnAdopt: "ArchWebView_btnAdopt",
  confirmGroup: "ArchWebView_confirmGroup",
  decisionStrip: "ArchWebView_decisionStrip",
  decisionSummaryRow: "ArchWebView_decisionSummaryRow",
  decisionSummaryLeft: "ArchWebView_decisionSummaryLeft",
  strategyBadge: "ArchWebView_strategyBadge",
  decisionSummaryText: "ArchWebView_decisionSummaryText",
  decisionMetrics: "ArchWebView_decisionMetrics",
  metricPillAccidental: "ArchWebView_metricPillAccidental",
  metricPillCore: "ArchWebView_metricPillCore",
  metricPillEdge: "ArchWebView_metricPillEdge",
  decisionBody: "ArchWebView_decisionBody",
  ledgerGrid: "ArchWebView_ledgerGrid",
  ledgerCol: "ArchWebView_ledgerCol",
  ledgerColTitle: "ArchWebView_ledgerColTitle",
  ledgerList: "ArchWebView_ledgerList",
  ledgerZeroTax: "ArchWebView_ledgerZeroTax",
  edgeSection: "ArchWebView_edgeSection",
  edgeSectionTitle: "ArchWebView_edgeSectionTitle",
  edgeRow: "ArchWebView_edgeRow",
  edgeInfo: "ArchWebView_edgeInfo",
  edgeRuleLine: "ArchWebView_edgeRuleLine",
  edgeCostLine: "ArchWebView_edgeCostLine",
  verdictGroup: "ArchWebView_verdictGroup",
  verdictBtn: "ArchWebView_verdictBtn",
  verdictKeep: "ArchWebView_verdictKeep",
  verdictCut: "ArchWebView_verdictCut",
  verdictDiscuss: "ArchWebView_verdictDiscuss",
  decisionFooter: "ArchWebView_decisionFooter",
  treeRowDeleted: "ArchWebView_treeRowDeleted",
  proposalBadgeDeleted: "ArchWebView_proposalBadgeDeleted",
  proposalBadgeModified: "ArchWebView_proposalBadgeModified",
  proposalBadgeAdded: "ArchWebView_proposalBadgeAdded",
  proposalBadgeDir: "ArchWebView_proposalBadgeDir",
  deletedBanner: "ArchWebView_deletedBanner",
  unchangedBanner: "ArchWebView_unchangedBanner",
  evaporatedInlineRow: "ArchWebView_evaporatedInlineRow",
  evaporatedInlineTag: "ArchWebView_evaporatedInlineTag",
  evaporatedInlineChip: "ArchWebView_evaporatedInlineChip",
  btnChatDock: "ArchWebView_btnChatDock",
  btnChatDockActive: "ArchWebView_btnChatDockActive",
  chatToolbarDot: "ArchWebView_chatToolbarDot",
  archChatPulse: "ArchWebView_archChatPulse",
  chatResizeHandle: "ArchWebView_chatResizeHandle",
  chatHeader: "ArchWebView_chatHeader",
  chatHeaderLeft: "ArchWebView_chatHeaderLeft",
  chatStatusDot: "ArchWebView_chatStatusDot",
  chatStatusDotRunning: "ArchWebView_chatStatusDotRunning",
  chatTitle: "ArchWebView_chatTitle",
  chatStatusLabel: "ArchWebView_chatStatusLabel",
  chatCloseBtn: "ArchWebView_chatCloseBtn",
  chatMessages: "ArchWebView_chatMessages",
  chatEmpty: "ArchWebView_chatEmpty",
  chatEmptyTitle: "ArchWebView_chatEmptyTitle",
  chatEmptyHint: "ArchWebView_chatEmptyHint",
  chatMsgUser: "ArchWebView_chatMsgUser",
  chatMsgContextTag: "ArchWebView_chatMsgContextTag",
  chatMsgUserBody: "ArchWebView_chatMsgUserBody",
  chatMsgAssistant: "ArchWebView_chatMsgAssistant",
  chatMsgStreaming: "ArchWebView_chatMsgStreaming",
  chatMarkdown: "ArchWebView_chatMarkdown",
  chatTextSegment: "ArchWebView_chatTextSegment",
  chatHeading: "ArchWebView_chatHeading",
  chatListItem: "ArchWebView_chatListItem",
  chatListBullet: "ArchWebView_chatListBullet",
  chatBlankLine: "ArchWebView_chatBlankLine",
  chatInlineCode: "ArchWebView_chatInlineCode",
  chatCodeBlock: "ArchWebView_chatCodeBlock",
  chatLink: "ArchWebView_chatLink",
  chatReasoning: "ArchWebView_chatReasoning",
  chatReasoningSummary: "ArchWebView_chatReasoningSummary",
  chatReasoningBody: "ArchWebView_chatReasoningBody",
  chatToolPill: "ArchWebView_chatToolPill",
  chatToolRow: "ArchWebView_chatToolRow",
  chatToolRowIcon: "ArchWebView_chatToolRowIcon",
  chatToolRowRunning: "ArchWebView_chatToolRowRunning",
  chatToolRowError: "ArchWebView_chatToolRowError",
  chatToolName: "ArchWebView_chatToolName",
  chatInterruptedTag: "ArchWebView_chatInterruptedTag",
  chatTurnError: "ArchWebView_chatTurnError",
  chatJumpBottom: "ArchWebView_chatJumpBottom",
  chatComposer: "ArchWebView_chatComposer",
  voiceLiveBanner: "ArchWebView_voiceLiveBanner",
  chatErrorBanner: "ArchWebView_chatErrorBanner",
  chatComposerCard: "ArchWebView_chatComposerCard",
  chatContextRow: "ArchWebView_chatContextRow",
  chatContextShelf: "ArchWebView_chatContextShelf",
  chatContextShelfCompact: "ArchWebView_chatContextShelfCompact",
  chatContextCount: "ArchWebView_chatContextCount",
  chatComposerNotice: "ArchWebView_chatComposerNotice",
  chatNoticeClose: "ArchWebView_chatNoticeClose",
  chatContextChip: "ArchWebView_chatContextChip",
  chatContextChipOn: "ArchWebView_chatContextChipOn",
  chatContextPath: "ArchWebView_chatContextPath",
  chatContextTargets: "ArchWebView_chatContextTargets",
  chatContextGroup: "ArchWebView_chatContextGroup",
  chatSelectionChip: "ArchWebView_chatSelectionChip",
  chatSelectionClear: "ArchWebView_chatSelectionClear",
  voicePulseDot: "ArchWebView_voicePulseDot",
  voiceLiveTimer: "ArchWebView_voiceLiveTimer",
  voiceInterimText: "ArchWebView_voiceInterimText",
  voiceCancelLink: "ArchWebView_voiceCancelLink",
  chatTextarea: "ArchWebView_chatTextarea",
  chatComposerActions: "ArchWebView_chatComposerActions",
  chatVoiceControls: "ArchWebView_chatVoiceControls",
  chatSubmitControls: "ArchWebView_chatSubmitControls",
  chatStopSlot: "ArchWebView_chatStopSlot",
  chatToolbarLabel: "ArchWebView_chatToolbarLabel",
  chatVoiceBtn: "ArchWebView_chatVoiceBtn",
  chatVoiceBtnRecording: "ArchWebView_chatVoiceBtnRecording",
  chatVoiceBtnUnavailable: "ArchWebView_chatVoiceBtnUnavailable",
  chatVoiceUnavailableDot: "ArchWebView_chatVoiceUnavailableDot",
  chatVoiceGearBtn: "ArchWebView_chatVoiceGearBtn",
  chatVoiceGearBtnActive: "ArchWebView_chatVoiceGearBtnActive",
  chatStopBtn: "ArchWebView_chatStopBtn",
  chatSendBtn: "ArchWebView_chatSendBtn",
  voiceSettingsPopover: "ArchWebView_voiceSettingsPopover",
  voiceSettingsHeader: "ArchWebView_voiceSettingsHeader",
  voiceStatusLine: "ArchWebView_voiceStatusLine",
  voiceStatusUnavailable: "ArchWebView_voiceStatusUnavailable",
  voiceField: "ArchWebView_voiceField",
  voiceFieldRow: "ArchWebView_voiceFieldRow",
  voiceSelect: "ArchWebView_voiceSelect",
  voiceCheckbox: "ArchWebView_voiceCheckbox",
  chatSpinner: "ArchWebView_chatSpinner",
  archChatSpin: "ArchWebView_archChatSpin",
  chatPendingCard: "ArchWebView_chatPendingCard",
  chatPendingCardCollapsed: "ArchWebView_chatPendingCardCollapsed",
  chatPendingRow: "ArchWebView_chatPendingRow",
  chatPendingLabel: "ArchWebView_chatPendingLabel",
  chatPendingContent: "ArchWebView_chatPendingContent",
  chatPendingQuestion: "ArchWebView_chatPendingQuestion",
  chatPendingMeta: "ArchWebView_chatPendingMeta",
  chatPendingOptions: "ArchWebView_chatPendingOptions",
  chatPendingOption: "ArchWebView_chatPendingOption",
  chatPendingOptionSelected: "ArchWebView_chatPendingOptionSelected",
  chatPendingActions: "ArchWebView_chatPendingActions",
  chatPendingToggle: "ArchWebView_chatPendingToggle",
  chatPendingReveal: "ArchWebView_chatPendingReveal",
  chatPendingAction: "ArchWebView_chatPendingAction",
  chatFeedbackBtn: "ArchWebView_chatFeedbackBtn",
  chatImageAddBtn: "ArchWebView_chatImageAddBtn",
  chatImageRemove: "ArchWebView_chatImageRemove",
  chatImageHint: "ArchWebView_chatImageHint",
  chatImageTray: "ArchWebView_chatImageTray",
  chatUploadTray: "ArchWebView_chatUploadTray",
  chatImageStrip: "ArchWebView_chatImageStrip",
  chatImageCount: "ArchWebView_chatImageCount",
  chatImageChip: "ArchWebView_chatImageChip",
  chatUploadItem: "ArchWebView_chatUploadItem",
  chatImageChipThumb: "ArchWebView_chatImageChipThumb",
  chatImageChipName: "ArchWebView_chatImageChipName",
  chatImageChipStatus: "ArchWebView_chatImageChipStatus",
  chatImageGroup: "ArchWebView_chatImageGroup",
  chatImageThumb: "ArchWebView_chatImageThumb",
  chatImageFallback: "ArchWebView_chatImageFallback"
};

// lib/types/ui/ArchHeaderAction.js
function ArchHeaderAction(props) {
  const { sessionId, openArchTab, t } = props;
  return (0, import_jsx_runtime2.jsxs)("button", { type: "button", className: ArchWebView_default.headerBtn, title: t("header.tooltip"), onClick: () => {
    openArchTab(sessionId);
  }, "data-arch-model-open": true, children: [(0, import_jsx_runtime2.jsx)(ArchDiagramIcon, { size: 14 }), (0, import_jsx_runtime2.jsx)("span", { children: t("header.button") })] });
}

// lib/types/ui/ArchWebView.js
var import_jsx_runtime10 = require("react/jsx-runtime");
var import_react9 = require("react");

// lib/types/ui/evolve-prompts.js
var LEVER_DESCRIPTIONS = {
  localize: "\u4EC5\u6536\u62E2\u8FB9\u754C\uFF08\u4E0D\u52A8\u4EA7\u54C1\u8BED\u4E49\u4E0E\u73B0\u6709\u9700\u6C42\uFF0C\u53EA\u538B\u5236\u67B6\u6784\u5076\u53D1\u590D\u6742\u5EA6\u5E76\u6DF1\u6A21\u5757\u9694\u79BB\u6838\u5FC3\u672C\u8D28\uFF09",
  "question-edge": "\u5141\u8BB8\u8D28\u8BE2\u8FB9\u7F18\u9700\u6C42 E_edge\uFF08\u53EF\u8BC6\u522B\u9AD8\u4EE3\u4EF7\u4F4E\u6536\u76CA\u7684\u8FB9\u7F18\u89C4\u5219/\u5386\u53F2\u5305\u88B1\uFF0C\u7B97\u6E05\u67B6\u6784\u4EE3\u4EF7\u8D26\u5355\u4EA4\u6211\u88C1\u51B3\uFF09",
  paradigm: "\u5141\u8BB8\u8303\u5F0F\u8DC3\u8FC1\uFF08\u653E\u5F00\u624B\u811A\u91CD\u5851\u5E95\u5C42\u771F\u76F8\u6E90\u3001\u72B6\u6001\u6A21\u578B\u6216\u6A21\u5757\u5212\u5206\uFF0C\u540C\u65F6\u6807\u51FA\u53EF\u7CBE\u70BC\u7684\u9AD8\u4EE3\u4EF7\u8FB9\u7F18\u9700\u6C42\uFF09"
};
function isHumanAuthor(author) {
  const lower = author.trim().toLowerCase();
  return lower === "human" || lower === "user";
}
function collectHumanAnnotations(annotations) {
  return annotations.filter((a) => a.status === "open" && (isHumanAuthor(a.author) || a.replies.some((r) => isHumanAuthor(r.author))));
}
function buildEvolveLaunchPrompt(options) {
  const scopeList = options.scopes.length > 0 ? options.scopes.map((s) => s.startsWith(".arch/") ? s : `.arch/${s}`) : [".arch/"];
  const lines = [
    `\u8BF7\u4F7F\u7528 arch-evolve Skill \u5BF9\u4EE5\u4E0B\u67B6\u6784\u4F5C\u7528\u57DF\u6267\u884C\u5F52\u96F6\u67B6\u6784\u6F14\u8FDB\uFF1A`,
    `- \u4F5C\u7528\u57DF\uFF1A${scopeList.join(", ")}`,
    `- \u6F14\u8FDB\u6760\u6746\uFF1A${LEVER_DESCRIPTIONS[options.lever]}`
  ];
  const trimmedIntuition = options.intuition.trim();
  if (trimmedIntuition.length > 0) {
    lines.push(`- \u76F4\u89C9\u7126\u70B9\uFF1A${trimmedIntuition}`);
  }
  if (options.currentDiagramPath !== null && options.currentHumanAnnotations.length > 0) {
    lines.push(`- \u56FE\u4E0A\u4EBA\u5DE5\u7126\u70B9\u6279\u6CE8\uFF08.arch/${options.currentDiagramPath}\uFF09\uFF1A`);
    for (const ann of options.currentHumanAnnotations) {
      const targetStr = ann.targets.join(",");
      lines.push(`  - [${ann.kind}] @${targetStr}: ${ann.message}`);
      for (const rep of ann.replies) {
        if (isHumanAuthor(rep.author)) {
          lines.push(`    - \u4EBA\u5DE5\u56DE\u590D\uFF1A${rep.message}`);
        }
      }
    }
  }
  lines.push(`\u8BF7\u5B8C\u6210\u6E90\u7801\u56E0\u679C\u53D6\u8BC1\u540E\uFF0C\u5C06\u590D\u6742\u5EA6 X \u5149\u4EE5 %% @review \u6807\u5728\u73B0\u72B6\u56FE\u4E0A\uFF0C\u5E76\u5C06\u7406\u60F3\u6F14\u8FDB\u65B9\u6848\u5199\u5165 .arch/.evolve/<proposal-id>/\uFF08\u542B proposal.yml\uFF09\u4F9B\u6211\u5728\u53F3\u4FA7\u67B6\u6784\u770B\u677F\u76F4\u63A5\u5168\u5BBD\u5207\u6362\u5BF9\u6BD4\uFF1B\u4F1A\u8BDD\u4E2D\u4EC5\u8F93\u51FA\u6781\u7B80\u5BFC\u89C8\u5E76\u7B49\u5F85\u6211\u62CD\u677F\u3002`);
  return lines.join("\n");
}
var VERDICT_LABEL = {
  keep: "\u4FDD\u7559\uFF08\u6309 E_core \u6DF1\u6A21\u5757\u5C01\u88C5\uFF09",
  cut: "\u780D\u6389 / \u7B80\u5316\u8BED\u4E49",
  discuss: "\u5F85\u8BA8\u8BBA",
  pending: "\u6682\u672A\u62CD\u677F"
};
function buildProposalFeedbackPrompt(options) {
  const lines = [
    `\u6211\u5DF2\u5728\u67B6\u6784\u770B\u677F\u4E0A\u5B8C\u6210\u4E86\u5BF9\u6F14\u8FDB\u65B9\u6848\u300C${options.proposal.title}\u300D\uFF08id: ${options.proposal.id}\uFF09\u7684\u6279\u793A\uFF0C\u8BF7\u636E\u6B64\u8FED\u4EE3\u66F4\u65B0 .arch/.evolve/${options.proposal.id}/\uFF1A`
  ];
  if (options.proposal.edgeDecisions.length > 0) {
    lines.push("- E_edge \u8FB9\u7F18\u9700\u6C42\u88C1\u51B3\uFF1A");
    for (const edge of options.proposal.edgeDecisions) {
      const loc = edge.diagram.length > 0 ? ` [${edge.diagram} @${edge.targets.join(",")}]` : "";
      lines.push(`  - (${edge.id})${loc} ${edge.rule} \u2192 ${VERDICT_LABEL[edge.verdict] ?? edge.verdict}`);
    }
  }
  if (options.currentDiagramPath !== null && options.humanAnnotations.length > 0) {
    lines.push(`- \u65B9\u6848\u56FE\u4E0A\u7684\u65B0\u6279\u6CE8\uFF08${options.currentDiagramPath}\uFF09\uFF1A`);
    for (const ann of options.humanAnnotations) {
      lines.push(`  - [${ann.kind}] @${ann.targets.join(",")}: ${ann.message}`);
      for (const rep of ann.replies) {
        if (isHumanAuthor(rep.author)) {
          lines.push(`    - \u4EBA\u5DE5\u56DE\u590D\uFF1A${rep.message}`);
        }
      }
    }
  }
  lines.push("\u66F4\u65B0\u5B8C\u6210\u540E\u76F4\u63A5\u5728\u770B\u677F\u70ED\u5237\u65B0\uFF0C\u5E76\u5728\u4F1A\u8BDD\u4E2D\u7528\u51E0\u53E5\u8BDD\u8BF4\u660E\u53D8\u52A8\u70B9\u3002");
  return lines.join("\n");
}
function buildDiagramNotesFeedbackPrompt(options) {
  const header = options.proposalId !== null ? `\u6211\u5728\u6F14\u8FDB\u65B9\u6848\u300C${options.proposalId}\u300D\u7684 .arch/${options.diagramPath} \u4E0A\u66F4\u65B0\u4E86\u4EE5\u4E0B\u6279\u6CE8\u4E0E\u56DE\u590D\uFF0C\u8BF7\u67E5\u770B\u5E76\u636E\u6B64\u7EE7\u7EED\u6F14\u8FDB\uFF1A` : `\u6211\u5728 .arch/${options.diagramPath} \u4E0A\u66F4\u65B0\u4E86\u4EE5\u4E0B\u56FE\u4E0A\u6279\u6CE8\u4E0E\u56DE\u590D\uFF0C\u8BF7\u67E5\u770B\u5E76\u5904\u7406\uFF1A`;
  const lines = [header];
  for (const ann of options.humanAnnotations) {
    lines.push(`- [${ann.kind}] @${ann.targets.join(",")}: ${ann.message}`);
    for (const rep of ann.replies) {
      if (isHumanAuthor(rep.author)) {
        lines.push(`  - \u4EBA\u5DE5\u56DE\u590D\uFF1A${rep.message}`);
      }
    }
  }
  return lines.join("\n");
}
function buildApproveHandoffPrompt(result) {
  const lines = [
    `\u6211\u5DF2\u5728\u67B6\u6784\u770B\u677F\u6279\u51C6\u6F14\u8FDB\u65B9\u6848\u300C${result.title}\u300D\uFF08id: ${result.proposalId}\uFF09\u4F5C\u4E3A\u672C\u6B21\u6F14\u8FDB\u76EE\u6807 M*\uFF08status: approved\uFF09\u3002`,
    `\u6B63\u5F0F .arch/\uFF08\u73B0\u72B6 M\uFF09\u4E0E\u56FE\u4E0A\u5168\u90E8 %% @review \u6279\u6CE8/\u56DE\u590D\u5747\u5DF2\u539F\u6837\u4FDD\u7559\uFF0C\u672A\u505A\u76F4\u63A5\u8986\u76D6\uFF1B.arch/.evolve/${result.proposalId}/ \u4E5F\u4FDD\u7559\u4F5C\u4E3A\u76EE\u6807\u53C2\u7167\u3002`
  ];
  const targetDiagrams = [...result.modifiedDiagrams, ...result.addedDiagrams];
  if (targetDiagrams.length > 0) {
    lines.push(`- \u5F85\u6F14\u5316\u6536\u655B\u56FE\u8C31\uFF08${targetDiagrams.length} \u5F20\uFF09\uFF1A${targetDiagrams.map((p) => `.arch/${p}`).join(", ")}`);
  }
  if (result.deletedDiagrams.length > 0) {
    lines.push(`- \u4EE3\u7801\u79FB\u9664\u540E\u5F85\u84B8\u53D1\u65E7\u56FE\uFF1A${result.deletedDiagrams.map((p) => `.arch/${p}`).join(", ")}`);
  }
  const decided = result.edgeDecisions.filter((d) => d.verdict !== "pending");
  if (decided.length > 0) {
    lines.push("- \u5DF2\u62CD\u677F\u8FB9\u7F18\u7EA6\u675F\uFF08E_edge\uFF09\uFF1A");
    for (const d of decided) {
      lines.push(`  - [${d.id}] ${VERDICT_LABEL[d.verdict] ?? d.verdict}\uFF1A${d.rule}`);
    }
  }
  lines.push("\u8BF7\u6309 arch-evolve Phase 4 + arch-modeling \u6267\u884C\u300C\u53CC\u56FE\u5BF9\u7167\u6E10\u8FDB\u6F14\u5316\u300D\uFF1A1) \u5207\u52FF\u9884\u5148\u7528\u76EE\u6807\u56FE\u8986\u76D6\u6B63\u5F0F .arch/\uFF0C\u59CB\u7EC8\u4FDD\u6301\u6B63\u5F0F .arch/ \u8BDA\u5B9E\u53CD\u6620\u5F53\u524D\u4EE3\u7801\uFF1B2) \u7ED3\u5408\u6B63\u5F0F .arch/ \u4E0A\u7684\u5168\u90E8 %% @review \u8BC1\u636E\u4E0E .arch/.evolve/ \u4E2D\u7684\u76EE\u6807 M*\uFF0C\u6309\u5782\u76F4\u5207\u7247\u4E00\u5C0F\u6B65\u4E00\u5C0F\u6B65\u91CD\u6784\u4EE3\u7801\u5E76\u8DD1\u901A\u6D4B\u8BD5\uFF1B3) \u6BCF\u843D\u5B8C\u4E00\u4E2A\u5207\u7247\uFF0C\u540C\u6B65\u63A8\u8FDB\u6B63\u5F0F .arch/ \u5BF9\u5E94\u56FE\u8C31\uFF0C\u5E76\u628A\u8BE5\u5207\u7247\u89E3\u51B3\u7684 %% @review \u6279\u6CE8\u9010\u6761\u6807\u4E3A status=resolved\uFF08\u770B\u677F\u4F1A\u5B9E\u65F6\u8FFD\u8E2A\u4E0E\u76EE\u6807 M* \u7684\u5269\u4F59\u5DEE\u5F02\u6536\u655B\u8FDB\u5EA6\uFF09\uFF1B4) \u5168\u90E8\u5207\u7247\u6536\u655B\u4E14\u9636\u6BB5 2 \u56FE-\u7801\u7EC8\u5BA1\u786E\u8BA4\u65E0 kind=drift / kind=accidental \u540E\uFF0C\u901A\u77E5\u6211\u5F52\u6863\u6E05\u7A7A .arch/.evolve/\u3002");
  return lines.join("\n");
}

// lib/types/ui/board-state.js
var EMPTY_HISTORY = { entries: [], index: -1 };
function createBoardState() {
  return {
    selectedPath: null,
    collapsedDirs: /* @__PURE__ */ new Set(),
    seenImplDirs: /* @__PURE__ */ new Set(),
    onlyChanged: false,
    history: EMPTY_HISTORY
  };
}
function resetBoardState() {
  return createBoardState();
}
function isImplDir(node) {
  return node.type === "DIR" && node.name.toLowerCase() === "impl";
}
function collectDiagramPaths(nodes) {
  const result = [];
  const visit = (items) => {
    for (const node of items) {
      if (node.type === "DIAGRAM")
        result.push(node.path);
      else
        visit(node.children);
    }
  };
  visit(nodes);
  return result;
}
function collectImplDirPaths(nodes) {
  const dirs = [];
  const visit = (items) => {
    for (const node of items) {
      if (node.type === "DIR") {
        if (isImplDir(node))
          dirs.push(node.path);
        visit(node.children);
      }
    }
  };
  visit(nodes);
  return dirs;
}
function filterChangedTreeNodes(nodes) {
  const filtered = [];
  for (const node of nodes) {
    if (node.type === "DIAGRAM") {
      if (node.gitStatus !== void 0 || node.proposalStatus !== void 0)
        filtered.push(node);
    } else {
      const children = filterChangedTreeNodes(node.children);
      if (children.length > 0)
        filtered.push({ ...node, children });
    }
  }
  return filtered;
}
function pickInitialDiagram(nodes) {
  const all = collectDiagramPaths(nodes);
  if (all.length === 0)
    return null;
  const rootOverview = all.find((p) => p === "context.mmd" || p === "overview.mmd");
  if (rootOverview !== void 0)
    return rootOverview;
  const archFirst = all.find((p) => !p.split("/").some((seg) => seg.toLowerCase() === "impl"));
  return archFirst ?? all[0];
}
function ancestorDirs(diagramPath) {
  const parts = diagramPath.split("/");
  if (parts.length <= 1)
    return [];
  const result = [];
  for (let i = 1; i < parts.length; i += 1)
    result.push(parts.slice(0, i).join("/"));
  return result;
}
function candidateLensPlan(proposal, selectedPath) {
  if (proposal === null)
    return { onlyChanged: false, targetPath: null, notice: null };
  const changed = proposalChangedDiagrams(proposal);
  if (changed.length === 0) {
    return { onlyChanged: false, targetPath: null, notice: "no-changes" };
  }
  if (selectedPath !== null && changed.includes(selectedPath)) {
    return { onlyChanged: true, targetPath: null, notice: null };
  }
  return { onlyChanged: true, targetPath: changed[0], notice: "jumped" };
}
function proposalChangedDiagrams(proposal) {
  const all = [
    ...proposal.modifiedDiagrams,
    ...proposal.addedDiagrams,
    ...proposal.deletedDiagrams
  ];
  const unique = [...new Set(all)];
  const priority = (path) => {
    const lower = path.toLowerCase();
    const file = lower.slice(lower.lastIndexOf("/") + 1);
    if (file === "context.mmd")
      return 0;
    if (file === "domain.mmd")
      return 1;
    if (file.startsWith("class") || file === "dto.mmd")
      return 2;
    if (file.startsWith("flow"))
      return 3;
    if (file.startsWith("seq"))
      return 4;
    return 5;
  };
  return unique.sort((a, b) => priority(a) - priority(b) || a.localeCompare(b));
}
function displayedTreeNodes(state, tree) {
  if (tree === null)
    return [];
  if (state.onlyChanged) {
    const filtered = filterChangedTreeNodes(tree.nodes);
    if (filtered.length > 0)
      return filtered;
  }
  return tree.nodes;
}
function expandAncestors(collapsed, path) {
  const ancestors = ancestorDirs(path);
  if (ancestors.length === 0)
    return collapsed;
  let changed = false;
  for (const dir of ancestors) {
    if (collapsed.has(dir)) {
      changed = true;
      break;
    }
  }
  if (!changed)
    return collapsed;
  const next = new Set(collapsed);
  for (const dir of ancestors)
    next.delete(dir);
  return next;
}
function navigate(state, path, options) {
  const collapsedDirs = options?.expandAncestors === false ? state.collapsedDirs : expandAncestors(state.collapsedDirs, path);
  let history = state.history;
  if (options?.pushHistory !== false) {
    const current = history.index >= 0 ? history.entries[history.index] : void 0;
    if (current !== path) {
      const trimmed = history.index >= 0 ? history.entries.slice(0, history.index + 1) : [];
      const entries = [...trimmed, path];
      history = { entries, index: entries.length - 1 };
    }
  }
  return { ...state, selectedPath: path, collapsedDirs, history };
}
function applyTreeArrival(state, tree) {
  const implDirs = collectImplDirPaths(tree.nodes);
  const unseen = implDirs.filter((dir) => !state.seenImplDirs.has(dir));
  const seenImplDirs = unseen.length === 0 ? state.seenImplDirs : /* @__PURE__ */ new Set([...state.seenImplDirs, ...implDirs]);
  let collapsedDirs = state.collapsedDirs;
  if (unseen.length > 0) {
    const nextCollapsed = new Set(state.collapsedDirs);
    for (const dir of unseen)
      nextCollapsed.add(dir);
    collapsedDirs = nextCollapsed;
  }
  const hasChanged = filterChangedTreeNodes(tree.nodes).length > 0;
  const onlyChanged = state.onlyChanged && hasChanged;
  const allPaths = collectDiagramPaths(tree.nodes);
  const selectedPath = state.selectedPath !== null && allPaths.includes(state.selectedPath) ? state.selectedPath : pickInitialDiagram(tree.nodes);
  let history = state.history;
  if (selectedPath !== null && history.entries.length === 0) {
    history = { entries: [selectedPath], index: 0 };
  }
  return {
    ...state,
    seenImplDirs,
    collapsedDirs,
    onlyChanged,
    selectedPath,
    history
  };
}
function reduceBoardState(state, event) {
  switch (event.type) {
    case "workspace-switch":
      return resetBoardState();
    case "tree-arrived":
      return applyTreeArrival(state, event.tree);
    case "navigate":
      return navigate(state, event.path, event);
    case "back": {
      if (state.history.index <= 0)
        return state;
      const index = state.history.index - 1;
      const path = state.history.entries[index];
      if (path === void 0)
        return state;
      return {
        ...state,
        selectedPath: path,
        collapsedDirs: expandAncestors(state.collapsedDirs, path),
        history: { ...state.history, index }
      };
    }
    case "forward": {
      if (state.history.index < 0 || state.history.index >= state.history.entries.length - 1)
        return state;
      const index = state.history.index + 1;
      const path = state.history.entries[index];
      if (path === void 0)
        return state;
      return {
        ...state,
        selectedPath: path,
        collapsedDirs: expandAncestors(state.collapsedDirs, path),
        history: { ...state.history, index }
      };
    }
    case "toggle-dir": {
      const next = new Set(state.collapsedDirs);
      if (next.has(event.path))
        next.delete(event.path);
      else
        next.add(event.path);
      return { ...state, collapsedDirs: next };
    }
    case "set-only-changed":
      return event.value ? { ...state, onlyChanged: true } : { ...state, onlyChanged: false };
    case "candidate-lens": {
      const plan = candidateLensPlan(event.proposal, state.selectedPath);
      if (!plan.onlyChanged)
        return { ...state, onlyChanged: false };
      const next = { ...state, onlyChanged: true };
      return plan.targetPath !== null ? navigate(next, plan.targetPath, { pushHistory: true, expandAncestors: true }) : next;
    }
  }
}

// lib/types/ui/nav-links.js
function normalizePosix(raw) {
  const parts = raw.replace(/\\/g, "/").split("/");
  const stack = [];
  for (const part of parts) {
    if (part === "" || part === ".")
      continue;
    if (part === "..") {
      if (stack.length > 0)
        stack.pop();
      continue;
    }
    stack.push(part);
  }
  return stack.join("/");
}
function dirnamePosix(path) {
  const idx = path.lastIndexOf("/");
  return idx === -1 ? "" : path.slice(0, idx);
}
function indexTree(nodes) {
  const diagrams = /* @__PURE__ */ new Set();
  const dirs = /* @__PURE__ */ new Map();
  const visit = (items) => {
    for (const node of items) {
      if (node.type === "DIAGRAM") {
        diagrams.add(node.path);
      } else {
        dirs.set(node.path, node.children);
        visit(node.children);
      }
    }
  };
  visit(nodes);
  return { diagrams, dirs };
}
function pickEntryDiagramInDir(children) {
  const directDiagrams = children.filter((n) => n.type === "DIAGRAM");
  const preferredNames = ["context.mmd", "overview.mmd", "domain.mmd", "flow.mmd"];
  for (const name2 of preferredNames) {
    const found = directDiagrams.find((d) => d.name.toLowerCase() === name2);
    if (found !== void 0)
      return found.path;
  }
  if (directDiagrams.length > 0)
    return directDiagrams[0].path;
  const queue = [...children];
  let firstAny = null;
  while (queue.length > 0) {
    const cur = queue.shift();
    if (cur.type === "DIAGRAM") {
      if (firstAny === null)
        firstAny = cur.path;
      if (!cur.path.split("/").some((seg) => seg.toLowerCase() === "impl"))
        return cur.path;
    } else {
      queue.push(...cur.children);
    }
  }
  return firstAny;
}
function resolveExactCandidate(candidate, diagrams, dirs) {
  const clean = normalizePosix(candidate);
  if (clean.length === 0)
    return null;
  if (diagrams.has(clean))
    return clean;
  const dirChildren = dirs.get(clean);
  if (dirChildren !== void 0)
    return pickEntryDiagramInDir(dirChildren);
  return null;
}
function resolveDiagramLink(rawHref, currentPath, tree) {
  const trimmed = rawHref.trim();
  if (trimmed.length === 0)
    return { kind: "missing", rawHref };
  if (/^(?:https?:|mailto:)/i.test(trimmed)) {
    return { kind: "external", url: trimmed };
  }
  if (tree === null)
    return { kind: "missing", rawHref };
  const withoutFrag = trimmed.split(/[?#]/, 1)[0] ?? "";
  const stripped = withoutFrag.replace(/^\/\.arch\//i, "").replace(/^\.arch\//i, "");
  const { diagrams, dirs } = indexTree(tree.nodes);
  if (stripped === "" || stripped === "/" || stripped === ".") {
    const rootEntry = pickEntryDiagramInDir(tree.nodes);
    return rootEntry !== null ? { kind: "diagram", path: rootEntry } : { kind: "missing", rawHref };
  }
  let candidate;
  if (stripped.startsWith("./") || stripped.startsWith("../")) {
    if (currentPath === null)
      return { kind: "missing", rawHref };
    const currentDir = dirnamePosix(currentPath);
    candidate = currentDir.length > 0 ? `${currentDir}/${stripped}` : stripped;
  } else if (stripped.startsWith("/")) {
    candidate = stripped.slice(1);
  } else {
    candidate = stripped;
  }
  const hit = resolveExactCandidate(candidate, diagrams, dirs);
  return hit !== null ? { kind: "diagram", path: hit } : { kind: "missing", rawHref };
}

// lib/types/ui/svg-annotations.js
var SVG_NS = "http://www.w3.org/2000/svg";
function kindPalette(kind) {
  switch (kind) {
    case "proposal":
      return { stroke: "#10b981", fill: "rgba(16, 185, 129, 0.11)", badgeBg: "#059669" };
    case "impl":
      return { stroke: "#06b6d4", fill: "rgba(6, 182, 212, 0.12)", badgeBg: "#0891b2" };
    case "drift":
      return { stroke: "#ef4444", fill: "rgba(239, 68, 68, 0.11)", badgeBg: "#dc2626" };
    case "commonality":
      return { stroke: "#a855f7", fill: "rgba(168, 85, 247, 0.11)", badgeBg: "#9333ea" };
    case "accidental":
      return { stroke: "#ec4899", fill: "rgba(236, 72, 153, 0.12)", badgeBg: "#db2777" };
    case "question":
      return { stroke: "#3b82f6", fill: "rgba(59, 130, 246, 0.11)", badgeBg: "#2563eb" };
    case "design":
    default:
      return { stroke: "#f59e0b", fill: "rgba(245, 158, 11, 0.11)", badgeBg: "#d97706" };
  }
}
function cleanLabel(raw) {
  return (raw ?? "").replace(/\s+/g, " ").trim();
}
function extractNodeIdFromDomId(domId, diagramId = "") {
  if (domId.length === 0)
    return null;
  const normalized = diagramId.length > 0 && domId.startsWith(`${diagramId}-`) ? domId.slice(diagramId.length + 1) : domId;
  const fc = /(?:^|-)flowchart-(.+)-\d+$/.exec(normalized);
  if (fc !== null && fc[1])
    return fc[1];
  const cls = /(?:^|-)classId-(.+)-\d+$/.exec(normalized);
  if (cls !== null && cls[1])
    return cls[1];
  const st = /(?:^|-)state-(.+)-\d+$/.exec(normalized);
  if (st !== null && st[1]) {
    if (st[1] === "root_start" || st[1] === "root_end")
      return null;
    return st[1];
  }
  const er = /(?:^|-)entity-(.+)-\d+$/.exec(normalized);
  if (er !== null && er[1])
    return er[1];
  return normalized;
}
function stampInteractiveTargets(svgEl) {
  const index = /* @__PURE__ */ new Map();
  const diagramId = svgEl.getAttribute("id") ?? "";
  const register = (el, id, label) => {
    const cleanId = id.trim();
    if (cleanId.length === 0)
      return;
    el.setAttribute("data-arch-node-id", cleanId);
    if (label.length > 0) {
      el.setAttribute("data-arch-node-label", label.slice(0, 120));
    }
    if (!index.has(cleanId)) {
      index.set(cleanId, el);
    }
  };
  const nodeEls = svgEl.querySelectorAll('g.node[id], g.statediagram-state[id], g[id*="entity-"]');
  for (const el of nodeEls) {
    const dataId = el.getAttribute("data-id") ?? "";
    const domId = el.getAttribute("id") ?? "";
    const nodeId = dataId.length > 0 ? dataId : extractNodeIdFromDomId(domId, diagramId);
    if (nodeId === null)
      continue;
    const erLabel = domId.includes("entity-") ? el.querySelector("text.entityLabel, .er.entityLabel, .nodeLabel, text")?.textContent : void 0;
    register(el, nodeId, cleanLabel(erLabel ?? el.textContent));
  }
  const clusterEls = svgEl.querySelectorAll("g.cluster[id], g.statediagram-cluster[id]");
  for (const el of clusterEls) {
    const dataId = el.getAttribute("data-id") ?? "";
    const domId = el.getAttribute("id") ?? "";
    const clusterId = dataId.length > 0 ? dataId : extractNodeIdFromDomId(domId, diagramId);
    if (clusterId === null || /^subGraph\d+$/i.test(clusterId))
      continue;
    const labelEl = el.querySelector(".cluster-label, .nodeLabel, text");
    register(el, clusterId, cleanLabel(labelEl?.textContent ?? clusterId));
  }
  const participantGroups = svgEl.querySelectorAll('g[data-et="participant"][data-id]');
  for (const g of participantGroups) {
    const name2 = g.getAttribute("data-id") ?? "";
    if (name2.length === 0)
      continue;
    register(g, name2, cleanLabel(g.textContent) || name2);
  }
  const actorTopRects = svgEl.querySelectorAll("rect.actor-top[name]");
  for (const rect of actorTopRects) {
    const name2 = rect.getAttribute("name") ?? "";
    if (name2.length === 0 || index.has(name2))
      continue;
    const parentG = rect.parentElement;
    const targetEl = parentG !== null && parentG.tagName.toLowerCase() === "g" ? parentG : rect;
    register(targetEl, name2, cleanLabel(targetEl.textContent) || name2);
  }
  const messageTexts = svgEl.querySelectorAll("text.messageText");
  let stepIdx = 0;
  for (const textEl of messageTexts) {
    stepIdx += 1;
    textEl.setAttribute("data-arch-seq-step", String(stepIdx));
    register(textEl, `#${stepIdx}`, cleanLabel(textEl.textContent));
  }
  return index;
}
function normalizeStepToken(token) {
  const m = /^(?:#|step:?)\s*(\d+)$/i.exec(token.trim());
  return m !== null ? `#${m[1]}` : null;
}
function expandTargetTokens(rawTargets) {
  const expanded = [];
  const seen = /* @__PURE__ */ new Set();
  const pushUnique = (tok) => {
    if (tok.length > 0 && !seen.has(tok)) {
      seen.add(tok);
      expanded.push(tok);
    }
  };
  for (const raw of rawTargets) {
    const clean = raw.trim().replace(/^@+/, "");
    if (clean.length === 0)
      continue;
    const range = /^(?:#|step:?)\s*(\d+)\s*(?:-|\.\.|~)\s*#?(\d+)$/i.exec(clean);
    if (range !== null) {
      const a = Number(range[1]);
      const b = Number(range[2]);
      if (Number.isFinite(a) && Number.isFinite(b) && a > 0 && b > 0) {
        const start = Math.min(a, b);
        const end = Math.min(Math.max(a, b), start + 199);
        for (let step = start; step <= end; step += 1) {
          pushUnique(`#${step}`);
        }
        continue;
      }
    }
    pushUnique(clean);
  }
  return expanded;
}
function resolveTargetElement(svgEl, targetIndex, rawToken) {
  const token = rawToken.trim().replace(/^@+/, "");
  if (token.length === 0 || token.toLowerCase() === "diagram")
    return null;
  const exact = targetIndex.get(token);
  if (exact !== void 0)
    return exact;
  const stepToken = normalizeStepToken(token);
  if (stepToken !== null) {
    const stepEl = targetIndex.get(stepToken);
    if (stepEl !== void 0)
      return stepEl;
  }
  const lower = token.toLowerCase();
  for (const [id, el] of targetIndex) {
    if (id.toLowerCase() === lower)
      return el;
  }
  if (lower.length >= 2) {
    let best = null;
    let bestLen = Infinity;
    const stamped = svgEl.querySelectorAll("[data-arch-node-label]");
    for (const el of stamped) {
      const label = (el.getAttribute("data-arch-node-label") ?? "").toLowerCase();
      if (label === lower)
        return el;
      if (label.includes(lower) && label.length < bestLen) {
        best = el;
        bestLen = label.length;
      }
    }
    return best;
  }
  return null;
}
function getElementSvgBox(svgEl, el) {
  const rect = el.getBoundingClientRect();
  if (rect.width === 0 && rect.height === 0)
    return null;
  const ctm = svgEl.getScreenCTM();
  if (ctm !== null) {
    try {
      const inv = ctm.inverse();
      const pt = svgEl.createSVGPoint();
      pt.x = rect.left;
      pt.y = rect.top;
      const tl = pt.matrixTransform(inv);
      pt.x = rect.right;
      pt.y = rect.bottom;
      const br = pt.matrixTransform(inv);
      const x = Math.min(tl.x, br.x);
      const y = Math.min(tl.y, br.y);
      const width = Math.abs(br.x - tl.x);
      const height = Math.abs(br.y - tl.y);
      if (Number.isFinite(x) && Number.isFinite(y) && width > 0 && height > 0) {
        return { x, y, width, height };
      }
    } catch {
    }
  }
  if (typeof el.getBBox === "function") {
    try {
      const bbox = el.getBBox();
      if (bbox.width > 0 || bbox.height > 0) {
        return { x: bbox.x, y: bbox.y, width: bbox.width, height: bbox.height };
      }
    } catch {
    }
  }
  return null;
}
function isSequenceParticipantEl(el) {
  return el.getAttribute("data-et") === "participant" || el.classList.contains("actor-top") || el.querySelector("rect.actor-top, .actor-man") !== null;
}
function getTargetVisualBox(svgEl, el, messageLines) {
  const baseBox = getElementSvgBox(svgEl, el);
  const stepAttr = el.getAttribute("data-arch-seq-step");
  if (stepAttr !== null) {
    const idx = Number(stepAttr) - 1;
    const lineEl = Number.isInteger(idx) && idx >= 0 && idx < messageLines.length ? messageLines[idx] : void 0;
    if (lineEl !== void 0) {
      const lineBox = getElementSvgBox(svgEl, lineEl);
      if (baseBox !== null && lineBox !== null) {
        return unionBoxes([baseBox, lineBox]);
      }
      if (lineBox !== null)
        return lineBox;
    }
  }
  return baseBox;
}
function unionBoxes(boxes) {
  if (boxes.length === 0)
    return null;
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const b of boxes) {
    if (b.x < minX)
      minX = b.x;
    if (b.y < minY)
      minY = b.y;
    if (b.x + b.width > maxX)
      maxX = b.x + b.width;
    if (b.y + b.height > maxY)
      maxY = b.y + b.height;
  }
  return { x: minX, y: minY, width: maxX - minX, height: maxY - minY };
}
function svgCreate(tag, attrs) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
  return el;
}
function renderSvgAnnotationOverlays(svgEl, targetIndex, options) {
  const prev = svgEl.querySelector('g[data-arch-overlay="true"]');
  if (prev !== null)
    prev.remove();
  const clickableNodes = Array.from(svgEl.querySelectorAll('a[data-arch-clickable="true"]'));
  const messageLines = Array.from(svgEl.querySelectorAll("line.messageLine0, line.messageLine1, path.messageLine0, path.messageLine1"));
  const visible = options.annotations.filter((a) => options.showResolved || a.status === "open");
  const diffNodes = options.showDiff !== false && options.diff?.fileStatus === "modified" ? options.diff.nodes : [];
  if (visible.length === 0 && options.selectedTargets.length === 0 && (options.selectionTargets?.length ?? 0) === 0 && options.wholeDiagramSelected !== true && clickableNodes.length === 0 && diffNodes.length === 0) {
    return;
  }
  svgEl.style.overflow = "visible";
  const overlay = svgCreate("g", {
    "data-arch-overlay": "true",
    style: "pointer-events: none;"
  });
  if (clickableNodes.length > 0) {
    const linkGroup = svgCreate("g", {
      "data-arch-link-badges": "true",
      opacity: options.annotateMode ? 0.35 : 0.96
    });
    for (const el of clickableNodes) {
      const box = getElementSvgBox(svgEl, el);
      if (box === null || box.width < 20 || box.height < 16)
        continue;
      const badgeSize = 15;
      const bx = box.x + box.width - badgeSize + 4;
      const by = box.y + box.height - badgeSize + 4;
      const href = el.getAttribute("href") ?? el.getAttribute("xlink:href") ?? "";
      const hit = svgCreate("g", {
        "data-arch-link-hit": "true",
        "data-arch-link-href": href,
        style: "pointer-events: all; cursor: pointer;"
      });
      hit.appendChild(svgCreate("rect", {
        x: bx,
        y: by,
        width: badgeSize,
        height: badgeSize,
        rx: 4,
        ry: 4,
        fill: "#2563eb",
        stroke: "#ffffff",
        "stroke-width": 1.2
      }));
      const arrow = svgCreate("text", {
        x: bx + badgeSize / 2,
        y: by + 11.2,
        "text-anchor": "middle",
        fill: "#ffffff",
        "font-size": 10.5,
        "font-weight": 700,
        "font-family": "system-ui, -apple-system, sans-serif"
      });
      arrow.textContent = "\u2197";
      hit.appendChild(arrow);
      linkGroup.appendChild(hit);
    }
    overlay.appendChild(linkGroup);
  }
  if (diffNodes.length > 0) {
    const diffGroup = svgCreate("g", { "data-arch-diff-layer": "true" });
    const addedLabel = options.diffLabels?.added ?? "Added";
    const modifiedLabel = options.diffLabels?.modified ?? "Modified";
    for (const nodeDiff of diffNodes) {
      const el = resolveTargetElement(svgEl, targetIndex, nodeDiff.id);
      if (el === null)
        continue;
      const box = getTargetVisualBox(svgEl, el, messageLines);
      if (box === null)
        continue;
      const isAdded = nodeDiff.status === "added";
      const stroke = isAdded ? "#10b981" : "#f59e0b";
      const fill = isAdded ? "rgba(16, 185, 129, 0.08)" : "rgba(245, 158, 11, 0.08)";
      const badgeBg = isAdded ? "#059669" : "#d97706";
      diffGroup.appendChild(svgCreate("rect", {
        x: box.x - 3,
        y: box.y - 3,
        width: box.width + 6,
        height: box.height + 6,
        rx: 7,
        ry: 7,
        fill,
        stroke,
        "stroke-width": 1.8,
        ...isAdded ? { "stroke-dasharray": "5 3" } : {}
      }));
      const badgeW = 16;
      const badgeH = 16;
      const bx = box.x - 7;
      const by = box.y - 7;
      const badge = svgCreate("g", {
        "data-arch-diff-node": nodeDiff.id,
        style: "pointer-events: auto; cursor: help;"
      });
      const tip = document.createElementNS(SVG_NS, "title");
      if (isAdded) {
        tip.textContent = `${addedLabel}: ${nodeDiff.afterLabel ?? nodeDiff.id}`;
      } else if (nodeDiff.beforeLabel !== void 0 && nodeDiff.afterLabel !== void 0 && nodeDiff.beforeLabel !== nodeDiff.afterLabel) {
        tip.textContent = `${modifiedLabel}: ${nodeDiff.beforeLabel} \u2192 ${nodeDiff.afterLabel}`;
      } else {
        tip.textContent = `${modifiedLabel}: ${nodeDiff.id}`;
      }
      badge.appendChild(tip);
      badge.appendChild(svgCreate("rect", {
        x: bx,
        y: by,
        width: badgeW,
        height: badgeH,
        rx: 5,
        ry: 5,
        fill: badgeBg,
        stroke: "#ffffff",
        "stroke-width": 1.3
      }));
      const glyph = svgCreate("text", {
        x: bx + badgeW / 2,
        y: by + 11.8,
        "text-anchor": "middle",
        fill: "#ffffff",
        "font-size": 11.5,
        "font-weight": 800,
        "font-family": "ui-monospace, SFMono-Regular, Menlo, monospace"
      });
      glyph.textContent = isAdded ? "+" : "~";
      badge.appendChild(glyph);
      diffGroup.appendChild(badge);
    }
    overlay.appendChild(diffGroup);
  }
  const pinCountByKey = /* @__PURE__ */ new Map();
  visible.forEach((ann, idx) => {
    const seqNum = idx + 1;
    const isResolved = ann.status === "resolved";
    const isActive = options.activeAnnotationId === ann.id;
    const palette = kindPalette(ann.kind);
    const opacity = isResolved ? 0.42 : 1;
    const replyCount = ann.replies.length;
    const expandedTokens = expandTargetTokens(ann.targets);
    const resolvedItems = [];
    for (const token of expandedTokens) {
      if (token.toLowerCase() === "diagram")
        continue;
      const el = resolveTargetElement(svgEl, targetIndex, token);
      if (el === null)
        continue;
      const box = getTargetVisualBox(svgEl, el, messageLines);
      if (box !== null) {
        resolvedItems.push({
          token,
          el,
          box,
          isStep: el.hasAttribute("data-arch-seq-step"),
          isParticipant: isSequenceParticipantEl(el)
        });
      }
    }
    if (resolvedItems.length === 0)
      return;
    const group = svgCreate("g", {
      "data-arch-overlay-item": ann.id,
      opacity
    });
    const replySummary = replyCount > 0 ? ` (+${replyCount})` : "";
    const tooltipText = `#${seqNum} [${options.kindLabels[ann.kind]} \xB7 ${ann.author}]${replySummary} ${ann.message}`;
    if (resolvedItems.length === 1) {
      const { token, box } = resolvedItems[0];
      const pad = isActive ? 6 : 4;
      const halo = svgCreate("rect", {
        x: box.x - pad,
        y: box.y - pad,
        width: box.width + pad * 2,
        height: box.height + pad * 2,
        rx: 8,
        ry: 8,
        fill: palette.fill,
        stroke: palette.stroke,
        "stroke-width": isActive ? 3 : 2,
        ...isResolved ? { "stroke-dasharray": "4 3" } : {}
      });
      group.appendChild(halo);
      const pinOffsetIndex = pinCountByKey.get(token) ?? 0;
      pinCountByKey.set(token, pinOffsetIndex + 1);
      const pinText = replyCount > 0 ? `${seqNum}\xB7${replyCount}` : String(seqNum);
      const pillW = replyCount > 0 ? Math.max(30, pinText.length * 7 + 12) : isActive ? 23 : 20;
      const pillH = isActive ? 22 : 20;
      const px = box.x + box.width + pad - pillW / 2 - pinOffsetIndex * (pillW + 4);
      const py = box.y - pad - pillH / 2 + 2;
      const pin = svgCreate("g", {
        "data-arch-annotation-id": ann.id,
        style: "pointer-events: auto; cursor: pointer;"
      });
      const titleEl = document.createElementNS(SVG_NS, "title");
      titleEl.textContent = tooltipText;
      pin.appendChild(titleEl);
      pin.appendChild(svgCreate("rect", {
        x: px,
        y: py,
        width: pillW,
        height: pillH,
        rx: pillH / 2,
        ry: pillH / 2,
        fill: palette.badgeBg,
        stroke: "#ffffff",
        "stroke-width": 1.8
      }));
      const label = svgCreate("text", {
        x: px + pillW / 2,
        y: py + pillH / 2 + 3.8,
        "text-anchor": "middle",
        fill: "#ffffff",
        "font-size": 10.5,
        "font-weight": 700,
        "font-family": "system-ui, -apple-system, sans-serif"
      });
      label.textContent = pinText;
      pin.appendChild(label);
      group.appendChild(pin);
    } else {
      const allSteps = resolvedItems.every((item) => item.isStep);
      const allParticipants = resolvedItems.every((item) => item.isParticipant);
      if (!allSteps) {
        const innerPad = allParticipants ? 2 : 3;
        for (const { box } of resolvedItems) {
          group.appendChild(svgCreate("rect", {
            x: box.x - innerPad,
            y: box.y - innerPad,
            width: box.width + innerPad * 2,
            height: box.height + innerPad * 2,
            rx: 6,
            ry: 6,
            fill: palette.fill,
            stroke: palette.stroke,
            "stroke-width": 1.5,
            "stroke-opacity": 0.78
          }));
        }
      }
      const union = unionBoxes(resolvedItems.map((r) => r.box));
      if (union !== null) {
        const padX = allSteps ? 14 : allParticipants ? 7 : 14;
        const padY = allSteps ? 10 : allParticipants ? 5 : 14;
        const fx = union.x - padX;
        const fy = union.y - padY;
        const fw = union.width + padX * 2;
        const fh = union.height + padY * 2;
        group.appendChild(svgCreate("rect", {
          x: fx,
          y: fy,
          width: fw,
          height: fh,
          rx: allParticipants ? 9 : 12,
          ry: allParticipants ? 9 : 12,
          fill: palette.fill,
          "fill-opacity": isActive ? 0.52 : allSteps ? 0.36 : 0.28,
          stroke: palette.stroke,
          "stroke-width": isActive ? 2.8 : 2,
          "stroke-dasharray": "7 4"
        }));
        const pillText = `#${seqNum} ${options.kindLabels[ann.kind]}${replyCount > 0 ? ` \xB7 ${replyCount}` : ""}`;
        const approxW = Math.max(60, pillText.length * 10 + 18);
        const pillH = 22;
        const pillX = fx + 8;
        const pillY = allParticipants ? fy - pillH - 4 : fy - pillH / 2;
        const pill = svgCreate("g", {
          "data-arch-annotation-id": ann.id,
          style: "pointer-events: auto; cursor: pointer;"
        });
        const titleEl = document.createElementNS(SVG_NS, "title");
        titleEl.textContent = tooltipText;
        pill.appendChild(titleEl);
        pill.appendChild(svgCreate("rect", {
          x: pillX,
          y: pillY,
          width: approxW,
          height: pillH,
          rx: 11,
          ry: 11,
          fill: palette.badgeBg,
          stroke: "#ffffff",
          "stroke-width": 1.5
        }));
        const txt = svgCreate("text", {
          x: pillX + approxW / 2,
          y: pillY + 14.5,
          "text-anchor": "middle",
          fill: "#ffffff",
          "font-size": 11,
          "font-weight": 700,
          "font-family": "system-ui, -apple-system, sans-serif"
        });
        txt.textContent = pillText;
        pill.appendChild(txt);
        group.appendChild(pill);
      }
    }
    overlay.appendChild(group);
  });
  const selectionBoxes = [];
  for (const token of expandTargetTokens(options.selectedTargets)) {
    if (token.toLowerCase() === "diagram")
      continue;
    const el = resolveTargetElement(svgEl, targetIndex, token);
    if (el === null)
      continue;
    const box = getTargetVisualBox(svgEl, el, messageLines);
    if (box !== null)
      selectionBoxes.push(box);
  }
  if (selectionBoxes.length > 0) {
    const selGroup = svgCreate("g", { "data-arch-selection-preview": "true" });
    for (const box of selectionBoxes) {
      selGroup.appendChild(svgCreate("rect", {
        x: box.x - 5,
        y: box.y - 5,
        width: box.width + 10,
        height: box.height + 10,
        rx: 8,
        ry: 8,
        fill: "rgba(37, 99, 235, 0.14)",
        stroke: "#2563eb",
        "stroke-width": 2.5
      }));
    }
    if (selectionBoxes.length >= 2) {
      const union = unionBoxes(selectionBoxes);
      if (union !== null) {
        const pad = 14;
        selGroup.appendChild(svgCreate("rect", {
          x: union.x - pad,
          y: union.y - pad,
          width: union.width + pad * 2,
          height: union.height + pad * 2,
          rx: 12,
          ry: 12,
          fill: "rgba(37, 99, 235, 0.06)",
          stroke: "#2563eb",
          "stroke-width": 2,
          "stroke-dasharray": "6 4"
        }));
      }
    }
    overlay.appendChild(selGroup);
  }
  const contextBoxes = [];
  for (const token of options.selectionTargets ?? []) {
    const el = resolveTargetElement(svgEl, targetIndex, token);
    if (el === null)
      continue;
    const box = getTargetVisualBox(svgEl, el, messageLines);
    if (box !== null)
      contextBoxes.push(box);
  }
  if (contextBoxes.length > 0) {
    const contextGroup = svgCreate("g", { "data-arch-context-selection": "true" });
    for (const box of contextBoxes) {
      contextGroup.appendChild(svgCreate("rect", {
        x: box.x - 6,
        y: box.y - 6,
        width: box.width + 12,
        height: box.height + 12,
        rx: 8,
        ry: 8,
        fill: "rgba(16, 185, 129, 0.14)",
        stroke: "#10b981",
        "stroke-width": 2.5
      }));
    }
    overlay.appendChild(contextGroup);
  }
  if (options.wholeDiagramSelected === true) {
    const vb = svgEl.viewBox?.baseVal;
    const box = vb && vb.width > 0 && vb.height > 0 ? { x: vb.x, y: vb.y, width: vb.width, height: vb.height } : null;
    if (box !== null) {
      const wholeGroup = svgCreate("g", { "data-arch-context-whole": "true" });
      wholeGroup.appendChild(svgCreate("rect", {
        x: box.x + 2,
        y: box.y + 2,
        width: Math.max(box.width - 4, 1),
        height: Math.max(box.height - 4, 1),
        rx: 10,
        ry: 10,
        fill: "rgba(16, 185, 129, 0.04)",
        stroke: "#10b981",
        "stroke-width": 2,
        "stroke-dasharray": "7 4"
      }));
      overlay.appendChild(wholeGroup);
    }
  }
  svgEl.appendChild(overlay);
}
function computeAnnotationPopoverAnchor(stageEl, svgEl, targetIndex, annotation, cardWidth = 310, cardHeight = 220) {
  const stageRect = stageEl.getBoundingClientRect();
  const rects = [];
  for (const token of expandTargetTokens(annotation.targets)) {
    const el = resolveTargetElement(svgEl, targetIndex, token);
    if (el === null)
      continue;
    const r = el.getBoundingClientRect();
    if (r.width > 0 || r.height > 0)
      rects.push(r);
  }
  const maxLeft = Math.max(12, stageEl.clientWidth - cardWidth - 12);
  const maxTop = Math.max(12, stageEl.clientHeight - cardHeight - 12);
  if (rects.length === 0) {
    return { left: Math.min(20, maxLeft), top: 16 };
  }
  const maxRight = Math.max(...rects.map((r) => r.right)) - stageRect.left;
  const minLeft = Math.min(...rects.map((r) => r.left)) - stageRect.left;
  const minTop = Math.min(...rects.map((r) => r.top)) - stageRect.top;
  let left = maxRight + 14;
  if (left + cardWidth > stageEl.clientWidth - 12) {
    left = minLeft - cardWidth - 14;
  }
  left = Math.max(12, Math.min(maxLeft, left));
  const top = Math.max(12, Math.min(maxTop, minTop - 8));
  return { left: Math.round(left), top: Math.round(top) };
}
function scrollStageToAnnotation(stageEl, svgEl, targetIndex, annotation) {
  const rects = [];
  for (const token of expandTargetTokens(annotation.targets)) {
    const el = resolveTargetElement(svgEl, targetIndex, token);
    if (el === null)
      continue;
    const r = el.getBoundingClientRect();
    if (r.width > 0 || r.height > 0)
      rects.push(r);
  }
  if (rects.length === 0)
    return;
  const minLeft = Math.min(...rects.map((r) => r.left));
  const maxRight = Math.max(...rects.map((r) => r.right));
  const minTop = Math.min(...rects.map((r) => r.top));
  const maxBottom = Math.max(...rects.map((r) => r.bottom));
  const stageRect = stageEl.getBoundingClientRect();
  const centerX = (minLeft + maxRight) / 2 - stageRect.left + stageEl.scrollLeft;
  const centerY = (minTop + maxBottom) / 2 - stageRect.top + stageEl.scrollTop;
  stageEl.scrollTo({
    left: Math.max(0, centerX - stageEl.clientWidth / 2),
    top: Math.max(0, centerY - stageEl.clientHeight / 2),
    behavior: "smooth"
  });
}

// lib/types/dto/stream.js
var LiveFrameContractError = class extends Error {
  constructor(message) {
    super(message);
    this.name = "LiveFrameContractError";
  }
};
var FRAME_TYPES = ["ready", "changed", "heartbeat", "error"];
var ERROR_CODES = [
  "bad-request",
  "no-workspace",
  "invalid-path",
  "ambiguous",
  "not-found",
  "read-failed"
];
function isRecord(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function requireField(record, key) {
  if (!Object.hasOwn(record, key)) {
    throw new LiveFrameContractError(`Live frame is missing required field "${key}".`);
  }
  return record[key];
}
function readProposalId(record) {
  const value = requireField(record, "proposalId");
  if (value === null)
    return null;
  if (typeof value !== "string") {
    throw new LiveFrameContractError('Live frame field "proposalId" must be a string or null.');
  }
  return value;
}
function readBoolean(record, key) {
  const value = requireField(record, key);
  if (typeof value !== "boolean") {
    throw new LiveFrameContractError(`Live frame field "${key}" must be a boolean.`);
  }
  return value;
}
function readTimestamp(record) {
  const value = requireField(record, "timestamp");
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new LiveFrameContractError('Live frame field "timestamp" must be a finite number.');
  }
  return value;
}
function readTree(record, required) {
  const value = requireField(record, "tree");
  if (value === null) {
    if (required) {
      throw new LiveFrameContractError('Selection frames must carry a non-null "tree".');
    }
    return null;
  }
  if (!required) {
    throw new LiveFrameContractError('Only ready/changed frames may carry a non-null "tree".');
  }
  if (!isRecord(value) || typeof value.rootDir !== "string" || !Array.isArray(value.nodes)) {
    throw new LiveFrameContractError('Live frame field "tree" must be an ArchTree payload.');
  }
  return value;
}
function readError(record, required) {
  const value = requireField(record, "error");
  if (value === null) {
    if (required) {
      throw new LiveFrameContractError('Error frames must carry a non-null "error".');
    }
    return null;
  }
  if (!required) {
    throw new LiveFrameContractError('Only error frames may carry a non-null "error".');
  }
  if (!isRecord(value) || typeof value.code !== "string" || typeof value.message !== "string") {
    throw new LiveFrameContractError('Live frame field "error" must carry code and message strings.');
  }
  if (!ERROR_CODES.includes(value.code)) {
    throw new LiveFrameContractError(`Unknown live frame error code "${value.code}".`);
  }
  return { code: value.code, message: value.message };
}
function parseLiveFramePayload(raw) {
  if (!isRecord(raw)) {
    throw new LiveFrameContractError("Live frame must be a JSON object.");
  }
  const typeValue = requireField(raw, "type");
  if (typeof typeValue !== "string" || !FRAME_TYPES.includes(typeValue)) {
    throw new LiveFrameContractError('Live frame field "type" must be ready/changed/heartbeat/error.');
  }
  const type = typeValue;
  const proposalId = readProposalId(raw);
  const candidateInvalid = readBoolean(raw, "candidateInvalid");
  const candidateCleared = readBoolean(raw, "candidateCleared");
  const timestamp = readTimestamp(raw);
  const isSelection = type === "ready" || type === "changed";
  const tree = readTree(raw, isSelection);
  const error = readError(raw, type === "error");
  if (isSelection) {
    return { type, proposalId, tree, candidateInvalid, candidateCleared, error: null, timestamp };
  }
  if (type === "heartbeat") {
    return { type, proposalId, tree: null, candidateInvalid, candidateCleared, error: null, timestamp };
  }
  return { type: "error", proposalId, tree: null, candidateInvalid, candidateCleared, error, timestamp };
}

// lib/types/ui/wire-client.js
var ARCH_MODEL_CHANNEL = "/arch-model";
var ARCH_MODEL_EVENTS_URL = "/api/arch-model/events";
function annotationMutationRequest(mutation) {
  const proposalPart = mutation.proposalId !== void 0 ? { proposalId: mutation.proposalId } : {};
  switch (mutation.operation) {
    case "add":
      return {
        endpoint: "addAnnotation",
        payload: { path: mutation.path, ...mutation.input, ...proposalPart }
      };
    case "reply":
      return {
        endpoint: "replyAnnotation",
        payload: { path: mutation.path, id: mutation.id, ...mutation.input, ...proposalPart }
      };
    case "set-status":
      return {
        endpoint: "setAnnotationStatus",
        payload: { path: mutation.path, id: mutation.id, status: mutation.status, ...proposalPart }
      };
    case "delete":
      return {
        endpoint: "deleteAnnotation",
        payload: { path: mutation.path, id: mutation.id, ...proposalPart }
      };
    case "clear-resolved":
      return {
        endpoint: "clearResolvedAnnotations",
        payload: { path: mutation.path, ...proposalPart }
      };
  }
}
function createArchModelWireClient(rpc) {
  const submitAnnotationMutation = async (target, mutation, signal) => {
    const { endpoint, payload } = annotationMutationRequest(mutation);
    const res = await rpc.call(ARCH_MODEL_CHANNEL, endpoint, { ...target, ...payload }, signal);
    if (!res.ok)
      return { ok: false, error: res.error };
    return { ok: true, value: res.value };
  };
  return {
    async getTree(target, signal, proposalId) {
      const payload = proposalId !== void 0 ? { ...target, proposalId } : target;
      const res = await rpc.call(ARCH_MODEL_CHANNEL, "getTree", payload, signal);
      if (!res.ok)
        return { ok: false, error: res.error };
      return { ok: true, value: res.value };
    },
    async getDiagram(target, path, signal, proposalId) {
      const payload = proposalId !== void 0 ? { ...target, path, proposalId } : { ...target, path };
      const res = await rpc.call(ARCH_MODEL_CHANNEL, "getDiagram", payload, signal);
      if (!res.ok)
        return { ok: false, error: res.error };
      return { ok: true, value: res.value };
    },
    async mutateAnnotation(target, mutation, signal) {
      return await submitAnnotationMutation(target, mutation, signal);
    },
    async addAnnotation(target, path, input, signal, proposalId) {
      return await submitAnnotationMutation(target, { operation: "add", path, input, ...proposalId !== void 0 ? { proposalId } : {} }, signal);
    },
    async replyAnnotation(target, path, id, input, signal, proposalId) {
      return await submitAnnotationMutation(target, { operation: "reply", path, id, input, ...proposalId !== void 0 ? { proposalId } : {} }, signal);
    },
    async setAnnotationStatus(target, path, id, status, signal, proposalId) {
      return await submitAnnotationMutation(target, { operation: "set-status", path, id, status, ...proposalId !== void 0 ? { proposalId } : {} }, signal);
    },
    async deleteAnnotation(target, path, id, signal, proposalId) {
      return await submitAnnotationMutation(target, { operation: "delete", path, id, ...proposalId !== void 0 ? { proposalId } : {} }, signal);
    },
    async clearResolvedAnnotations(target, path, signal, proposalId) {
      return await submitAnnotationMutation(target, { operation: "clear-resolved", path, ...proposalId !== void 0 ? { proposalId } : {} }, signal);
    },
    async setEdgeVerdict(target, proposalId, edgeId, verdict, signal) {
      const res = await rpc.call(ARCH_MODEL_CHANNEL, "setEdgeVerdict", { ...target, proposalId, edgeId, verdict }, signal);
      if (!res.ok)
        return { ok: false, error: res.error };
      return { ok: true, value: res.value };
    },
    async approveProposal(target, proposalId, signal) {
      const res = await rpc.call(ARCH_MODEL_CHANNEL, "approveProposal", { ...target, proposalId }, signal);
      if (!res.ok)
        return { ok: false, error: res.error };
      return { ok: true, value: res.value };
    },
    async discardProposal(target, proposalId, signal) {
      const payload = proposalId !== void 0 ? { ...target, proposalId } : target;
      const res = await rpc.call(ARCH_MODEL_CHANNEL, "discardProposal", payload, signal);
      if (!res.ok)
        return { ok: false, error: res.error };
      return { ok: true, value: res.value };
    },
    async getVoiceStatus(signal) {
      const res = await rpc.call(ARCH_MODEL_CHANNEL, "getVoiceStatus", {}, signal);
      if (!res.ok)
        return { ok: false, error: res.error };
      return { ok: true, value: res.value };
    },
    async transcribeAudio(request, signal) {
      const res = await rpc.call(ARCH_MODEL_CHANNEL, "transcribeAudio", request, signal);
      if (!res.ok)
        return { ok: false, error: res.error };
      return { ok: true, value: res.value };
    },
    subscribeChanges(target, callbacks, proposalId) {
      if (typeof EventSource === "undefined") {
        callbacks.onStatus?.(false);
        const noop = (() => {
        });
        Object.defineProperty(noop, "rebind", { value: () => {
        }, enumerable: false });
        return noop;
      }
      let closed = false;
      let currentProposalId = proposalId ?? void 0;
      let source;
      const buildUrl = (pid) => {
        const params = new URLSearchParams();
        if (target.workspaceRoot !== void 0 && target.workspaceRoot.length > 0) {
          params.set("workspaceRoot", target.workspaceRoot);
        }
        if (target.sessionId !== void 0 && target.sessionId.length > 0) {
          params.set("sessionId", target.sessionId);
        }
        if (pid !== void 0 && pid.trim().length > 0) {
          params.set("proposalId", pid.trim());
        }
        return `${ARCH_MODEL_EVENTS_URL}?${params.toString()}`;
      };
      const openSource = (pid) => {
        if (closed)
          return;
        const next = new EventSource(buildUrl(pid), { withCredentials: true });
        const handleFrame = (raw) => {
          if (source !== next || closed)
            return;
          const data = raw.data;
          if (typeof data !== "string")
            return;
          try {
            const frame = parseLiveFramePayload(JSON.parse(data));
            callbacks.onFrame?.(frame);
            switch (frame.type) {
              case "ready":
              case "changed":
                callbacks.onTree?.(frame.tree);
                break;
              case "error":
                callbacks.onError?.(frame.error.message);
                break;
              case "heartbeat":
                break;
            }
          } catch {
          }
        };
        next.addEventListener("open", () => {
          if (source === next && !closed)
            callbacks.onStatus?.(true);
        });
        next.addEventListener("ready", handleFrame);
        next.addEventListener("changed", handleFrame);
        next.addEventListener("heartbeat", handleFrame);
        next.addEventListener("error", (raw) => {
          if (source !== next || closed)
            return;
          if (typeof raw.data === "string") {
            handleFrame(raw);
            return;
          }
          callbacks.onStatus?.(false);
        });
        source = next;
      };
      const unsubscribe = (() => {
        if (closed)
          return;
        closed = true;
        source?.close();
        source = void 0;
        callbacks.onStatus?.(false);
      });
      Object.defineProperty(unsubscribe, "rebind", {
        value: (nextProposalId) => {
          if (closed)
            return;
          const normalized = nextProposalId ?? void 0;
          if (normalized === currentProposalId)
            return;
          currentProposalId = normalized;
          const previous = source;
          openSource(currentProposalId);
          previous?.close();
        },
        enumerable: false
      });
      openSource(currentProposalId);
      return unsubscribe;
    }
  };
}

// lib/types/ui/BoardClient.js
async function sendSessionPromptWithFallback(sendToSession, sessionId, prompt, showNotice, sentNotice, copiedNotice) {
  let delivered = false;
  if (sendToSession !== void 0) {
    try {
      delivered = await sendToSession(sessionId, prompt, true);
    } catch {
      delivered = false;
    }
  }
  if (delivered) {
    showNotice(sentNotice);
    return;
  }
  if (typeof navigator !== "undefined" && navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(prompt);
    } catch {
    }
  }
  showNotice(copiedNotice);
}
function proposalEndAction(proposal) {
  if (proposal === null || proposal.status !== "approved")
    return "discard";
  const remaining = proposal.modifiedDiagrams.length + proposal.addedDiagrams.length + proposal.deletedDiagrams.length;
  return remaining === 0 ? "archive" : "discard";
}
var BoardClient = class {
  constructor(rpc) {
    __publicField(this, "impl");
    this.impl = createArchModelWireClient(rpc);
  }
  async runAction(request, failureKey, options) {
    try {
      const res = await request();
      if (!res.ok || res.value === void 0) {
        options.context.showNotice(`${options.context.translate(failureKey)}${res.error?.message ?? "Unknown error"}`);
        return false;
      }
      await options.onSuccess?.(res.value);
      await options.refreshTree?.(res.value);
      return true;
    } catch (err) {
      options.context.showNotice(`${options.context.translate(failureKey)}${err instanceof Error ? err.message : String(err)}`);
      return false;
    } finally {
      options.onSettled?.();
    }
  }
  async runAnnotationAction(target, mutation, options) {
    return await this.runAction(() => this.mutateAnnotation(target, mutation, options.signal), "review.saveError", options);
  }
  async runSetEdgeVerdictAction(target, proposalId, edgeId, verdict, options) {
    return await this.runAction(() => this.setEdgeVerdict(target, proposalId, edgeId, verdict, options.signal), "evolve.actionError", options);
  }
  async runApproveProposalAction(target, proposalId, options) {
    return await this.runAction(() => this.approveProposal(target, proposalId, options.signal), "evolve.actionError", options);
  }
  async runDiscardProposalAction(target, proposalId, options) {
    return await this.runAction(() => this.discardProposal(target, proposalId, options.signal), "evolve.actionError", options);
  }
  getTree(target, signal, proposalId) {
    return this.impl.getTree(target, signal, proposalId);
  }
  getDiagram(target, path, signal, proposalId) {
    return this.impl.getDiagram(target, path, signal, proposalId);
  }
  mutateAnnotation(target, mutation, signal) {
    return this.impl.mutateAnnotation(target, mutation, signal);
  }
  addAnnotation(target, path, input, signal, proposalId) {
    return this.impl.addAnnotation(target, path, input, signal, proposalId);
  }
  replyAnnotation(target, path, id, input, signal, proposalId) {
    return this.impl.replyAnnotation(target, path, id, input, signal, proposalId);
  }
  setAnnotationStatus(target, path, id, status, signal, proposalId) {
    return this.impl.setAnnotationStatus(target, path, id, status, signal, proposalId);
  }
  deleteAnnotation(target, path, id, signal, proposalId) {
    return this.impl.deleteAnnotation(target, path, id, signal, proposalId);
  }
  clearResolvedAnnotations(target, path, signal, proposalId) {
    return this.impl.clearResolvedAnnotations(target, path, signal, proposalId);
  }
  setEdgeVerdict(target, proposalId, edgeId, verdict, signal) {
    return this.impl.setEdgeVerdict(target, proposalId, edgeId, verdict, signal);
  }
  approveProposal(target, proposalId, signal) {
    return this.impl.approveProposal(target, proposalId, signal);
  }
  discardProposal(target, proposalId, signal) {
    return this.impl.discardProposal(target, proposalId, signal);
  }
  getVoiceStatus(signal) {
    return this.impl.getVoiceStatus ? this.impl.getVoiceStatus(signal) : Promise.resolve({
      ok: true,
      value: {
        hostSpeechAvailable: false,
        hostSpeechProviders: [],
        customAsrConfigured: false,
        defaultCustomModel: "whisper-1"
      }
    });
  }
  transcribeAudio(request, signal) {
    return this.impl.transcribeAudio ? this.impl.transcribeAudio(request, signal) : Promise.resolve({
      ok: false,
      error: { code: "voice-unconfigured", message: "Voice transport unavailable." }
    });
  }
  subscribeChanges(target, callbacks, proposalId) {
    return this.impl.subscribeChanges(target, callbacks, proposalId);
  }
};

// lib/types/ui/SessionBridge.js
var SessionBridge = class {
  constructor(sendToSession, sessionId, showNotice, copiedNotice) {
    __publicField(this, "sendToSession");
    __publicField(this, "sessionId");
    __publicField(this, "showNotice");
    __publicField(this, "copiedNotice");
    this.sendToSession = sendToSession;
    this.sessionId = sessionId;
    this.showNotice = showNotice;
    this.copiedNotice = copiedNotice;
  }
  async send(prompt, sentNotice) {
    await sendSessionPromptWithFallback(this.sendToSession, this.sessionId, prompt, this.showNotice, sentNotice, this.copiedNotice);
  }
};

// lib/types/ui/TreeNavigator.js
var import_jsx_runtime3 = require("react/jsx-runtime");
var import_react = require("react");

// lib/types/ui/view-helpers.js
var MIN_ZOOM = 0.25;
var MAX_ZOOM = 3;
var ZOOM_STEP = 0.15;
var FIT_MIN_ZOOM = 0.35;
var ANNOTATION_KINDS = [
  "proposal",
  "impl",
  "question",
  "design",
  "commonality",
  "accidental",
  "drift"
];
function clampZoom(value) {
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.round(value * 100) / 100));
}
function collectScopeChoices(nodes, currentPath) {
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  const push = (val) => {
    if (val.length > 0 && !seen.has(val)) {
      seen.add(val);
      out.push(val);
    }
  };
  if (currentPath !== null) {
    const parts = currentPath.split("/");
    if (parts.length > 1)
      push(parts[0]);
    push(currentPath);
  }
  for (const node of nodes) {
    if (node.type === "DIR" && !isImplDir(node)) {
      push(node.path);
    }
  }
  return out;
}
function defaultScopeForPath(currentPath, nodes) {
  if (currentPath !== null) {
    const parts = currentPath.split("/");
    if (parts.length > 1)
      return [parts[0]];
    return [currentPath];
  }
  const firstDir = nodes.find((n) => n.type === "DIR" && !isImplDir(n));
  return firstDir !== void 0 ? [firstDir.path] : [];
}
function kindMeta(kind) {
  switch (kind) {
    case "OVERVIEW":
      return { label: "CTX", className: ArchWebView_default.kindOverview ?? "" };
    case "DOMAIN":
      return { label: "DOM", className: ArchWebView_default.kindDomain ?? "" };
    case "FLOW":
      return { label: "FLOW", className: ArchWebView_default.kindFlow ?? "" };
    case "SEQUENCE":
      return { label: "SEQ", className: ArchWebView_default.kindSequence ?? "" };
    case "STATE":
      return { label: "STA", className: ArchWebView_default.kindState ?? "" };
    case "CLASS":
      return { label: "CLS", className: ArchWebView_default.kindClass ?? "" };
    case "DATA":
      return { label: "DATA", className: ArchWebView_default.kindData ?? "" };
    default:
      return { label: "MMD", className: "" };
  }
}
function annotationKindClass(kind) {
  switch (kind) {
    case "proposal":
      return ArchWebView_default.annKindProposal ?? "";
    case "impl":
      return ArchWebView_default.annKindImpl ?? "";
    case "drift":
      return ArchWebView_default.annKindDrift ?? "";
    case "commonality":
      return ArchWebView_default.annKindCommonality ?? "";
    case "accidental":
      return ArchWebView_default.annKindAccidental ?? "";
    case "question":
      return ArchWebView_default.annKindQuestion ?? "";
    case "design":
    default:
      return ArchWebView_default.annKindDesign ?? "";
  }
}
function formatAuthorBadge(author, labels) {
  const lower = author.toLowerCase();
  if (lower === "human" || lower === "user") {
    return { label: labels.human, isHuman: true };
  }
  if (lower === "ai") {
    return { label: labels.ai, isHuman: false };
  }
  if (lower.startsWith("ai:")) {
    const role = author.slice(3).trim();
    return { label: role.length > 0 ? `${labels.ai} \xB7 ${role}` : labels.ai, isHuman: false };
  }
  return { label: author, isHuman: false };
}

// lib/types/ui/TreeNavigator.js
function useTreeNavigator() {
  const [board, dispatchBoard] = (0, import_react.useReducer)(reduceBoardState, void 0, createBoardState);
  const [treeOpen, setTreeOpen] = (0, import_react.useState)(true);
  const { selectedPath, collapsedDirs, onlyChanged, history } = board;
  const canGoBack = history.index > 0;
  const canGoForward = history.index >= 0 && history.index < history.entries.length - 1;
  const navigate2 = (0, import_react.useCallback)((path, options) => {
    dispatchBoard({
      type: "navigate",
      path,
      ...options?.pushHistory !== void 0 ? { pushHistory: options.pushHistory } : {},
      ...options?.expandAncestors !== void 0 ? { expandAncestors: options.expandAncestors } : {}
    });
  }, []);
  const back = (0, import_react.useCallback)(() => {
    dispatchBoard({ type: "back" });
  }, []);
  const forward = (0, import_react.useCallback)(() => {
    dispatchBoard({ type: "forward" });
  }, []);
  const toggleDir = (0, import_react.useCallback)((path) => {
    dispatchBoard({ type: "toggle-dir", path });
  }, []);
  const setOnlyChanged = (0, import_react.useCallback)((value) => {
    dispatchBoard({ type: "set-only-changed", value });
  }, []);
  const reset = (0, import_react.useCallback)(() => {
    dispatchBoard({ type: "workspace-switch" });
  }, []);
  const treeArrived = (0, import_react.useCallback)((tree) => {
    dispatchBoard({ type: "tree-arrived", tree });
  }, []);
  const toggleTreeOpen = (0, import_react.useCallback)(() => {
    setTreeOpen((open) => !open);
  }, []);
  return {
    board,
    selectedPath,
    collapsedDirs,
    onlyChanged,
    treeOpen,
    canGoBack,
    canGoForward,
    setTreeOpen,
    toggleTreeOpen,
    navigate: navigate2,
    back,
    forward,
    toggleDir,
    setOnlyChanged,
    reset,
    treeArrived
  };
}
function TreeNavigator(props) {
  const { tree, isEmpty, treeOpen, activeProposalId, board, t, onToggleDir, onNavigate, onOnlyChanged } = props;
  const { selectedPath, collapsedDirs, onlyChanged } = board;
  const displayedNodes = displayedTreeNodes(board, tree);
  const changedCount = tree?.changedCount ?? 0;
  const renderTreeNodes = (nodes, depth) => {
    return nodes.map((node) => {
      const openCount = node.openAnnotations ?? 0;
      if (node.type === "DIR") {
        const collapsed = onlyChanged ? false : collapsedDirs.has(node.path);
        const impl = isImplDir(node);
        const dirChanged = node.changedCount ?? 0;
        return (0, import_jsx_runtime3.jsxs)("div", { children: [(0, import_jsx_runtime3.jsxs)("button", { type: "button", className: ArchWebView_default.treeRow, style: { paddingLeft: `${8 + depth * 14}px` }, onClick: () => {
          onToggleDir(node.path);
        }, title: impl ? t("tree.implTooltip") : node.path, children: [(0, import_jsx_runtime3.jsx)("span", { className: ArchWebView_default.treeChevron, children: collapsed ? "\u25B8" : "\u25BE" }), (0, import_jsx_runtime3.jsxs)("span", { className: ArchWebView_default.treeName, children: [node.name, "/"] }), dirChanged > 0 && (activeProposalId !== null ? (0, import_jsx_runtime3.jsxs)("span", { className: ArchWebView_default.proposalBadgeDir, title: `${dirChanged} ${t("tree.filterProposalChanged")}`, children: ["\u2726", dirChanged] }) : (0, import_jsx_runtime3.jsxs)("span", { className: ArchWebView_default.gitBadgeDir, title: `${dirChanged} ${t("tree.filterChanged")}`, children: ["~", dirChanged] })), openCount > 0 && (0, import_jsx_runtime3.jsx)("span", { className: ArchWebView_default.reviewBadgeDir, title: `${openCount} ${t("review.openCount")}`, children: openCount }), impl && (0, import_jsx_runtime3.jsx)("span", { className: ArchWebView_default.dirImplTag, children: t("tree.implBadge") })] }), !collapsed && renderTreeNodes(node.children, depth + 1)] }, node.path);
      }
      const selected = selectedPath === node.path;
      const badge = kindMeta(node.kind);
      const isDeletedInProposal = node.proposalStatus === "deleted";
      return (0, import_jsx_runtime3.jsxs)("button", { type: "button", className: `${ArchWebView_default.treeRow} ${selected ? ArchWebView_default.treeRowSelected : ""} ${isDeletedInProposal ? ArchWebView_default.treeRowDeleted : ""}`, style: { paddingLeft: `${8 + depth * 14}px` }, onClick: () => {
        onNavigate(node.path, { pushHistory: true, expandAncestors: false });
      }, title: node.path, children: [(0, import_jsx_runtime3.jsx)("span", { className: ArchWebView_default.treeChevron, children: "\u2022" }), (0, import_jsx_runtime3.jsx)("span", { className: ArchWebView_default.treeName, children: node.name }), node.proposalStatus === "added" ? (0, import_jsx_runtime3.jsx)("span", { className: ArchWebView_default.proposalBadgeAdded, title: t("evolve.badgeAddedTip"), children: t("evolve.badgeAdded") }) : node.gitStatus === "added" && (0, import_jsx_runtime3.jsx)("span", { className: ArchWebView_default.gitBadgeAdded, title: t("diff.fileAdded"), children: "A" }), node.proposalStatus === "modified" ? (0, import_jsx_runtime3.jsx)("span", { className: ArchWebView_default.proposalBadgeModified, title: t("evolve.badgeModifiedTip"), children: t("evolve.badgeModified") }) : node.gitStatus === "modified" && (0, import_jsx_runtime3.jsx)("span", { className: ArchWebView_default.gitBadgeModified, title: t("diff.fileModified"), children: "M" }), isDeletedInProposal && (0, import_jsx_runtime3.jsx)("span", { className: ArchWebView_default.proposalBadgeDeleted, title: t("evolve.deletedBanner"), children: t("evolve.deletedBadge") }), openCount > 0 && (0, import_jsx_runtime3.jsx)("span", { className: ArchWebView_default.reviewBadge, title: `${openCount} ${t("review.openCount")}`, children: openCount }), (0, import_jsx_runtime3.jsx)("span", { className: `${ArchWebView_default.kindTag} ${badge.className}`, children: badge.label })] }, node.path);
    });
  };
  if (!treeOpen)
    return null;
  return (0, import_jsx_runtime3.jsxs)("aside", { className: ArchWebView_default.treePane, "aria-label": t("tree.title"), children: [(0, import_jsx_runtime3.jsxs)("div", { className: ArchWebView_default.treeHeaderRow, children: [(0, import_jsx_runtime3.jsx)("span", { className: ArchWebView_default.treeHeaderTitle, children: t("tree.title") }), changedCount > 0 && (0, import_jsx_runtime3.jsxs)("div", { className: ArchWebView_default.treeFilterGroup, children: [(0, import_jsx_runtime3.jsx)("button", { type: "button", className: `${ArchWebView_default.treeFilterBtn} ${!onlyChanged ? ArchWebView_default.treeFilterBtnActive : ""}`, onClick: () => {
    onOnlyChanged(false);
  }, children: t("tree.filterAll") }), (0, import_jsx_runtime3.jsxs)("button", { type: "button", className: `${ArchWebView_default.treeFilterBtn} ${onlyChanged ? ArchWebView_default.treeFilterBtnActive : ""}`, onClick: () => {
    onOnlyChanged(true);
  }, children: [activeProposalId !== null ? t("tree.filterProposalChanged") : t("tree.filterChanged"), " (", changedCount, ")"] })] })] }), (0, import_jsx_runtime3.jsxs)("div", { className: ArchWebView_default.treeList, children: [tree !== null && displayedNodes.length > 0 && renderTreeNodes(displayedNodes, 0), tree !== null && onlyChanged && displayedNodes.length === 0 && (0, import_jsx_runtime3.jsx)("div", { className: ArchWebView_default.emptyState, children: (0, import_jsx_runtime3.jsx)("p", { className: ArchWebView_default.emptyBody, children: t("tree.noChanged") }) }), isEmpty && (0, import_jsx_runtime3.jsx)("div", { className: ArchWebView_default.emptyState, children: (0, import_jsx_runtime3.jsx)("p", { className: ArchWebView_default.emptyBody, children: t("tree.empty.title") }) })] })] });
}

// lib/types/ui/DiagramRenderer.js
var import_jsx_runtime4 = require("react/jsx-runtime");
var import_react2 = require("react");

// lib/types/ui/mermaid-render.js
var MERMAID_SCRIPT_URL = "/api/arch-model/mermaid.js";
var mermaidLoadPromise = null;
var renderCounter = 0;
var lastTheme;
var renderQueue = Promise.resolve();
function loadMermaid() {
  if (typeof window !== "undefined" && window.mermaid !== void 0) {
    return Promise.resolve(window.mermaid);
  }
  if (mermaidLoadPromise !== null)
    return mermaidLoadPromise;
  mermaidLoadPromise = new Promise((resolve, reject) => {
    if (typeof document === "undefined") {
      reject(new Error("Mermaid rendering requires a browser document."));
      return;
    }
    const existing = document.querySelector("script[data-dsh-arch-mermaid]");
    if (existing !== null) {
      if (window.mermaid !== void 0) {
        resolve(window.mermaid);
        return;
      }
      existing.addEventListener("load", () => {
        if (window.mermaid !== void 0)
          resolve(window.mermaid);
        else
          reject(new Error("Mermaid script loaded without exposing window.mermaid."));
      }, { once: true });
      existing.addEventListener("error", () => {
        mermaidLoadPromise = null;
        reject(new Error(`Failed to load Mermaid renderer from ${MERMAID_SCRIPT_URL}.`));
      }, { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = MERMAID_SCRIPT_URL;
    script.async = true;
    script.dataset["dshArchMermaid"] = "1";
    script.onload = () => {
      if (window.mermaid !== void 0)
        resolve(window.mermaid);
      else {
        mermaidLoadPromise = null;
        reject(new Error("Mermaid script loaded without exposing window.mermaid."));
      }
    };
    script.onerror = () => {
      mermaidLoadPromise = null;
      script.remove();
      reject(new Error(`Failed to load Mermaid renderer from ${MERMAID_SCRIPT_URL}.`));
    };
    document.head.appendChild(script);
  });
  return mermaidLoadPromise;
}
function detectDarkTheme() {
  if (typeof document === "undefined")
    return false;
  const body = document.body;
  if (body?.hasAttribute("data-ds-dark-theme"))
    return true;
  if (body?.dataset["dsDarkTheme"] !== void 0)
    return true;
  const root = document.documentElement;
  const attr = root.getAttribute("data-theme") ?? root.getAttribute("data-color-scheme") ?? "";
  if (attr.toLowerCase().includes("dark"))
    return true;
  if (attr.toLowerCase().includes("light"))
    return false;
  if (root.classList.contains("dark"))
    return true;
  if (typeof window !== "undefined" && typeof window.matchMedia === "function") {
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  return false;
}
function ensureInitialized(api, theme) {
  if (lastTheme === theme)
    return;
  api.initialize({
    startOnLoad: false,
    securityLevel: "strict",
    suppressErrorRendering: true,
    theme,
    flowchart: { htmlLabels: true, useMaxWidth: false, curve: "linear", nodeSpacing: 40, rankSpacing: 52 },
    sequence: {
      useMaxWidth: false,
      messageFontSize: 16,
      actorFontSize: 16,
      noteFontSize: 15
    },
    class: { htmlLabels: true, useMaxWidth: false },
    state: { useMaxWidth: false },
    er: { useMaxWidth: false }
  });
  lastTheme = theme;
}
function renderMermaidDiagram(source) {
  const trimmed = source.trim();
  if (trimmed.length === 0) {
    return Promise.resolve({ ok: false, error: "Diagram file is empty." });
  }
  let resolveResult;
  const output = new Promise((resolve) => {
    resolveResult = resolve;
  });
  renderQueue = renderQueue.then(async () => {
    const id = `arch-mmd-${Date.now()}-${++renderCounter}`;
    try {
      const api = await loadMermaid();
      const theme = detectDarkTheme() ? "dark" : "default";
      ensureInitialized(api, theme);
      const rendered = await api.render(id, trimmed);
      resolveResult({ ok: true, svg: rendered.svg });
    } catch (err) {
      if (typeof document !== "undefined") {
        document.getElementById(`d${id}`)?.remove();
        document.getElementById(id)?.remove();
      }
      const message = err instanceof Error ? err.message : String(err);
      resolveResult({ ok: false, error: message });
    }
  });
  return output;
}

// lib/types/ui/DiagramRenderer.js
function useDiagramRenderer(diagram) {
  const [svg, setSvg] = (0, import_react2.useState)(null);
  const [syntaxError, setSyntaxError] = (0, import_react2.useState)(null);
  const [themeRevision, setThemeRevision] = (0, import_react2.useState)(0);
  (0, import_react2.useEffect)(() => {
    if (typeof document === "undefined" || typeof MutationObserver === "undefined")
      return;
    const observer = new MutationObserver(() => {
      setThemeRevision((v) => v + 1);
    });
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["data-ds-dark-theme", "data-theme", "data-color-scheme", "class"]
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "data-color-scheme", "class"]
    });
    return () => {
      observer.disconnect();
    };
  }, []);
  (0, import_react2.useEffect)(() => {
    if (diagram === null) {
      setSvg(null);
      setSyntaxError(null);
      return;
    }
    let cancelled = false;
    void renderMermaidDiagram(diagram.mermaid).then((result) => {
      if (cancelled)
        return;
      if (result.ok) {
        setSvg(result.svg);
        setSyntaxError(null);
      } else {
        setSvg(null);
        setSyntaxError(result.error);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [diagram, themeRevision]);
  const svgMarkup = (0, import_react2.useMemo)(() => svg === null ? void 0 : { __html: svg }, [svg]);
  return { svg, syntaxError, svgMarkup };
}
function DiagramRenderer(props) {
  if (props.svgMarkup === void 0)
    return null;
  return (0, import_jsx_runtime4.jsx)("div", { className: ArchWebView_default.stageInner, children: (0, import_jsx_runtime4.jsx)("div", { ref: props.wrapRef, className: `${ArchWebView_default.svgWrap} ${props.annotateMode ? ArchWebView_default.svgWrapAnnotate : ""}`, style: { transform: `scale(${props.zoom})` }, onClick: props.onClick, dangerouslySetInnerHTML: props.svgMarkup }) });
}

// lib/types/ui/DiagramStage.js
var import_jsx_runtime6 = require("react/jsx-runtime");
var import_react4 = require("react");

// lib/types/ui/AnnotationLayer.js
var import_jsx_runtime5 = require("react/jsx-runtime");
var import_react3 = require("react");
function AnnotationLayer(props) {
  const { svg, tree, selectedPath, annotations, showResolved, activeAnnotationId, selectedTargets, contextSelectionTargets, wholeDiagramSelected, annotateMode, pendingFocusTargets, kindLabels, diff, showDiffOverlay, diffLabels, zoom, stageRef, svgWrapRef, targetIndexRef, t } = props;
  (0, import_react3.useEffect)(() => {
    const wrap = svgWrapRef.current;
    if (wrap === null || svg === null)
      return;
    const svgEl = wrap.querySelector("svg");
    if (svgEl === null)
      return;
    const vb = svgEl.viewBox?.baseVal;
    if (vb && vb.width > 0 && vb.height > 0) {
      svgEl.style.width = `${Math.ceil(vb.width)}px`;
      svgEl.style.height = `${Math.ceil(vb.height)}px`;
      svgEl.style.maxWidth = "none";
    }
    targetIndexRef.current = stampInteractiveTargets(svgEl);
    if (tree === null)
      return;
    const anchors = svgEl.querySelectorAll("a");
    for (const anchor of anchors) {
      const href = anchor.getAttribute("href") ?? anchor.getAttribute("xlink:href") ?? "";
      if (href.length === 0)
        continue;
      const resolved = resolveDiagramLink(href, selectedPath, tree);
      if (resolved.kind === "diagram") {
        anchor.removeAttribute("target");
        anchor.setAttribute("data-arch-clickable", "true");
        if (!anchor.hasAttribute("title") && anchor.querySelector("title") === null) {
          const titleEl = document.createElementNS("http://www.w3.org/2000/svg", "title");
          titleEl.textContent = `${t("viewer.nav.jumpTo")}.arch/${resolved.path}`;
          anchor.appendChild(titleEl);
        }
      } else if (resolved.kind === "external") {
        anchor.setAttribute("data-arch-clickable", "external");
      }
    }
  }, [svg, selectedPath, tree, t, svgWrapRef, targetIndexRef]);
  (0, import_react3.useEffect)(() => {
    const wrap = svgWrapRef.current;
    if (wrap === null || svg === null)
      return;
    const svgEl = wrap.querySelector("svg");
    if (svgEl === null)
      return;
    const raf = requestAnimationFrame(() => {
      if (targetIndexRef.current.size === 0 || svgEl.querySelector("[data-arch-node-id]") === null) {
        targetIndexRef.current = stampInteractiveTargets(svgEl);
      }
      renderSvgAnnotationOverlays(svgEl, targetIndexRef.current, {
        annotations,
        showResolved,
        activeAnnotationId,
        selectedTargets: annotateMode ? selectedTargets : pendingFocusTargets ?? [],
        selectionTargets: contextSelectionTargets ?? [],
        wholeDiagramSelected: wholeDiagramSelected === true,
        annotateMode,
        kindLabels,
        diff,
        showDiff: showDiffOverlay,
        diffLabels
      });
      if (pendingFocusTargets !== null && pendingFocusTargets.length > 0 && stageRef.current !== null) {
        scrollStageToAnnotation(stageRef.current, svgEl, targetIndexRef.current, {
          id: "__edge__",
          author: "ai",
          kind: "question",
          status: "open",
          targets: pendingFocusTargets,
          message: "",
          replies: [],
          line: 0
        });
      }
    });
    return () => {
      cancelAnimationFrame(raf);
    };
  }, [
    svg,
    tree,
    annotations,
    showResolved,
    activeAnnotationId,
    annotateMode,
    selectedTargets,
    contextSelectionTargets,
    wholeDiagramSelected,
    pendingFocusTargets,
    kindLabels,
    diff,
    showDiffOverlay,
    diffLabels,
    zoom,
    stageRef,
    svgWrapRef,
    targetIndexRef
  ]);
  const { openDiagramNotes, authorLabels, focusAnnotation } = props;
  return (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, { children: [showDiffOverlay && diff && diff.removedNodes.length > 0 && !annotateMode && (0, import_jsx_runtime5.jsxs)("div", { className: ArchWebView_default.evaporatedInlineRow, children: [(0, import_jsx_runtime5.jsx)("span", { className: ArchWebView_default.evaporatedInlineTag, children: t("diff.removedNodes") }), diff.removedNodes.map((rn) => (0, import_jsx_runtime5.jsxs)("span", { className: ArchWebView_default.evaporatedInlineChip, title: rn.label, children: ["\u2212", rn.id] }, rn.id))] }), openDiagramNotes.length > 0 && !annotateMode && (0, import_jsx_runtime5.jsx)("div", { className: ArchWebView_default.diagramNoteStrip, children: openDiagramNotes.map((ann) => {
    const authorBadge = formatAuthorBadge(ann.author, authorLabels);
    return (0, import_jsx_runtime5.jsxs)("button", { type: "button", className: `${ArchWebView_default.diagramNoteChip} ${annotationKindClass(ann.kind)}`, onClick: () => {
      focusAnnotation(ann, true);
    }, children: [(0, import_jsx_runtime5.jsxs)("span", { className: ArchWebView_default.diagramNoteTag, children: [t("review.diagramBanner"), " \xB7 ", kindLabels[ann.kind]] }), (0, import_jsx_runtime5.jsx)("span", { className: ArchWebView_default.diagramNoteAuthor, children: authorBadge.label }), (0, import_jsx_runtime5.jsx)("span", { className: ArchWebView_default.diagramNoteMsg, children: ann.message }), ann.replies.length > 0 && (0, import_jsx_runtime5.jsxs)("span", { className: ArchWebView_default.replyCountPill, children: [ann.replies.length, " ", t("review.repliesCount")] })] }, ann.id);
  }) })] });
}

// lib/types/ui/DiagramStage.js
function useDiagramStageState(closePopover) {
  const [viewMode, setViewMode] = (0, import_react4.useState)("visual");
  const [showDiffOverlay, setShowDiffOverlay] = (0, import_react4.useState)(true);
  const [zoom, setZoom] = (0, import_react4.useState)(1);
  const [isPanning, setIsPanning] = (0, import_react4.useState)(false);
  const stageRef = (0, import_react4.useRef)(null);
  const svgWrapRef = (0, import_react4.useRef)(null);
  const targetIndexRef = (0, import_react4.useRef)(/* @__PURE__ */ new Map());
  const panStateRef = (0, import_react4.useRef)({
    active: false,
    moved: false,
    startX: 0,
    startY: 0,
    scrollLeft: 0,
    scrollTop: 0
  });
  const closePopoverRef = (0, import_react4.useRef)(closePopover);
  closePopoverRef.current = closePopover;
  const handleFitCanvas = (0, import_react4.useCallback)(() => {
    const stage = stageRef.current;
    const wrap = svgWrapRef.current;
    const svgEl = wrap?.querySelector("svg");
    if (!stage || !svgEl) {
      setZoom(1);
      return;
    }
    const vb = svgEl.viewBox?.baseVal;
    const naturalW = vb && vb.width > 0 ? vb.width : svgEl.getBoundingClientRect().width / Math.max(zoom, 0.01);
    const naturalH = vb && vb.height > 0 ? vb.height : svgEl.getBoundingClientRect().height / Math.max(zoom, 0.01);
    if (naturalW <= 0 || naturalH <= 0) {
      setZoom(1);
      return;
    }
    const availW = Math.max(stage.clientWidth - 32, 120);
    const availH = Math.max(stage.clientHeight - 32, 120);
    const fit = Math.min(availW / naturalW, availH / naturalH, 1.5);
    setZoom(clampZoom(Math.max(fit, FIT_MIN_ZOOM)));
  }, [zoom]);
  const handleStageWheel = (0, import_react4.useCallback)((e) => {
    if (!e.ctrlKey && !e.metaKey)
      return;
    e.preventDefault();
    const delta = e.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP;
    setZoom((z) => clampZoom(z + delta));
  }, []);
  const handleMouseDown = (0, import_react4.useCallback)((e) => {
    if (e.button !== 0 || stageRef.current === null)
      return;
    panStateRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startY: e.clientY,
      scrollLeft: stageRef.current.scrollLeft,
      scrollTop: stageRef.current.scrollTop
    };
    setIsPanning(true);
  }, []);
  const handleMouseMove = (0, import_react4.useCallback)((e) => {
    if (!panStateRef.current.active || stageRef.current === null)
      return;
    const dx = e.clientX - panStateRef.current.startX;
    const dy = e.clientY - panStateRef.current.startY;
    if (!panStateRef.current.moved && Math.hypot(dx, dy) > 5) {
      panStateRef.current.moved = true;
      closePopoverRef.current();
    }
    stageRef.current.scrollLeft = panStateRef.current.scrollLeft - dx;
    stageRef.current.scrollTop = panStateRef.current.scrollTop - dy;
  }, []);
  const stopPan = (0, import_react4.useCallback)(() => {
    if (!panStateRef.current.active)
      return;
    panStateRef.current.active = false;
    setIsPanning(false);
  }, []);
  return {
    viewMode,
    setViewMode,
    showDiffOverlay,
    setShowDiffOverlay,
    zoom,
    setZoom,
    isPanning,
    stageRef,
    svgWrapRef,
    targetIndexRef,
    panStateRef,
    handleFitCanvas,
    handleStageWheel,
    handleMouseDown,
    handleMouseMove,
    stopPan
  };
}
function DiagramStage(props) {
  const { t, isEmpty, treeError, selectedPath, treeLoading, diagramError, diagramLoading, diagram, navNotice, activeProposal, annotateMode, state, renderer, annotation, reviewComposer, reviewPopover, reviewPanel, selectionBar, handleSvgClick, handleStageKeyDown, wholeDiagramSelected, navigateTo } = props;
  const { viewMode, zoom, isPanning, stageRef, svgWrapRef, handleStageWheel, handleMouseDown, handleMouseMove, stopPan } = state;
  const { syntaxError, svgMarkup } = renderer;
  return (0, import_jsx_runtime6.jsx)("main", { className: ArchWebView_default.viewerPane, children: treeError !== null ? (0, import_jsx_runtime6.jsxs)("div", { className: ArchWebView_default.errorBanner, children: [(0, import_jsx_runtime6.jsx)("div", { className: ArchWebView_default.errorTitle, children: t("viewer.error.readTitle") }), (0, import_jsx_runtime6.jsx)("div", { className: ArchWebView_default.errorDetail, children: treeError })] }) : isEmpty ? (0, import_jsx_runtime6.jsxs)("div", { className: ArchWebView_default.emptyState, "data-arch-state": "empty", children: [(0, import_jsx_runtime6.jsx)(ArchDiagramIcon, { size: 32 }), (0, import_jsx_runtime6.jsx)("p", { className: ArchWebView_default.emptyTitle, children: t("tree.empty.title") }), (0, import_jsx_runtime6.jsx)("p", { className: ArchWebView_default.emptyBody, children: t("tree.empty.body") })] }) : selectedPath === null ? (0, import_jsx_runtime6.jsx)("div", { className: ArchWebView_default.emptyState, children: (0, import_jsx_runtime6.jsx)("p", { className: ArchWebView_default.emptyBody, children: treeLoading ? t("viewer.loading") : t("viewer.selectHint") }) }) : diagramError !== null ? (0, import_jsx_runtime6.jsxs)("div", { className: ArchWebView_default.errorBanner, "data-arch-state": "read-error", children: [(0, import_jsx_runtime6.jsx)("div", { className: ArchWebView_default.errorTitle, children: t("viewer.error.readTitle") }), (0, import_jsx_runtime6.jsx)("div", { className: ArchWebView_default.errorDetail, children: diagramError })] }) : diagram === null && diagramLoading ? (0, import_jsx_runtime6.jsx)("div", { className: ArchWebView_default.emptyState, children: (0, import_jsx_runtime6.jsx)("p", { className: ArchWebView_default.emptyBody, children: t("viewer.loading") }) }) : diagram !== null && viewMode === "diff" ? (0, import_jsx_runtime6.jsx)("div", { className: ArchWebView_default.diffWrap, children: diagram.diff === void 0 || diagram.diff.fileStatus === "unchanged" ? (0, import_jsx_runtime6.jsx)("div", { className: ArchWebView_default.emptyState, children: (0, import_jsx_runtime6.jsx)("p", { className: ArchWebView_default.emptyBody, children: t("diff.empty") }) }) : (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [(0, import_jsx_runtime6.jsxs)("div", { className: ArchWebView_default.diffHeaderBar, children: [(0, import_jsx_runtime6.jsx)("span", { className: diagram.diff.fileStatus === "added" ? ArchWebView_default.gitBadgeAdded : ArchWebView_default.gitBadgeModified, children: diagram.diff.fileStatus === "added" ? t("diff.fileAdded") : t("diff.fileModified") }), (0, import_jsx_runtime6.jsxs)("span", { className: ArchWebView_default.diffRefLabel, children: [diagram.diff.baseRef, " \u2192 Working Tree"] }), (0, import_jsx_runtime6.jsxs)("span", { className: ArchWebView_default.diffStatAdd, children: ["+", diagram.diff.addedLines] }), (0, import_jsx_runtime6.jsxs)("span", { className: ArchWebView_default.diffStatDel, children: ["\u2212", diagram.diff.removedLines] }), diagram.diff.nodes.length > 0 && (0, import_jsx_runtime6.jsxs)("span", { className: ArchWebView_default.diffNodeCount, children: [diagram.diff.nodes.filter((n) => n.status === "added").length, " + \xB7 ", diagram.diff.nodes.filter((n) => n.status === "modified").length, " ~"] })] }), (0, import_jsx_runtime6.jsx)("div", { className: ArchWebView_default.diffLinesBox, children: diagram.diff.lines.map((line, i) => (0, import_jsx_runtime6.jsxs)("div", { className: `${ArchWebView_default.diffLine} ${line.type === "add" ? ArchWebView_default.diffLineAdd : line.type === "del" ? ArchWebView_default.diffLineDel : ""}`, children: [(0, import_jsx_runtime6.jsx)("span", { className: ArchWebView_default.diffLineNum, children: line.oldLine ?? "" }), (0, import_jsx_runtime6.jsx)("span", { className: ArchWebView_default.diffLineNum, children: line.newLine ?? "" }), (0, import_jsx_runtime6.jsx)("span", { className: ArchWebView_default.diffLineSign, children: line.type === "add" ? "+" : line.type === "del" ? "\u2212" : " " }), (0, import_jsx_runtime6.jsx)("span", { className: ArchWebView_default.diffLineText, children: line.text })] }, i)) })] }) }) : diagram !== null && (viewMode === "source" || syntaxError !== null) ? (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [syntaxError !== null && (0, import_jsx_runtime6.jsxs)("div", { className: ArchWebView_default.errorBanner, "data-arch-state": "syntax-fallback", children: [(0, import_jsx_runtime6.jsx)("div", { className: ArchWebView_default.errorTitle, children: t("viewer.error.syntaxTitle") }), (0, import_jsx_runtime6.jsx)("div", { className: ArchWebView_default.errorDetail, children: syntaxError })] }), (0, import_jsx_runtime6.jsx)("div", { className: ArchWebView_default.sourceWrap, children: (0, import_jsx_runtime6.jsx)("pre", { className: ArchWebView_default.sourceCode, children: diagram.mermaid }) })] }) : (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, { children: [navNotice !== null && (0, import_jsx_runtime6.jsx)("div", { className: ArchWebView_default.navNotice, role: "status", children: navNotice }), annotateMode && reviewComposer, (0, import_jsx_runtime6.jsx)(AnnotationLayer, { ...annotation }), diagram?.proposalStatus === "deleted" && (0, import_jsx_runtime6.jsxs)("div", { className: ArchWebView_default.deletedBanner, role: "status", children: ["\u2726 ", t("evolve.deletedBanner")] }), activeProposal !== null && diagram?.proposalStatus === "unchanged" && (() => {
    const changedList = proposalChangedDiagrams(activeProposal);
    return (0, import_jsx_runtime6.jsxs)("div", { className: ArchWebView_default.unchangedBanner, role: "status", children: [(0, import_jsx_runtime6.jsx)("span", { children: t("evolve.unchangedBanner") }), changedList.length > 0 && (0, import_jsx_runtime6.jsxs)("button", { type: "button", className: ArchWebView_default.linkBtn, onClick: () => {
      navigateTo(changedList[0], { pushHistory: true, expandAncestors: true });
    }, children: [t("evolve.jumpToChanged"), " (", changedList.length, ") \u2192"] })] });
  })(), (0, import_jsx_runtime6.jsxs)("div", { className: ArchWebView_default.stageShell, children: [(0, import_jsx_runtime6.jsx)("div", { ref: stageRef, className: `${ArchWebView_default.stage} ${isPanning ? ArchWebView_default.stagePanning : ""} ${annotateMode ? ArchWebView_default.stageAnnotate : ""} ${wholeDiagramSelected === true ? ArchWebView_default.stageWholeSelected : ""}`, tabIndex: 0, onWheel: handleStageWheel, onMouseDown: handleMouseDown, onMouseMove: handleMouseMove, onMouseUp: stopPan, onMouseLeave: stopPan, onKeyDown: handleStageKeyDown, onDoubleClick: (event) => {
    event.preventDefault();
    event.stopPropagation();
  }, "data-arch-state": "rendered", children: (0, import_jsx_runtime6.jsx)(DiagramRenderer, { svgMarkup, annotateMode, zoom, wrapRef: svgWrapRef, onClick: handleSvgClick }) }), selectionBar, reviewPopover] }), reviewPanel] }) });
}

// lib/types/ui/selection-context.js
var MAX_SELECTION_ITEMS = 12;
function diagramSelectionKey(diagramPath) {
  return `diagram:${diagramPath}`;
}
function nodeSelectionKey(diagramPath, nodeId) {
  return `node:${diagramPath}:${nodeId}`;
}
function selectionItemKey(item) {
  return item.kind === "node" ? nodeSelectionKey(item.diagramPath, item.nodeId) : diagramSelectionKey(item.diagramPath);
}
function groupSelectionItems(items) {
  const groups = /* @__PURE__ */ new Map();
  for (const item of items) {
    let group = groups.get(item.diagramPath);
    if (group === void 0) {
      group = { diagramPath: item.diagramPath, nodes: [], whole: false };
      groups.set(item.diagramPath, group);
    }
    if (item.kind === "node") {
      if (!group.nodes.includes(item.nodeId))
        group.nodes.push(item.nodeId);
    } else {
      group.whole = true;
    }
  }
  return Array.from(groups.values()).map((group) => ({
    diagramPath: group.diagramPath,
    nodes: group.nodes,
    whole: group.whole
  }));
}
function selectionTargetsForDiagram(items, diagramPath) {
  if (diagramPath === null)
    return [];
  return items.filter((item) => item.kind === "node" && item.diagramPath === diagramPath).map((item) => item.nodeId);
}
function isWholeDiagramSelected(items, diagramPath) {
  if (diagramPath === null)
    return false;
  return items.some((item) => item.kind === "diagram" && item.diagramPath === diagramPath);
}
var DiagramSelection = class {
  constructor() {
    __publicField(this, "items", []);
    __publicField(this, "listeners", /* @__PURE__ */ new Set());
    __publicField(this, "subscribe", (listener) => {
      this.listeners.add(listener);
      return () => {
        this.listeners.delete(listener);
      };
    });
    __publicField(this, "getSnapshot", () => this.items);
  }
  setItems(next) {
    this.items = next;
    for (const listener of Array.from(this.listeners))
      listener();
  }
  toggle(item) {
    const key = selectionItemKey(item);
    const index = this.items.findIndex((existing) => selectionItemKey(existing) === key);
    if (index >= 0) {
      const next2 = [...this.items.slice(0, index), ...this.items.slice(index + 1)];
      this.setItems(next2);
      return { items: next2, limited: false, changed: true };
    }
    if (this.items.length >= MAX_SELECTION_ITEMS) {
      return { items: this.items, limited: true, changed: false };
    }
    const next = [...this.items, item];
    this.setItems(next);
    return { items: next, limited: false, changed: true };
  }
  toggleNode(diagramPath, nodeId) {
    if (diagramPath.length === 0 || nodeId.length === 0) {
      return { items: this.items, limited: false, changed: false };
    }
    return this.toggle({ kind: "node", diagramPath, nodeId });
  }
  toggleWholeDiagram(diagramPath) {
    if (diagramPath.length === 0) {
      return { items: this.items, limited: false, changed: false };
    }
    return this.toggle({ kind: "diagram", diagramPath });
  }
  remove(key) {
    const index = this.items.findIndex((item) => selectionItemKey(item) === key);
    if (index < 0)
      return { items: this.items, limited: false, changed: false };
    const next = [...this.items.slice(0, index), ...this.items.slice(index + 1)];
    this.setItems(next);
    return { items: next, limited: false, changed: true };
  }
  clear() {
    if (this.items.length === 0)
      return { items: this.items, limited: false, changed: false };
    this.setItems([]);
    return { items: [], limited: false, changed: true };
  }
  grouped() {
    return groupSelectionItems(this.items);
  }
};

// lib/types/ui/ReviewSurface.js
var import_jsx_runtime7 = require("react/jsx-runtime");
var import_react5 = require("react");
function useReviewSurfaceState() {
  const [annotateMode, setAnnotateMode] = (0, import_react5.useState)(false);
  const [selectedTargets, setSelectedTargets] = (0, import_react5.useState)([]);
  const [draftKind, setDraftKind] = (0, import_react5.useState)("design");
  const [draftMessage, setDraftMessage] = (0, import_react5.useState)("");
  const [savingAnnotation, setSavingAnnotation] = (0, import_react5.useState)(false);
  const [reviewPanelOpen, setReviewPanelOpen] = (0, import_react5.useState)(false);
  const [showResolved, setShowResolved] = (0, import_react5.useState)(false);
  const [activeAnnotationId, setActiveAnnotationId] = (0, import_react5.useState)(null);
  const [popoverState, setPopoverState] = (0, import_react5.useState)(null);
  const [replyDraftById, setReplyDraftById] = (0, import_react5.useState)({});
  const [replyingId, setReplyingId] = (0, import_react5.useState)(null);
  const [expandedReplyBoxId, setExpandedReplyBoxId] = (0, import_react5.useState)(null);
  const draftInputRef = (0, import_react5.useRef)(null);
  const reset = (0, import_react5.useCallback)(() => {
    setAnnotateMode(false);
    setSelectedTargets([]);
    setActiveAnnotationId(null);
    setPopoverState(null);
  }, []);
  const clearAfterSuccess = (0, import_react5.useCallback)(() => {
    setDraftMessage("");
    setSelectedTargets([]);
    setActiveAnnotationId(null);
    setPopoverState(null);
    setReplyDraftById(() => ({}));
    setExpandedReplyBoxId(null);
    setReplyingId(null);
  }, []);
  return {
    annotateMode,
    setAnnotateMode,
    selectedTargets,
    setSelectedTargets,
    draftKind,
    setDraftKind,
    draftMessage,
    setDraftMessage,
    savingAnnotation,
    setSavingAnnotation,
    reviewPanelOpen,
    setReviewPanelOpen,
    showResolved,
    setShowResolved,
    activeAnnotationId,
    setActiveAnnotationId,
    popoverState,
    setPopoverState,
    replyDraftById,
    setReplyDraftById,
    replyingId,
    setReplyingId,
    expandedReplyBoxId,
    setExpandedReplyBoxId,
    draftInputRef,
    clearAfterSuccess,
    reset
  };
}
function ReviewSurface(props) {
  if (props.variant === "composer")
    return (0, import_jsx_runtime7.jsx)(ReviewComposer, { ...props });
  if (props.variant === "popover")
    return (0, import_jsx_runtime7.jsx)(ReviewPopover, { ...props });
  return (0, import_jsx_runtime7.jsx)(ReviewPanel, { ...props });
}
function ReviewComposer(props) {
  const { t, kindLabels, selectedTargets, draftKind, draftMessage, savingAnnotation, draftInputRef, onToggleTarget, onClearTargets, onDraftKindChange, onDraftMessageChange, onDraftKeyDown, onSave, onCancel } = props;
  return (0, import_jsx_runtime7.jsxs)("div", { className: ArchWebView_default.composerBar, "data-arch-annotate-composer": true, children: [(0, import_jsx_runtime7.jsxs)("div", { className: ArchWebView_default.composerRow, children: [(0, import_jsx_runtime7.jsxs)("div", { className: ArchWebView_default.composerTargets, children: [selectedTargets.length === 0 ? (0, import_jsx_runtime7.jsxs)("span", { className: ArchWebView_default.targetChipDiagram, children: ["@", t("review.wholeDiagram")] }) : selectedTargets.map((tok) => (0, import_jsx_runtime7.jsxs)("button", { type: "button", className: ArchWebView_default.targetChip, onClick: () => {
    onToggleTarget(tok);
  }, title: tok, children: ["@", tok, " \xD7"] }, tok)), selectedTargets.length > 0 && (0, import_jsx_runtime7.jsx)("button", { type: "button", className: ArchWebView_default.linkBtn, onClick: onClearTargets, children: t("review.wholeDiagram") }), (0, import_jsx_runtime7.jsx)("span", { className: ArchWebView_default.composerHint, children: t("review.composerHint") })] }), (0, import_jsx_runtime7.jsx)("div", { className: ArchWebView_default.kindPills, children: ANNOTATION_KINDS.map((kind) => (0, import_jsx_runtime7.jsx)("button", { type: "button", className: `${ArchWebView_default.kindPill} ${annotationKindClass(kind)} ${draftKind === kind ? ArchWebView_default.kindPillActive : ""}`, onClick: () => {
    onDraftKindChange(kind);
  }, children: kindLabels[kind] }, kind)) })] }), (0, import_jsx_runtime7.jsxs)("div", { className: ArchWebView_default.composerRow, children: [(0, import_jsx_runtime7.jsx)("input", { ref: draftInputRef, type: "text", className: ArchWebView_default.composerInput, value: draftMessage, onChange: (e) => {
    onDraftMessageChange(e.target.value);
  }, onKeyDown: onDraftKeyDown, placeholder: t("review.placeholder"), disabled: savingAnnotation }), (0, import_jsx_runtime7.jsx)("button", { type: "button", className: `${ArchWebView_default.btn} ${ArchWebView_default.btnPrimary}`, onClick: onSave, disabled: savingAnnotation || draftMessage.trim().length === 0, children: t("review.save") }), (0, import_jsx_runtime7.jsx)("button", { type: "button", className: ArchWebView_default.btn, onClick: onCancel, children: t("review.cancel") })] })] });
}
function ReviewPopover(props) {
  const { t, kindLabels, authorLabels, popoverState, annotation, replyDraftById, replyingId, onClose, onReplyDraftChange, onSendReply, onToggleStatus, onDelete } = props;
  const authorBadge = formatAuthorBadge(annotation.author, authorLabels);
  return (0, import_jsx_runtime7.jsxs)("div", { className: ArchWebView_default.threadPopover, style: { left: `${popoverState.left}px`, top: `${popoverState.top}px` }, onClick: (e) => {
    e.stopPropagation();
  }, "data-arch-thread-popover": true, children: [(0, import_jsx_runtime7.jsxs)("div", { className: ArchWebView_default.popoverHeader, children: [(0, import_jsx_runtime7.jsxs)("div", { className: ArchWebView_default.reviewItemMeta, children: [(0, import_jsx_runtime7.jsx)("span", { className: `${ArchWebView_default.reviewKindPill} ${annotationKindClass(annotation.kind)}`, children: kindLabels[annotation.kind] }), (0, import_jsx_runtime7.jsx)("span", { className: `${ArchWebView_default.reviewAuthorPill} ${authorBadge.isHuman ? ArchWebView_default.authorHuman : ArchWebView_default.authorAi}`, children: authorBadge.label }), annotation.targets.map((tok) => (0, import_jsx_runtime7.jsxs)("span", { className: ArchWebView_default.reviewTargetPill, children: ["@", tok.toLowerCase() === "diagram" ? t("review.wholeDiagram") : tok] }, tok))] }), (0, import_jsx_runtime7.jsx)("button", { type: "button", className: ArchWebView_default.popoverCloseBtn, onClick: onClose, title: "Close", children: "\xD7" })] }), (0, import_jsx_runtime7.jsxs)("div", { className: ArchWebView_default.popoverBody, children: [(0, import_jsx_runtime7.jsx)("div", { className: ArchWebView_default.reviewMessage, children: annotation.message }), annotation.replies.length > 0 && (0, import_jsx_runtime7.jsx)("div", { className: ArchWebView_default.replyList, children: annotation.replies.map((rep, rIdx) => {
    const repAuthor = formatAuthorBadge(rep.author, authorLabels);
    return (0, import_jsx_runtime7.jsxs)("div", { className: ArchWebView_default.replyItem, children: [(0, import_jsx_runtime7.jsx)("span", { className: `${ArchWebView_default.reviewAuthorPill} ${repAuthor.isHuman ? ArchWebView_default.authorHuman : ArchWebView_default.authorAi}`, children: repAuthor.label }), (0, import_jsx_runtime7.jsx)("span", { className: ArchWebView_default.replyText, children: rep.message })] }, `${rep.line}-${rIdx}`);
  }) })] }), (0, import_jsx_runtime7.jsxs)("div", { className: ArchWebView_default.popoverFooter, children: [(0, import_jsx_runtime7.jsxs)("div", { className: ArchWebView_default.replyInputRow, children: [(0, import_jsx_runtime7.jsx)("input", { type: "text", className: ArchWebView_default.replyInput, value: replyDraftById[annotation.id] ?? "", onChange: (e) => {
    onReplyDraftChange(annotation.id, e.target.value);
  }, onKeyDown: (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSendReply(annotation.id);
    } else if (e.key === "Escape") {
      onClose();
    }
  }, placeholder: t("review.replyPlaceholder"), disabled: replyingId === annotation.id }), (0, import_jsx_runtime7.jsx)("button", { type: "button", className: `${ArchWebView_default.miniBtn} ${ArchWebView_default.btnPrimary}`, onClick: () => {
    onSendReply(annotation.id);
  }, disabled: replyingId === annotation.id || (replyDraftById[annotation.id] ?? "").trim().length === 0, children: t("review.reply") })] }), (0, import_jsx_runtime7.jsxs)("div", { className: ArchWebView_default.popoverActionRow, children: [(0, import_jsx_runtime7.jsx)("button", { type: "button", className: ArchWebView_default.miniBtn, onClick: () => {
    onToggleStatus(annotation);
  }, children: annotation.status === "resolved" ? t("review.reopen") : t("review.resolve") }), (0, import_jsx_runtime7.jsx)("button", { type: "button", className: `${ArchWebView_default.miniBtn} ${ArchWebView_default.miniBtnDanger}`, onClick: () => {
    onDelete(annotation.id);
  }, children: t("review.delete") })] })] })] });
}
function ReviewPanel(props) {
  const { t, kindLabels, authorLabels, openAnnotations, resolvedAnnotations, visibleAnnotations, humanAnnotations, showResolved, activeAnnotationId, expandedReplyBoxId, replyDraftById, replyingId, onClose, onShowResolved, onSendDiagramNotes, onClearResolved, onFocusAnnotation, onReplyDraftChange, onSendReply, onToggleReplyBox, onToggleStatus, onDelete } = props;
  return (0, import_jsx_runtime7.jsxs)("section", { className: ArchWebView_default.reviewPanel, "aria-label": t("review.panelTitle"), children: [(0, import_jsx_runtime7.jsxs)("div", { className: ArchWebView_default.reviewPanelHeader, children: [(0, import_jsx_runtime7.jsxs)("div", { className: ArchWebView_default.reviewPanelTitleGroup, children: [(0, import_jsx_runtime7.jsx)("span", { className: ArchWebView_default.reviewPanelTitle, children: t("review.panelTitle") }), (0, import_jsx_runtime7.jsxs)("span", { className: ArchWebView_default.reviewSummary, children: [openAnnotations.length, " ", t("review.openCount"), resolvedAnnotations.length > 0 ? ` \xB7 ${resolvedAnnotations.length} ${t("review.resolvedCount")}` : ""] })] }), (0, import_jsx_runtime7.jsxs)("div", { className: ArchWebView_default.reviewPanelActions, children: [humanAnnotations.length > 0 && (0, import_jsx_runtime7.jsxs)("button", { type: "button", className: `${ArchWebView_default.btn} ${ArchWebView_default.btnEvolve}`, onClick: onSendDiagramNotes, title: t("review.sendToChatTooltip"), children: ["\u2197 ", t("review.sendToChat")] }), (0, import_jsx_runtime7.jsxs)("div", { className: ArchWebView_default.segmented, children: [(0, import_jsx_runtime7.jsx)("button", { type: "button", className: `${ArchWebView_default.segBtn} ${!showResolved ? ArchWebView_default.segBtnActive : ""}`, onClick: () => {
    onShowResolved(false);
  }, children: t("review.filterOpen") }), (0, import_jsx_runtime7.jsx)("button", { type: "button", className: `${ArchWebView_default.segBtn} ${showResolved ? ArchWebView_default.segBtnActive : ""}`, onClick: () => {
    onShowResolved(true);
  }, children: t("review.filterAll") })] }), resolvedAnnotations.length > 0 && (0, import_jsx_runtime7.jsx)("button", { type: "button", className: ArchWebView_default.btn, onClick: onClearResolved, children: t("review.clearResolved") }), (0, import_jsx_runtime7.jsx)("button", { type: "button", className: ArchWebView_default.btn, onClick: onClose, title: "Close", children: "\u25BE" })] })] }), (0, import_jsx_runtime7.jsx)("div", { className: ArchWebView_default.reviewList, children: visibleAnnotations.length === 0 ? (0, import_jsx_runtime7.jsx)("div", { className: ArchWebView_default.reviewEmpty, children: t("review.empty") }) : visibleAnnotations.map((ann, idx) => {
    const isActive = activeAnnotationId === ann.id;
    const isResolved = ann.status === "resolved";
    const authorBadge = formatAuthorBadge(ann.author, authorLabels);
    const showReplyBox = expandedReplyBoxId === ann.id;
    return (0, import_jsx_runtime7.jsxs)("div", { className: `${ArchWebView_default.reviewItem} ${isActive ? ArchWebView_default.reviewItemActive : ""} ${isResolved ? ArchWebView_default.reviewItemResolved : ""}`, onClick: () => {
      onFocusAnnotation(ann, true);
    }, children: [(0, import_jsx_runtime7.jsx)("span", { className: `${ArchWebView_default.reviewIndex} ${annotationKindClass(ann.kind)}`, children: idx + 1 }), (0, import_jsx_runtime7.jsxs)("div", { className: ArchWebView_default.reviewItemBody, children: [(0, import_jsx_runtime7.jsxs)("div", { className: ArchWebView_default.reviewItemMeta, children: [(0, import_jsx_runtime7.jsx)("span", { className: `${ArchWebView_default.reviewKindPill} ${annotationKindClass(ann.kind)}`, children: kindLabels[ann.kind] }), (0, import_jsx_runtime7.jsx)("span", { className: `${ArchWebView_default.reviewAuthorPill} ${authorBadge.isHuman ? ArchWebView_default.authorHuman : ArchWebView_default.authorAi}`, children: authorBadge.label }), ann.targets.map((tok) => (0, import_jsx_runtime7.jsxs)("span", { className: ArchWebView_default.reviewTargetPill, children: ["@", tok.toLowerCase() === "diagram" ? t("review.wholeDiagram") : tok] }, tok)), ann.replies.length > 0 && (0, import_jsx_runtime7.jsxs)("span", { className: ArchWebView_default.replyCountPill, children: [ann.replies.length, " ", t("review.repliesCount")] })] }), (0, import_jsx_runtime7.jsx)("div", { className: ArchWebView_default.reviewMessage, children: ann.message }), ann.replies.length > 0 && (0, import_jsx_runtime7.jsx)("div", { className: ArchWebView_default.replyList, children: ann.replies.map((rep, rIdx) => {
      const repAuthor = formatAuthorBadge(rep.author, authorLabels);
      return (0, import_jsx_runtime7.jsxs)("div", { className: ArchWebView_default.replyItem, children: [(0, import_jsx_runtime7.jsx)("span", { className: `${ArchWebView_default.reviewAuthorPill} ${repAuthor.isHuman ? ArchWebView_default.authorHuman : ArchWebView_default.authorAi}`, children: repAuthor.label }), (0, import_jsx_runtime7.jsx)("span", { className: ArchWebView_default.replyText, children: rep.message })] }, `${rep.line}-${rIdx}`);
    }) }), showReplyBox && (0, import_jsx_runtime7.jsxs)("div", { className: ArchWebView_default.replyInputRow, onClick: (e) => {
      e.stopPropagation();
    }, children: [(0, import_jsx_runtime7.jsx)("input", { type: "text", className: ArchWebView_default.replyInput, value: replyDraftById[ann.id] ?? "", onChange: (e) => {
      onReplyDraftChange(ann.id, e.target.value);
    }, onKeyDown: (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        onSendReply(ann.id);
      } else if (e.key === "Escape") {
        onToggleReplyBox(ann.id);
      }
    }, placeholder: t("review.replyPlaceholder"), disabled: replyingId === ann.id, autoFocus: true }), (0, import_jsx_runtime7.jsx)("button", { type: "button", className: `${ArchWebView_default.miniBtn} ${ArchWebView_default.btnPrimary}`, onClick: () => {
      onSendReply(ann.id);
    }, disabled: replyingId === ann.id || (replyDraftById[ann.id] ?? "").trim().length === 0, children: t("review.reply") })] })] }), (0, import_jsx_runtime7.jsxs)("div", { className: ArchWebView_default.reviewItemActions, onClick: (e) => {
      e.stopPropagation();
    }, children: [(0, import_jsx_runtime7.jsx)("button", { type: "button", className: ArchWebView_default.miniBtn, onClick: () => {
      onToggleReplyBox(ann.id);
    }, children: t("review.reply") }), (0, import_jsx_runtime7.jsx)("button", { type: "button", className: ArchWebView_default.miniBtn, onClick: () => {
      onToggleStatus(ann);
    }, children: isResolved ? t("review.reopen") : t("review.resolve") }), (0, import_jsx_runtime7.jsx)("button", { type: "button", className: `${ArchWebView_default.miniBtn} ${ArchWebView_default.miniBtnDanger}`, onClick: () => {
      onDelete(ann.id);
    }, children: t("review.delete") })] })] }, ann.id);
  }) })] });
}

// lib/types/ui/EvolutionLens.js
var import_jsx_runtime8 = require("react/jsx-runtime");
var import_react6 = require("react");
function useEvolutionLensState() {
  const [decisionExpanded, setDecisionExpanded] = (0, import_react6.useState)(false);
  const [evolveDrawerOpen, setEvolveDrawerOpen] = (0, import_react6.useState)(false);
  const [evolveScopes, setEvolveScopes] = (0, import_react6.useState)([]);
  const [evolveLever, setEvolveLever] = (0, import_react6.useState)("question-edge");
  const [evolveIntuition, setEvolveIntuition] = (0, import_react6.useState)("");
  const [adoptConfirming, setAdoptConfirming] = (0, import_react6.useState)(false);
  const [discardConfirming, setDiscardConfirming] = (0, import_react6.useState)(false);
  const [busyProposalAction, setBusyProposalAction] = (0, import_react6.useState)(false);
  const [updatingEdgeId, setUpdatingEdgeId] = (0, import_react6.useState)(null);
  return {
    decisionExpanded,
    setDecisionExpanded,
    evolveDrawerOpen,
    setEvolveDrawerOpen,
    evolveScopes,
    setEvolveScopes,
    evolveLever,
    setEvolveLever,
    evolveIntuition,
    setEvolveIntuition,
    adoptConfirming,
    setAdoptConfirming,
    discardConfirming,
    setDiscardConfirming,
    busyProposalAction,
    setBusyProposalAction,
    updatingEdgeId,
    setUpdatingEdgeId
  };
}
function EvolutionLens(props) {
  const { t, lens, activeProposalId, activeProposal, proposals, scopeChoices, humanAnnotations, onToggleEvolveScope, onLaunchEvolution, onSelectLens, onConfirmApproveProposal, onDiscardProposal, onLocateEdgeDecision, onSetEdgeVerdict, onSendProposalFeedback } = props;
  const { decisionExpanded, setDecisionExpanded, evolveDrawerOpen, setEvolveDrawerOpen, evolveScopes, evolveLever, setEvolveLever, evolveIntuition, setEvolveIntuition, adoptConfirming, setAdoptConfirming, discardConfirming, setDiscardConfirming, busyProposalAction, updatingEdgeId } = lens;
  return (0, import_jsx_runtime8.jsxs)(import_jsx_runtime8.Fragment, { children: [evolveDrawerOpen && (0, import_jsx_runtime8.jsxs)("div", { className: ArchWebView_default.evolveDrawer, "data-arch-evolve-drawer": true, children: [(0, import_jsx_runtime8.jsxs)("div", { className: ArchWebView_default.evolveDrawerHeader, children: [(0, import_jsx_runtime8.jsxs)("span", { className: ArchWebView_default.evolveDrawerTitle, children: ["\u2726 ", t("evolve.drawerTitle")] }), humanAnnotations.length > 0 && (0, import_jsx_runtime8.jsxs)("span", { className: ArchWebView_default.evolveHintBadge, children: [t("evolve.humanHintsCount"), humanAnnotations.length] })] }), scopeChoices.length > 0 && (0, import_jsx_runtime8.jsxs)("div", { className: ArchWebView_default.evolveFieldRow, children: [(0, import_jsx_runtime8.jsx)("span", { className: ArchWebView_default.evolveFieldLabel, children: t("evolve.scopeLabel") }), (0, import_jsx_runtime8.jsx)("div", { className: ArchWebView_default.evolveScopeChips, children: scopeChoices.map((sc) => {
    const active = evolveScopes.includes(sc);
    return (0, import_jsx_runtime8.jsxs)("button", { type: "button", className: `${ArchWebView_default.evolveScopeChip} ${active ? ArchWebView_default.evolveScopeChipActive : ""}`, onClick: () => {
      onToggleEvolveScope(sc);
    }, children: [active ? "\u2713 " : "", ".arch/", sc] }, sc);
  }) })] }), (0, import_jsx_runtime8.jsxs)("div", { className: ArchWebView_default.evolveFieldRow, children: [(0, import_jsx_runtime8.jsx)("span", { className: ArchWebView_default.evolveFieldLabel, children: t("evolve.leverLabel") }), (0, import_jsx_runtime8.jsx)("div", { className: ArchWebView_default.evolveLeverPills, children: [
    ["localize", "evolve.lever.localize"],
    ["question-edge", "evolve.lever.questionEdge"],
    ["paradigm", "evolve.lever.paradigm"]
  ].map(([leverKey, localeKey]) => (0, import_jsx_runtime8.jsx)("button", { type: "button", className: `${ArchWebView_default.evolveLeverPill} ${evolveLever === leverKey ? ArchWebView_default.evolveLeverPillActive : ""}`, onClick: () => {
    setEvolveLever(leverKey);
  }, children: t(localeKey) }, leverKey)) })] }), (0, import_jsx_runtime8.jsxs)("div", { className: ArchWebView_default.composerRow, children: [(0, import_jsx_runtime8.jsx)("input", { type: "text", className: ArchWebView_default.composerInput, value: evolveIntuition, onChange: (e) => {
    setEvolveIntuition(e.target.value);
  }, onKeyDown: (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onLaunchEvolution();
    } else if (e.key === "Escape") {
      setEvolveDrawerOpen(false);
    }
  }, placeholder: t("evolve.intuitionPlaceholder") }), (0, import_jsx_runtime8.jsx)("button", { type: "button", className: `${ArchWebView_default.btn} ${ArchWebView_default.btnPrimary}`, onClick: onLaunchEvolution, children: t("evolve.launch") }), (0, import_jsx_runtime8.jsx)("button", { type: "button", className: ArchWebView_default.btn, onClick: () => {
    setEvolveDrawerOpen(false);
  }, children: t("evolve.close") })] })] }), proposals.length > 0 && (0, import_jsx_runtime8.jsxs)("div", { className: ArchWebView_default.lensBar, "data-arch-lens-bar": true, children: [(0, import_jsx_runtime8.jsxs)("div", { className: ArchWebView_default.lensTabs, children: [(0, import_jsx_runtime8.jsxs)("button", { type: "button", className: `${ArchWebView_default.lensTab} ${activeProposalId === null ? ArchWebView_default.lensTabActiveCurrent : ""}`, onClick: () => {
    onSelectLens(null);
  }, "data-arch-lens": "current", children: ["\u25CF ", t("evolve.lens.current")] }), proposals.map((prop) => {
    const isSelected = activeProposalId === prop.id;
    const remainingCount = prop.modifiedDiagrams.length + prop.addedDiagrams.length + prop.deletedDiagrams.length;
    const isApproved = prop.status === "approved";
    return (0, import_jsx_runtime8.jsxs)("button", { type: "button", className: `${ArchWebView_default.lensTab} ${isSelected ? ArchWebView_default.lensTabActiveProposal : ""}`, onClick: () => {
      onSelectLens(prop.id);
    }, "data-arch-lens": prop.id, children: ["\u2726 ", prop.title, isApproved && (0, import_jsx_runtime8.jsx)("span", { className: ArchWebView_default.lensApprovedBadge, children: remainingCount === 0 ? `\u2713 ${t("evolve.convergedBadge")}` : `${t("evolve.approvedBadge")} \xB7 ${remainingCount} ${t("evolve.remainingDiagrams")}` })] }, prop.id);
  })] }), (0, import_jsx_runtime8.jsxs)("div", { className: ArchWebView_default.lensActions, children: [activeProposal !== null && activeProposal.status !== "approved" && !adoptConfirming && !discardConfirming && (0, import_jsx_runtime8.jsxs)("button", { type: "button", className: `${ArchWebView_default.btn} ${ArchWebView_default.btnAdopt}`, onClick: () => {
    setAdoptConfirming(true);
  }, disabled: busyProposalAction, "data-arch-approve-btn": true, children: ["\u2713 ", t("evolve.approve")] }), activeProposal !== null && activeProposal.status !== "approved" && adoptConfirming && (0, import_jsx_runtime8.jsxs)("span", { className: ArchWebView_default.confirmGroup, children: [(0, import_jsx_runtime8.jsx)("span", { children: t("evolve.approveConfirm") }), (0, import_jsx_runtime8.jsx)("button", { type: "button", className: `${ArchWebView_default.miniBtn} ${ArchWebView_default.btnAdopt}`, onClick: onConfirmApproveProposal, disabled: busyProposalAction, "data-arch-approve-confirm": true, children: t("evolve.approveConfirmYes") }), (0, import_jsx_runtime8.jsx)("button", { type: "button", className: ArchWebView_default.miniBtn, onClick: () => {
    setAdoptConfirming(false);
  }, children: "\xD7" })] }), activeProposal !== null && activeProposal.status === "approved" && !discardConfirming && (() => {
    const remainingCount = activeProposal.modifiedDiagrams.length + activeProposal.addedDiagrams.length + activeProposal.deletedDiagrams.length;
    if (remainingCount === 0) {
      return (0, import_jsx_runtime8.jsxs)("button", { type: "button", className: `${ArchWebView_default.btn} ${ArchWebView_default.btnAdopt}`, onClick: () => {
        onDiscardProposal(activeProposal.id, proposalEndAction(activeProposal) === "archive");
      }, disabled: busyProposalAction, "data-arch-archive-btn": true, children: ["\u2713 ", t("evolve.archive")] });
    }
    return (0, import_jsx_runtime8.jsx)("button", { type: "button", className: `${ArchWebView_default.btn} ${ArchWebView_default.miniBtnDanger}`, onClick: () => {
      setDiscardConfirming(true);
    }, disabled: busyProposalAction, "data-arch-discard-btn": true, children: t("evolve.endEvolution") });
  })(), (activeProposal === null || activeProposal.status !== "approved") && !discardConfirming && !adoptConfirming && (0, import_jsx_runtime8.jsx)("button", { type: "button", className: `${ArchWebView_default.btn} ${ArchWebView_default.miniBtnDanger}`, onClick: () => {
    setDiscardConfirming(true);
  }, disabled: busyProposalAction, "data-arch-discard-btn": true, children: t("evolve.discard") }), discardConfirming && (0, import_jsx_runtime8.jsxs)("span", { className: ArchWebView_default.confirmGroup, children: [(0, import_jsx_runtime8.jsx)("span", { children: activeProposal?.status === "approved" ? t("evolve.endEvolutionConfirm") : t("evolve.discardConfirm") }), activeProposal !== null && proposals.length > 1 && (0, import_jsx_runtime8.jsx)("button", { type: "button", className: `${ArchWebView_default.miniBtn} ${ArchWebView_default.miniBtnDanger}`, onClick: () => {
    onDiscardProposal(activeProposal.id, proposalEndAction(activeProposal) === "archive");
  }, disabled: busyProposalAction, children: t("evolve.discardOne") }), (0, import_jsx_runtime8.jsx)("button", { type: "button", className: `${ArchWebView_default.miniBtn} ${ArchWebView_default.miniBtnDanger}`, onClick: () => {
    onDiscardProposal(void 0, proposalEndAction(activeProposal) === "archive");
  }, disabled: busyProposalAction, "data-arch-discard-confirm": true, children: t("evolve.discardAll") }), (0, import_jsx_runtime8.jsx)("button", { type: "button", className: ArchWebView_default.miniBtn, onClick: () => {
    setDiscardConfirming(false);
  }, children: "\xD7" })] })] })] }), activeProposal !== null && (0, import_jsx_runtime8.jsxs)("div", { className: ArchWebView_default.decisionStrip, "data-arch-decision-strip": true, children: [(0, import_jsx_runtime8.jsxs)("button", { type: "button", className: ArchWebView_default.decisionSummaryRow, onClick: () => {
    setDecisionExpanded((v) => !v);
  }, "data-arch-decision-toggle": true, children: [(0, import_jsx_runtime8.jsxs)("div", { className: ArchWebView_default.decisionSummaryLeft, children: [activeProposal.status === "approved" && (0, import_jsx_runtime8.jsx)("span", { className: ArchWebView_default.lensApprovedBadge, children: activeProposal.modifiedDiagrams.length + activeProposal.addedDiagrams.length + activeProposal.deletedDiagrams.length === 0 ? `\u2713 ${t("evolve.convergedBadge")}` : t("evolve.approvedBadge") }), (0, import_jsx_runtime8.jsx)("span", { className: ArchWebView_default.strategyBadge, children: activeProposal.strategy === "localize" ? t("evolve.strategy.localize") : activeProposal.strategy === "refine-and-shift" ? t("evolve.strategy.refineAndShift") : t("evolve.strategy.modelShift") }), (0, import_jsx_runtime8.jsx)("span", { className: ArchWebView_default.decisionSummaryText, children: activeProposal.summary || activeProposal.title })] }), (0, import_jsx_runtime8.jsxs)("div", { className: ArchWebView_default.decisionMetrics, children: [activeProposal.complexity.eliminatedAccidental.length > 0 && (0, import_jsx_runtime8.jsxs)("span", { className: ArchWebView_default.metricPillAccidental, children: [t("evolve.summaryEliminated"), " \xD7", activeProposal.complexity.eliminatedAccidental.length] }), activeProposal.complexity.localizedEssential.length > 0 && (0, import_jsx_runtime8.jsxs)("span", { className: ArchWebView_default.metricPillCore, children: [t("evolve.summaryLocalized"), " \xD7", activeProposal.complexity.localizedEssential.length] }), activeProposal.edgeDecisions.length > 0 && (0, import_jsx_runtime8.jsxs)("span", { className: ArchWebView_default.metricPillEdge, children: [t("evolve.summaryEdges"), " \xD7", activeProposal.edgeDecisions.length] }), (0, import_jsx_runtime8.jsx)("span", { children: decisionExpanded ? "\u25B4" : "\u25BE" })] })] }), decisionExpanded && (0, import_jsx_runtime8.jsxs)("div", { className: ArchWebView_default.decisionBody, children: [(0, import_jsx_runtime8.jsxs)("div", { className: ArchWebView_default.ledgerGrid, children: [(0, import_jsx_runtime8.jsxs)("div", { className: ArchWebView_default.ledgerCol, children: [(0, import_jsx_runtime8.jsx)("div", { className: ArchWebView_default.ledgerColTitle, children: t("evolve.ledger.eliminated") }), activeProposal.complexity.eliminatedAccidental.length > 0 ? (0, import_jsx_runtime8.jsx)("ul", { className: ArchWebView_default.ledgerList, children: activeProposal.complexity.eliminatedAccidental.map((item, i) => (0, import_jsx_runtime8.jsx)("li", { children: item }, i)) }) : (0, import_jsx_runtime8.jsx)("span", { className: ArchWebView_default.edgeCostLine, children: "\u2014" })] }), (0, import_jsx_runtime8.jsxs)("div", { className: ArchWebView_default.ledgerCol, children: [(0, import_jsx_runtime8.jsx)("div", { className: ArchWebView_default.ledgerColTitle, children: t("evolve.ledger.localized") }), activeProposal.complexity.localizedEssential.length > 0 ? (0, import_jsx_runtime8.jsx)("ul", { className: ArchWebView_default.ledgerList, children: activeProposal.complexity.localizedEssential.map((item, i) => (0, import_jsx_runtime8.jsx)("li", { children: item }, i)) }) : (0, import_jsx_runtime8.jsx)("span", { className: ArchWebView_default.edgeCostLine, children: "\u2014" })] }), (0, import_jsx_runtime8.jsxs)("div", { className: ArchWebView_default.ledgerCol, children: [(0, import_jsx_runtime8.jsx)("div", { className: ArchWebView_default.ledgerColTitle, children: t("evolve.ledger.newAbstractions") }), activeProposal.complexity.newAbstractions.length === 0 ? (0, import_jsx_runtime8.jsxs)("span", { className: ArchWebView_default.ledgerZeroTax, children: ["\u2713 ", t("evolve.ledger.zeroTax")] }) : (0, import_jsx_runtime8.jsx)("ul", { className: ArchWebView_default.ledgerList, children: activeProposal.complexity.newAbstractions.map((item, i) => (0, import_jsx_runtime8.jsx)("li", { children: item }, i)) })] })] }), activeProposal.edgeDecisions.length > 0 && (0, import_jsx_runtime8.jsxs)("div", { className: ArchWebView_default.edgeSection, children: [(0, import_jsx_runtime8.jsx)("div", { className: ArchWebView_default.edgeSectionTitle, children: t("evolve.ledger.edgeTitle") }), activeProposal.edgeDecisions.map((edge) => (0, import_jsx_runtime8.jsxs)("div", { className: ArchWebView_default.edgeRow, "data-arch-edge-id": edge.id, children: [(0, import_jsx_runtime8.jsxs)("div", { className: ArchWebView_default.edgeInfo, children: [(0, import_jsx_runtime8.jsxs)("div", { className: ArchWebView_default.edgeRuleLine, children: [(0, import_jsx_runtime8.jsx)("span", { children: edge.rule }), edge.diagram.length > 0 && (0, import_jsx_runtime8.jsxs)("button", { type: "button", className: ArchWebView_default.linkBtn, onClick: () => {
    onLocateEdgeDecision(edge);
  }, children: ["\u2197 ", t("evolve.ledger.jumpTo"), edge.targets.length > 0 ? ` @${edge.targets.join(",")}` : ""] })] }), edge.cost.length > 0 && (0, import_jsx_runtime8.jsxs)("div", { className: ArchWebView_default.edgeCostLine, children: [t("evolve.ledger.edgeCost"), edge.cost] })] }), (0, import_jsx_runtime8.jsx)("div", { className: ArchWebView_default.verdictGroup, children: [
    ["keep", "evolve.verdict.keep", ArchWebView_default.verdictKeep],
    ["cut", "evolve.verdict.cut", ArchWebView_default.verdictCut],
    ["discuss", "evolve.verdict.discuss", ArchWebView_default.verdictDiscuss]
  ].map(([vKey, lKey, activeCls]) => (0, import_jsx_runtime8.jsx)("button", { type: "button", className: `${ArchWebView_default.verdictBtn} ${edge.verdict === vKey ? activeCls ?? "" : ""}`, onClick: () => {
    onSetEdgeVerdict(edge.id, vKey);
  }, disabled: updatingEdgeId === edge.id, children: t(lKey) }, vKey)) })] }, edge.id))] }), (0, import_jsx_runtime8.jsx)("div", { className: ArchWebView_default.decisionFooter, children: (0, import_jsx_runtime8.jsx)("button", { type: "button", className: `${ArchWebView_default.btn} ${ArchWebView_default.btnPrimary}`, onClick: onSendProposalFeedback, "data-arch-send-feedback": true, children: t("evolve.sendFeedback") }) })] })] })] });
}

// lib/types/ui/AgentChatDock.js
var import_jsx_runtime9 = require("react/jsx-runtime");
var import_react8 = require("react");

// lib/types/ui/voice-recorder.js
var import_react7 = require("react");
var VOICE_CONFIG_STORAGE_KEY = "archModel.voiceConfig.v1";
var TARGET_SAMPLE_RATE = 16e3;
var DEFAULT_VOICE_CONFIG = {
  providerMode: "auto",
  customEndpoint: "",
  customApiKey: "",
  customModel: "",
  language: "zh",
  autoSend: false
};
function loadVoiceConfig() {
  if (typeof window === "undefined" || !window.localStorage)
    return DEFAULT_VOICE_CONFIG;
  try {
    const raw = window.localStorage.getItem(VOICE_CONFIG_STORAGE_KEY);
    if (!raw)
      return DEFAULT_VOICE_CONFIG;
    const parsed = JSON.parse(raw);
    const providerMode = parsed.providerMode === "host" || parsed.providerMode === "custom" || parsed.providerMode === "browser" || parsed.providerMode === "auto" ? parsed.providerMode : "auto";
    const customEndpoint = typeof parsed.customEndpoint === "string" ? parsed.customEndpoint : "";
    const rawModel = typeof parsed.customModel === "string" ? parsed.customModel.trim() : "";
    const customModel = customEndpoint.trim().length === 0 && rawModel === "whisper-1" ? "" : rawModel;
    return {
      providerMode,
      customEndpoint,
      customApiKey: typeof parsed.customApiKey === "string" ? parsed.customApiKey : "",
      customModel,
      language: typeof parsed.language === "string" && parsed.language.trim() ? parsed.language : DEFAULT_VOICE_CONFIG.language,
      autoSend: parsed.autoSend === true
    };
  } catch {
    return DEFAULT_VOICE_CONFIG;
  }
}
function saveVoiceConfig(config) {
  if (typeof window === "undefined" || !window.localStorage)
    return;
  try {
    window.localStorage.setItem(VOICE_CONFIG_STORAGE_KEY, JSON.stringify(config));
  } catch {
  }
}
function resolveEffectiveVoiceEngine(config, status, hasBrowserSpeech) {
  const hostReady = status?.hostSpeechAvailable === true;
  const customReady = config.customEndpoint.trim().length > 0 || status?.customAsrConfigured === true;
  if (config.providerMode === "host")
    return hostReady ? "host" : "unconfigured";
  if (config.providerMode === "custom")
    return customReady ? "custom" : "unconfigured";
  if (config.providerMode === "browser")
    return hasBrowserSpeech ? "browser" : "unconfigured";
  if (hostReady)
    return "host";
  if (customReady)
    return "custom";
  if (hasBrowserSpeech)
    return "browser";
  return "unconfigured";
}
function downsampleTo16k(samples, sourceRate) {
  if (sourceRate <= 0 || samples.length === 0)
    return new Float32Array(0);
  if (sourceRate === TARGET_SAMPLE_RATE)
    return samples;
  const ratio = sourceRate / TARGET_SAMPLE_RATE;
  const outLength = Math.max(1, Math.round(samples.length / ratio));
  const out = new Float32Array(outLength);
  for (let i = 0; i < outLength; i++) {
    const srcIdx = i * ratio;
    const lo = Math.floor(srcIdx);
    const hi = Math.min(samples.length - 1, lo + 1);
    const frac = srcIdx - lo;
    out[i] = (samples[lo] ?? 0) * (1 - frac) + (samples[hi] ?? 0) * frac;
  }
  return out;
}
function encodePcm16Wav(samples, sampleRate = TARGET_SAMPLE_RATE) {
  const dataLength = samples.length * 2;
  const buffer = new ArrayBuffer(44 + dataLength);
  const view = new DataView(buffer);
  const writeAscii = (offset2, text) => {
    for (let i = 0; i < text.length; i++)
      view.setUint8(offset2 + i, text.charCodeAt(i));
  };
  writeAscii(0, "RIFF");
  view.setUint32(4, 36 + dataLength, true);
  writeAscii(8, "WAVE");
  writeAscii(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeAscii(36, "data");
  view.setUint32(40, dataLength, true);
  let offset = 44;
  for (let i = 0; i < samples.length; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i] ?? 0));
    view.setInt16(offset, clamped < 0 ? clamped * 32768 : clamped * 32767, true);
    offset += 2;
  }
  return new Uint8Array(buffer);
}
function uint8ArrayToBase64(bytes) {
  const CHUNK = 32768;
  let binary = "";
  for (let i = 0; i < bytes.length; i += CHUNK) {
    const slice = bytes.subarray(i, Math.min(i + CHUNK, bytes.length));
    binary += String.fromCharCode(...slice);
  }
  return btoa(binary);
}
function getBrowserSpeechCtor() {
  if (typeof window === "undefined")
    return void 0;
  const w = window;
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
}
function browserSpeechLang(language) {
  if (language === "en")
    return "en-US";
  if (language === "ja")
    return "ja-JP";
  return "zh-CN";
}
async function blobToWavOrRawBase64(blob) {
  const rawBuffer = await blob.arrayBuffer();
  const AudioCtx = typeof window !== "undefined" ? window.AudioContext ?? window.webkitAudioContext : void 0;
  if (AudioCtx !== void 0) {
    const audioCtx = new AudioCtx();
    try {
      const decoded = await audioCtx.decodeAudioData(rawBuffer.slice(0));
      const length = decoded.length;
      const mono = new Float32Array(length);
      const channels = decoded.numberOfChannels;
      for (let ch = 0; ch < channels; ch++) {
        const data = decoded.getChannelData(ch);
        for (let i = 0; i < length; i++) {
          mono[i] = (mono[i] ?? 0) + (data[i] ?? 0) / channels;
        }
      }
      const resampled = downsampleTo16k(mono, decoded.sampleRate);
      const wavBytes = encodePcm16Wav(resampled, TARGET_SAMPLE_RATE);
      return { base64: uint8ArrayToBase64(wavBytes), mimeType: "audio/wav" };
    } catch {
    } finally {
      void audioCtx.close().catch(() => {
      });
    }
  }
  return {
    base64: uint8ArrayToBase64(new Uint8Array(rawBuffer)),
    mimeType: blob.type || "audio/webm"
  };
}
function useVoiceInput({ wire, prompt, onTranscript }) {
  const [phase, setPhase] = (0, import_react7.useState)("idle");
  const [elapsedSec, setElapsedSec] = (0, import_react7.useState)(0);
  const [interimText, setInterimText] = (0, import_react7.useState)("");
  const [error, setError] = (0, import_react7.useState)(null);
  const [permissionDenied, setPermissionDenied] = (0, import_react7.useState)(false);
  const [status, setStatus] = (0, import_react7.useState)(null);
  const [config, setConfig] = (0, import_react7.useState)(() => loadVoiceConfig());
  const hasBrowserSpeech = getBrowserSpeechCtor() !== void 0;
  const effectiveEngine = resolveEffectiveVoiceEngine(config, status, hasBrowserSpeech);
  const onTranscriptRef = (0, import_react7.useRef)(onTranscript);
  onTranscriptRef.current = onTranscript;
  const configRef = (0, import_react7.useRef)(config);
  configRef.current = config;
  const promptRef = (0, import_react7.useRef)(prompt);
  promptRef.current = prompt;
  const timerRef = (0, import_react7.useRef)(null);
  const streamRef = (0, import_react7.useRef)(null);
  const recorderRef = (0, import_react7.useRef)(null);
  const chunksRef = (0, import_react7.useRef)([]);
  const abortRef = (0, import_react7.useRef)(null);
  const recognitionRef = (0, import_react7.useRef)(null);
  const speechFinalRef = (0, import_react7.useRef)("");
  const speechInterimRef = (0, import_react7.useRef)("");
  const cancelledRef = (0, import_react7.useRef)(false);
  (0, import_react7.useEffect)(() => {
    const controller = new AbortController();
    void wire.getVoiceStatus(controller.signal).then((res) => {
      if (!controller.signal.aborted && res.ok && res.value !== void 0) {
        setStatus(res.value);
      }
    }).catch(() => {
    });
    return () => {
      controller.abort();
    };
  }, [wire]);
  const stopTimer = (0, import_react7.useCallback)(() => {
    if (timerRef.current !== null) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);
  const releaseMedia = (0, import_react7.useCallback)(() => {
    const stream = streamRef.current;
    streamRef.current = null;
    if (stream !== null) {
      for (const track of stream.getTracks())
        track.stop();
    }
    recorderRef.current = null;
    chunksRef.current = [];
  }, []);
  (0, import_react7.useEffect)(() => () => {
    stopTimer();
    cancelledRef.current = true;
    abortRef.current?.abort();
    try {
      recognitionRef.current?.abort();
    } catch {
    }
    releaseMedia();
  }, [stopTimer, releaseMedia]);
  const updateConfig = (0, import_react7.useCallback)((patch) => {
    setConfig((prev) => {
      const next = { ...prev, ...patch };
      saveVoiceConfig(next);
      return next;
    });
    setError(null);
  }, []);
  const clearError = (0, import_react7.useCallback)(() => {
    setError(null);
  }, []);
  const startTimer = (0, import_react7.useCallback)(() => {
    stopTimer();
    setElapsedSec(0);
    const startedAt = Date.now();
    timerRef.current = setInterval(() => {
      setElapsedSec(Math.floor((Date.now() - startedAt) / 1e3));
    }, 250);
  }, [stopTimer]);
  const startBrowserRecognition = (0, import_react7.useCallback)(() => {
    const Ctor = getBrowserSpeechCtor();
    if (Ctor === void 0) {
      setError("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u539F\u751F\u8BED\u97F3\u8BC6\u522B\uFF0C\u8BF7\u5728\u8BED\u97F3\u8BBE\u7F6E\u4E2D\u914D\u7F6E\u81EA\u5B9A\u4E49 ASR \u7AEF\u70B9\u6216\u542F\u7528 DSH \u8BED\u97F3\u8F93\u5165\u63D2\u4EF6\u3002");
      return;
    }
    cancelledRef.current = false;
    speechFinalRef.current = "";
    speechInterimRef.current = "";
    setInterimText("");
    setError(null);
    setPermissionDenied(false);
    const rec = new Ctor();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = browserSpeechLang(configRef.current.language);
    rec.onresult = (event) => {
      let finals = "";
      let interims = "";
      for (let i = 0; i < event.results.length; i++) {
        const res = event.results[i];
        const text = res?.[0]?.transcript ?? "";
        if (res?.isFinal)
          finals += text;
        else
          interims += text;
      }
      speechFinalRef.current = finals;
      speechInterimRef.current = interims;
      setInterimText(`${finals}${interims}`.trim());
    };
    rec.onerror = (event) => {
      if (cancelledRef.current)
        return;
      const code = event.error ?? "unknown";
      if (code === "not-allowed" || code === "service-not-allowed") {
        setPermissionDenied(true);
        setError("\u9EA6\u514B\u98CE\u6743\u9650\u88AB\u62D2\u7EDD\uFF0C\u8BF7\u5728\u6D4F\u89C8\u5668\u5730\u5740\u680F\u5141\u8BB8\u9EA6\u514B\u98CE\u8BBF\u95EE\u3002");
      } else if (code === "network") {
        setError("\u6D4F\u89C8\u5668\u8BED\u97F3\u670D\u52A1\u7F51\u7EDC\u4E0D\u53EF\u8FBE\uFF08Chrome \u4F9D\u8D56 Google \u8BED\u97F3\u670D\u52A1\uFF09\uFF0C\u5EFA\u8BAE\u5728\u8BED\u97F3\u8BBE\u7F6E\u4E2D\u914D\u7F6E\u81EA\u5B9A\u4E49 ASR \u7AEF\u70B9\u3002");
      } else if (code !== "aborted" && code !== "no-speech") {
        setError(`\u6D4F\u89C8\u5668\u8BED\u97F3\u8BC6\u522B\u5931\u8D25\uFF1A${code}`);
      }
    };
    rec.onend = () => {
      stopTimer();
      recognitionRef.current = null;
      const transcript = `${speechFinalRef.current}${speechInterimRef.current}`.trim();
      setInterimText("");
      setPhase("idle");
      if (!cancelledRef.current && transcript.length > 0) {
        onTranscriptRef.current(transcript, configRef.current.autoSend);
      }
    };
    recognitionRef.current = rec;
    setPhase("recording");
    startTimer();
    try {
      rec.start();
    } catch (err) {
      stopTimer();
      recognitionRef.current = null;
      setPhase("idle");
      setError(`\u65E0\u6CD5\u542F\u52A8\u6D4F\u89C8\u5668\u8BED\u97F3\u8BC6\u522B\uFF1A${err instanceof Error ? err.message : String(err)}`);
    }
  }, [startTimer, stopTimer]);
  const startMediaRecording = (0, import_react7.useCallback)(async (engine) => {
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setError("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u9EA6\u514B\u98CE\u5F55\u97F3\uFF08\u9700\u8981 localhost \u6216 HTTPS \u73AF\u5883\uFF09\u3002");
      return;
    }
    cancelledRef.current = false;
    setInterimText("");
    setError(null);
    setPermissionDenied(false);
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, channelCount: 1 }
      });
    } catch (err) {
      const name2 = err instanceof DOMException ? err.name : "";
      if (name2 === "NotAllowedError" || name2 === "SecurityError" || name2 === "PermissionDeniedError") {
        setPermissionDenied(true);
      }
      setError(`\u65E0\u6CD5\u8BBF\u95EE\u9EA6\u514B\u98CE\uFF1A${err instanceof Error ? err.message : String(err)}`);
      return;
    }
    streamRef.current = stream;
    chunksRef.current = [];
    const recorder = new MediaRecorder(stream);
    recorderRef.current = recorder;
    recorder.ondataavailable = (ev) => {
      if (ev.data.size > 0)
        chunksRef.current.push(ev.data);
    };
    recorder.onstop = () => {
      stopTimer();
      const chunks = chunksRef.current;
      const mime = recorder.mimeType || "audio/webm";
      releaseMedia();
      if (cancelledRef.current || chunks.length === 0) {
        setPhase("idle");
        return;
      }
      setPhase("transcribing");
      const blob = new Blob(chunks, { type: mime });
      const controller = new AbortController();
      abortRef.current = controller;
      void (async () => {
        try {
          const encoded = await blobToWavOrRawBase64(blob);
          if (controller.signal.aborted)
            return;
          const cfg = configRef.current;
          const activePrompt = promptRef.current?.trim();
          const res = await wire.transcribeAudio({
            audioBase64: encoded.base64,
            mimeType: encoded.mimeType,
            language: cfg.language,
            ...activePrompt ? { prompt: activePrompt } : {},
            providerMode: engine,
            ...cfg.customEndpoint.trim() ? { customEndpoint: cfg.customEndpoint.trim() } : {},
            ...cfg.customApiKey.trim() ? { customApiKey: cfg.customApiKey.trim() } : {},
            ...cfg.customModel.trim() ? { customModel: cfg.customModel.trim() } : {}
          }, controller.signal);
          if (controller.signal.aborted)
            return;
          if (!res.ok || res.value === void 0) {
            setError(res.error?.message ?? "\u8BED\u97F3\u8F6C\u5199\u5931\u8D25\u3002");
          } else if (res.value.text.trim().length > 0) {
            onTranscriptRef.current(res.value.text.trim(), cfg.autoSend);
          } else {
            setError("\u672A\u8BC6\u522B\u5230\u6709\u6548\u8BED\u97F3\u5185\u5BB9\u3002");
          }
        } catch (err) {
          if (!controller.signal.aborted) {
            setError(`\u8BED\u97F3\u8F6C\u5199\u5F02\u5E38\uFF1A${err instanceof Error ? err.message : String(err)}`);
          }
        } finally {
          if (abortRef.current === controller)
            abortRef.current = null;
          setPhase("idle");
        }
      })();
    };
    setPhase("recording");
    startTimer();
    recorder.start(250);
  }, [releaseMedia, startTimer, stopTimer, wire]);
  const start = (0, import_react7.useCallback)(async () => {
    if (phase !== "idle")
      return;
    if (effectiveEngine === "unconfigured") {
      setError("\u5C1A\u672A\u914D\u7F6E\u53EF\u7528\u7684\u8BED\u97F3\u8BC6\u522B\u5F15\u64CE\uFF1A\u8BF7\u5728\u8BED\u97F3\u8BBE\u7F6E\u4E2D\u586B\u5199\u81EA\u5B9A\u4E49 ASR \u7AEF\u70B9\uFF0C\u6216\u542F\u7528 DSH \u8BED\u97F3\u8F93\u5165\u63D2\u4EF6\u3002");
      return;
    }
    if (effectiveEngine === "browser") {
      startBrowserRecognition();
      return;
    }
    await startMediaRecording(effectiveEngine);
  }, [effectiveEngine, phase, startBrowserRecognition, startMediaRecording]);
  const stop = (0, import_react7.useCallback)(() => {
    if (phase !== "recording")
      return;
    if (recognitionRef.current !== null) {
      try {
        recognitionRef.current.stop();
      } catch {
      }
      return;
    }
    if (recorderRef.current !== null && recorderRef.current.state !== "inactive") {
      recorderRef.current.stop();
    }
  }, [phase]);
  const cancel = (0, import_react7.useCallback)(() => {
    cancelledRef.current = true;
    stopTimer();
    abortRef.current?.abort();
    abortRef.current = null;
    if (recognitionRef.current !== null) {
      try {
        recognitionRef.current.abort();
      } catch {
      }
      recognitionRef.current = null;
    }
    if (recorderRef.current !== null && recorderRef.current.state !== "inactive") {
      try {
        recorderRef.current.stop();
      } catch {
      }
    }
    releaseMedia();
    setInterimText("");
    setPhase("idle");
  }, [releaseMedia, stopTimer]);
  return {
    phase,
    elapsedSec,
    interimText,
    error,
    permissionDenied,
    status,
    config,
    effectiveEngine,
    hasBrowserSpeech,
    updateConfig,
    clearError,
    start,
    stop,
    cancel
  };
}

// lib/types/ui/chat-host.js
var DEFAULT_IMAGE_MEDIA_TYPES = [
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif"
];
function admitImageFiles(files, options = {}) {
  if (files.length === 0)
    return { ok: false, files: [], error: "image.empty" };
  if (files.some((file) => options.directories?.has(file))) {
    return { ok: false, files: [], error: "image.directory" };
  }
  const mediaTypes = options.limits?.mediaTypes ?? DEFAULT_IMAGE_MEDIA_TYPES;
  const images = files.filter((file) => mediaTypes.includes(file.type));
  if (images.length !== files.length)
    return { ok: false, files: [], error: "image.nonImage" };
  if (options.limits !== void 0) {
    const limits = options.limits;
    if ((options.existingImageCount ?? 0) + images.length > limits.maxImagesPerMessage) {
      return { ok: false, files: [], error: "image.tooMany" };
    }
    if (images.some((file) => file.size > limits.maxImageBytes)) {
      return { ok: false, files: [], error: "image.fileTooLarge" };
    }
    const total = (options.existingImageBytes ?? 0) + images.reduce((sum, file) => sum + file.size, 0);
    if (total > limits.maxMessageImageBytes)
      return { ok: false, files: [], error: "image.totalTooLarge" };
  }
  return { ok: true, files: images };
}
function isImageCapable(value) {
  if (value === null || typeof value !== "object")
    return false;
  const candidate = value;
  const uploads = candidate.fileUploads;
  const input = candidate.input;
  return typeof candidate.createDrafts === "function" && typeof candidate.sendSession === "function" && typeof candidate.releaseDraftAttachment === "function" && typeof candidate.releaseDraftAttachments === "function" && typeof uploads?.getSnapshot === "function" && typeof uploads?.subscribe === "function" && typeof input?.for === "function";
}
var capabilityCache = /* @__PURE__ */ new WeakMap();
function probeConversationController(value) {
  if (!isImageCapable(value))
    return null;
  const cached = capabilityCache.get(value);
  if (cached !== void 0)
    return cached;
  const capability = {
    conversation: value,
    readInputPhase(binding) {
      try {
        const input = value.input.for(binding.ctx);
        const state = input.state;
        return state?.getSnapshot?.().phase ?? "plain";
      } catch {
        return "unavailable";
      }
    },
    readComposerBlock(binding) {
      const blocks = value.blocks;
      try {
        return blocks?.storeFor?.(binding.sessionId)?.getSnapshot?.() !== void 0;
      } catch {
        return false;
      }
    },
    readUploads: () => value.fileUploads.getSnapshot(),
    subscribeUploads: (listener) => value.fileUploads.subscribe(listener)
  };
  capabilityCache.set(value, capability);
  return capability;
}
function releaseDraftIds(conversation, ids) {
  for (const id of ids) {
    try {
      conversation.releaseDraftAttachment(id);
    } catch {
    }
  }
}
function waitForUploads(capability, ids) {
  return new Promise((resolve, reject) => {
    let finished = false;
    let unsubscribe;
    const finish = (error) => {
      if (finished)
        return;
      finished = true;
      unsubscribe?.();
      if (error !== void 0)
        reject(error);
      else
        resolve();
    };
    const check = () => {
      if (finished)
        return;
      const uploads = capability.readUploads();
      for (const id of ids) {
        const upload = uploads[id];
        if (upload === void 0)
          continue;
        if (upload.status === "error") {
          finish(new Error(upload.message ?? "image upload failed"));
          return;
        }
        if (upload.status !== "ready")
          return;
      }
      finish();
    };
    unsubscribe = capability.subscribeUploads(check);
    check();
  });
}
async function submitAccepted(conversation, binding, text, ids, signal) {
  let accepted = false;
  try {
    const outcome = await conversation.sendSession(binding.session, text, ids, "queue", signal, () => {
      accepted = true;
    });
    if (accepted || outcome.kind === "success") {
      return { ok: true, attachmentIds: ids };
    }
    releaseDraftIds(conversation, ids);
    return { ok: false, stage: "send", error: "send failed", keptText: true };
  } catch (error) {
    if (accepted)
      return { ok: true, attachmentIds: ids };
    releaseDraftIds(conversation, ids);
    return {
      ok: false,
      stage: "send",
      error: error instanceof Error ? error.message : String(error),
      keptText: true
    };
  }
}
async function sendPreparedImages(args) {
  if (args.attachmentIds.length === 0)
    return { ok: true, attachmentIds: [] };
  if (args.uploadImages) {
    try {
      await waitForUploads(args.capability, args.attachmentIds);
    } catch (error) {
      releaseDraftIds(args.capability.conversation, args.attachmentIds);
      return {
        ok: false,
        stage: "upload",
        error: error instanceof Error ? error.message : String(error),
        keptText: true
      };
    }
  }
  return submitAccepted(args.capability.conversation, args.binding, args.text, args.attachmentIds, args.signal);
}
var ChatImageLoader = class {
  constructor(options) {
    __publicField(this, "options");
    __publicField(this, "entries", /* @__PURE__ */ new Map());
    __publicField(this, "disposed", false);
    this.options = options;
  }
  peek(attachment) {
    return this.entries.get(attachment.attachmentId)?.url;
  }
  load(attachment) {
    if (this.disposed)
      return Promise.reject(new Error("image loader disposed"));
    const key = attachment.attachmentId;
    const existing = this.entries.get(key);
    if (existing !== void 0)
      return existing.promise;
    const create = this.options.createObjectURL ?? ((blob) => URL.createObjectURL(blob));
    const revoke = this.options.revokeObjectURL ?? ((url) => URL.revokeObjectURL(url));
    let resolvePromise;
    let rejectPromise;
    const promise = new Promise((resolve, reject) => {
      resolvePromise = resolve;
      rejectPromise = reject;
    });
    void promise.catch(() => {
    });
    const entry = {
      disposed: false,
      promise,
      reject: rejectPromise
    };
    this.entries.set(key, entry);
    const fail = (error) => {
      if (!entry.disposed && !this.disposed) {
        rejectPromise(error instanceof Error ? error : new Error(String(error)));
      }
    };
    try {
      this.options.readAttachment(attachment).then((result) => {
        if (entry.disposed || this.disposed)
          return;
        if (!result.ok) {
          fail(new Error(result.error.message ?? "image read failed"));
          return;
        }
        const buffer = result.value.data;
        const url = create(new Blob([buffer], { type: attachment.mediaType }));
        if (entry.disposed || this.disposed) {
          revoke(url);
          return;
        }
        entry.url = url;
        resolvePromise(url);
      }, fail);
    } catch (error) {
      fail(error);
    }
    return promise;
  }
  dispose() {
    if (this.disposed)
      return;
    this.disposed = true;
    const revoke = this.options.revokeObjectURL ?? ((url) => URL.revokeObjectURL(url));
    for (const entry of this.entries.values()) {
      entry.disposed = true;
      if (entry.url !== void 0) {
        revoke(entry.url);
      } else {
        entry.reject(new Error("image loader disposed"));
      }
    }
    this.entries.clear();
  }
};
function isImageRef(value) {
  return value !== null && typeof value === "object" && typeof value.attachmentId === "string" && typeof value.mediaType === "string";
}
function collectContentImages(content) {
  const out = [];
  for (const block of content) {
    if (block === null || typeof block !== "object")
      continue;
    const typed = block;
    if (typed.type === "image" && isImageRef(typed.attachment)) {
      out.push({
        attachment: typed.attachment,
        ...typed.attachment.name === void 0 ? {} : { label: typed.attachment.name }
      });
    }
  }
  return out;
}
function collectAssistantImages(blocks) {
  const out = [];
  for (const block of blocks) {
    if (block.kind === "image" && isImageRef(block.attachment)) {
      out.push({
        attachment: block.attachment,
        ...block.attachment.name === void 0 ? {} : { label: block.attachment.name }
      });
    }
  }
  return out;
}
function collectPendingEchoes(pending) {
  return pending.filter((item) => item.placement === "transcript").map((item) => ({
    requestId: item.requestId,
    text: item.text,
    images: item.attachments.flatMap((raw) => {
      if (raw === null || typeof raw !== "object")
        return [];
      const attachment = raw;
      if (attachment.type !== "image" || typeof attachment.value?.previewUrl !== "string")
        return [];
      return [{
        preview: {
          url: attachment.value.previewUrl,
          ...typeof attachment.value.name === "string" ? { name: attachment.value.name } : {},
          ...typeof attachment.value.width === "number" ? { width: attachment.value.width } : {},
          ...typeof attachment.value.height === "number" ? { height: attachment.value.height } : {}
        }
      }];
    })
  }));
}
function nodeCarriesRequestId(node, requestId) {
  if (node.kind !== "user" && node.kind !== "steering")
    return false;
  const source = node.source;
  return source?.kind === "user" && source.rpcId === requestId;
}
function classifyPendingInteraction(kind) {
  return kind === "approval" || kind === "question" ? kind : "unknown";
}
async function revealMainChat(ports) {
  const before = ports.getBinding(ports.sessionId);
  if (before === void 0)
    return { ok: false, error: "binding unavailable" };
  try {
    ports.openSession?.(ports.sessionId);
    const after = ports.getBinding(ports.sessionId) ?? before;
    const tab = ports.tabsIn(ports.sessionId).find((candidate) => candidate.kind === ports.archModelKind);
    let hiddenViaTab = false;
    if (tab !== void 0) {
      try {
        ports.hide(tab.id);
        hiddenViaTab = true;
      } catch {
        hiddenViaTab = false;
      }
    }
    if (!hiddenViaTab) {
      if (ports.isFullscreen?.() === true)
        ports.exitFullscreen?.();
      if (ports.isExpanded?.() === true)
        ports.toggleExpanded?.();
    }
    const seat = await (ports.waitForLayout?.() ?? Promise.resolve(ports.findComposerSeat?.() ?? null));
    if (seat === null)
      return { ok: false, error: "composer seat not found" };
    const seatElement = seat;
    if (typeof seatElement.scrollIntoView === "function")
      seatElement.scrollIntoView({ block: "nearest" });
    ports.focusInput(after.ctx);
    const active = ports.activeElement?.() ?? (typeof document === "undefined" ? null : document.activeElement);
    if (active === null || !seatElement.contains(active))
      return { ok: false, error: "composer focus not confirmed" };
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : String(error) };
  }
}

// lib/types/ui/AgentChatDock.js
var CHAT_DOCK_WIDTH_STORAGE_KEY = "archModel.chatDockWidth.v1";
var DEFAULT_CHAT_DOCK_WIDTH = 360;
var MIN_CHAT_DOCK_WIDTH = 260;
var MAX_CHAT_DOCK_WIDTH = 640;
function selectionItemsOfFocus(focus) {
  if (focus.selectionItems !== void 0)
    return focus.selectionItems;
  if (focus.diagramPath === null || focus.selectedTargets.length === 0)
    return [];
  return focus.selectedTargets.map((nodeId) => ({
    kind: "node",
    diagramPath: focus.diagramPath,
    nodeId
  }));
}
var MERMAID_KEYWORDS = /* @__PURE__ */ new Set([
  "flowchart",
  "graph",
  "subgraph",
  "end",
  "direction",
  "classDef",
  "class",
  "style",
  "linkStyle",
  "click",
  "stateDiagram",
  "sequenceDiagram",
  "classDiagram",
  "erDiagram",
  "participant",
  "actor",
  "note",
  "loop",
  "alt",
  "else",
  "opt",
  "par",
  "activate",
  "deactivate",
  "state",
  "as",
  "TD",
  "TB",
  "LR",
  "RL",
  "BT",
  "true",
  "false"
]);
function buildDiagramVoicePrompt(focus) {
  const seen = /* @__PURE__ */ new Set();
  const terms = [];
  let totalChars = 0;
  const add = (raw) => {
    const token = raw.trim().replace(/^["'`]+|["'`]+$/g, "");
    if (token.length < 2 || token.length > 48)
      return;
    if (MERMAID_KEYWORDS.has(token))
      return;
    const key = token.toLowerCase();
    if (seen.has(key))
      return;
    if (terms.length >= 36 || totalChars + token.length + 2 > 520)
      return;
    seen.add(key);
    terms.push(token);
    totalChars += token.length + 2;
  };
  const items = selectionItemsOfFocus(focus);
  for (const item of items) {
    if (item.kind === "node")
      add(item.nodeId);
    const parts = item.diagramPath.split("/");
    const file = parts[parts.length - 1];
    if (file)
      add(file);
    for (const seg of parts.slice(0, -1))
      add(seg);
  }
  if (items.length > 0 && focus.activeProposalId !== null)
    add(focus.activeProposalId);
  const src = focus.diagramMermaid;
  const sourceSelected = focus.diagramPath !== null && items.some((item) => item.diagramPath === focus.diagramPath);
  if (src && sourceSelected) {
    for (const line of src.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("%%"))
        continue;
      const nodeDecl = /^(?:subgraph\s+|participant\s+|actor\s+|class\s+)?([A-Za-z_][A-Za-z0-9_.-]{2,})(?:\s*[\[(<{]|\s+as\s+|\s*$)/.exec(trimmed);
      if (nodeDecl?.[1])
        add(nodeDecl[1]);
      const techMatches = trimmed.matchAll(/\b([A-Z][a-z0-9]+[A-Z][A-Za-z0-9]*|[A-Za-z][A-Za-z0-9_-]*\.(?:ts|tsx|js|mmd|json|py|md|sh)|[A-Z]{2,6})\b/g);
      for (const m of techMatches) {
        if (m[1])
          add(m[1]);
      }
      if (terms.length >= 36)
        break;
    }
  }
  return terms.join(", ");
}
var CONTEXT_TAG_PREFIX = "[\u67B6\u6784\u89C6\u56FE\u4E0A\u4E0B\u6587:";
function composeDiagramChatPrompt(text, focus, attachContext) {
  const trimmed = text.trim();
  if (!trimmed)
    return "";
  const items = selectionItemsOfFocus(focus);
  if (!attachContext || items.length === 0)
    return trimmed;
  const groups = groupSelectionItems(items);
  const parts = [];
  groups.forEach((group, index) => {
    parts.push(`.arch/${group.diagramPath}`);
    if (index === 0 && focus.activeProposalId !== null) {
      parts.push(`\u6F14\u8FDB\u65B9\u6848: ${focus.activeProposalId}`);
    }
    if (group.whole)
      parts.push("\u6574\u56FE");
    if (group.nodes.length > 0) {
      parts.push(`\u9009\u4E2D\u8282\u70B9: ${group.nodes.join(", ")}`);
    }
  });
  return `${CONTEXT_TAG_PREFIX} ${parts.join(" | ")}]
${trimmed}`;
}
function splitDiagramContextHeader(raw) {
  if (!raw.startsWith(CONTEXT_TAG_PREFIX)) {
    return { contextTag: null, body: raw };
  }
  const nl = raw.indexOf("\n");
  if (nl < 0)
    return { contextTag: null, body: raw };
  const firstLine = raw.slice(0, nl).trim();
  if (!firstLine.endsWith("]"))
    return { contextTag: null, body: raw };
  return {
    contextTag: firstLine.slice(CONTEXT_TAG_PREFIX.length, -1).trim(),
    body: raw.slice(nl + 1)
  };
}
function extractTextFromContentBlocks(blocks) {
  if (!Array.isArray(blocks))
    return "";
  const parts = [];
  for (const block of blocks) {
    if (block !== null && typeof block === "object" && "type" in block) {
      const typed = block;
      if (typed.type === "text" && typeof typed.text === "string") {
        parts.push(typed.text);
      }
    }
  }
  return parts.join("\n").trim();
}
function formatElapsed(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
function loadDockWidth() {
  if (typeof window === "undefined" || !window.localStorage)
    return DEFAULT_CHAT_DOCK_WIDTH;
  try {
    const raw = Number(window.localStorage.getItem(CHAT_DOCK_WIDTH_STORAGE_KEY));
    if (Number.isFinite(raw) && raw >= MIN_CHAT_DOCK_WIDTH && raw <= MAX_CHAT_DOCK_WIDTH) {
      return raw;
    }
  } catch {
  }
  return DEFAULT_CHAT_DOCK_WIDTH;
}
function engineLabelKey(engine) {
  switch (engine) {
    case "host":
      return "chat.voice.engineHost";
    case "custom":
      return "chat.voice.engineCustom";
    case "browser":
      return "chat.voice.engineBrowser";
    case "unconfigured":
      return "chat.voice.engineUnconfigured";
  }
}
function renderInlineMarkdown(text) {
  const nodes = [];
  const pattern = /(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\(https?:\/\/[^)]+\))/g;
  let lastIndex = 0;
  let match;
  let key = 0;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith("`") && token.endsWith("`")) {
      nodes.push((0, import_jsx_runtime9.jsx)("code", { className: ArchWebView_default.chatInlineCode, children: token.slice(1, -1) }, key++));
    } else if (token.startsWith("**") && token.endsWith("**")) {
      nodes.push((0, import_jsx_runtime9.jsx)("strong", { children: renderInlineMarkdown(token.slice(2, -2)) }, key++));
    } else if (token.startsWith("[")) {
      const sep = token.indexOf("](");
      const label = token.slice(1, sep);
      const href = token.slice(sep + 2, -1);
      nodes.push((0, import_jsx_runtime9.jsx)("a", { href, target: "_blank", rel: "noopener noreferrer", className: ArchWebView_default.chatLink, children: label }, key++));
    }
    lastIndex = match.index + token.length;
  }
  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}
function CompactMarkdown({ text }) {
  const segments = text.split(/(```[\s\S]*?```)/g);
  return (0, import_jsx_runtime9.jsx)(import_jsx_runtime9.Fragment, { children: segments.map((segment, idx) => {
    if (segment.startsWith("```") && segment.endsWith("```")) {
      const inner = segment.slice(3, -3);
      const firstNl = inner.indexOf("\n");
      const code = firstNl >= 0 ? inner.slice(firstNl + 1) : inner;
      return (0, import_jsx_runtime9.jsx)("pre", { className: ArchWebView_default.chatCodeBlock, children: (0, import_jsx_runtime9.jsx)("code", { children: code.replace(/\n$/, "") }) }, idx);
    }
    const lines = segment.split("\n");
    return (0, import_jsx_runtime9.jsx)("div", { className: ArchWebView_default.chatTextSegment, children: lines.map((line, lineIdx) => {
      const heading = /^(#{1,4})\s+(.+)$/.exec(line);
      if (heading !== null) {
        return (0, import_jsx_runtime9.jsx)("div", { className: ArchWebView_default.chatHeading, children: renderInlineMarkdown(heading[2] ?? "") }, lineIdx);
      }
      const list = /^(\s*[-*+]|\s*\d+\.)\s+(.+)$/.exec(line);
      if (list !== null) {
        return (0, import_jsx_runtime9.jsxs)("div", { className: ArchWebView_default.chatListItem, children: [(0, import_jsx_runtime9.jsx)("span", { className: ArchWebView_default.chatListBullet, children: list[1]?.trim() }), (0, import_jsx_runtime9.jsx)("span", { children: renderInlineMarkdown(list[2] ?? "") })] }, lineIdx);
      }
      if (line.trim().length === 0) {
        return (0, import_jsx_runtime9.jsx)("div", { className: ArchWebView_default.chatBlankLine }, lineIdx);
      }
      return (0, import_jsx_runtime9.jsx)("div", { children: renderInlineMarkdown(line) }, lineIdx);
    }) }, idx);
  }) });
}
function AssistantBlocksView({ blocks, t }) {
  const items = [];
  blocks.forEach((block, idx) => {
    if (block.kind === "reasoning" && block.text.trim().length > 0) {
      items.push((0, import_jsx_runtime9.jsxs)("details", { className: ArchWebView_default.chatReasoning, children: [(0, import_jsx_runtime9.jsx)("summary", { className: ArchWebView_default.chatReasoningSummary, children: t("chat.reasoning") }), (0, import_jsx_runtime9.jsx)("div", { className: ArchWebView_default.chatReasoningBody, children: block.text })] }, `r-${idx}`));
    } else if (block.kind === "text" && block.text.trim().length > 0) {
      items.push((0, import_jsx_runtime9.jsx)("div", { className: ArchWebView_default.chatMarkdown, children: (0, import_jsx_runtime9.jsx)(CompactMarkdown, { text: block.text }) }, `t-${idx}`));
    } else if (block.kind === "tool-call") {
      items.push((0, import_jsx_runtime9.jsxs)("span", { className: ArchWebView_default.chatToolPill, children: [(0, import_jsx_runtime9.jsx)(TerminalSmallIcon, { size: 11 }), (0, import_jsx_runtime9.jsx)("span", { children: block.name })] }, `tc-${block.callId || idx}`));
    }
  });
  if (items.length === 0)
    return null;
  return (0, import_jsx_runtime9.jsx)(import_jsx_runtime9.Fragment, { children: items });
}
var displayScopeTokens = /* @__PURE__ */ new WeakMap();
var nextDisplayScopeToken = 0;
function displayScopeToken(value) {
  if (value === null || value === void 0)
    return "none";
  if (typeof value === "object" || typeof value === "function") {
    const object = value;
    const existing = displayScopeTokens.get(object);
    if (existing !== void 0)
      return String(existing);
    const token = ++nextDisplayScopeToken;
    displayScopeTokens.set(object, token);
    return String(token);
  }
  return `v:${String(value)}`;
}
function DurableImageThumb({ source, loader, t }) {
  const [url, setUrl] = (0, import_react8.useState)(null);
  const [failed, setFailed] = (0, import_react8.useState)(false);
  const attachment = source.attachment;
  const label = source.label ?? attachment.name ?? t("chat.image.fallbackName");
  (0, import_react8.useEffect)(() => {
    let alive = true;
    setUrl(null);
    setFailed(false);
    if (loader === null) {
      setFailed(true);
      return;
    }
    loader.load(attachment).then((resolved) => {
      if (alive)
        setUrl(resolved);
    }, () => {
      if (alive)
        setFailed(true);
    });
    return () => {
      alive = false;
    };
  }, [attachment, loader]);
  if (failed) {
    return (0, import_jsx_runtime9.jsxs)("span", { className: ArchWebView_default.chatImageFallback, "data-arch-image-error": true, children: [label, " \xB7 ", t("chat.image.loadFailed")] });
  }
  if (url === null)
    return (0, import_jsx_runtime9.jsx)("span", { className: ArchWebView_default.chatImageFallback, children: label });
  return (0, import_jsx_runtime9.jsx)("img", { className: ArchWebView_default.chatImageThumb, src: url, alt: label, onError: () => {
    setFailed(true);
  } });
}
function PreviewImageThumb({ source, t }) {
  const [failedUrl, setFailedUrl] = (0, import_react8.useState)(null);
  const name2 = source.preview.name ?? t("chat.image.fallbackName");
  if (failedUrl === source.preview.url) {
    return (0, import_jsx_runtime9.jsxs)("span", { className: ArchWebView_default.chatImageFallback, children: [name2, " \xB7 ", t("chat.image.loadFailed")] });
  }
  return (0, import_jsx_runtime9.jsx)("img", { className: ArchWebView_default.chatImageThumb, src: source.preview.url, alt: name2, onError: () => {
    setFailedUrl(source.preview.url);
  } });
}
function ChatImageGroup({ images, imageHost, t }) {
  if (images.length === 0)
    return null;
  const loader = imageHost?.loader ?? null;
  const displayScope = imageHost === void 0 ? "none" : [
    displayScopeToken(imageHost.sessionId),
    displayScopeToken(imageHost.binding),
    displayScopeToken(imageHost.capability),
    displayScopeToken(loader),
    displayScopeToken(imageHost.renderImages)
  ].join(".");
  const loadImage = ((attachment) => loader === null ? Promise.reject(new Error("image loader unavailable")) : loader.load(attachment));
  if (loader !== null) {
    loadImage.peek = (attachment) => loader.peek(attachment);
  }
  if (imageHost?.renderImages !== void 0) {
    return (0, import_jsx_runtime9.jsx)("div", { className: ArchWebView_default.chatImageGroup, "data-arch-chat-images": true, children: imageHost.renderImages({ images, loadImage }) }, displayScope);
  }
  return (0, import_jsx_runtime9.jsx)("div", { className: ArchWebView_default.chatImageGroup, "data-arch-chat-images": true, children: images.map((source, index) => {
    if ("preview" in source) {
      return (0, import_jsx_runtime9.jsx)(PreviewImageThumb, { source, t }, `preview-${displayScope}-${index}`);
    }
    return (0, import_jsx_runtime9.jsx)(DurableImageThumb, { source, loader, t }, `durable-${displayScope}-${source.attachment.attachmentId}`);
  }) }, displayScope);
}
function clipboardImageFiles(data) {
  if (data === null)
    return [];
  const files = Array.from(data.files ?? []);
  const imageFiles = files.filter((file) => file.type.startsWith("image/"));
  if (imageFiles.length > 0)
    return imageFiles;
  const images = [];
  for (const item of Array.from(data.items ?? [])) {
    if (item.kind !== "file" || !item.type.startsWith("image/"))
      continue;
    const file = item.getAsFile();
    if (file !== null)
      images.push(file);
  }
  return images;
}
function PendingInteractionDetail({ interaction, t, submitting, onAnswer, onApproval }) {
  const questions = (interaction.questions ?? []).filter((question) => question.question.trim().length > 0);
  const [selectedByQuestion, setSelectedByQuestion] = (0, import_react8.useState)({});
  (0, import_react8.useEffect)(() => {
    setSelectedByQuestion({});
  }, [interaction.key]);
  if (questions.length > 0) {
    const hasMultiSelect = questions.some((question) => question.multiSelect === true);
    const allSelected = questions.every((question) => (selectedByQuestion[question.id]?.length ?? 0) > 0);
    return (0, import_jsx_runtime9.jsxs)("div", { className: ArchWebView_default.chatPendingContent, "data-arch-pending-content": true, children: [questions.map((question, index) => {
      const options = (question.options ?? []).filter((option) => option.label.trim().length > 0);
      const selected = selectedByQuestion[question.id] ?? [];
      const choose = (label) => {
        if (submitting || onAnswer === void 0)
          return;
        const nextSelection = question.multiSelect === true ? selected.includes(label) ? selected.filter((value) => value !== label) : [...selected, label] : [label];
        const next = { ...selectedByQuestion, [question.id]: nextSelection };
        setSelectedByQuestion(next);
        if (question.multiSelect === true)
          return;
        if (questions.length === 1) {
          onAnswer([{ id: question.id, selected: nextSelection }]);
          return;
        }
        if (!hasMultiSelect && questions.every((item) => (next[item.id]?.length ?? 0) > 0)) {
          onAnswer(questions.map((item) => ({ id: item.id, selected: [...next[item.id] ?? []] })));
        }
      };
      return (0, import_jsx_runtime9.jsxs)("div", { className: ArchWebView_default.chatPendingQuestion, "data-arch-pending-question": true, children: [(0, import_jsx_runtime9.jsx)("div", { children: question.question }), options.length > 0 && (0, import_jsx_runtime9.jsx)("div", { className: ArchWebView_default.chatPendingOptions, "data-arch-pending-options": true, children: options.map((option, optionIndex) => (0, import_jsx_runtime9.jsx)("button", { type: "button", className: `${ArchWebView_default.chatPendingOption} ${selected.includes(option.label) ? ArchWebView_default.chatPendingOptionSelected : ""}`, "data-arch-pending-option": option.label, "aria-pressed": selected.includes(option.label), disabled: submitting || onAnswer === void 0, onClick: () => {
        choose(option.label);
      }, children: option.label }, `${optionIndex}-${option.label}`)) })] }, `${index}-${question.question}`);
    }), hasMultiSelect && (0, import_jsx_runtime9.jsxs)("div", { className: ArchWebView_default.chatPendingActions, children: [(0, import_jsx_runtime9.jsx)("button", { type: "button", className: ArchWebView_default.chatPendingAction, "data-arch-pending-submit-answer": true, disabled: submitting || onAnswer === void 0 || !allSelected, onClick: () => {
      if (submitting || onAnswer === void 0 || !allSelected)
        return;
      onAnswer(questions.map((question) => ({
        id: question.id,
        selected: [...selectedByQuestion[question.id] ?? []]
      })));
    }, children: t("chat.pending.submitAnswer") }), !allSelected && (0, import_jsx_runtime9.jsx)("div", { className: ArchWebView_default.chatPendingMeta, "data-arch-pending-selection-hint": true, children: t("chat.pending.selectOptions") })] })] });
  }
  const action = interaction.toolName?.trim() ?? "";
  const reason = (interaction.reason ?? interaction.displayReason?.en ?? "").trim();
  if (action.length > 0 || reason.length > 0 || interaction.kind === "approval") {
    return (0, import_jsx_runtime9.jsxs)("div", { className: ArchWebView_default.chatPendingContent, "data-arch-pending-content": true, children: [action.length > 0 && (0, import_jsx_runtime9.jsxs)("div", { className: ArchWebView_default.chatPendingMeta, "data-arch-pending-approval-action": true, children: [(0, import_jsx_runtime9.jsxs)("span", { children: [t("chat.pending.approvalAction"), ": "] }), (0, import_jsx_runtime9.jsx)("span", { children: action })] }), reason.length > 0 && (0, import_jsx_runtime9.jsxs)("div", { className: ArchWebView_default.chatPendingMeta, "data-arch-pending-approval-reason": true, children: [(0, import_jsx_runtime9.jsxs)("span", { children: [t("chat.pending.approvalReason"), ": "] }), (0, import_jsx_runtime9.jsx)("span", { children: reason })] }), action.length === 0 && reason.length === 0 && (0, import_jsx_runtime9.jsx)("div", { className: ArchWebView_default.chatPendingMeta, "data-arch-pending-placeholder": true, children: t("chat.pending.unknownDetail") }), interaction.kind === "approval" && (0, import_jsx_runtime9.jsxs)("div", { className: ArchWebView_default.chatPendingActions, "data-arch-pending-approval-actions": true, children: [(0, import_jsx_runtime9.jsx)("button", { type: "button", className: ArchWebView_default.chatPendingAction, "data-arch-pending-approve": true, disabled: submitting || onApproval === void 0, onClick: () => {
      if (submitting || onApproval === void 0)
        return;
      onApproval("allowed-once");
    }, children: t("chat.pending.approve") }), (0, import_jsx_runtime9.jsx)("button", { type: "button", className: ArchWebView_default.chatPendingAction, "data-arch-pending-reject": true, disabled: submitting || onApproval === void 0, onClick: () => {
      if (submitting || onApproval === void 0)
        return;
      onApproval("rejected");
    }, children: t("chat.pending.reject") })] })] });
  }
  return (0, import_jsx_runtime9.jsx)("div", { className: ArchWebView_default.chatPendingContent, "data-arch-pending-placeholder": true, children: t("chat.pending.unknownDetail") });
}
function AgentChatDock(props) {
  const { running, legacy, focus, wire, onSendMessage, onStopSession, onClose, focusSignal, onRemoveSelection, onClearSelection, t, imageHost, pendingInteraction, onSubmitQuestionAnswer, onSubmitApprovalDecision, onRevealMainChat, feedback, pendingSubmissions } = props;
  const [width, setWidth] = (0, import_react8.useState)(() => loadDockWidth());
  const [draft, setDraft] = (0, import_react8.useState)("");
  const [sending, setSending] = (0, import_react8.useState)(false);
  const [sendError, setSendError] = (0, import_react8.useState)(null);
  const [attachContext, setAttachContext] = (0, import_react8.useState)(true);
  const [voiceSettingsOpen, setVoiceSettingsOpen] = (0, import_react8.useState)(false);
  const [composerNotice, setComposerNotice] = (0, import_react8.useState)(null);
  const [pinnedToBottom, setPinnedToBottom] = (0, import_react8.useState)(true);
  const [draftImages, setDraftImages] = (0, import_react8.useState)([]);
  const [uploads, setUploads] = (0, import_react8.useState)({});
  const [pendingCollapsed, setPendingCollapsed] = (0, import_react8.useState)(false);
  const [pendingError, setPendingError] = (0, import_react8.useState)(null);
  const [pendingSubmitting, setPendingSubmitting] = (0, import_react8.useState)(false);
  const [pendingAnswered, setPendingAnswered] = (0, import_react8.useState)(false);
  const [pendingCanRetry, setPendingCanRetry] = (0, import_react8.useState)(false);
  const pendingBusyRef = (0, import_react8.useRef)(false);
  const pendingRetryRef = (0, import_react8.useRef)(null);
  const [feedbackError, setFeedbackError] = (0, import_react8.useState)(null);
  const scrollRef = (0, import_react8.useRef)(null);
  const textareaRef = (0, import_react8.useRef)(null);
  const resizingRef = (0, import_react8.useRef)(null);
  const fileInputRef = (0, import_react8.useRef)(null);
  const draftImagesRef = (0, import_react8.useRef)(draftImages);
  (0, import_react8.useEffect)(() => {
    if ((focusSignal ?? 0) > 0) {
      textareaRef.current?.focus();
    }
  }, [focusSignal]);
  const draftOwnerCapability = imageHost?.capability ?? null;
  const draftOwnerKey = imageHost?.sessionId ?? "";
  const previousDraftOwnerRef = (0, import_react8.useRef)({ key: draftOwnerKey, capability: draftOwnerCapability });
  (0, import_react8.useEffect)(() => {
    const previous = previousDraftOwnerRef.current;
    if (previous.key !== draftOwnerKey || previous.capability !== draftOwnerCapability) {
      previousDraftOwnerRef.current = { key: draftOwnerKey, capability: draftOwnerCapability };
      draftImagesRef.current = [];
      setDraftImages([]);
    }
  }, [draftOwnerCapability, draftOwnerKey]);
  (0, import_react8.useEffect)(() => () => {
    if (draftOwnerCapability !== null) {
      for (const item of draftImagesRef.current) {
        try {
          draftOwnerCapability.conversation.releaseDraftAttachment(item.id);
        } catch {
        }
      }
    }
    draftImagesRef.current = [];
  }, [draftOwnerCapability, draftOwnerKey]);
  (0, import_react8.useEffect)(() => {
    setPendingCollapsed(false);
    setPendingError(null);
    pendingBusyRef.current = false;
    pendingRetryRef.current = null;
    setPendingSubmitting(false);
    setPendingAnswered(false);
    setPendingCanRetry(false);
  }, [pendingInteraction?.key]);
  const submitPending = (action) => {
    if (pendingBusyRef.current)
      return;
    pendingBusyRef.current = true;
    pendingRetryRef.current = null;
    setPendingSubmitting(true);
    setPendingCanRetry(false);
    setPendingError(null);
    void Promise.resolve().then(action).then(() => {
      pendingBusyRef.current = false;
      pendingRetryRef.current = null;
      setPendingSubmitting(false);
      setPendingAnswered(true);
      setPendingCanRetry(false);
      setPendingError(null);
    }, () => {
      pendingBusyRef.current = false;
      pendingRetryRef.current = () => {
        submitPending(action);
      };
      setPendingSubmitting(false);
      setPendingCanRetry(true);
      setPendingError(t("chat.pending.submitFailed"));
    });
  };
  const uploadCapability = imageHost?.capability ?? null;
  (0, import_react8.useEffect)(() => {
    if (uploadCapability === null) {
      setUploads({});
      return;
    }
    setUploads(uploadCapability.readUploads());
    return uploadCapability.subscribeUploads(() => {
      setUploads(uploadCapability.readUploads());
    });
  }, [uploadCapability]);
  (0, import_react8.useEffect)(() => {
    const capability = imageHost?.capability ?? null;
    if (capability === null || sending || draftImages.length === 0)
      return;
    const failed = draftImages.filter((item) => {
      const upload = uploads[item.id];
      return upload?.status === "error";
    });
    if (failed.length === 0)
      return;
    for (const item of failed) {
      try {
        capability.conversation.releaseDraftAttachment(item.id);
      } catch {
      }
    }
    const failedIds = new Set(failed.map((item) => item.id));
    const next = draftImagesRef.current.filter((item) => !failedIds.has(item.id));
    draftImagesRef.current = next;
    setDraftImages(next);
    setSendError(t("chat.image.uploadFailed"));
  }, [draftImages, imageHost, sending, t, uploads]);
  const canUploadImages = imageHost !== void 0 && imageHost.capability !== null && imageHost.binding !== void 0 && imageHost.permission && imageHost.eligible && !imageHost.busy;
  const intakeImageFiles = (0, import_react8.useCallback)((files, directories) => {
    if (imageHost === void 0 || files.length === 0)
      return;
    if (imageHost.capability === null)
      return;
    if (sending) {
      setSendError(t("chat.image.notAvailable"));
      return;
    }
    const filtered = admitImageFiles(files, { directories });
    if (!filtered.ok) {
      setSendError(t(filtered.error ?? "image.nonImage"));
      return;
    }
    const capability = imageHost.capability;
    if (capability === null || imageHost.binding === void 0)
      return;
    const liveBusy = ["adjudicating", "submitting", "sending", "unavailable"].includes(capability.readInputPhase(imageHost.binding));
    if (!canUploadImages || !imageHost.eligible || !imageHost.permission || liveBusy || capability.readComposerBlock(imageHost.binding)) {
      setSendError(t("chat.image.notAvailable"));
      return;
    }
    const existing = draftImagesRef.current;
    const existingBytes = existing.reduce((sum, item) => sum + item.file.size, 0);
    const admission = admitImageFiles(files, {
      limits: imageHost.limits,
      directories,
      existingImageCount: existing.length,
      existingImageBytes: existingBytes
    });
    if (!admission.ok) {
      setSendError(t(admission.error ?? "image.nonImage"));
      return;
    }
    setSendError(null);
    const created = [];
    try {
      for (const file of admission.files) {
        const batch = capability.conversation.createDrafts(imageHost.sessionId, [file], imageHost.uploadImages);
        const first = batch[0];
        if (first === void 0 || first.kind !== "image") {
          for (const item of batch) {
            try {
              capability.conversation.releaseDraftAttachment(item.id);
            } catch {
            }
          }
          throw new Error("image draft was not created");
        }
        created.push({ id: first.id, file, previewUrl: first.previewUrl, name: file.name });
      }
      const next = [...draftImagesRef.current, ...created];
      draftImagesRef.current = next;
      setDraftImages(next);
    } catch {
      for (const item of created) {
        try {
          capability.conversation.releaseDraftAttachment(item.id);
        } catch {
        }
      }
      setSendError(t("chat.sendFailed"));
    }
  }, [canUploadImages, imageHost, sending, t]);
  const voicePrompt = (0, import_react8.useMemo)(() => buildDiagramVoicePrompt(focus), [focus]);
  const selectionItems = (0, import_react8.useMemo)(() => selectionItemsOfFocus(focus), [focus]);
  const selectionGroups = (0, import_react8.useMemo)(() => groupSelectionItems(selectionItems), [selectionItems]);
  const sendTextRef = (0, import_react8.useRef)(null);
  const voice = useVoiceInput({
    wire,
    prompt: voicePrompt,
    onTranscript: (text, autoSend) => {
      if (autoSend) {
        const combined = draft.trim() ? `${draft.trim()} ${text}` : text;
        if (running || sending) {
          setDraft((prev) => prev.trim() ? `${prev.trim()} ${text}` : text);
          setComposerNotice(t("chat.voice.autoFallbackBusy"));
          requestAnimationFrame(() => {
            textareaRef.current?.focus();
          });
          return;
        }
        void sendTextRef.current?.(combined);
      } else {
        setDraft((prev) => prev.trim() ? `${prev.trim()} ${text}` : text);
        setComposerNotice(null);
        requestAnimationFrame(() => {
          textareaRef.current?.focus();
        });
      }
    }
  });
  const voiceBusy = voice.phase === "recording" || voice.phase === "transcribing";
  const voicePermissionBlocked = voice.permissionDenied === true;
  const voiceUnavailable = voice.effectiveEngine === "unconfigured" || voicePermissionBlocked;
  const voiceUnavailableHint = voicePermissionBlocked ? t("chat.voice.permissionHint") : t("chat.voice.unavailableHint");
  const voiceUnavailableShort = voicePermissionBlocked ? t("chat.voice.permissionUnavailableShort") : t("chat.voice.unavailableShort");
  const imagesReady = draftImages.length > 0 && draftImages.every((item) => {
    if (imageHost?.uploadImages !== true)
      return true;
    const upload = uploads[item.id];
    return upload === void 0 || upload.status === "ready";
  });
  const hasContent = draft.trim().length > 0 || imagesReady;
  const canSend = hasContent && !sending && !voiceBusy;
  const sendText = (0, import_react8.useCallback)(async (rawText) => {
    const prompt = composeDiagramChatPrompt(rawText, focus, attachContext);
    if (sending || rawText.trim().length === 0 && !imagesReady)
      return;
    setComposerNotice(null);
    setSending(true);
    setSendError(null);
    try {
      if (draftImages.length > 0) {
        const host = imageHost;
        if (host === void 0 || host.capability === null || host.binding === void 0) {
          setSendError(t("chat.image.hostUnavailable"));
          return;
        }
        const attachmentIds = draftImages.map((item) => item.id);
        draftImagesRef.current = [];
        const result = await sendPreparedImages({
          capability: host.capability,
          binding: host.binding,
          attachmentIds,
          text: prompt,
          uploadImages: host.uploadImages
        });
        if (result.ok) {
          draftImagesRef.current = [];
          setDraftImages([]);
          setDraft("");
          setPinnedToBottom(true);
        } else {
          draftImagesRef.current = [];
          setDraftImages([]);
          setSendError(result.stage === "upload" ? t("chat.image.uploadFailed") : t("chat.sendFailed"));
        }
        return;
      }
      const ok = await onSendMessage(prompt);
      if (ok) {
        setDraft("");
        setPinnedToBottom(true);
      } else {
        setSendError(t("chat.sendFailed"));
      }
    } catch (err) {
      setSendError(err instanceof Error ? err.message : t("chat.sendFailed"));
    } finally {
      setSending(false);
    }
  }, [attachContext, draftImages, focus, imageHost, imagesReady, onSendMessage, sending, t]);
  sendTextRef.current = sendText;
  const engineBadgeText = (0, import_react8.useMemo)(() => {
    if (voice.effectiveEngine === "custom") {
      const modelName = voice.config.customModel.trim() || voice.status?.defaultCustomModel?.trim();
      if (modelName && modelName !== "whisper-1")
        return modelName;
    }
    return t(engineLabelKey(voice.effectiveEngine));
  }, [t, voice.config.customModel, voice.effectiveEngine, voice.status?.defaultCustomModel]);
  const nodes = legacy?.nodes ?? [];
  const partial = legacy?.partial ?? null;
  const runningCalls = legacy?.runningCalls ?? [];
  const streamSignature = (0, import_react8.useMemo)(() => {
    const lastNode = nodes.length > 0 ? nodes[nodes.length - 1] : void 0;
    const partialLen = partial?.blocks.reduce((sum, b) => sum + (b.kind === "text" || b.kind === "reasoning" ? b.text.length : 1), 0) ?? 0;
    return `${nodes.length}:${lastNode?.seq ?? 0}:${partialLen}:${runningCalls.length}:${running ? 1 : 0}`;
  }, [nodes, partial, runningCalls.length, running]);
  (0, import_react8.useEffect)(() => {
    if (!pinnedToBottom)
      return;
    const el = scrollRef.current;
    if (el !== null) {
      el.scrollTop = el.scrollHeight;
    }
  }, [pinnedToBottom, streamSignature]);
  const handleScroll = (0, import_react8.useCallback)(() => {
    const el = scrollRef.current;
    if (el === null)
      return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    setPinnedToBottom(distanceFromBottom <= 36);
  }, []);
  const handleResizeStart = (0, import_react8.useCallback)((ev) => {
    ev.preventDefault();
    resizingRef.current = { startX: ev.clientX, startWidth: width };
    const onMove = (moveEvent) => {
      const state = resizingRef.current;
      if (state === null)
        return;
      const delta = state.startX - moveEvent.clientX;
      const next = Math.max(MIN_CHAT_DOCK_WIDTH, Math.min(MAX_CHAT_DOCK_WIDTH, Math.round(state.startWidth + delta)));
      setWidth(next);
    };
    const onUp = () => {
      resizingRef.current = null;
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      setWidth((finalW) => {
        try {
          window.localStorage.setItem(CHAT_DOCK_WIDTH_STORAGE_KEY, String(finalW));
        } catch {
        }
        return finalW;
      });
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  }, [width]);
  const handleKeyDown = (0, import_react8.useCallback)((ev) => {
    if (ev.nativeEvent.isComposing || ev.keyCode === 229)
      return;
    if (ev.key === "Enter" && !ev.shiftKey) {
      ev.preventDefault();
      if (canSend)
        void sendText(draft);
    } else if (ev.key === "Escape" && voice.phase === "recording") {
      ev.preventDefault();
      voice.cancel();
    }
  }, [canSend, draft, sendText, voice]);
  const visibleMessages = (0, import_react8.useMemo)(() => {
    const out = [];
    for (const node of nodes) {
      if (node.kind === "user" || node.kind === "steering") {
        const text = extractTextFromContentBlocks(node.content);
        const nodeImages = collectContentImages(node.content);
        if (!text && nodeImages.length === 0)
          continue;
        const { contextTag, body } = splitDiagramContextHeader(text);
        out.push((0, import_jsx_runtime9.jsxs)("div", { className: ArchWebView_default.chatMsgUser, children: [contextTag !== null && (0, import_jsx_runtime9.jsxs)("div", { className: ArchWebView_default.chatMsgContextTag, children: [(0, import_jsx_runtime9.jsx)(FileTargetIcon, { size: 11 }), (0, import_jsx_runtime9.jsx)("span", { children: contextTag })] }), (0, import_jsx_runtime9.jsx)(ChatImageGroup, { images: nodeImages, imageHost, t }), body.length > 0 && (0, import_jsx_runtime9.jsx)("div", { className: ArchWebView_default.chatMsgUserBody, children: body })] }, `u-${node.seq}`));
      } else if (node.kind === "assistant") {
        const assistantImages = collectAssistantImages(node.blocks);
        const content = (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [(0, import_jsx_runtime9.jsx)(AssistantBlocksView, { blocks: node.blocks, t }), (0, import_jsx_runtime9.jsx)(ChatImageGroup, { images: assistantImages, imageHost, t })] });
        const hasVisible = node.blocks.some((b) => b.kind === "text" && b.text.trim().length > 0 || b.kind === "reasoning" && b.text.trim().length > 0 || b.kind === "tool-call" || b.kind === "image" && collectAssistantImages([b]).length > 0);
        if (!hasVisible)
          continue;
        out.push((0, import_jsx_runtime9.jsxs)("div", { className: ArchWebView_default.chatMsgAssistant, children: [content, node.interrupted && (0, import_jsx_runtime9.jsx)("span", { className: ArchWebView_default.chatInterruptedTag, children: t("chat.interrupted") })] }, `a-${node.seq}`));
      } else if (node.kind === "tool-result") {
        out.push((0, import_jsx_runtime9.jsxs)("div", { className: `${ArchWebView_default.chatToolRow} ${node.isError ? ArchWebView_default.chatToolRowError : ""}`, title: node.name, children: [(0, import_jsx_runtime9.jsx)("span", { className: ArchWebView_default.chatToolRowIcon, children: node.isError ? (0, import_jsx_runtime9.jsx)(CloseSmallIcon, { size: 11 }) : (0, import_jsx_runtime9.jsx)(CheckSmallIcon, { size: 11 }) }), (0, import_jsx_runtime9.jsx)("span", { className: ArchWebView_default.chatToolName, children: node.name || "tool" })] }, `tr-${node.seq}`));
      } else if (node.kind === "turn-error") {
        out.push((0, import_jsx_runtime9.jsx)("div", { className: ArchWebView_default.chatTurnError, children: node.message || node.code || t("chat.turnError") }, `err-${node.seq}`));
      }
    }
    return out;
  }, [imageHost, nodes, t]);
  const pendingEchoes = (0, import_react8.useMemo)(() => {
    return collectPendingEchoes(pendingSubmissions ?? []).filter((echo) => !nodes.some((node) => nodeCarriesRequestId(node, echo.requestId)));
  }, [nodes, pendingSubmissions]);
  const pendingKind = classifyPendingInteraction(pendingInteraction?.kind);
  return (0, import_jsx_runtime9.jsxs)("aside", { className: ArchWebView_default.chatDock, style: { width }, "data-arch-chat-dock": true, "data-drop-zone": true, "aria-label": t("chat.title"), onDragOver: (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
  }, onDrop: (ev) => {
    ev.preventDefault();
    ev.stopPropagation();
    if (ev.dataTransfer === null)
      return;
    const items = Array.from(ev.dataTransfer.items ?? []);
    const hasDirectory = items.some((item) => {
      const entry = item.webkitGetAsEntry?.();
      return entry?.isDirectory === true;
    });
    if (hasDirectory) {
      if (imageHost !== void 0 && imageHost.capability !== null) {
        setSendError(t("image.directory"));
      }
      return;
    }
    const directories = /* @__PURE__ */ new Set();
    for (const item of items) {
      const entry = item.webkitGetAsEntry?.();
      if (entry?.isDirectory === true) {
        const file = item.getAsFile();
        if (file !== null)
          directories.add(file);
      }
    }
    intakeImageFiles(Array.from(ev.dataTransfer.files), directories);
  }, onPaste: (ev) => {
    if (imageHost === void 0 || imageHost.capability === null || imageHost.binding === void 0)
      return;
    const files = clipboardImageFiles(ev.clipboardData);
    if (files.length === 0)
      return;
    ev.preventDefault();
    intakeImageFiles(files);
  }, children: [(0, import_jsx_runtime9.jsx)("div", { className: ArchWebView_default.chatResizeHandle, onMouseDown: handleResizeStart, title: t("chat.resizeTooltip"), role: "separator", "aria-orientation": "vertical" }), pendingInteraction !== void 0 && !pendingAnswered && (0, import_jsx_runtime9.jsxs)("div", { className: `${ArchWebView_default.chatPendingCard} ${pendingCollapsed ? ArchWebView_default.chatPendingCardCollapsed : ""}`, "data-arch-pending-card": true, "data-pending-kind": pendingKind, "aria-busy": pendingSubmitting, role: "status", children: [(0, import_jsx_runtime9.jsxs)("div", { className: ArchWebView_default.chatPendingRow, children: [(0, import_jsx_runtime9.jsx)("span", { className: ArchWebView_default.chatPendingLabel, children: pendingKind === "approval" ? t("chat.pending.approval") : pendingKind === "question" ? t("chat.pending.question") : t("chat.pending.unknown") }), (0, import_jsx_runtime9.jsx)("button", { type: "button", className: ArchWebView_default.chatPendingToggle, "aria-expanded": !pendingCollapsed, onClick: () => {
    setPendingCollapsed((value) => !value);
  }, children: pendingCollapsed ? t("chat.pending.expand") : t("chat.pending.collapse") }), !pendingCollapsed && (0, import_jsx_runtime9.jsx)("button", { type: "button", className: ArchWebView_default.chatPendingReveal, onClick: () => {
    setPendingError(null);
    if (onRevealMainChat === void 0) {
      setPendingError(t("chat.pending.revealFailed"));
      return;
    }
    void onRevealMainChat().then((result) => {
      if (!result.ok)
        setPendingError(t("chat.pending.revealFailed"));
    }, () => {
      setPendingError(t("chat.pending.revealFailed"));
    });
  }, children: t("chat.pending.reveal") })] }), !pendingCollapsed && (0, import_jsx_runtime9.jsx)(PendingInteractionDetail, { interaction: pendingInteraction, t, submitting: pendingSubmitting, onAnswer: onSubmitQuestionAnswer === void 0 ? void 0 : (answers) => {
    submitPending(() => onSubmitQuestionAnswer(pendingInteraction.key, answers));
  }, onApproval: onSubmitApprovalDecision === void 0 ? void 0 : (decision) => {
    submitPending(() => onSubmitApprovalDecision(pendingInteraction.key, decision));
  } }), !pendingCollapsed && pendingSubmitting && (0, import_jsx_runtime9.jsx)("div", { className: ArchWebView_default.chatPendingMeta, "data-arch-pending-submitting": true, children: t("chat.pending.submitting") }), pendingError !== null && (0, import_jsx_runtime9.jsx)("div", { className: ArchWebView_default.chatErrorBanner, role: "alert", "data-arch-pending-error": true, children: (0, import_jsx_runtime9.jsx)("span", { children: pendingError }) }), !pendingCollapsed && pendingCanRetry && !pendingSubmitting && (0, import_jsx_runtime9.jsx)("button", { type: "button", className: ArchWebView_default.chatPendingReveal, "data-arch-pending-retry": true, onClick: () => {
    const retry = pendingRetryRef.current;
    if (retry !== null)
      retry();
  }, children: t("chat.pending.retry") })] }), (0, import_jsx_runtime9.jsxs)("div", { className: ArchWebView_default.chatHeader, children: [(0, import_jsx_runtime9.jsxs)("div", { className: ArchWebView_default.chatHeaderLeft, children: [(0, import_jsx_runtime9.jsx)("span", { className: `${ArchWebView_default.chatStatusDot} ${running ? ArchWebView_default.chatStatusDotRunning : ""}` }), (0, import_jsx_runtime9.jsx)("span", { className: ArchWebView_default.chatTitle, children: t("chat.title") }), (0, import_jsx_runtime9.jsx)("span", { className: ArchWebView_default.chatStatusLabel, children: running ? t("chat.statusRunning") : t("chat.statusIdle") })] }), feedback?.available === true && (0, import_jsx_runtime9.jsx)("button", { type: "button", className: ArchWebView_default.chatFeedbackBtn, "data-arch-chat-feedback-btn": true, onClick: () => {
    setFeedbackError(null);
    void Promise.resolve(feedback.open()).then((opened) => {
      if (!opened)
        setFeedbackError(t("chat.feedbackFailed"));
    }, () => {
      setFeedbackError(t("chat.feedbackFailed"));
    });
  }, children: t("chat.feedback") }), (0, import_jsx_runtime9.jsx)("button", { type: "button", className: ArchWebView_default.chatCloseBtn, onClick: onClose, title: t("chat.close"), "aria-label": t("chat.close"), children: (0, import_jsx_runtime9.jsx)(CloseSmallIcon, { size: 13 }) })] }), feedbackError !== null && (0, import_jsx_runtime9.jsx)("div", { className: ArchWebView_default.chatErrorBanner, role: "alert", "data-arch-feedback-error": true, children: (0, import_jsx_runtime9.jsx)("span", { children: feedbackError }) }), (0, import_jsx_runtime9.jsx)("div", { ref: scrollRef, className: ArchWebView_default.chatMessages, onScroll: handleScroll, "data-arch-chat-messages": true, children: visibleMessages.length === 0 && pendingEchoes.length === 0 && partial === null && runningCalls.length === 0 ? (0, import_jsx_runtime9.jsxs)("div", { className: ArchWebView_default.chatEmpty, children: [(0, import_jsx_runtime9.jsx)("div", { className: ArchWebView_default.chatEmptyTitle, children: t("chat.emptyTitle") }), (0, import_jsx_runtime9.jsx)("div", { className: ArchWebView_default.chatEmptyHint, children: t("chat.emptyHint") })] }) : (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [visibleMessages, pendingEchoes.map((echo) => {
    const { contextTag, body } = splitDiagramContextHeader(echo.text);
    return (0, import_jsx_runtime9.jsxs)("div", { className: ArchWebView_default.chatMsgUser, "data-arch-pending-echo": true, children: [contextTag !== null && (0, import_jsx_runtime9.jsxs)("div", { className: ArchWebView_default.chatMsgContextTag, children: [(0, import_jsx_runtime9.jsx)(FileTargetIcon, { size: 11 }), (0, import_jsx_runtime9.jsx)("span", { children: contextTag })] }), (0, import_jsx_runtime9.jsx)(ChatImageGroup, { images: echo.images, imageHost, t }), body.length > 0 && (0, import_jsx_runtime9.jsx)("div", { className: ArchWebView_default.chatMsgUserBody, children: body })] }, `echo-${echo.requestId}`);
  }), partial !== null && (0, import_jsx_runtime9.jsx)("div", { className: `${ArchWebView_default.chatMsgAssistant} ${ArchWebView_default.chatMsgStreaming}`, children: (0, import_jsx_runtime9.jsx)(AssistantBlocksView, { blocks: partial.blocks, t }) }), runningCalls.map((call) => (0, import_jsx_runtime9.jsxs)("div", { className: `${ArchWebView_default.chatToolRow} ${ArchWebView_default.chatToolRowRunning}`, children: [(0, import_jsx_runtime9.jsx)("span", { className: ArchWebView_default.chatSpinner, children: "\u25CC" }), (0, import_jsx_runtime9.jsx)("span", { className: ArchWebView_default.chatToolName, children: call.name })] }, `rc-${call.callId}`))] }) }), !pinnedToBottom && (0, import_jsx_runtime9.jsxs)("button", { type: "button", className: ArchWebView_default.chatJumpBottom, onClick: () => {
    setPinnedToBottom(true);
    if (scrollRef.current !== null) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, children: ["\u2193 ", t("chat.jumpBottom")] }), voiceSettingsOpen && (0, import_jsx_runtime9.jsxs)("div", { className: ArchWebView_default.voiceSettingsPopover, "data-arch-voice-settings": true, children: [(0, import_jsx_runtime9.jsxs)("div", { className: ArchWebView_default.voiceSettingsHeader, children: [(0, import_jsx_runtime9.jsx)("span", { children: t("chat.voice.settingsTitle") }), (0, import_jsx_runtime9.jsx)("button", { type: "button", className: ArchWebView_default.chatCloseBtn, onClick: () => {
    setVoiceSettingsOpen(false);
  }, "aria-label": t("chat.close"), children: (0, import_jsx_runtime9.jsx)(CloseSmallIcon, { size: 13 }) })] }), (0, import_jsx_runtime9.jsxs)("div", { className: `${ArchWebView_default.voiceStatusLine} ${voiceUnavailable ? ArchWebView_default.voiceStatusUnavailable : ""}`, "data-arch-voice-engine-label": true, children: [(0, import_jsx_runtime9.jsxs)("span", { children: [t("chat.voice.currentEngine"), ": ", voice.effectiveEngine === "unconfigured" ? t("chat.voice.engineUnconfigured") : engineBadgeText] }), voiceUnavailable && (0, import_jsx_runtime9.jsx)("span", { children: voiceUnavailableHint })] }), (0, import_jsx_runtime9.jsxs)("label", { className: ArchWebView_default.voiceField, children: [(0, import_jsx_runtime9.jsx)("span", { children: t("chat.voice.engineLabel") }), (0, import_jsx_runtime9.jsxs)("select", { className: ArchWebView_default.voiceSelect, value: voice.config.providerMode, onChange: (ev) => {
    voice.updateConfig({ providerMode: ev.target.value });
  }, children: [(0, import_jsx_runtime9.jsx)("option", { value: "auto", children: t("chat.voice.modeAuto") }), (0, import_jsx_runtime9.jsxs)("option", { value: "host", disabled: !voice.status?.hostSpeechAvailable, children: [t("chat.voice.modeHost"), !voice.status?.hostSpeechAvailable ? ` (${t("chat.voice.notInstalled")})` : ""] }), (0, import_jsx_runtime9.jsx)("option", { value: "custom", children: t("chat.voice.modeCustom") }), (0, import_jsx_runtime9.jsx)("option", { value: "browser", disabled: !voice.hasBrowserSpeech, children: t("chat.voice.modeBrowser") })] })] }), (0, import_jsx_runtime9.jsxs)("label", { className: ArchWebView_default.voiceField, children: [(0, import_jsx_runtime9.jsx)("span", { children: t("chat.voice.languageLabel") }), (0, import_jsx_runtime9.jsxs)("select", { className: ArchWebView_default.voiceSelect, value: voice.config.language, onChange: (ev) => {
    voice.updateConfig({ language: ev.target.value });
  }, children: [(0, import_jsx_runtime9.jsx)("option", { value: "zh", children: "\u4E2D\u6587 (zh)" }), (0, import_jsx_runtime9.jsx)("option", { value: "en", children: "English (en)" }), (0, import_jsx_runtime9.jsx)("option", { value: "auto", children: t("chat.voice.langAuto") })] })] }), (0, import_jsx_runtime9.jsxs)("label", { className: ArchWebView_default.voiceField, children: [(0, import_jsx_runtime9.jsx)("span", { children: t("chat.voice.endpointLabel") }), (0, import_jsx_runtime9.jsx)("input", { type: "text", className: ArchWebView_default.voiceInput, value: voice.config.customEndpoint, onChange: (ev) => {
    voice.updateConfig({ customEndpoint: ev.target.value });
  }, placeholder: voice.status?.customAsrConfigured ? t("chat.voice.endpointConfiguredByHost") : "https://api.openai.com/v1/audio/transcriptions" })] }), (0, import_jsx_runtime9.jsxs)("div", { className: ArchWebView_default.voiceFieldRow, children: [(0, import_jsx_runtime9.jsxs)("label", { className: ArchWebView_default.voiceField, children: [(0, import_jsx_runtime9.jsx)("span", { children: t("chat.voice.modelLabel") }), (0, import_jsx_runtime9.jsx)("input", { type: "text", className: ArchWebView_default.voiceInput, value: voice.config.customModel, onChange: (ev) => {
    voice.updateConfig({ customModel: ev.target.value });
  }, placeholder: voice.status?.defaultCustomModel ?? "whisper-1" })] }), (0, import_jsx_runtime9.jsxs)("label", { className: ArchWebView_default.voiceField, children: [(0, import_jsx_runtime9.jsx)("span", { children: t("chat.voice.apiKeyLabel") }), (0, import_jsx_runtime9.jsx)("input", { type: "password", className: ArchWebView_default.voiceInput, value: voice.config.customApiKey, onChange: (ev) => {
    voice.updateConfig({ customApiKey: ev.target.value });
  }, placeholder: t("chat.voice.optional") })] })] }), (0, import_jsx_runtime9.jsxs)("label", { className: ArchWebView_default.voiceCheckbox, children: [(0, import_jsx_runtime9.jsx)("input", { type: "checkbox", checked: voice.config.autoSend, onChange: (ev) => {
    voice.updateConfig({ autoSend: ev.target.checked });
  } }), (0, import_jsx_runtime9.jsx)("span", { children: t("chat.voice.autoSend") })] })] }), (0, import_jsx_runtime9.jsxs)("div", { className: ArchWebView_default.chatComposer, children: [voice.phase === "recording" && (0, import_jsx_runtime9.jsxs)("div", { className: ArchWebView_default.voiceLiveBanner, "data-arch-voice-recording": true, children: [(0, import_jsx_runtime9.jsx)("span", { className: ArchWebView_default.voicePulseDot }), (0, import_jsx_runtime9.jsxs)("span", { className: ArchWebView_default.voiceLiveTimer, children: [t("chat.voice.recording"), " ", formatElapsed(voice.elapsedSec)] }), voice.interimText && (0, import_jsx_runtime9.jsx)("span", { className: ArchWebView_default.voiceInterimText, children: voice.interimText }), (0, import_jsx_runtime9.jsx)("button", { type: "button", className: ArchWebView_default.voiceCancelLink, onClick: voice.cancel, children: t("chat.voice.cancel") })] }), voice.phase === "transcribing" && (0, import_jsx_runtime9.jsxs)("div", { className: ArchWebView_default.voiceLiveBanner, children: [(0, import_jsx_runtime9.jsx)("span", { className: ArchWebView_default.chatSpinner, children: "\u25CC" }), (0, import_jsx_runtime9.jsx)("span", { children: t("chat.voice.transcribing") }), (0, import_jsx_runtime9.jsx)("button", { type: "button", className: ArchWebView_default.voiceCancelLink, onClick: voice.cancel, children: t("chat.voice.cancel") })] }), (voice.error !== null || sendError !== null) && (0, import_jsx_runtime9.jsxs)("div", { className: ArchWebView_default.chatErrorBanner, children: [(0, import_jsx_runtime9.jsx)("span", { children: voice.error ?? sendError }), (0, import_jsx_runtime9.jsx)("button", { type: "button", className: ArchWebView_default.chatCloseBtn, onClick: () => {
    voice.clearError();
    setSendError(null);
  }, "aria-label": t("chat.close"), children: (0, import_jsx_runtime9.jsx)(CloseSmallIcon, { size: 12 }) })] }), (0, import_jsx_runtime9.jsxs)("div", { className: ArchWebView_default.chatComposerCard, children: [composerNotice !== null && (0, import_jsx_runtime9.jsxs)("div", { className: ArchWebView_default.chatComposerNotice, role: "status", "data-arch-composer-notice": true, children: [(0, import_jsx_runtime9.jsx)("span", { children: composerNotice }), (0, import_jsx_runtime9.jsx)("button", { type: "button", className: ArchWebView_default.chatNoticeClose, onClick: () => {
    setComposerNotice(null);
  }, "aria-label": t("chat.close"), children: (0, import_jsx_runtime9.jsx)(CloseSmallIcon, { size: 11 }) })] }), selectionGroups.length > 0 && (0, import_jsx_runtime9.jsxs)("div", { className: `${ArchWebView_default.chatContextRow} ${ArchWebView_default.chatContextShelf} ${selectionItems.length === 1 ? ArchWebView_default.chatContextShelfCompact : ""}`, "data-arch-selection-context": true, "data-arch-selection-count": selectionItems.length, "data-arch-selection-compact": selectionItems.length === 1 ? "true" : void 0, role: "group", "aria-label": t("selection.shelf"), children: [(0, import_jsx_runtime9.jsxs)("span", { className: ArchWebView_default.chatContextCount, "data-arch-selection-count-label": true, children: [selectionItems.length, "/12"] }), (0, import_jsx_runtime9.jsxs)("button", { type: "button", className: `${ArchWebView_default.chatContextChip} ${attachContext ? ArchWebView_default.chatContextChipOn : ""}`, onClick: () => {
    setAttachContext((v) => !v);
  }, title: t("chat.contextTooltip"), "data-arch-chat-context-toggle": true, children: [(0, import_jsx_runtime9.jsx)(FileTargetIcon, { size: 11 }), (0, import_jsx_runtime9.jsx)("span", { children: attachContext ? t("chat.contextOn") : t("chat.contextOff") })] }), selectionGroups.map((group) => (0, import_jsx_runtime9.jsxs)("span", { className: ArchWebView_default.chatContextGroup, "data-arch-selection-group": group.diagramPath, children: [(0, import_jsx_runtime9.jsxs)("span", { className: ArchWebView_default.chatContextPath, children: [".arch/", group.diagramPath] }), group.whole && (0, import_jsx_runtime9.jsxs)("button", { type: "button", className: ArchWebView_default.chatSelectionChip, "data-arch-selection-remove": true, "data-arch-selection-key": selectionItemKey({ kind: "diagram", diagramPath: group.diagramPath }), onClick: () => {
    onRemoveSelection?.(selectionItemKey({ kind: "diagram", diagramPath: group.diagramPath }));
  }, children: [t("chat.whole"), " \xD7"] }), group.nodes.map((nodeId) => {
    const key = selectionItemKey({ kind: "node", diagramPath: group.diagramPath, nodeId });
    return (0, import_jsx_runtime9.jsxs)("button", { type: "button", className: ArchWebView_default.chatSelectionChip, "data-arch-selection-remove": true, "data-arch-selection-key": key, onClick: () => {
      onRemoveSelection?.(key);
    }, children: [nodeId, " \xD7"] }, key);
  })] }, group.diagramPath)), (0, import_jsx_runtime9.jsx)("button", { type: "button", className: ArchWebView_default.chatSelectionClear, "data-arch-selection-clear": true, onClick: () => {
    onClearSelection?.();
  }, children: t("chat.clearSelection") })] }), imageHost !== void 0 && imageHost.capability === null && (0, import_jsx_runtime9.jsx)("div", { className: ArchWebView_default.chatImageHint, "data-arch-image-unavailable": true, children: t("chat.image.hostUnavailable") }), draftImages.length > 0 && (0, import_jsx_runtime9.jsxs)("div", { className: ArchWebView_default.chatImageTray, "data-arch-image-tray": true, "data-arch-upload-tray": imageHost?.uploadImages === true && draftImages.some((item) => uploads[item.id] !== void 0) ? "true" : void 0, role: "group", "aria-label": t("chat.image.tray"), children: [(0, import_jsx_runtime9.jsxs)("span", { className: ArchWebView_default.chatImageCount, "data-arch-image-count": true, children: [t("chat.image.count"), " ", draftImages.length] }), (0, import_jsx_runtime9.jsx)("div", { className: ArchWebView_default.chatImageStrip, children: draftImages.map((item) => {
    const upload = imageHost?.uploadImages === true ? uploads[item.id] : void 0;
    const status = upload === void 0 ? void 0 : upload.status === "ready" ? "ready" : upload.status === "error" ? "error" : "uploading";
    return (0, import_jsx_runtime9.jsxs)("span", { className: ArchWebView_default.chatImageChip, children: [item.previewUrl.length > 0 && (0, import_jsx_runtime9.jsx)("img", { className: ArchWebView_default.chatImageChipThumb, src: item.previewUrl, alt: item.name }), (0, import_jsx_runtime9.jsx)("span", { className: ArchWebView_default.chatImageChipName, children: item.name }), status !== void 0 && (0, import_jsx_runtime9.jsx)("span", { className: ArchWebView_default.chatImageChipStatus, "data-arch-upload-status": status, children: status === "uploading" ? t("chat.image.uploading") : status === "ready" ? t("chat.image.uploadReady") : t("chat.image.uploadFailed") }), (0, import_jsx_runtime9.jsx)("button", { type: "button", className: ArchWebView_default.chatImageRemove, "aria-label": `${t("chat.image.remove")} ${item.name}`, disabled: sending, onClick: () => {
      if (imageHost?.capability !== null && imageHost?.capability !== void 0) {
        try {
          imageHost.capability.conversation.releaseDraftAttachment(item.id);
        } catch {
        }
      }
      const next = draftImagesRef.current.filter((entry) => entry.id !== item.id);
      draftImagesRef.current = next;
      setDraftImages(next);
    }, children: "\xD7" })] }, item.id);
  }) })] }), (0, import_jsx_runtime9.jsx)("textarea", { ref: textareaRef, className: ArchWebView_default.chatTextarea, rows: 3, value: draft, onChange: (ev) => {
    setDraft(ev.target.value);
  }, onKeyDown: handleKeyDown, placeholder: t("chat.placeholder"), disabled: sending, "data-arch-chat-input": true }), (0, import_jsx_runtime9.jsxs)("div", { className: ArchWebView_default.chatComposerActions, "data-arch-composer-toolbar": true, children: [(0, import_jsx_runtime9.jsxs)("div", { className: ArchWebView_default.chatVoiceControls, "data-arch-chat-toolbar-left": true, children: [canUploadImages && (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [(0, import_jsx_runtime9.jsx)("input", { ref: fileInputRef, type: "file", accept: (imageHost?.limits?.mediaTypes ?? ["image/png", "image/jpeg", "image/webp", "image/gif"]).join(","), multiple: true, hidden: true, "data-arch-image-input": true, onChange: (ev) => {
    const picked = Array.from(ev.target.files ?? []);
    ev.target.value = "";
    intakeImageFiles(picked);
  } }), (0, import_jsx_runtime9.jsx)("button", { type: "button", className: ArchWebView_default.chatImageAddBtn, onClick: () => {
    fileInputRef.current?.click();
  }, title: t("chat.image.add"), "aria-label": t("chat.image.add"), disabled: sending, "data-arch-image-add-btn": true, children: (0, import_jsx_runtime9.jsx)(ImagePlusIcon, { size: 13 }) })] }), (0, import_jsx_runtime9.jsxs)("button", { type: "button", className: `${ArchWebView_default.chatVoiceBtn} ${voice.phase === "recording" ? ArchWebView_default.chatVoiceBtnRecording : ""} ${voiceUnavailable ? ArchWebView_default.chatVoiceBtnUnavailable : ""}`, onClick: () => {
    if (voiceUnavailable) {
      setComposerNotice(voiceUnavailableHint);
      void voice.start();
    } else if (voice.phase === "recording")
      voice.stop();
    else if (voice.phase === "idle")
      void voice.start();
  }, "aria-disabled": voiceUnavailable || voice.phase === "transcribing", title: voiceUnavailable ? voiceUnavailableHint : voice.phase === "recording" ? t("chat.voice.stopRecordingTooltip") : voice.phase === "transcribing" ? t("chat.voice.transcribing") : t("chat.voice.startTooltip"), "aria-label": voiceUnavailable ? voiceUnavailableHint : voice.phase === "recording" ? t("chat.voice.stopRecording") : voice.phase === "transcribing" ? t("chat.voice.transcribing") : t("chat.voice.start"), "data-arch-voice-btn": true, "data-arch-voice-state": voiceUnavailable ? "unavailable" : voice.phase, "data-arch-voice-action": voice.phase === "recording" ? "stop-recording" : voice.phase === "transcribing" ? "transcribing" : "start-voice", children: [voice.phase === "recording" ? (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [(0, import_jsx_runtime9.jsx)(VoiceStopIcon, { size: 12 }), (0, import_jsx_runtime9.jsx)("span", { className: ArchWebView_default.chatToolbarLabel, children: t("chat.voice.stopRecordingShort") })] }) : voice.phase === "transcribing" ? (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [(0, import_jsx_runtime9.jsx)("span", { className: ArchWebView_default.chatSpinner, children: "\u25CC" }), (0, import_jsx_runtime9.jsx)("span", { className: ArchWebView_default.chatToolbarLabel, children: t("chat.voice.transcribingShort") })] }) : (0, import_jsx_runtime9.jsxs)(import_jsx_runtime9.Fragment, { children: [(0, import_jsx_runtime9.jsx)(MicIcon, { size: 13 }), (0, import_jsx_runtime9.jsx)("span", { className: ArchWebView_default.chatToolbarLabel, children: voiceUnavailable ? voiceUnavailableShort : t("chat.voice.start") })] }), voiceUnavailable && (0, import_jsx_runtime9.jsx)("span", { className: ArchWebView_default.chatVoiceUnavailableDot, "data-arch-voice-unavailable": true, "aria-hidden": "true", children: "!" })] }), (0, import_jsx_runtime9.jsx)("button", { type: "button", className: `${ArchWebView_default.chatVoiceGearBtn} ${voiceSettingsOpen ? ArchWebView_default.chatVoiceGearBtnActive : ""}`, onClick: () => {
    setVoiceSettingsOpen((v) => !v);
  }, title: t("chat.voice.settingsTitle"), "aria-label": t("chat.voice.settingsTitle"), "data-arch-voice-settings-btn": true, children: (0, import_jsx_runtime9.jsx)(SlidersIcon, { size: 12 }) })] }), (0, import_jsx_runtime9.jsxs)("div", { className: ArchWebView_default.chatSubmitControls, "data-arch-chat-toolbar-right": true, children: [onStopSession !== void 0 && (0, import_jsx_runtime9.jsx)("div", { className: ArchWebView_default.chatStopSlot, "data-arch-chat-stop-slot": true, children: running && (0, import_jsx_runtime9.jsxs)("button", { type: "button", className: ArchWebView_default.chatStopBtn, onClick: () => {
    void onStopSession();
  }, title: t("chat.stopGenerationTooltip"), "aria-label": t("chat.stopGeneration"), "data-arch-chat-stop-btn": true, children: [(0, import_jsx_runtime9.jsx)(StopSquareIcon, { size: 11 }), (0, import_jsx_runtime9.jsx)("span", { className: ArchWebView_default.chatToolbarLabel, children: t("chat.stopGenerationShort") })] }) }), (0, import_jsx_runtime9.jsx)("button", { type: "button", className: ArchWebView_default.chatSendBtn, onClick: () => {
    if (canSend)
      void sendText(draft);
  }, disabled: !canSend, title: sending ? t("chat.sendingTooltip") : t("chat.send"), "aria-label": sending ? t("chat.sending") : t("chat.send"), "data-arch-chat-send-btn": true, children: sending ? (0, import_jsx_runtime9.jsx)("span", { className: ArchWebView_default.chatSpinner, children: "\u25CC" }) : (0, import_jsx_runtime9.jsx)(SendArrowIcon, { size: 14 }) })] })] })] })] })] });
}

// lib/types/ui/ArchWebView.js
var EMPTY_PENDING_MAP = /* @__PURE__ */ new Map();
var EMPTY_PENDING_SUBSCRIBE = (_listener) => () => {
};
function selectSessionDirectory(state, sessionId) {
  const projected = state.projectionsBySession[sessionId]?.values?.["workingDirectory"];
  return typeof projected === "string" ? projected : state.byId[sessionId]?.cwd;
}
function ArchWebView(props) {
  const { sessionId, useSessions, useSession, useConversation, useTabInfo, useProjection, useAccess, wire, sendToSession, sendDirectToSession, stopSession, chatHost, renderFactorySlot, t } = props;
  const { tab } = useTabInfo();
  const cwd = useSessions((sessions) => selectSessionDirectory(sessions, sessionId));
  const sessionRunning = typeof useSession === "function" ? useSession((s) => s.running) : false;
  const sessionRemoved = typeof useSession === "function" ? useSession((s) => s.removed) : false;
  const sessionSubagent = typeof useSession === "function" ? useSession((s) => s.subagent) : null;
  const pendingSubmissions = typeof useSession === "function" ? useSession((s) => s.pendingSubmissions) : [];
  const uploadAllowed = typeof useAccess === "function" ? useAccess("fileUploads/upload") !== false : true;
  const imageLimits = typeof useProjection === "function" ? useProjection("imageLimits") : void 0;
  const pendingMap = (0, import_react9.useSyncExternalStore)(chatHost?.pendingInteractions?.subscribe ?? EMPTY_PENDING_SUBSCRIBE, () => chatHost?.pendingInteractions?.getSnapshot() ?? EMPTY_PENDING_MAP, () => EMPTY_PENDING_MAP);
  const pendingInteraction = chatHost?.pendingInteractions === void 0 ? void 0 : pendingMap.get(sessionId);
  const chatLegacy = typeof useConversation === "function" ? useConversation((s) => {
    const views = s.views;
    const chat = views.get("chat");
    return chat?.legacy;
  }) : void 0;
  const [chatDockOpen, setChatDockOpen] = (0, import_react9.useState)(false);
  const [chatFocusSignal, setChatFocusSignal] = (0, import_react9.useState)(0);
  const [selection] = (0, import_react9.useState)(() => new DiagramSelection());
  const selectionItems = (0, import_react9.useSyncExternalStore)(selection.subscribe, selection.getSnapshot, selection.getSnapshot);
  const chatBinding = chatHost?.getBinding(sessionId);
  const chatCapability = chatHost?.probeConversation() ?? null;
  const chatImageLoader = (0, import_react9.useMemo)(() => chatBinding === void 0 ? null : new ChatImageLoader({ readAttachment: (attachment) => chatBinding.session.readAttachment(attachment) }), [chatBinding]);
  (0, import_react9.useEffect)(() => () => {
    chatImageLoader?.dispose();
  }, [chatImageLoader]);
  const chatInputBusy = chatCapability !== null && chatBinding !== void 0 ? ["adjudicating", "submitting", "sending", "unavailable"].includes(chatCapability.readInputPhase(chatBinding)) : false;
  const chatBlocked = chatCapability !== null && chatBinding !== void 0 ? chatCapability.readComposerBlock(chatBinding) : false;
  const chatEligible = !sessionRemoved && !chatBlocked && (sessionSubagent === null || sessionSubagent.address.mode === "continuable");
  const renderChatImages = (0, import_react9.useMemo)(() => (({ images, loadImage }) => renderFactorySlot("conversation.images.content", { images, loadImage, align: "start", compact: true }, {
    fallback: (0, import_jsx_runtime10.jsx)("span", { className: ArchWebView_default.chatImageFallback, "data-arch-image-unavailable": true, children: t("chat.image.displayUnavailable") })
  })), [renderFactorySlot, t]);
  const chatImageHost = (0, import_react9.useMemo)(() => {
    if (chatHost === void 0)
      return void 0;
    const host = {
      capability: chatCapability,
      binding: chatBinding,
      sessionId,
      uploadImages: sessionSubagent === null,
      eligible: chatEligible,
      permission: uploadAllowed,
      busy: chatInputBusy,
      limits: imageLimits,
      loader: chatImageLoader,
      renderImages: renderChatImages
    };
    return host;
  }, [
    chatBinding,
    chatBlocked,
    chatCapability,
    chatEligible,
    chatHost,
    chatImageLoader,
    chatInputBusy,
    imageLimits,
    renderChatImages,
    sessionId,
    sessionSubagent,
    uploadAllowed
  ]);
  const [tree, setTree] = (0, import_react9.useState)(null);
  const [treeLoading, setTreeLoading] = (0, import_react9.useState)(false);
  const [treeError, setTreeError] = (0, import_react9.useState)(null);
  const treeRef = (0, import_react9.useRef)(null);
  treeRef.current = tree;
  const treeNav = useTreeNavigator();
  const { board, selectedPath } = treeNav;
  const { history: navHistory } = board;
  const [activeProposalId, setActiveProposalId] = (0, import_react9.useState)(null);
  const [pendingFocusTargets, setPendingFocusTargets] = (0, import_react9.useState)(null);
  const evolutionLens = useEvolutionLensState();
  const { setDecisionExpanded, evolveDrawerOpen, setEvolveDrawerOpen, evolveScopes, setEvolveScopes, evolveLever, evolveIntuition, setEvolveIntuition, setAdoptConfirming, setDiscardConfirming, busyProposalAction, setBusyProposalAction, updatingEdgeId, setUpdatingEdgeId } = evolutionLens;
  const [diagram, setDiagram] = (0, import_react9.useState)(null);
  const [diagramLoading, setDiagramLoading] = (0, import_react9.useState)(false);
  const [diagramError, setDiagramError] = (0, import_react9.useState)(null);
  const [liveConnected, setLiveConnected] = (0, import_react9.useState)(false);
  const [copied, setCopied] = (0, import_react9.useState)(false);
  const [reloadNonce, setReloadNonce] = (0, import_react9.useState)(0);
  const [navNotice, setNavNotice] = (0, import_react9.useState)(null);
  const navNoticeTimerRef = (0, import_react9.useRef)(null);
  const reviewState = useReviewSurfaceState();
  const { annotateMode, setAnnotateMode, selectedTargets, setSelectedTargets, draftKind, setDraftKind, draftMessage, setDraftMessage, savingAnnotation, setSavingAnnotation, reviewPanelOpen, setReviewPanelOpen, showResolved, setShowResolved, activeAnnotationId, setActiveAnnotationId, popoverState, setPopoverState, replyDraftById, setReplyDraftById, replyingId, setReplyingId, expandedReplyBoxId, setExpandedReplyBoxId, draftInputRef, clearAfterSuccess: clearReviewSurfaceAfterSuccess, reset: resetReviewSurface } = reviewState;
  const stageState = useDiagramStageState(() => {
    setPopoverState(null);
  });
  const { viewMode, setViewMode, showDiffOverlay, setShowDiffOverlay, zoom, setZoom, stageRef, svgWrapRef, targetIndexRef, panStateRef, handleFitCanvas } = stageState;
  const diagramRenderer = useDiagramRenderer(diagram);
  const { svg, syntaxError } = diagramRenderer;
  const activeProposalIdRef = (0, import_react9.useRef)(null);
  activeProposalIdRef.current = activeProposalId;
  const streamSubscriptionRef = (0, import_react9.useRef)(null);
  const target = (0, import_react9.useMemo)(() => ({ sessionId, ...cwd !== void 0 ? { workspaceRoot: cwd } : {} }), [sessionId, cwd]);
  const kindLabels = (0, import_react9.useMemo)(() => ({
    proposal: t("review.kind.proposal"),
    impl: t("review.kind.impl"),
    question: t("review.kind.question"),
    design: t("review.kind.design"),
    commonality: t("review.kind.commonality"),
    accidental: t("review.kind.accidental"),
    drift: t("review.kind.drift")
  }), [t]);
  const proposals = (0, import_react9.useMemo)(() => tree?.proposals ?? [], [tree]);
  const activeProposal = (0, import_react9.useMemo)(() => activeProposalId === null ? null : proposals.find((p) => p.id === activeProposalId) ?? null, [proposals, activeProposalId]);
  const scopeChoices = (0, import_react9.useMemo)(() => tree === null ? [] : collectScopeChoices(tree.nodes, selectedPath), [tree, selectedPath]);
  const authorLabels = (0, import_react9.useMemo)(() => ({
    human: t("review.author.human"),
    ai: t("review.author.ai")
  }), [t]);
  const diffLabels = (0, import_react9.useMemo)(() => ({
    added: t("diff.nodeAdded"),
    modified: t("diff.nodeModified")
  }), [t]);
  const annotations = (0, import_react9.useMemo)(() => diagram?.annotations ?? [], [diagram]);
  const openAnnotations = (0, import_react9.useMemo)(() => annotations.filter((a) => a.status === "open"), [annotations]);
  const resolvedAnnotations = (0, import_react9.useMemo)(() => annotations.filter((a) => a.status === "resolved"), [annotations]);
  const visibleAnnotations = (0, import_react9.useMemo)(() => showResolved ? annotations : openAnnotations, [annotations, openAnnotations, showResolved]);
  const openDiagramNotes = (0, import_react9.useMemo)(() => openAnnotations.filter((a) => a.targets.some((tok) => tok.toLowerCase() === "diagram")), [openAnnotations]);
  const popoverAnnotation = (0, import_react9.useMemo)(() => popoverState === null ? null : annotations.find((a) => a.id === popoverState.annotationId) ?? null, [popoverState, annotations]);
  const showNavNotice = (0, import_react9.useCallback)((message) => {
    setNavNotice(message);
    if (navNoticeTimerRef.current !== null)
      clearTimeout(navNoticeTimerRef.current);
    navNoticeTimerRef.current = setTimeout(() => {
      setNavNotice(null);
      navNoticeTimerRef.current = null;
    }, 3e3);
  }, []);
  (0, import_react9.useEffect)(() => () => {
    if (navNoticeTimerRef.current !== null)
      clearTimeout(navNoticeTimerRef.current);
  }, []);
  const navigateTo = (0, import_react9.useCallback)((nextPath, options) => {
    treeNav.navigate(nextPath, options);
    setZoom(1);
    setNavNotice(null);
    setActiveAnnotationId(null);
    setPopoverState(null);
    setSelectedTargets([]);
    if (stageRef.current !== null) {
      stageRef.current.scrollLeft = 0;
      stageRef.current.scrollTop = 0;
    }
  }, [treeNav.navigate, setZoom, setActiveAnnotationId, setPopoverState, setSelectedTargets, stageRef]);
  const canGoBack = navHistory.index > 0;
  const canGoForward = navHistory.index >= 0 && navHistory.index < navHistory.entries.length - 1;
  const handleNavBack = (0, import_react9.useCallback)(() => {
    if (!canGoBack)
      return;
    treeNav.back();
    setZoom(1);
    setNavNotice(null);
    setActiveAnnotationId(null);
    setPopoverState(null);
    setSelectedTargets([]);
  }, [canGoBack, treeNav.back, setZoom, setActiveAnnotationId, setPopoverState, setSelectedTargets]);
  const handleNavForward = (0, import_react9.useCallback)(() => {
    if (!canGoForward)
      return;
    treeNav.forward();
    setZoom(1);
    setNavNotice(null);
    setActiveAnnotationId(null);
    setPopoverState(null);
    setSelectedTargets([]);
  }, [canGoForward, treeNav.forward, setZoom, setActiveAnnotationId, setPopoverState, setSelectedTargets]);
  (0, import_react9.useEffect)(() => {
    treeNav.reset();
    setTree(null);
    setTreeError(null);
    setDiagram(null);
    setDiagramError(null);
    setNavNotice(null);
    resetReviewSurface();
    selection.clear();
    setActiveProposalId(null);
    setDecisionExpanded(false);
    setEvolveDrawerOpen(false);
    setAdoptConfirming(false);
    setDiscardConfirming(false);
  }, [target, treeNav.reset, resetReviewSurface, selection, setDecisionExpanded, setEvolveDrawerOpen, setAdoptConfirming, setDiscardConfirming]);
  (0, import_react9.useEffect)(() => () => {
    selection.clear();
  }, [selection]);
  const fetchTree = (0, import_react9.useCallback)(async (signal, overrideProposalId) => {
    const pid = overrideProposalId !== void 0 ? overrideProposalId : activeProposalIdRef.current;
    setTreeLoading(true);
    setTreeError(null);
    try {
      const res = await wire.getTree(target, signal, pid ?? void 0);
      if (signal?.aborted)
        return;
      if (!res.ok || res.value === void 0) {
        const message = res.error?.message ?? "Failed to load architecture tree.";
        if (treeRef.current === null)
          setTreeError(message);
        else
          showNavNotice(message);
        return;
      }
      setTree(res.value);
      treeNav.treeArrived(res.value);
    } catch (err) {
      if (signal?.aborted)
        return;
      const message = err instanceof Error ? err.message : String(err);
      if (treeRef.current === null)
        setTreeError(message);
      else
        showNavNotice(message);
    } finally {
      if (!signal?.aborted)
        setTreeLoading(false);
    }
  }, [wire, target, showNavNotice]);
  (0, import_react9.useEffect)(() => {
    const ac = new AbortController();
    void fetchTree(ac.signal, null);
    return () => {
      ac.abort();
    };
  }, [fetchTree]);
  (0, import_react9.useEffect)(() => tab.actions.bindCommands({
    refresh: () => {
      void fetchTree();
      setReloadNonce((n) => n + 1);
    }
  }), [tab.actions, fetchTree]);
  (0, import_react9.useEffect)(() => {
    const subscription = wire.subscribeChanges(target, {
      onTree: (nextTree) => {
        setTree(nextTree);
        setTreeError(null);
        treeNav.treeArrived(nextTree);
        setReloadNonce((n) => n + 1);
      },
      onError: (message) => {
        if (treeRef.current === null)
          setTreeError(message);
        else
          showNavNotice(message);
      },
      onStatus: setLiveConnected
    }, activeProposalIdRef.current);
    streamSubscriptionRef.current = subscription;
    return () => {
      if (streamSubscriptionRef.current === subscription)
        streamSubscriptionRef.current = null;
      subscription();
      setLiveConnected(false);
    };
  }, [wire, target, showNavNotice]);
  (0, import_react9.useEffect)(() => {
    streamSubscriptionRef.current?.rebind(activeProposalId);
  }, [activeProposalId]);
  (0, import_react9.useEffect)(() => {
    if (activeProposalId === null || tree === null)
      return;
    if (tree.candidateInvalid !== true && tree.candidateCleared !== true)
      return;
    setActiveProposalId(null);
    setAdoptConfirming(false);
    setDiscardConfirming(false);
    setTree((prev) => {
      if (prev === null)
        return prev;
      const { candidateInvalid: _invalid, candidateCleared: _cleared, ...formal } = prev;
      return formal;
    });
    treeNav.setOnlyChanged(false);
    showNavNotice(t(tree.candidateInvalid === true ? "evolve.candidateInvalidNotice" : "evolve.candidateClearedNotice"));
  }, [activeProposalId, tree, showNavNotice, t]);
  const lastAutoOpenedPathRef = (0, import_react9.useRef)(null);
  (0, import_react9.useEffect)(() => {
    if (diagram === null)
      return;
    const hasOpen = diagram.annotations.some((a) => a.status === "open");
    if (hasOpen && lastAutoOpenedPathRef.current !== diagram.path) {
      lastAutoOpenedPathRef.current = diagram.path;
      setReviewPanelOpen(true);
    } else if (!hasOpen && lastAutoOpenedPathRef.current !== diagram.path) {
      lastAutoOpenedPathRef.current = diagram.path;
    }
  }, [diagram]);
  (0, import_react9.useEffect)(() => {
    if (selectedPath === null) {
      setDiagram(null);
      setDiagramError(null);
      return;
    }
    const ac = new AbortController();
    setDiagramLoading(true);
    setDiagramError(null);
    void wire.getDiagram(target, selectedPath, ac.signal, activeProposalId ?? void 0).then((res) => {
      if (ac.signal.aborted)
        return;
      if (!res.ok || res.value === void 0) {
        setDiagram(null);
        setDiagramError(res.error?.message ?? "Failed to load diagram.");
        return;
      }
      setDiagram(res.value);
    }).catch((err) => {
      if (ac.signal.aborted)
        return;
      setDiagram(null);
      setDiagramError(err instanceof Error ? err.message : String(err));
    }).finally(() => {
      if (!ac.signal.aborted)
        setDiagramLoading(false);
    });
    return () => {
      ac.abort();
    };
  }, [wire, target, selectedPath, activeProposalId, reloadNonce]);
  const openPopoverForAnnotation = (0, import_react9.useCallback)((ann) => {
    const stage = stageRef.current;
    const svgEl = svgWrapRef.current?.querySelector("svg");
    if (stage === null || svgEl === null || svgEl === void 0)
      return;
    const anchor = computeAnnotationPopoverAnchor(stage, svgEl, targetIndexRef.current, ann);
    setPopoverState({ annotationId: ann.id, left: anchor.left, top: anchor.top });
  }, []);
  const focusAnnotation = (0, import_react9.useCallback)((ann, openPopover = true) => {
    setActiveAnnotationId(ann.id);
    setReviewPanelOpen(true);
    const stage = stageRef.current;
    const svgEl = svgWrapRef.current?.querySelector("svg");
    if (stage !== null && svgEl !== null && svgEl !== void 0) {
      scrollStageToAnnotation(stage, svgEl, targetIndexRef.current, ann);
      if (openPopover) {
        requestAnimationFrame(() => {
          openPopoverForAnnotation(ann);
        });
      }
    }
  }, [openPopoverForAnnotation]);
  const handleToggleTargetSelection = (0, import_react9.useCallback)((nodeId) => {
    setSelectedTargets((prev) => {
      const withoutDiagram = prev.filter((item) => item.toLowerCase() !== "diagram");
      if (withoutDiagram.includes(nodeId)) {
        return withoutDiagram.filter((item) => item !== nodeId);
      }
      return [...withoutDiagram, nodeId];
    });
    draftInputRef.current?.focus();
  }, []);
  const openExplicitLink = (0, import_react9.useCallback)((href) => {
    if (href.length === 0)
      return;
    const resolved = resolveDiagramLink(href, selectedPath, tree);
    if (resolved.kind === "diagram") {
      navigateTo(resolved.path, { pushHistory: true, expandAncestors: true });
    } else if (resolved.kind === "external") {
      if (typeof window !== "undefined") {
        window.open(resolved.url, "_blank", "noopener,noreferrer");
      }
    } else {
      showNavNotice(`${t("viewer.nav.missing")}${resolved.rawHref}`);
    }
  }, [selectedPath, tree, navigateTo, showNavNotice, t]);
  const firstSelectedLinkHref = (0, import_react9.useCallback)(() => {
    if (selectedPath === null)
      return null;
    const svgEl = svgWrapRef.current?.querySelector("svg");
    if (svgEl === null || svgEl === void 0)
      return null;
    const nodeIds = selectionTargetsForDiagram(selection.getSnapshot(), selectedPath);
    for (const nodeId of nodeIds) {
      for (const el of Array.from(svgEl.querySelectorAll("[data-arch-node-id]"))) {
        if (el.getAttribute("data-arch-node-id") !== nodeId)
          continue;
        const anchor = el.closest("a") ?? el.querySelector("a") ?? el.parentElement?.closest("a") ?? null;
        if (anchor !== null) {
          const href = anchor.getAttribute("href") ?? anchor.getAttribute("xlink:href") ?? "";
          if (href.length > 0)
            return href;
        }
      }
    }
    return null;
  }, [selectedPath, selection, svgWrapRef]);
  const handleToggleSelectionNode = (0, import_react9.useCallback)((nodeId) => {
    if (selectedPath === null || nodeId.length === 0)
      return;
    const result = selection.toggleNode(selectedPath, nodeId);
    if (result.limited)
      showNavNotice(t("selection.limit"));
  }, [selectedPath, selection, showNavNotice, t]);
  const handleToggleWholeDiagram = (0, import_react9.useCallback)(() => {
    if (selectedPath === null)
      return;
    const result = selection.toggleWholeDiagram(selectedPath);
    if (result.limited)
      showNavNotice(t("selection.limit"));
  }, [selectedPath, selection, showNavNotice, t]);
  const handleRemoveCurrentSelection = (0, import_react9.useCallback)(() => {
    if (selectedPath === null)
      return;
    const snapshot = selection.getSnapshot();
    const nodeIds = selectionTargetsForDiagram(snapshot, selectedPath);
    if (nodeIds.length > 0) {
      selection.remove(nodeSelectionKey(selectedPath, nodeIds[0]));
      return;
    }
    if (isWholeDiagramSelected(snapshot, selectedPath)) {
      selection.remove(diagramSelectionKey(selectedPath));
    }
  }, [selectedPath, selection]);
  const handleRemoveSelectionItem = (0, import_react9.useCallback)((key) => {
    selection.remove(key);
  }, [selection]);
  const handleClearSelection = (0, import_react9.useCallback)(() => {
    selection.clear();
  }, [selection]);
  const handleDiscussSelection = (0, import_react9.useCallback)(() => {
    setChatDockOpen(true);
    setChatFocusSignal((prev) => prev + 1);
  }, []);
  const handleStageKeyDown = (0, import_react9.useCallback)((event) => {
    if (!event.altKey || event.key !== "Enter")
      return;
    const href = firstSelectedLinkHref();
    if (href === null)
      return;
    event.preventDefault();
    event.stopPropagation();
    openExplicitLink(href);
  }, [firstSelectedLinkHref, openExplicitLink]);
  const handleSvgClick = (0, import_react9.useCallback)((e) => {
    if (panStateRef.current.moved) {
      panStateRef.current.moved = false;
      return;
    }
    const rawTarget = e.target;
    if (!(rawTarget instanceof Element))
      return;
    const annEl = rawTarget.closest("[data-arch-annotation-id]");
    if (annEl !== null) {
      const annId = annEl.getAttribute("data-arch-annotation-id");
      const matched = annotations.find((a) => a.id === annId);
      if (matched !== void 0) {
        e.preventDefault();
        e.stopPropagation();
        if (popoverState?.annotationId === matched.id) {
          setPopoverState(null);
        } else {
          setActiveAnnotationId(matched.id);
          openPopoverForAnnotation(matched);
        }
        return;
      }
    }
    if (annotateMode) {
      const nodeEl2 = rawTarget.closest("[data-arch-node-id]");
      if (nodeEl2 !== null) {
        const nodeId = nodeEl2.getAttribute("data-arch-node-id");
        if (nodeId !== null && nodeId.length > 0) {
          e.preventDefault();
          e.stopPropagation();
          handleToggleTargetSelection(nodeId);
          return;
        }
      }
      return;
    }
    const linkHit = rawTarget.closest("[data-arch-link-hit]");
    if (linkHit !== null) {
      e.preventDefault();
      e.stopPropagation();
      openExplicitLink(linkHit.getAttribute("data-arch-link-href") ?? "");
      return;
    }
    const nodeEl = rawTarget.closest("[data-arch-node-id]");
    if (nodeEl !== null) {
      const nodeId = nodeEl.getAttribute("data-arch-node-id");
      if (nodeId !== null && nodeId.length > 0) {
        e.preventDefault();
        e.stopPropagation();
        handleToggleSelectionNode(nodeId);
        stageRef.current?.focus({ preventScroll: true });
        return;
      }
    }
    const anchor = rawTarget.closest("a");
    if (anchor !== null) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    if (popoverState !== null) {
      setPopoverState(null);
    }
  }, [
    annotations,
    annotateMode,
    popoverState,
    openPopoverForAnnotation,
    handleToggleTargetSelection,
    openExplicitLink,
    handleToggleSelectionNode,
    stageRef
  ]);
  const handleToggleAnnotateMode = (0, import_react9.useCallback)(() => {
    setAnnotateMode((prev) => {
      const next = !prev;
      if (next) {
        setViewMode("visual");
        setPopoverState(null);
      } else {
        setSelectedTargets([]);
      }
      return next;
    });
  }, []);
  const executeAnnotationAction = (0, import_react9.useCallback)(async (params) => {
    if (selectedPath === null)
      return;
    const pid = activeProposalIdRef.current;
    const scopedMutation = pid !== null ? { ...params.mutation, proposalId: pid } : params.mutation;
    await wire.runAnnotationAction(target, scopedMutation, {
      context: { translate: t, showNotice: showNavNotice },
      onSuccess: (nextDiagram) => {
        setDiagram(nextDiagram);
        params.onApplied?.(nextDiagram);
      },
      refreshTree: () => fetchTree(),
      onSettled: params.onSettled
    });
  }, [selectedPath, wire, target, fetchTree, showNavNotice, t]);
  const sessionBridge = (0, import_react9.useMemo)(() => new SessionBridge(sendToSession, sessionId, showNavNotice, t("evolve.copiedNotice")), [sendToSession, sessionId, showNavNotice, t]);
  const handleOpenEvolveDrawer = (0, import_react9.useCallback)(() => {
    setEvolveDrawerOpen((open) => {
      const next = !open;
      if (next && tree !== null) {
        setEvolveScopes(defaultScopeForPath(selectedPath, tree.nodes));
      }
      return next;
    });
  }, [tree, selectedPath]);
  const handleToggleEvolveScope = (0, import_react9.useCallback)((scopePath) => {
    setEvolveScopes((prev) => prev.includes(scopePath) ? prev.filter((s) => s !== scopePath) : [...prev, scopePath]);
  }, []);
  const humanAnnotations = (0, import_react9.useMemo)(() => collectHumanAnnotations(annotations), [annotations]);
  const handleLaunchEvolution = (0, import_react9.useCallback)(async () => {
    const prompt = buildEvolveLaunchPrompt({
      scopes: evolveScopes,
      lever: evolveLever,
      intuition: evolveIntuition,
      currentDiagramPath: selectedPath,
      currentHumanAnnotations: humanAnnotations
    });
    setEvolveDrawerOpen(false);
    setEvolveIntuition("");
    await sessionBridge.send(prompt, t("evolve.sentNotice"));
  }, [evolveScopes, evolveLever, evolveIntuition, selectedPath, humanAnnotations, sessionBridge.send, t]);
  const handleSelectLens = (0, import_react9.useCallback)((nextProposalId) => {
    setActiveProposalId(nextProposalId);
    setAdoptConfirming(false);
    setDiscardConfirming(false);
    setPendingFocusTargets(null);
    setPopoverState(null);
    setDecisionExpanded(false);
    if (nextProposalId !== null) {
      const prop = proposals.find((p) => p.id === nextProposalId);
      const plan = candidateLensPlan(prop ?? null, selectedPath);
      treeNav.setOnlyChanged(plan.onlyChanged);
      if (plan.targetPath !== null) {
        navigateTo(plan.targetPath, { pushHistory: true, expandAncestors: true });
        showNavNotice(`${t("evolve.autoJumpedNotice")}.arch/${plan.targetPath}`);
      } else if (plan.notice === "no-changes") {
        showNavNotice(t("evolve.noChangesNotice"));
      }
    } else {
      treeNav.setOnlyChanged(false);
    }
  }, [proposals, selectedPath, navigateTo, showNavNotice, t]);
  const handleSetEdgeVerdict = (0, import_react9.useCallback)(async (edgeId, verdict) => {
    if (activeProposalId === null || updatingEdgeId !== null)
      return;
    setUpdatingEdgeId(edgeId);
    await wire.runSetEdgeVerdictAction(target, activeProposalId, edgeId, verdict, {
      context: { translate: t, showNotice: showNavNotice },
      refreshTree: () => fetchTree(void 0, activeProposalId),
      onSettled: () => setUpdatingEdgeId(null)
    });
  }, [activeProposalId, updatingEdgeId, wire, target, fetchTree, showNavNotice, t]);
  const handleLocateEdgeDecision = (0, import_react9.useCallback)((edge) => {
    setViewMode("visual");
    if (edge.diagram.length > 0) {
      const allPaths = tree !== null ? collectDiagramPaths(tree.nodes) : [];
      let targetPath = allPaths.includes(edge.diagram) ? edge.diagram : null;
      if (targetPath === null && activeProposal !== null) {
        for (const sc of activeProposal.scope) {
          const cleanScope = sc.replace(/^\/+|\/+$/g, "");
          if (cleanScope.length === 0)
            continue;
          const prefixed = `${cleanScope}/${edge.diagram}`;
          if (allPaths.includes(prefixed)) {
            targetPath = prefixed;
            break;
          }
        }
      }
      if (targetPath === null) {
        showNavNotice(`${t("viewer.nav.missing")}.arch/${edge.diagram}`);
        return;
      }
      if (targetPath !== selectedPath) {
        navigateTo(targetPath, { pushHistory: true, expandAncestors: true });
      }
    }
    setPendingFocusTargets(edge.targets.length > 0 ? edge.targets : null);
  }, [tree, activeProposal, selectedPath, navigateTo, showNavNotice, t]);
  const handleSendProposalFeedback = (0, import_react9.useCallback)(async () => {
    if (activeProposal === null)
      return;
    const prompt = buildProposalFeedbackPrompt({
      proposal: activeProposal,
      currentDiagramPath: selectedPath,
      humanAnnotations
    });
    await sessionBridge.send(prompt, t("evolve.sentNotice"));
  }, [activeProposal, selectedPath, humanAnnotations, sessionBridge.send, t]);
  const handleSendDiagramNotes = (0, import_react9.useCallback)(async () => {
    if (selectedPath === null || humanAnnotations.length === 0)
      return;
    const prompt = buildDiagramNotesFeedbackPrompt({
      diagramPath: selectedPath,
      proposalId: activeProposalId,
      humanAnnotations
    });
    await sessionBridge.send(prompt, t("evolve.sentNotice"));
  }, [selectedPath, activeProposalId, humanAnnotations, sessionBridge.send, t]);
  const handleConfirmApproveProposal = (0, import_react9.useCallback)(async () => {
    if (activeProposalId === null || busyProposalAction)
      return;
    setBusyProposalAction(true);
    await wire.runApproveProposalAction(target, activeProposalId, {
      context: { translate: t, showNotice: showNavNotice },
      onSuccess: () => {
        setAdoptConfirming(false);
      },
      refreshTree: async (result) => {
        await fetchTree(void 0, activeProposalId);
        setReloadNonce((n) => n + 1);
        await sessionBridge.send(buildApproveHandoffPrompt(result), t("evolve.approvedNotice"));
      },
      onSettled: () => setBusyProposalAction(false)
    });
  }, [activeProposalId, busyProposalAction, wire, target, fetchTree, sessionBridge.send, showNavNotice, t]);
  const handleDiscardProposal = (0, import_react9.useCallback)(async (proposalIdToDrop, isArchive = false) => {
    if (busyProposalAction)
      return;
    const archiveNotice = isArchive && proposalIdToDrop !== void 0 && proposalEndAction(activeProposal) === "archive";
    setBusyProposalAction(true);
    await wire.runDiscardProposalAction(target, proposalIdToDrop, {
      context: { translate: t, showNotice: showNavNotice },
      onSuccess: () => {
        setDiscardConfirming(false);
        setAdoptConfirming(false);
      },
      refreshTree: async () => {
        if (proposalIdToDrop === void 0 || proposalIdToDrop === activeProposalId) {
          setActiveProposalId(null);
          treeNav.setOnlyChanged(false);
          setDecisionExpanded(false);
          await fetchTree(void 0, null);
        } else {
          await fetchTree(void 0, activeProposalId);
        }
        setReloadNonce((n) => n + 1);
        showNavNotice(archiveNotice ? t("evolve.archivedNotice") : t("evolve.discardedNotice"));
      },
      onSettled: () => setBusyProposalAction(false)
    });
  }, [busyProposalAction, activeProposal, activeProposalId, wire, target, fetchTree, showNavNotice, t]);
  const handleSaveAnnotation = (0, import_react9.useCallback)(async () => {
    if (selectedPath === null || savingAnnotation)
      return;
    const trimmed = draftMessage.trim();
    if (trimmed.length === 0)
      return;
    const targets = selectedTargets.length > 0 ? [...selectedTargets] : ["diagram"];
    setSavingAnnotation(true);
    await executeAnnotationAction({
      mutation: {
        operation: "add",
        path: selectedPath,
        input: {
          author: "human",
          kind: draftKind,
          targets,
          message: trimmed
        }
      },
      onApplied: () => {
        setReviewPanelOpen(true);
        clearReviewSurfaceAfterSuccess();
      },
      onSettled: () => setSavingAnnotation(false)
    });
  }, [selectedPath, savingAnnotation, draftMessage, selectedTargets, draftKind, executeAnnotationAction, clearReviewSurfaceAfterSuccess]);
  const handleSendReply = (0, import_react9.useCallback)(async (annotationId) => {
    if (selectedPath === null || replyingId !== null)
      return;
    const draft = (replyDraftById[annotationId] ?? "").trim();
    if (draft.length === 0)
      return;
    setReplyingId(annotationId);
    await executeAnnotationAction({
      mutation: {
        operation: "reply",
        path: selectedPath,
        id: annotationId,
        input: {
          author: "human",
          message: draft
        }
      },
      onApplied: () => {
        clearReviewSurfaceAfterSuccess();
      },
      onSettled: () => setReplyingId(null)
    });
  }, [selectedPath, replyingId, replyDraftById, executeAnnotationAction, clearReviewSurfaceAfterSuccess]);
  const handleDraftKeyDown = (0, import_react9.useCallback)((e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void handleSaveAnnotation();
    } else if (e.key === "Escape") {
      setAnnotateMode(false);
      setSelectedTargets([]);
    }
  }, [handleSaveAnnotation]);
  const handleToggleAnnotationStatus = (0, import_react9.useCallback)(async (ann) => {
    if (selectedPath === null)
      return;
    const nextStatus = ann.status === "open" ? "resolved" : "open";
    await executeAnnotationAction({
      mutation: {
        operation: "set-status",
        path: selectedPath,
        id: ann.id,
        status: nextStatus
      },
      onApplied: () => clearReviewSurfaceAfterSuccess()
    });
  }, [selectedPath, executeAnnotationAction, clearReviewSurfaceAfterSuccess]);
  const handleDeleteAnnotation = (0, import_react9.useCallback)(async (annId) => {
    if (selectedPath === null)
      return;
    await executeAnnotationAction({
      mutation: {
        operation: "delete",
        path: selectedPath,
        id: annId
      },
      onApplied: () => clearReviewSurfaceAfterSuccess()
    });
  }, [selectedPath, executeAnnotationAction, clearReviewSurfaceAfterSuccess]);
  const handleClearResolved = (0, import_react9.useCallback)(async () => {
    if (selectedPath === null)
      return;
    await executeAnnotationAction({
      mutation: {
        operation: "clear-resolved",
        path: selectedPath
      },
      onApplied: () => clearReviewSurfaceAfterSuccess()
    });
  }, [selectedPath, executeAnnotationAction, clearReviewSurfaceAfterSuccess]);
  const handleSendCompanionChat = (0, import_react9.useCallback)(async (prompt) => {
    if (sendDirectToSession !== void 0) {
      return await sendDirectToSession(sessionId, prompt);
    }
    if (sendToSession !== void 0) {
      return await sendToSession(sessionId, prompt, true);
    }
    return false;
  }, [sendDirectToSession, sendToSession, sessionId]);
  const handleStopCompanionSession = (0, import_react9.useCallback)(async () => {
    if (stopSession === void 0)
      return false;
    return await stopSession(sessionId);
  }, [sessionId, stopSession]);
  const currentSelectionNodeIds = (0, import_react9.useMemo)(() => selectionTargetsForDiagram(selectionItems, selectedPath), [selectionItems, selectedPath]);
  const currentWholeSelected = (0, import_react9.useMemo)(() => isWholeDiagramSelected(selectionItems, selectedPath), [selectionItems, selectedPath]);
  const selectionBar = currentSelectionNodeIds.length > 0 || currentWholeSelected ? (0, import_jsx_runtime10.jsxs)("div", { className: ArchWebView_default.selectionBar, "data-arch-selection-bar": true, children: [(0, import_jsx_runtime10.jsx)("span", { className: ArchWebView_default.selectionBarLabel, children: currentSelectionNodeIds.length > 0 ? `${t("selection.nodes")}: ${currentSelectionNodeIds.slice(0, 3).join(", ")}${currentSelectionNodeIds.length > 3 ? " +" + (currentSelectionNodeIds.length - 3) : ""}` : t("selection.whole") }), (0, import_jsx_runtime10.jsx)("button", { type: "button", className: ArchWebView_default.selectionBarBtn, "data-arch-action-open-link": true, disabled: currentSelectionNodeIds.length === 0, onClick: () => {
    const href = firstSelectedLinkHref();
    if (href !== null)
      openExplicitLink(href);
    else
      showNavNotice(`${t("viewer.nav.missing")}\u2197`);
  }, children: t("selection.openLink") }), (0, import_jsx_runtime10.jsx)("button", { type: "button", className: ArchWebView_default.selectionBarBtn, "data-arch-action-discuss": true, onClick: handleDiscussSelection, children: t("selection.discuss") }), (0, import_jsx_runtime10.jsx)("button", { type: "button", className: ArchWebView_default.selectionBarBtn, "data-arch-action-remove": true, onClick: handleRemoveCurrentSelection, children: t("selection.remove") }), (0, import_jsx_runtime10.jsx)("button", { type: "button", className: ArchWebView_default.selectionBarBtn, "data-arch-action-whole": true, onClick: handleToggleWholeDiagram, children: currentWholeSelected ? t("selection.removeWhole") : t("selection.addWhole") })] }) : null;
  const handleCopySource = (0, import_react9.useCallback)(() => {
    if (diagram === null || typeof navigator === "undefined" || !navigator.clipboard)
      return;
    void navigator.clipboard.writeText(diagram.mermaid).then(() => {
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
      }, 1500);
    });
  }, [diagram]);
  const isEmpty = tree !== null && tree.nodes.length === 0;
  const hasDiff = diagram?.diff !== void 0 && diagram.diff.fileStatus !== "unchanged";
  if (cwd === void 0 && tree === null && !treeLoading && treeError !== null) {
    return (0, import_jsx_runtime10.jsx)("div", { className: ArchWebView_default.root, "data-arch-model-view": true, children: (0, import_jsx_runtime10.jsxs)("div", { className: ArchWebView_default.emptyState, children: [(0, import_jsx_runtime10.jsx)(ArchDiagramIcon, { size: 28 }), (0, import_jsx_runtime10.jsx)("p", { className: ArchWebView_default.emptyTitle, children: t("viewer.noWorkspace") })] }) });
  }
  return (0, import_jsx_runtime10.jsxs)("div", { className: ArchWebView_default.root, "data-arch-model-view": true, children: [(0, import_jsx_runtime10.jsxs)("div", { className: ArchWebView_default.toolbar, children: [(0, import_jsx_runtime10.jsxs)("div", { className: ArchWebView_default.toolbarGroup, children: [(0, import_jsx_runtime10.jsx)("button", { type: "button", className: `${ArchWebView_default.btn} ${treeNav.treeOpen ? ArchWebView_default.btnActive : ""}`, onClick: () => {
    treeNav.setTreeOpen((open) => !open);
  }, title: t("tree.toggle"), children: "\u2630" }), (0, import_jsx_runtime10.jsx)("button", { type: "button", className: ArchWebView_default.btn, onClick: handleNavBack, disabled: !canGoBack, title: t("viewer.nav.back"), children: "\u2190" }), (0, import_jsx_runtime10.jsx)("button", { type: "button", className: ArchWebView_default.btn, onClick: handleNavForward, disabled: !canGoForward, title: t("viewer.nav.forward"), children: "\u2192" }), (0, import_jsx_runtime10.jsx)("span", { className: `${ArchWebView_default.liveDot} ${liveConnected ? ArchWebView_default.liveDotOn : ""}`, title: t(liveConnected ? "viewer.live.on" : "viewer.live.off") }), (0, import_jsx_runtime10.jsx)("span", { className: ArchWebView_default.pathBreadcrumb, title: selectedPath ?? tree?.rootDir ?? "", children: selectedPath !== null ? `.arch/${selectedPath}` : ".arch/" }), hasDiff && diagram?.diff && (0, import_jsx_runtime10.jsx)("span", { className: diagram.diff.fileStatus === "added" ? ArchWebView_default.toolbarDiffAdded : ArchWebView_default.toolbarDiffModified, title: diagram.diff.fileStatus === "added" ? t("diff.fileAdded") : t("diff.fileModified"), children: diagram.diff.fileStatus === "added" ? "A" : "M" })] }), (0, import_jsx_runtime10.jsxs)("div", { className: ArchWebView_default.toolbarGroup, children: [(0, import_jsx_runtime10.jsxs)("div", { className: ArchWebView_default.segmented, children: [(0, import_jsx_runtime10.jsx)("button", { type: "button", className: `${ArchWebView_default.segBtn} ${viewMode === "visual" ? ArchWebView_default.segBtnActive : ""}`, onClick: () => {
    setViewMode("visual");
  }, children: t("viewer.mode.visual") }), (0, import_jsx_runtime10.jsx)("button", { type: "button", className: `${ArchWebView_default.segBtn} ${viewMode === "source" ? ArchWebView_default.segBtnActive : ""}`, onClick: () => {
    setViewMode("source");
  }, children: t("viewer.mode.source") }), (0, import_jsx_runtime10.jsxs)("button", { type: "button", className: `${ArchWebView_default.segBtn} ${viewMode === "diff" ? ArchWebView_default.segBtnActive : ""}`, onClick: () => {
    setViewMode("diff");
  }, children: [t("viewer.mode.diff"), hasDiff && (0, import_jsx_runtime10.jsx)("span", { className: ArchWebView_default.diffDot })] })] }), diagram !== null && syntaxError === null && (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [hasDiff && viewMode === "visual" && (0, import_jsx_runtime10.jsxs)("button", { type: "button", className: `${ArchWebView_default.btn} ${showDiffOverlay ? ArchWebView_default.btnDiffActive : ""}`, onClick: () => {
    setShowDiffOverlay((v) => !v);
  }, title: t("diff.toggleTooltip"), children: ["\u0394 ", t("diff.toggle")] }), (0, import_jsx_runtime10.jsxs)("button", { type: "button", className: `${ArchWebView_default.btn} ${annotateMode ? ArchWebView_default.btnAnnotateActive : ""}`, onClick: handleToggleAnnotateMode, title: t("review.annotateTooltip"), children: ["\u270E ", t("review.annotate")] }), (0, import_jsx_runtime10.jsxs)("button", { type: "button", className: `${ArchWebView_default.btn} ${reviewPanelOpen ? ArchWebView_default.btnActive : ""}`, onClick: () => {
    setReviewPanelOpen((open) => !open);
  }, title: t("review.panelTitle"), children: [t("review.panel"), openAnnotations.length > 0 && (0, import_jsx_runtime10.jsx)("span", { className: ArchWebView_default.toolbarCountBadge, children: openAnnotations.length })] })] }), viewMode === "visual" && (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [(0, import_jsx_runtime10.jsx)("button", { type: "button", className: ArchWebView_default.btn, onClick: () => {
    setZoom((z) => clampZoom(z - ZOOM_STEP));
  }, disabled: zoom <= MIN_ZOOM || svg === null, title: t("viewer.zoom.out"), children: "\u2212" }), (0, import_jsx_runtime10.jsx)("button", { type: "button", className: ArchWebView_default.btn, onClick: () => {
    setZoom(1);
  }, disabled: svg === null, title: t("viewer.zoom.reset"), children: (0, import_jsx_runtime10.jsxs)("span", { className: ArchWebView_default.zoomLabel, children: [Math.round(zoom * 100), "%"] }) }), (0, import_jsx_runtime10.jsx)("button", { type: "button", className: ArchWebView_default.btn, onClick: () => {
    setZoom((z) => clampZoom(z + ZOOM_STEP));
  }, disabled: zoom >= MAX_ZOOM || svg === null, title: t("viewer.zoom.in"), children: "+" }), (0, import_jsx_runtime10.jsx)("button", { type: "button", className: ArchWebView_default.btn, onClick: handleFitCanvas, disabled: svg === null, title: t("viewer.zoom.fit"), children: t("viewer.zoom.fit") })] }), !isEmpty && (0, import_jsx_runtime10.jsxs)("button", { type: "button", className: `${ArchWebView_default.btn} ${ArchWebView_default.btnEvolve} ${evolveDrawerOpen ? ArchWebView_default.btnEvolveActive : ""}`, onClick: handleOpenEvolveDrawer, title: t("evolve.buttonTooltip"), "data-arch-evolve-btn": true, children: [(0, import_jsx_runtime10.jsx)(EvolveBranchIcon, { size: 13 }), (0, import_jsx_runtime10.jsx)("span", { children: t("evolve.button") })] }), (0, import_jsx_runtime10.jsxs)("button", { type: "button", className: `${ArchWebView_default.btn} ${ArchWebView_default.btnChatDock} ${chatDockOpen ? ArchWebView_default.btnChatDockActive : ""}`, onClick: () => {
    setChatDockOpen((open) => !open);
  }, title: t("chat.buttonTooltip"), "data-arch-chat-toggle-btn": true, children: [(0, import_jsx_runtime10.jsx)(ChatPanelIcon, { size: 13 }), (0, import_jsx_runtime10.jsx)("span", { children: t("chat.button") }), sessionRunning && (0, import_jsx_runtime10.jsx)("span", { className: ArchWebView_default.chatToolbarDot })] }), diagram !== null && (0, import_jsx_runtime10.jsx)("button", { type: "button", className: ArchWebView_default.btn, onClick: handleCopySource, children: t(copied ? "viewer.copied" : "viewer.copySource") }), (0, import_jsx_runtime10.jsx)("button", { type: "button", className: ArchWebView_default.btn, onClick: () => {
    void fetchTree();
    setReloadNonce((n) => n + 1);
  }, title: t("viewer.refresh"), children: "\u21BB" })] })] }), (0, import_jsx_runtime10.jsx)(EvolutionLens, { t, lens: evolutionLens, activeProposalId, activeProposal, proposals, scopeChoices, humanAnnotations, onToggleEvolveScope: handleToggleEvolveScope, onLaunchEvolution: () => {
    void handleLaunchEvolution();
  }, onSelectLens: handleSelectLens, onConfirmApproveProposal: () => {
    void handleConfirmApproveProposal();
  }, onDiscardProposal: (proposalId, archive) => {
    void handleDiscardProposal(proposalId, archive);
  }, onLocateEdgeDecision: handleLocateEdgeDecision, onSetEdgeVerdict: (edgeId, verdict) => {
    void handleSetEdgeVerdict(edgeId, verdict);
  }, onSendProposalFeedback: () => {
    void handleSendProposalFeedback();
  } }), (0, import_jsx_runtime10.jsxs)("div", { className: ArchWebView_default.body, children: [(0, import_jsx_runtime10.jsx)(TreeNavigator, { tree, isEmpty, treeOpen: treeNav.treeOpen, activeProposalId, board, t, onToggleDir: treeNav.toggleDir, onNavigate: navigateTo, onOnlyChanged: treeNav.setOnlyChanged }), (0, import_jsx_runtime10.jsx)(DiagramStage, { t, isEmpty, treeError, selectedPath, treeLoading, diagramError, diagramLoading, diagram, navNotice, activeProposal, annotateMode, state: stageState, renderer: diagramRenderer, annotation: {
    svg,
    tree,
    selectedPath,
    annotations,
    openDiagramNotes,
    showResolved,
    activeAnnotationId,
    selectedTargets,
    contextSelectionTargets: currentSelectionNodeIds,
    wholeDiagramSelected: currentWholeSelected,
    annotateMode,
    pendingFocusTargets,
    kindLabels,
    authorLabels,
    diff: diagram?.diff,
    showDiffOverlay,
    diffLabels,
    zoom,
    stageRef,
    svgWrapRef,
    targetIndexRef,
    focusAnnotation,
    t
  }, reviewComposer: (0, import_jsx_runtime10.jsx)(ReviewSurface, { variant: "composer", t, kindLabels, selectedTargets, draftKind, draftMessage, savingAnnotation, draftInputRef, onToggleTarget: handleToggleTargetSelection, onClearTargets: () => {
    setSelectedTargets([]);
  }, onDraftKindChange: setDraftKind, onDraftMessageChange: setDraftMessage, onDraftKeyDown: handleDraftKeyDown, onSave: () => {
    void handleSaveAnnotation();
  }, onCancel: () => {
    setAnnotateMode(false);
    setSelectedTargets([]);
  } }), reviewPopover: popoverState !== null && popoverAnnotation !== null ? (0, import_jsx_runtime10.jsx)(ReviewSurface, { variant: "popover", t, kindLabels, authorLabels, popoverState, annotation: popoverAnnotation, replyDraftById, replyingId, onClose: () => {
    setPopoverState(null);
  }, onReplyDraftChange: (id, value) => {
    setReplyDraftById((prev) => ({ ...prev, [id]: value }));
  }, onSendReply: (id) => {
    void handleSendReply(id);
  }, onToggleStatus: (ann) => {
    void handleToggleAnnotationStatus(ann);
  }, onDelete: (id) => {
    void handleDeleteAnnotation(id);
  } }) : null, reviewPanel: reviewPanelOpen ? (0, import_jsx_runtime10.jsx)(ReviewSurface, { variant: "panel", t, kindLabels, authorLabels, openAnnotations, resolvedAnnotations, visibleAnnotations, humanAnnotations, showResolved, activeAnnotationId, expandedReplyBoxId, replyDraftById, replyingId, onClose: () => {
    setReviewPanelOpen(false);
  }, onShowResolved: setShowResolved, onSendDiagramNotes: () => {
    void handleSendDiagramNotes();
  }, onClearResolved: () => {
    void handleClearResolved();
  }, onFocusAnnotation: focusAnnotation, onReplyDraftChange: (id, value) => {
    setReplyDraftById((prev) => ({ ...prev, [id]: value }));
  }, onSendReply: (id) => {
    void handleSendReply(id);
  }, onToggleReplyBox: (id) => {
    setExpandedReplyBoxId((prev) => prev === id ? null : id);
  }, onToggleStatus: (ann) => {
    void handleToggleAnnotationStatus(ann);
  }, onDelete: (id) => {
    void handleDeleteAnnotation(id);
  } }) : null, handleSvgClick, handleStageKeyDown, selectionBar, wholeDiagramSelected: currentWholeSelected, navigateTo }), chatDockOpen && (0, import_jsx_runtime10.jsx)(AgentChatDock, { sessionId, running: sessionRunning, legacy: chatLegacy, focus: {
    diagramPath: selectedPath,
    selectedTargets: [],
    selectionItems,
    activeProposalId,
    diagramMermaid: diagram?.mermaid ?? null
  }, wire, onSendMessage: handleSendCompanionChat, onStopSession: stopSession !== void 0 ? handleStopCompanionSession : void 0, onClose: () => {
    setChatDockOpen(false);
  }, focusSignal: chatFocusSignal, onRemoveSelection: handleRemoveSelectionItem, onClearSelection: handleClearSelection, imageHost: chatImageHost, pendingInteraction, pendingSubmissions, onSubmitQuestionAnswer: chatHost === void 0 ? void 0 : (key, answers) => chatHost.submitQuestionAnswer(sessionId, key, answers), onSubmitApprovalDecision: chatHost === void 0 ? void 0 : (key, decision) => chatHost.submitApprovalDecision(sessionId, key, decision), onRevealMainChat: chatHost === void 0 ? void 0 : () => chatHost.revealMainChat(sessionId), feedback: chatHost === void 0 ? void 0 : {
    available: chatHost.feedbackAvailable(),
    open: () => chatHost.openFeedback(sessionId)
  }, t })] })] });
}

// lib/types/ui/locales.js
var zh = {
  "tab.label": "\u67B6\u6784\u56FE",
  "guide.title": "\u9879\u76EE\u67B6\u6784\u56FE (.arch)",
  "guide.description": "\u6309\u76EE\u5F55\u6811\u5B9E\u65F6\u6D4F\u89C8\u4E0E\u7F29\u653E\u5F53\u524D\u5DE5\u4F5C\u533A\u7684 .arch/ Mermaid \u67B6\u6784\u56FE\u8C31",
  "header.button": "\u67B6\u6784\u56FE",
  "header.tooltip": "\u5728\u53F3\u4FA7\u680F\u6253\u5F00\u9879\u76EE .arch/ \u67B6\u6784\u56FE\u89C6\u56FE",
  "tree.title": ".arch \u76EE\u5F55",
  "tree.toggle": "\u5207\u6362\u76EE\u5F55\u6811",
  "tree.filterAll": "\u5168\u90E8",
  "tree.filterChanged": "\u4EC5\u53D8\u66F4",
  "tree.filterProposalChanged": "\u4EC5\u65B9\u6848\u53D8\u66F4",
  "tree.noChanged": "\u5F53\u524D\u5DE5\u4F5C\u533A\u76F8\u5BF9 HEAD \u6682\u65E0\u67B6\u6784\u56FE\u53D8\u66F4\u3002",
  "evolve.badgeModified": "\u6F14",
  "evolve.badgeModifiedTip": "\u672C\u6F14\u8FDB\u65B9\u6848\u4FEE\u6539\u4E86\u6B64\u56FE\uFF08\u5207\u56DE\u300C\u73B0\u72B6 M\u300D\u53EF\u539F\u5730\u5BF9\u6BD4\u539F\u56FE\uFF09",
  "evolve.badgeAdded": "\u65B0",
  "evolve.badgeAddedTip": "\u672C\u6F14\u8FDB\u65B9\u6848\u65B0\u589E\u4E86\u6B64\u56FE",
  "tree.implBadge": "\u7EA6\u675F",
  "tree.implTooltip": "\u5B9E\u73B0\u5C42\uFF08\u7EA6\u675F\u56FE\u8C31\uFF0C\u6309\u9700\u5C55\u5F00\u67E5\u770B\u72B6\u6001\u673A/\u65F6\u5E8F/\u5951\u7EA6\uFF09",
  "tree.empty.title": "\u5F53\u524D\u5DE5\u4F5C\u533A\u6682\u65E0\u67B6\u6784\u56FE",
  "tree.empty.body": "\u5DE5\u4F5C\u533A\u4E0B\u5C1A\u672A\u5EFA\u7ACB .arch/*.mmd \u56FE\u8C31\u3002\u4F60\u53EF\u4EE5\u5728\u5BF9\u8BDD\u4E2D\u8981\u6C42 Agent \u6309 arch-modeling \u89C4\u8303\u9010\u6B65\u5EFA\u7ACB\u9879\u76EE\u67B6\u6784\u56FE\uFF0C\u6587\u4EF6\u5199\u5165\u540E\u8FD9\u91CC\u4F1A\u81EA\u52A8\u5B9E\u65F6\u5237\u65B0\u3002",
  "viewer.noWorkspace": "\u5F53\u524D\u4F1A\u8BDD\u5C1A\u672A\u5173\u8054\u5DE5\u4F5C\u533A\u76EE\u5F55\u3002",
  "viewer.selectHint": "\u8BF7\u4ECE\u5DE6\u4FA7\u76EE\u5F55\u6811\u9009\u62E9\u4E00\u5F20 .mmd \u67B6\u6784\u56FE\u3002",
  "viewer.loading": "\u6B63\u5728\u52A0\u8F7D\u67B6\u6784\u56FE\u2026",
  "viewer.mode.visual": "\u56FE\u5F62",
  "viewer.mode.source": "\u6E90\u7801",
  "viewer.mode.diff": "\u5BF9\u6BD4",
  "viewer.zoom.in": "\u653E\u5927",
  "viewer.zoom.out": "\u7F29\u5C0F",
  "viewer.zoom.reset": "\u91CD\u7F6E 100%",
  "viewer.zoom.fit": "\u9002\u5E94\u753B\u5E03",
  "viewer.refresh": "\u5237\u65B0",
  "viewer.nav.back": "\u540E\u9000",
  "viewer.nav.forward": "\u524D\u8FDB",
  "viewer.nav.jumpTo": "\u70B9\u51FB\u8DF3\u8F6C\uFF1A",
  "viewer.nav.missing": "\u672A\u627E\u5230\u76EE\u6807\u56FE\u8C31\uFF1A",
  "viewer.live.on": "\u5B9E\u65F6\u540C\u6B65\u4E2D",
  "viewer.live.off": "\u624B\u52A8\u5237\u65B0\u6A21\u5F0F",
  "viewer.error.syntaxTitle": "Mermaid \u8BED\u6CD5\u89E3\u6790\u5931\u8D25\uFF08\u5DF2\u81EA\u52A8\u964D\u7EA7\u663E\u793A\u6E90\u7801\uFF09",
  "viewer.error.readTitle": "\u8BFB\u53D6\u67B6\u6784\u56FE\u5931\u8D25",
  "viewer.copySource": "\u590D\u5236\u6E90\u7801",
  "viewer.copied": "\u5DF2\u590D\u5236",
  "diff.toggle": "\u53D8\u66F4",
  "diff.toggleTooltip": "\u5728\u56FE\u4E0A\u9AD8\u4EAE\u76F8\u5BF9 Git HEAD \u7684\u65B0\u589E (+) / \u4FEE\u6539 (~) \u8282\u70B9",
  "diff.fileAdded": "\u65B0\u589E\u56FE\u8C31",
  "diff.fileModified": "\u5DF2\u4FEE\u6539",
  "diff.nodeAdded": "\u65B0\u589E\u8282\u70B9",
  "diff.nodeModified": "\u5DF2\u4FEE\u6539\u8282\u70B9",
  "diff.removedNodes": "\u5DF2\u5220\u9664\u8282\u70B9\uFF1A",
  "diff.empty": "\u76F8\u5BF9 HEAD \u6682\u65E0\u67B6\u6784\u56FE\u5185\u5BB9\u53D8\u66F4\uFF08\u6279\u6CE8\u6CE8\u91CA\u884C\u5DF2\u81EA\u52A8\u8FC7\u6EE4\uFF09\u3002",
  "review.annotate": "\u6279\u6CE8",
  "review.annotateTooltip": "\u5F00\u542F\u6279\u6CE8\u6A21\u5F0F\uFF1A\u70B9\u51FB\u56FE\u4E0A\u8282\u70B9\uFF08\u652F\u6301\u591A\u9009\u6846\u51FA\uFF09\u6216\u9009\u62E9\u6574\u56FE\u6DFB\u52A0\u534F\u4F5C\u6279\u6CE8",
  "review.panel": "\u8BA8\u8BBA",
  "review.panelTitle": "\u56FE\u4E0A\u534F\u4F5C\u6279\u6CE8",
  "review.openCount": "\u672A\u89E3\u51B3",
  "review.resolvedCount": "\u5DF2\u89E3\u51B3",
  "review.filterOpen": "\u4EC5\u672A\u89E3\u51B3",
  "review.filterAll": "\u5168\u90E8",
  "review.clearResolved": "\u6E05\u7406\u5DF2\u89E3\u51B3",
  "review.empty": "\u5F53\u524D\u56FE\u6682\u65E0\u6279\u6CE8\u3002\u70B9\u51FB\u9876\u90E8\u300C\u6279\u6CE8\u300D\u53EF\u5728\u8282\u70B9\u6216\u6574\u56FE\u4E0A\u76F4\u63A5\u6807\u8BB0\uFF0CAI \u5199\u5165\u7684 %% @review \u4E5F\u4F1A\u81EA\u52A8\u9AD8\u4EAE\u5E76\u652F\u6301\u76D6\u697C\u56DE\u590D\u3002",
  "review.composerHint": "\u70B9\u51FB\u56FE\u4E0A\u8282\u70B9\u53EF\u5355\u9009\u6216\u591A\u9009\u6846\u51FA\uFF1B\u4E5F\u53EF\u76F4\u63A5\u6279\u6CE8\u6574\u5F20\u56FE",
  "review.wholeDiagram": "\u6574\u5F20\u56FE",
  "review.placeholder": "\u8F93\u5165\u8BBE\u8BA1\u8BF4\u660E\u3001\u51B3\u7B56\u610F\u89C1\u6216\u4FEE\u6539\u5EFA\u8BAE\uFF08\u56DE\u8F66\u4FDD\u5B58\uFF0CAI \u8BFB\u56FE\u5373\u53EF\u770B\u5230\uFF09\u2026",
  "review.replyPlaceholder": "\u8F93\u5165\u56DE\u590D\uFF08\u56DE\u8F66\u53D1\u9001\uFF0C\u652F\u6301\u591A\u8F6E\u76D6\u697C\uFF09\u2026",
  "review.reply": "\u56DE\u590D",
  "review.repliesCount": "\u6761\u56DE\u590D",
  "review.save": "\u4FDD\u5B58\u6279\u6CE8",
  "review.cancel": "\u9000\u51FA\u6279\u6CE8",
  "review.resolve": "\u5DF2\u89E3\u51B3",
  "review.reopen": "\u91CD\u5F00",
  "review.delete": "\u5220\u9664",
  "review.kind.proposal": "\u8BBE\u8BA1\u8BF4\u660E",
  "review.kind.impl": "\u5F85\u843D\u7801",
  "review.kind.question": "\u5F85\u62CD\u677F",
  "review.kind.design": "\u8BBE\u8BA1\u7F3A\u9677",
  "review.kind.commonality": "\u5171\u6027\u672A\u62BD\u8C61",
  "review.kind.accidental": "\u5076\u53D1/\u642C\u5BB6",
  "review.kind.drift": "\u504F\u5DEE/\u5361\u70B9",
  "review.author.human": "\u4EBA\u5DE5",
  "review.author.ai": "AI",
  "review.saveError": "\u4FDD\u5B58\u6279\u6CE8\u5931\u8D25\uFF1A",
  "review.diagramBanner": "\u6574\u56FE\u6279\u6CE8",
  "review.sendToChat": "\u53D1\u56DE\u4F1A\u8BDD",
  "review.sendToChatTooltip": "\u5C06\u5F53\u524D\u56FE\u4E0A\u7684\u6279\u6CE8\u4E0E\u56DE\u590D\u6C47\u603B\u53D1\u56DE\u4F1A\u8BDD\u7EE7\u7EED\u63A8\u8FDB",
  "evolve.button": "\u6F14\u8FDB",
  "evolve.buttonTooltip": "\u57FA\u4E8E\u672C\u8D28/\u5076\u53D1\u590D\u6742\u5EA6\u53D1\u8D77\u5F52\u96F6\u67B6\u6784\u6F14\u8FDB\uFF0C\u5728\u770B\u677F\u4E0A\u76F4\u63A5\u5207\u6362\u5BF9\u6BD4\u7406\u60F3\u67B6\u6784",
  "evolve.drawerTitle": "\u53D1\u8D77\u67B6\u6784\u6F14\u8FDB",
  "evolve.scopeLabel": "\u4F5C\u7528\u57DF",
  "evolve.leverLabel": "\u6F14\u8FDB\u6760\u6746",
  "evolve.lever.localize": "\u4EC5\u6536\u62E2\u8FB9\u754C",
  "evolve.lever.questionEdge": "\u5141\u8BB8\u8D28\u8BE2\u8FB9\u7F18\u9700\u6C42",
  "evolve.lever.paradigm": "\u5141\u8BB8\u8303\u5F0F\u8DC3\u8FC1",
  "evolve.intuitionPlaceholder": "\u5199\u4E00\u53E5\u76F4\u89C9\u75DB\u70B9\uFF08\u53EF\u7559\u7A7A\u76F4\u63A5\u505A\u5168\u9762\u5F52\u96F6\u4F53\u68C0\uFF0C\u5982\uFF1A\u72B6\u6001\u6D41\u8F6C\u7ED5\u6765\u7ED5\u53BB\u3001\u6982\u5FF5\u91CD\u53E0\uFF09\u2026",
  "evolve.humanHintsCount": "\u5DF2\u81EA\u52A8\u9644\u5E26\u5F53\u524D\u56FE\u4E0A\u4F60\u7559\u4E0B\u7684\u6279\u6CE8\u7126\u70B9\uFF1A",
  "evolve.launch": "\u53D1\u8D77\u5F52\u96F6\u6F14\u8FDB \u2192",
  "evolve.close": "\u6536\u8D77",
  "evolve.sentNotice": "\u5DF2\u53D1\u9001\u5230\u5F53\u524D\u4F1A\u8BDD\uFF0CAI \u5199\u76D8\u540E\u65B9\u6848\u5C06\u81EA\u52A8\u4EAE\u8D77\u5728\u4E0A\u65B9\u770B\u677F\u3002",
  "evolve.copiedNotice": "\u5F53\u524D\u73AF\u5883\u65E0\u6CD5\u76F4\u63A5\u53D1\u4FE1\uFF0C\u6F14\u8FDB\u6307\u4EE4\u5DF2\u590D\u5236\u5230\u526A\u8D34\u677F\u3002",
  "evolve.lens.current": "\u73B0\u72B6 M",
  "evolve.approve": "\u6279\u51C6\u6F14\u8FDB",
  "evolve.approveConfirm": "\u9501\u5B9A\u4E3A\u6F14\u8FDB\u76EE\u6807\uFF08\u4FDD\u7559 .arch/ \u4E0E\u6279\u6CE8\uFF0C\u5206\u6B65\u6F14\u5316\uFF09\uFF1F",
  "evolve.approveConfirmYes": "\u786E\u8BA4\u6279\u51C6",
  "evolve.approvedBadge": "\u6F14\u8FDB\u4E2D",
  "evolve.remainingDiagrams": "\u56FE\u5F85\u6536\u655B",
  "evolve.convergedBadge": "\u5DF2\u6536\u655B",
  "evolve.archive": "\u5F52\u6863\u6536\u5C3E",
  "evolve.endEvolution": "\u7ED3\u675F\u6F14\u8FDB",
  "evolve.endEvolutionConfirm": "\u5C1A\u6709\u672A\u6536\u655B\u5DEE\u5F02\uFF0C\u786E\u8BA4\u6E05\u7A7A\u6C99\u76D8\uFF1F\uFF08.arch/ \u4E0D\u53D8\uFF09",
  "evolve.discard": "\u653E\u5F03\u8349\u6848",
  "evolve.discardConfirm": "\u6E05\u7A7A\u6F14\u8FDB\u8349\u6848\uFF1F",
  "evolve.discardOne": "\u5220\u6B64\u65B9\u6848",
  "evolve.discardAll": "\u6E05\u7A7A\u5168\u90E8",
  "evolve.approvedNotice": "\u5DF2\u9501\u5B9A\u6F14\u8FDB\u76EE\u6807\uFF08\u6B63\u5F0F .arch/ \u4E0E\u5168\u90E8\u6279\u6CE8\u5747\u5DF2\u4FDD\u7559\uFF09\uFF0C\u6B63\u5728\u901A\u77E5\u4F1A\u8BDD\u5206\u6B65\u6539\u7801\u5E76\u540C\u6B65\u63A8\u8FDB\u56FE\u8C31\u6536\u655B\u2026",
  "evolve.archivedNotice": "\u6F14\u8FDB\u76EE\u6807\u5DF2\u5F52\u6863\uFF0C.arch/.evolve/ \u6C99\u7BB1\u5DF2\u6E05\u7A7A\u3002",
  "evolve.discardedNotice": "\u6F14\u8FDB\u8349\u6848\u5DF2\u6E05\u7A7A\uFF0C\u6B63\u5F0F .arch/ \u672A\u53D7\u5F71\u54CD\u3002",
  "evolve.actionError": "\u64CD\u4F5C\u5931\u8D25\uFF1A",
  "evolve.deletedBadge": "\u5DF2\u84B8\u53D1",
  "evolve.deletedBanner": "\u6B64\u5197\u4F59\u56FE\u5728\u672C\u6F14\u8FDB\u76EE\u6807\u4E2D\u5C06\u88AB\u5F7B\u5E95\u84B8\u53D1\uFF08\u5BF9\u5E94\u4EE3\u7801\u79FB\u9664\u540E\u540C\u6B65\u4ECE\u6B63\u5F0F .arch/ \u5220\u9664\uFF09\u3002",
  "evolve.unchangedBanner": "\u6B64\u56FE\u5728\u672C\u65B9\u6848\u4E2D\u65E0\u53D8\u66F4\uFF08\u900F\u660E\u56DE\u9000\u663E\u793A\u73B0\u72B6 M\uFF09",
  "evolve.jumpToChanged": "\u67E5\u770B\u53D8\u66F4\u56FE",
  "evolve.autoJumpedNotice": "\u5F53\u524D\u56FE\u5728\u672C\u65B9\u6848\u672A\u6539\u52A8\uFF0C\u5DF2\u5207\u81F3\u53D8\u66F4\u56FE\uFF1A",
  "evolve.noChangesNotice": "\u6B64\u5019\u9009\u65B9\u6848\u6CA1\u6709\u56FE\u8C31\u53D8\u66F4\uFF0C\u5DF2\u5C55\u793A\u5B8C\u6574\u76EE\u5F55\u6811\u3002",
  "evolve.candidateInvalidNotice": "\u5019\u9009\u65B9\u6848\u5DF2\u5931\u6548\uFF0C\u5DF2\u5207\u56DE\u6B63\u5F0F\u56FE\u8C31\u5E76\u6821\u51C6\u5F53\u524D\u89C6\u56FE\u3002",
  "evolve.candidateClearedNotice": "\u5019\u9009\u65B9\u6848\u5DF2\u6E05\u7A7A\uFF0C\u5DF2\u5207\u56DE\u6B63\u5F0F\u56FE\u8C31\u5E76\u6821\u51C6\u5F53\u524D\u89C6\u56FE\u3002",
  "evolve.strategy.localize": "\u8FB9\u754C\u6536\u62E2",
  "evolve.strategy.modelShift": "\u6A21\u578B\u8DC3\u8FC1",
  "evolve.strategy.refineAndShift": "\u7CBE\u70BC + \u8DC3\u8FC1",
  "evolve.ledger.eliminated": "\u5F52\u96F6\u5076\u53D1 A_arch",
  "evolve.ledger.localized": "\u9694\u79BB\u672C\u8D28 E_core",
  "evolve.ledger.newAbstractions": "\u51C0\u589E\u62BD\u8C61\u7A0E",
  "evolve.ledger.zeroTax": "\u96F6\u65B0\u589E\u62BD\u8C61\u7A0E",
  "evolve.ledger.edgeTitle": "\u5F85\u88C1\u51B3\u8FB9\u7F18\u9700\u6C42 E_edge",
  "evolve.ledger.edgeCost": "\u67B6\u6784\u4EE3\u4EF7\uFF1A",
  "evolve.ledger.jumpTo": "\u5B9A\u4F4D\u8282\u70B9",
  "evolve.verdict.keep": "\u4FDD\u7559",
  "evolve.verdict.cut": "\u780D\u6389",
  "evolve.verdict.discuss": "\u804A\u804A",
  "evolve.sendFeedback": "\u5C06\u88C1\u51B3\u4E0E\u6279\u6CE8\u53D1\u56DE\u4F1A\u8BDD \u2192",
  "evolve.summaryEliminated": "\u6D88\u9664 A_arch",
  "evolve.summaryLocalized": "\u9694\u79BB E_core",
  "evolve.summaryEdges": "\u8FB9\u7F18\u88C1\u51B3",
  "chat.button": "\u5BF9\u8BDD",
  "chat.buttonTooltip": "\u5728\u67B6\u6784\u56FE\u53F3\u4FA7\u6253\u5F00/\u6536\u8D77\u4E3B Agent \u4F34\u968F\u5BF9\u8BDD\u680F\uFF08\u652F\u6301\u8BED\u97F3\u4E0E\u8282\u70B9\u4E0A\u4E0B\u6587\uFF09",
  "chat.title": "\u4E3B Agent \u5BF9\u8BDD",
  "chat.statusRunning": "\u6267\u884C\u4E2D\u2026",
  "chat.statusIdle": "\u5C31\u7EEA",
  "chat.close": "\u6536\u8D77\u5BF9\u8BDD\u680F",
  "chat.resizeTooltip": "\u62D6\u62FD\u8C03\u6574\u5BF9\u8BDD\u680F\u5BBD\u5EA6",
  "chat.emptyTitle": "\u8FB9\u770B\u56FE\uFF0C\u8FB9\u548C\u4E3B Agent \u5BF9\u8BDD",
  "chat.emptyHint": "\u70B9\u9009\u56FE\u4E0A\u4EFB\u610F\u8282\u70B9\uFF0C\u76F4\u63A5\u8F93\u5165\u6216\u70B9\u51FB\u8BED\u97F3\u5373\u53EF\u8BA8\u8BBA\uFF0CAI \u6539\u5B8C .arch/ \u540E\u753B\u5E03\u5B9E\u65F6\u5237\u65B0\u3002",
  "chat.reasoning": "\u601D\u8003\u8FC7\u7A0B",
  "chat.interrupted": "\u5DF2\u4E2D\u65AD",
  "chat.turnError": "\u672C\u8F6E\u6267\u884C\u51FA\u9519",
  "chat.jumpBottom": "\u56DE\u5230\u5E95\u90E8",
  "chat.contextTooltip": "\u70B9\u51FB\u5F00\u5173\uFF1A\u53D1\u9001\u65F6\u9644\u5E26\u663E\u5F0F\u9009\u62E9\u4E0A\u4E0B\u6587\uFF08\u4E0D\u81EA\u52A8\u9644\u5E26\u5F53\u524D\u56FE\uFF09",
  "chat.contextOn": "\u9644\u5E26\u9009\u62E9\u4E0A\u4E0B\u6587",
  "chat.contextOff": "\u4E0D\u9644\u5E26\u4E0A\u4E0B\u6587",
  "chat.whole": "\u6574\u56FE",
  "chat.clearSelection": "\u6E05\u7A7A\u9009\u62E9",
  "selection.limit": "\u9009\u62E9\u4E0A\u4E0B\u6587\u6700\u591A 12 \u9879\uFF0C\u8BF7\u5148\u79FB\u9664\u5DF2\u6709\u9879\u3002",
  "selection.shelf": "\u5DF2\u9009\u4E0A\u4E0B\u6587",
  "selection.nodes": "\u5DF2\u9009\u8282\u70B9",
  "selection.whole": "\u5DF2\u9009\u6574\u56FE",
  "selection.openLink": "\u6253\u5F00\u94FE\u63A5",
  "selection.discuss": "\u8BA8\u8BBA",
  "selection.remove": "\u79FB\u9664",
  "selection.addWhole": "\u6574\u56FE\u52A0\u5165",
  "selection.removeWhole": "\u79FB\u9664\u6574\u56FE",
  "chat.placeholder": "\u8BA8\u8BBA\u5F53\u524D\u67B6\u6784\u56FE\uFF08Enter \u53D1\u9001\uFF0CShift+Enter \u6362\u884C\uFF09\u2026",
  "chat.send": "\u53D1\u9001",
  "chat.sending": "\u53D1\u9001\u4E2D",
  "chat.sendingShort": "\u53D1\u9001\u4E2D",
  "chat.sendingTooltip": "\u6D88\u606F\u6B63\u5728\u53D1\u9001\uFF0C\u8BF7\u7A0D\u5019",
  "chat.sendFailed": "\u53D1\u9001\u5230\u4E3B\u4F1A\u8BDD\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u4F1A\u8BDD\u5DF2\u8FDE\u63A5\u3002",
  "chat.stop": "\u505C\u6B62",
  "chat.stopTooltip": "\u4E2D\u65AD\u4E3B Agent \u5F53\u524D\u6267\u884C\u8F6E\u6B21",
  "chat.stopGeneration": "\u505C\u6B62\u751F\u6210",
  "chat.stopGenerationShort": "\u505C\u6B62\u751F\u6210",
  "chat.stopGenerationTooltip": "\u505C\u6B62\u5F53\u524D\u751F\u6210\uFF0C\u4E0D\u4F1A\u53D6\u6D88\u6B63\u5728\u53D1\u9001\u7684\u6D88\u606F",
  "chat.voice.start": "\u8BED\u97F3",
  "chat.voice.stop": "\u505C\u6B62",
  "chat.voice.cancel": "\u53D6\u6D88",
  "chat.voice.recording": "\u5F55\u97F3\u4E2D",
  "chat.voice.transcribing": "\u6B63\u5728\u8F6C\u5199\u8BED\u97F3\u2026",
  "chat.voice.transcribingShort": "\u8F6C\u5199\u4E2D",
  "chat.voice.stopRecording": "\u505C\u6B62\u5F55\u97F3",
  "chat.voice.stopRecordingShort": "\u505C\u6B62\u5F55\u97F3",
  "chat.voice.stopRecordingTooltip": "\u505C\u6B62\u5F55\u97F3\u5E76\u5F00\u59CB\u8F6C\u5199\uFF08\u4E0D\u505C\u6B62\u5F53\u524D\u751F\u6210\uFF09",
  "chat.voice.startTooltip": "\u70B9\u51FB\u5F00\u59CB\u8BED\u97F3\u8F93\u5165\uFF08\u518D\u6B21\u70B9\u51FB\u505C\u6B62\u5E76\u8F6C\u5199\uFF0CEsc \u53D6\u6D88\uFF09",
  "chat.voice.stopTooltip": "\u70B9\u51FB\u505C\u6B62\u5F55\u97F3\u5E76\u5F00\u59CB\u8BED\u97F3\u8F6C\u5199",
  "chat.voice.settingsTitle": "\u8BED\u97F3\u8BC6\u522B\u8BBE\u7F6E",
  "chat.voice.settingsShort": "\u8BBE\u7F6E",
  "chat.voice.engineLabel": "\u8BC6\u522B\u5F15\u64CE",
  "chat.voice.modeAuto": "\u81EA\u52A8\uFF08DSH \u5B98\u65B9 \u2192 \u81EA\u5B9A\u4E49 ASR \u2192 \u6D4F\u89C8\u5668\uFF09",
  "chat.voice.modeHost": "DSH \u5B98\u65B9\u8BED\u97F3\uFF08DeepSeek / SenseVoice\uFF09",
  "chat.voice.modeCustom": "\u81EA\u5B9A\u4E49 / \u672C\u5730 Whisper ASR",
  "chat.voice.modeBrowser": "\u6D4F\u89C8\u5668\u539F\u751F\u8BED\u97F3\uFF08Web Speech\uFF09",
  "chat.voice.notInstalled": "\u672A\u542F\u7528",
  "chat.voice.engineHost": "DSH \u8BED\u97F3",
  "chat.voice.engineCustom": "\u81EA\u5B9A\u4E49 ASR",
  "chat.voice.engineBrowser": "\u6D4F\u89C8\u5668\u8BED\u97F3",
  "chat.voice.engineUnconfigured": "\u672A\u914D\u7F6E",
  "chat.voice.unavailableShort": "\u672A\u914D\u7F6E",
  "chat.voice.permissionUnavailableShort": "\u65E0\u6743\u9650",
  "chat.voice.unavailableHint": "\u8BED\u97F3\u5C1A\u672A\u914D\u7F6E\u6216\u7F3A\u5C11\u6743\u9650\uFF1A\u8BF7\u6253\u5F00\u8BED\u97F3\u8BBE\u7F6E\u914D\u7F6E\u8BC6\u522B\u5F15\u64CE\u540E\u518D\u8BD5\u3002",
  "chat.voice.permissionHint": "\u9EA6\u514B\u98CE\u6743\u9650\u88AB\u62D2\u7EDD\uFF1A\u8BF7\u5728\u6D4F\u89C8\u5668\u5730\u5740\u680F\u5141\u8BB8\u9EA6\u514B\u98CE\u8BBF\u95EE\u540E\u91CD\u8BD5\u3002",
  "chat.voice.currentEngine": "\u5F53\u524D\u5F15\u64CE",
  "chat.voice.languageLabel": "\u8BED\u8A00",
  "chat.voice.langAuto": "\u81EA\u52A8\u68C0\u6D4B",
  "chat.voice.endpointLabel": "\u81EA\u5B9A\u4E49 ASR \u5730\u5740\uFF08OpenAI Whisper \u517C\u5BB9\uFF09",
  "chat.voice.endpointConfiguredByHost": "\u5DF2\u7531\u672C\u673A\u5BBF\u4E3B\u81EA\u52A8\u63A5\u5165\u9ED8\u8BA4\u672C\u5730 ASR\uFF08\u7559\u7A7A\u5373\u7528\uFF09",
  "chat.voice.modelLabel": "\u6A21\u578B\u540D",
  "chat.voice.apiKeyLabel": "API Key",
  "chat.voice.optional": "\u672C\u5730\u670D\u52A1\u53EF\u7559\u7A7A",
  "chat.voice.autoSend": "\u8F6C\u5199\u5B8C\u6210\u540E\u81EA\u52A8\u53D1\u9001\u7ED9\u4E3B Agent",
  "chat.voice.autoFallbackBusy": "\u5F53\u524D\u6B63\u5728\u751F\u6210\u6216\u53D1\u9001\uFF0C\u8F6C\u5199\u5185\u5BB9\u5DF2\u5199\u5165\u8349\u7A3F\uFF0C\u8BF7\u7A0D\u540E\u624B\u52A8\u53D1\u9001\u3002",
  "chat.image.add": "\u6DFB\u52A0\u56FE\u7247",
  "chat.image.tray": "\u5F85\u53D1\u9001\u56FE\u7247",
  "chat.image.count": "\u56FE\u7247",
  "chat.image.remove": "\u79FB\u9664\u56FE\u7247",
  "chat.image.hostUnavailable": "\u5F53\u524D\u5BBF\u4E3B\u4E0D\u652F\u6301\u5728\u770B\u677F\u53D1\u9001\u56FE\u7247\uFF0C\u8BF7\u5230\u4E3B\u804A\u5929\u8F93\u5165\u533A\u53D1\u9001\u3002",
  "chat.image.notAvailable": "\u5F53\u524D\u4F1A\u8BDD\u6682\u4E0D\u53EF\u6DFB\u52A0\u56FE\u7247\u3002",
  "chat.image.displayUnavailable": "\u56FE\u7247\u5185\u5BB9\u80FD\u529B\u4E0D\u53EF\u7528",
  "chat.image.fallbackName": "\u56FE\u7247",
  "chat.image.loadFailed": "\u56FE\u7247\u52A0\u8F7D\u5931\u8D25",
  "chat.image.uploading": "\u4E0A\u4F20\u4E2D\u2026",
  "chat.image.uploadReady": "\u4E0A\u4F20\u5B8C\u6210",
  "chat.image.uploadFailed": "\u4E0A\u4F20\u5931\u8D25",
  "image.nonImage": "\u53EA\u80FD\u53D1\u9001\u56FE\u7247\u6587\u4EF6",
  "image.directory": "\u4E0D\u80FD\u53D1\u9001\u6587\u4EF6\u5939",
  "image.tooMany": "\u56FE\u7247\u6570\u91CF\u8D85\u51FA\u9650\u5236",
  "image.fileTooLarge": "\u5355\u5F20\u56FE\u7247\u8FC7\u5927",
  "image.totalTooLarge": "\u56FE\u7247\u603B\u5927\u5C0F\u8FC7\u5927",
  "image.empty": "\u8BF7\u9009\u62E9\u56FE\u7247",
  "chat.pending.approval": "\u7B49\u5F85\u5BA1\u6279",
  "chat.pending.question": "\u7B49\u5F85\u56DE\u7B54",
  "chat.pending.unknown": "\u5F85\u5904\u7406\u4EA4\u4E92",
  "chat.pending.unknownDetail": "\u5F53\u524D\u5F85\u5904\u7406\u4EA4\u4E92\u6CA1\u6709\u53EF\u5C55\u793A\u7684\u8BE6\u7EC6\u4FE1\u606F\uFF0C\u8BF7\u6253\u5F00\u4E3B\u804A\u5929\u67E5\u770B\u3002",
  "chat.pending.approvalAction": "\u52A8\u4F5C",
  "chat.pending.approvalReason": "\u8BF4\u660E",
  "chat.pending.submitting": "\u63D0\u4EA4\u4E2D\u2026",
  "chat.pending.submitFailed": "\u63D0\u4EA4\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u6216\u6253\u5F00\u4E3B\u804A\u5929\u3002",
  "chat.pending.retry": "\u91CD\u8BD5",
  "chat.pending.approve": "\u6279\u51C6",
  "chat.pending.reject": "\u62D2\u7EDD",
  "chat.pending.submitAnswer": "\u63D0\u4EA4\u56DE\u7B54",
  "chat.pending.selectOptions": "\u8BF7\u9009\u62E9\u81F3\u5C11\u4E00\u4E2A\u9009\u9879\u3002",
  "chat.pending.expand": "\u5C55\u5F00",
  "chat.pending.collapse": "\u6298\u53E0",
  "chat.pending.reveal": "\u6253\u5F00\u4E3B\u804A\u5929\u5E76\u805A\u7126",
  "chat.pending.revealFailed": "\u65E0\u6CD5\u5B9A\u4F4D\u4E3B\u804A\u5929\u8F93\u5165\u533A\uFF0C\u8BF7\u624B\u52A8\u6253\u5F00\u4E3B\u804A\u5929\u3002",
  "chat.feedback": "\u53CD\u9988\u672C\u6B21\u4F1A\u8BDD",
  "chat.feedbackFailed": "\u6253\u5F00\u4F1A\u8BDD\u53CD\u9988\u5931\u8D25\uFF0C\u4F1A\u8BDD\u5DF2\u4FDD\u7559\u3002"
};
var en = {
  "tab.label": "Architecture",
  "guide.title": "Architecture (.arch)",
  "guide.description": "Browse and zoom workspace .arch/ Mermaid architecture diagrams with live filesystem sync",
  "header.button": "Arch",
  "header.tooltip": "Open workspace .arch/ architecture diagrams in the right sidebar",
  "tree.title": ".arch Tree",
  "tree.toggle": "Toggle tree",
  "tree.filterAll": "All",
  "tree.filterChanged": "Changed",
  "tree.filterProposalChanged": "Proposal diff",
  "tree.noChanged": "No architecture diagram changes relative to HEAD.",
  "evolve.badgeModified": "EV",
  "evolve.badgeModifiedTip": "Modified by this evolution proposal (switch to Current M to compare)",
  "evolve.badgeAdded": "NEW",
  "evolve.badgeAddedTip": "Added by this evolution proposal",
  "tree.implBadge": "IMPL",
  "tree.implTooltip": "Implementation layer (constraint diagrams: state / sequence / contracts)",
  "tree.empty.title": "No architecture diagrams yet",
  "tree.empty.body": "No .arch/*.mmd diagrams were found in this workspace. Ask the agent to model the architecture using the arch-modeling skill; changes appear here automatically.",
  "viewer.noWorkspace": "This session has no workspace directory yet.",
  "viewer.selectHint": "Select a .mmd diagram from the directory tree.",
  "viewer.loading": "Loading diagram\u2026",
  "viewer.mode.visual": "Diagram",
  "viewer.mode.source": "Source",
  "viewer.mode.diff": "Diff",
  "viewer.zoom.in": "Zoom in",
  "viewer.zoom.out": "Zoom out",
  "viewer.zoom.reset": "Reset 100%",
  "viewer.zoom.fit": "Fit",
  "viewer.refresh": "Refresh",
  "viewer.nav.back": "Back",
  "viewer.nav.forward": "Forward",
  "viewer.nav.jumpTo": "Jump to: ",
  "viewer.nav.missing": "Target diagram not found: ",
  "viewer.live.on": "Live sync",
  "viewer.live.off": "Manual refresh",
  "viewer.error.syntaxTitle": "Mermaid syntax error (showing raw source)",
  "viewer.error.readTitle": "Failed to load diagram",
  "viewer.copySource": "Copy",
  "viewer.copied": "Copied",
  "diff.toggle": "Changes",
  "diff.toggleTooltip": "Highlight nodes added (+) or modified (~) relative to Git HEAD",
  "diff.fileAdded": "New diagram",
  "diff.fileModified": "Modified",
  "diff.nodeAdded": "Added node",
  "diff.nodeModified": "Modified node",
  "diff.removedNodes": "Removed nodes: ",
  "diff.empty": "No Mermaid body changes vs HEAD (annotation comments are excluded).",
  "review.annotate": "Annotate",
  "review.annotateTooltip": "Toggle annotate mode: click nodes (multi-select to frame) or whole diagram to leave collaboration notes",
  "review.panel": "Threads",
  "review.panelTitle": "Diagram Threads",
  "review.openCount": "open",
  "review.resolvedCount": "resolved",
  "review.filterOpen": "Open",
  "review.filterAll": "All",
  "review.clearResolved": "Clear resolved",
  "review.empty": 'No annotations on this diagram. Click "Annotate" to mark nodes, or AI %% @review threads will highlight here automatically.',
  "review.composerHint": "Click nodes on the diagram (multi-select draws a frame), or mark the whole diagram",
  "review.wholeDiagram": "Whole diagram",
  "review.placeholder": "Write design intent, decision, or review note (Enter to save)\u2026",
  "review.replyPlaceholder": "Reply to this thread (Enter to send)\u2026",
  "review.reply": "Reply",
  "review.repliesCount": "replies",
  "review.save": "Save",
  "review.cancel": "Done",
  "review.resolve": "Resolve",
  "review.reopen": "Reopen",
  "review.delete": "Delete",
  "review.kind.proposal": "Design Note",
  "review.kind.impl": "Pending Impl",
  "review.kind.question": "Decision",
  "review.kind.design": "Design Issue",
  "review.kind.commonality": "Commonality",
  "review.kind.accidental": "Accidental",
  "review.kind.drift": "Drift / Blocker",
  "review.author.human": "Human",
  "review.author.ai": "AI",
  "review.saveError": "Failed to save annotation: ",
  "review.diagramBanner": "Diagram note",
  "review.sendToChat": "Send to chat",
  "review.sendToChatTooltip": "Send your annotations and replies on this diagram back to the active session",
  "evolve.button": "Evolve",
  "evolve.buttonTooltip": "Run first-principles architecture evolution and compare candidate target models right on the board",
  "evolve.drawerTitle": "Start Architecture Evolution",
  "evolve.scopeLabel": "Scope",
  "evolve.leverLabel": "Lever",
  "evolve.lever.localize": "Localize boundaries",
  "evolve.lever.questionEdge": "Question edge rules",
  "evolve.lever.paradigm": "Allow model shift",
  "evolve.intuitionPlaceholder": "Optional intuition (leave blank for a full clean-sheet audit, e.g. state sync feels convoluted)\u2026",
  "evolve.humanHintsCount": "Auto-attached open notes on current diagram: ",
  "evolve.launch": "Run Evolution \u2192",
  "evolve.close": "Close",
  "evolve.sentNotice": "Sent to the active session. Proposals will light up on the board as soon as the agent writes them.",
  "evolve.copiedNotice": "Direct session dispatch unavailable \u2014 evolution prompt copied to clipboard.",
  "evolve.lens.current": "Current M",
  "evolve.approve": "Approve Evolution",
  "evolve.approveConfirm": "Lock target M* (preserve .arch/ & notes, evolve step-by-step)?",
  "evolve.approveConfirmYes": "Confirm Approve",
  "evolve.approvedBadge": "Evolving",
  "evolve.remainingDiagrams": "diagrams left",
  "evolve.convergedBadge": "Converged",
  "evolve.archive": "Archive Target",
  "evolve.endEvolution": "End Evolution",
  "evolve.endEvolutionConfirm": "Unconverged diffs remain \u2014 remove .arch/.evolve/? (.arch/ stays intact)",
  "evolve.discard": "Discard",
  "evolve.discardConfirm": "Remove evolution drafts?",
  "evolve.discardOne": "Drop this",
  "evolve.discardAll": "Clear all",
  "evolve.approvedNotice": "Evolution target locked (formal .arch/ & all annotations preserved). Handing off incremental convergence to chat\u2026",
  "evolve.archivedNotice": "Evolution target archived and .arch/.evolve/ cleaned.",
  "evolve.discardedNotice": "Evolution drafts discarded. Formal .arch/ is untouched.",
  "evolve.actionError": "Action failed: ",
  "evolve.deletedBadge": "Removed",
  "evolve.deletedBanner": "This redundant diagram is slated for removal once its underlying code is removed during evolution.",
  "evolve.unchangedBanner": "Unchanged in this proposal (falling back to Current M).",
  "evolve.jumpToChanged": "View changed diagram",
  "evolve.autoJumpedNotice": "Unchanged in proposal \u2014 switched to changed diagram: ",
  "evolve.noChangesNotice": "This candidate has no diagram changes; showing the complete tree.",
  "evolve.candidateInvalidNotice": "The candidate is invalid; switched back to formal and recalibrated the view.",
  "evolve.candidateClearedNotice": "The candidate was cleared; switched back to formal and recalibrated the view.",
  "evolve.strategy.localize": "Localize",
  "evolve.strategy.modelShift": "Model Shift",
  "evolve.strategy.refineAndShift": "Refine + Shift",
  "evolve.ledger.eliminated": "Eliminated A_arch",
  "evolve.ledger.localized": "Localized E_core",
  "evolve.ledger.newAbstractions": "New Abstraction Tax",
  "evolve.ledger.zeroTax": "Zero new abstractions",
  "evolve.ledger.edgeTitle": "Edge Constraints (E_edge)",
  "evolve.ledger.edgeCost": "Cost: ",
  "evolve.ledger.jumpTo": "Locate",
  "evolve.verdict.keep": "Keep",
  "evolve.verdict.cut": "Cut",
  "evolve.verdict.discuss": "Discuss",
  "evolve.sendFeedback": "Send Verdicts & Notes to Chat \u2192",
  "evolve.summaryEliminated": "A_arch cut",
  "evolve.summaryLocalized": "E_core boxed",
  "evolve.summaryEdges": "E_edge",
  "chat.button": "Chat",
  "chat.buttonTooltip": "Toggle companion main-agent chat dock beside the diagram (with voice & node focus)",
  "chat.title": "Main Agent Chat",
  "chat.statusRunning": "Running\u2026",
  "chat.statusIdle": "Ready",
  "chat.close": "Close chat dock",
  "chat.resizeTooltip": "Drag to resize chat dock",
  "chat.emptyTitle": "Talk to the main agent while reading diagrams",
  "chat.emptyHint": "Click any node on the canvas, type or use voice to discuss; diagram edits refresh live via SSE.",
  "chat.reasoning": "Reasoning",
  "chat.interrupted": "Interrupted",
  "chat.turnError": "Turn failed",
  "chat.jumpBottom": "Latest",
  "chat.contextTooltip": "Toggle attaching explicit selection context on send (never auto-attaches the current diagram)",
  "chat.contextOn": "Selection context on",
  "chat.contextOff": "No context attached",
  "chat.whole": "Whole diagram",
  "chat.clearSelection": "Clear selection",
  "selection.limit": "Selection context supports up to 12 items; remove an item first.",
  "selection.shelf": "Selected context",
  "selection.nodes": "Selected nodes",
  "selection.whole": "Whole diagram selected",
  "selection.openLink": "Open link",
  "selection.discuss": "Discuss",
  "selection.remove": "Remove",
  "selection.addWhole": "Add whole diagram",
  "selection.removeWhole": "Remove whole diagram",
  "chat.placeholder": "Discuss this diagram with the main agent (Enter to send, Shift+Enter newline)\u2026",
  "chat.send": "Send",
  "chat.sending": "Sending",
  "chat.sendingShort": "Sending",
  "chat.sendingTooltip": "Message is sending; please wait",
  "chat.sendFailed": "Failed to deliver message to the active session.",
  "chat.stop": "Stop",
  "chat.stopTooltip": "Stop the active agent turn",
  "chat.stopGeneration": "Stop generation",
  "chat.stopGenerationShort": "Stop",
  "chat.stopGenerationTooltip": "Stop the current generation without cancelling the in-flight send",
  "chat.voice.start": "Voice",
  "chat.voice.stop": "Stop",
  "chat.voice.cancel": "Cancel",
  "chat.voice.recording": "Recording",
  "chat.voice.transcribing": "Transcribing audio\u2026",
  "chat.voice.transcribingShort": "Transcribing",
  "chat.voice.stopRecording": "Stop recording",
  "chat.voice.stopRecordingShort": "Stop recording",
  "chat.voice.stopRecordingTooltip": "Stop recording and transcribe (does not stop generation)",
  "chat.voice.startTooltip": "Click to start voice input (click again to transcribe, Esc to cancel)",
  "chat.voice.stopTooltip": "Stop recording and transcribe",
  "chat.voice.settingsTitle": "Voice Recognition Settings",
  "chat.voice.settingsShort": "Settings",
  "chat.voice.engineLabel": "Engine",
  "chat.voice.modeAuto": "Auto (DSH Speech \u2192 Custom ASR \u2192 Browser)",
  "chat.voice.modeHost": "DSH Native Speech (DeepSeek / SenseVoice)",
  "chat.voice.modeCustom": "Custom / Local Whisper ASR",
  "chat.voice.modeBrowser": "Browser Speech API",
  "chat.voice.notInstalled": "unavailable",
  "chat.voice.engineHost": "DSH Speech",
  "chat.voice.engineCustom": "Custom ASR",
  "chat.voice.engineBrowser": "Web Speech",
  "chat.voice.engineUnconfigured": "Setup",
  "chat.voice.unavailableShort": "Setup",
  "chat.voice.permissionUnavailableShort": "No permission",
  "chat.voice.unavailableHint": "Voice is unconfigured or lacks permission: open Voice Settings to configure an engine.",
  "chat.voice.permissionHint": "Microphone permission was denied: allow microphone access in the browser and try again.",
  "chat.voice.currentEngine": "Current engine",
  "chat.voice.languageLabel": "Language",
  "chat.voice.langAuto": "Auto-detect",
  "chat.voice.endpointLabel": "Custom ASR Endpoint (OpenAI Whisper compatible)",
  "chat.voice.endpointConfiguredByHost": "Pre-configured local ASR on host (leave blank to use default)",
  "chat.voice.modelLabel": "Model",
  "chat.voice.apiKeyLabel": "API Key",
  "chat.voice.optional": "Optional for local servers",
  "chat.voice.autoSend": "Auto-send transcript to main agent",
  "chat.voice.autoFallbackBusy": "Generation or sending is in progress; transcript was saved to the draft for manual send.",
  "chat.image.add": "Add image",
  "chat.image.tray": "Pending images",
  "chat.image.count": "Images",
  "chat.image.remove": "Remove image",
  "chat.image.hostUnavailable": "Image sending is unavailable in this host; send from the main composer.",
  "chat.image.notAvailable": "Image input is unavailable in this session.",
  "chat.image.displayUnavailable": "Image content is unavailable",
  "chat.image.fallbackName": "Image",
  "chat.image.loadFailed": "Image failed to load",
  "chat.image.uploading": "Uploading\u2026",
  "chat.image.uploadReady": "Upload ready",
  "chat.image.uploadFailed": "Upload failed",
  "image.nonImage": "Only image files can be sent",
  "image.directory": "Folders cannot be sent",
  "image.tooMany": "Too many images",
  "image.fileTooLarge": "Image is too large",
  "image.totalTooLarge": "Total image size is too large",
  "image.empty": "Choose an image",
  "chat.pending.approval": "Approval pending",
  "chat.pending.question": "Question pending",
  "chat.pending.unknown": "Pending interaction",
  "chat.pending.unknownDetail": "No details are available for this pending interaction; open the main chat to inspect it.",
  "chat.pending.approvalAction": "Action",
  "chat.pending.approvalReason": "Details",
  "chat.pending.submitting": "Submitting\u2026",
  "chat.pending.submitFailed": "Submission failed. Retry or open the main chat.",
  "chat.pending.retry": "Retry",
  "chat.pending.approve": "Approve",
  "chat.pending.reject": "Reject",
  "chat.pending.submitAnswer": "Submit answer",
  "chat.pending.selectOptions": "Select at least one option.",
  "chat.pending.expand": "Expand",
  "chat.pending.collapse": "Collapse",
  "chat.pending.reveal": "Open main chat and focus",
  "chat.pending.revealFailed": "Could not locate the main composer; open main chat manually.",
  "chat.feedback": "Feedback this session",
  "chat.feedbackFailed": "Could not open session feedback; session kept."
};

// lib/types/ui/index.js
var ARCH_MODEL_KIND = "arch-model";
var ARCH_MODEL_TAB_ID = "dsh-harness-arch-model-bundle";
var NS = "archModel";
var name = "arch-model-ui";
var inject = ["slots", "locale", "sidebarRightTabs", "sidebarRight", "connection"];
function apply(ctx) {
  const t = ctx.locale.bind(NS);
  const rpc = ctx.get("connection").rpc;
  const wire = new BoardClient(rpc);
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), "arch-model-ui: locales");
  ctx.effect(() => ctx.sidebarRightTabs.register({
    id: ARCH_MODEL_TAB_ID,
    kind: ARCH_MODEL_KIND,
    priority: "builtin",
    title: () => t("tab.label"),
    guide: [{
      id: "arch-model",
      order: 25,
      title: () => t("guide.title"),
      description: () => t("guide.description"),
      icon: GuideArtworkArch
    }]
  }), "arch-model-ui: tab definition");
  const sendToSession = async (sessionId, prompt, submit = true) => {
    const sessions = ctx.get("sessions");
    const conversation = ctx.get("conversation");
    if (sessions !== void 0 && conversation !== void 0) {
      const actx = sessions.scope(sessionId);
      if (actx !== void 0) {
        try {
          const input = conversation.input.for(actx);
          input.setDraft(prompt);
          if (submit) {
            input.submit("queue", "click");
          } else {
            input.focus();
          }
          return true;
        } catch {
          try {
            if (submit) {
              await actx.conversation.send(prompt);
              return true;
            }
          } catch {
          }
        }
      }
    }
    return false;
  };
  const sendDirectToSession = async (sessionId, prompt) => {
    const sessions = ctx.get("sessions");
    if (sessions !== void 0) {
      const actx = sessions.scope(sessionId);
      if (actx !== void 0) {
        try {
          await actx.conversation.send(prompt);
          return true;
        } catch {
        }
      }
    }
    return await sendToSession(sessionId, prompt, true);
  };
  const stopSession = async (sessionId) => {
    const sessions = ctx.get("sessions");
    if (sessions !== void 0) {
      const binding = sessions.binding(sessionId);
      if (binding !== void 0) {
        try {
          const res = await binding.session.cancel();
          return res.ok;
        } catch {
          return false;
        }
      }
    }
    return false;
  };
  const waitForComposerSeat = async () => {
    if (typeof document === "undefined")
      return null;
    const nextFrame = () => new Promise((resolve) => {
      if (typeof requestAnimationFrame === "function")
        requestAnimationFrame(() => {
          resolve();
        });
      else
        setTimeout(resolve, 0);
    });
    await nextFrame();
    await nextFrame();
    for (let attempt = 0; attempt < 20; attempt += 1) {
      const seat = document.querySelector("[data-composer-seat]");
      if (seat !== null)
        return seat;
      await nextFrame();
    }
    return null;
  };
  const getBinding = (sessionId) => {
    const sessions = ctx.get("sessions");
    return sessions?.binding?.(sessionId);
  };
  const readPendingInteraction = (sessionId, key) => {
    const uiSession = ctx.get("uiSession");
    const pending = uiSession?.pendingInteractions?.getSnapshot().get(sessionId);
    return pending !== void 0 && pending.key === key ? pending : void 0;
  };
  const chatHost = {
    getBinding,
    probeConversation: () => probeConversationController(ctx.get("conversation")),
    get pendingInteractions() {
      const uiSession = ctx.get("uiSession");
      return uiSession?.pendingInteractions;
    },
    submitQuestionAnswer: async (sessionId, key, answers) => {
      const pending = readPendingInteraction(sessionId, key);
      if (pending === void 0 || !Array.isArray(pending.questions) || typeof pending.answer !== "function") {
        throw new Error("pending question unavailable");
      }
      await pending.answer({
        answers: answers.map((answer) => ({
          id: answer.id,
          selected: [...answer.selected],
          ...answer.custom === void 0 ? {} : { custom: answer.custom }
        }))
      });
    },
    submitApprovalDecision: async (sessionId, key, decision) => {
      const pending = readPendingInteraction(sessionId, key);
      if (pending === void 0 || pending.kind !== "approval" || typeof pending.answer !== "function") {
        throw new Error("pending approval unavailable");
      }
      await pending.answer(decision);
    },
    revealMainChat: async (sessionId) => {
      const binding = getBinding(sessionId);
      if (binding === void 0)
        return { ok: false, error: "binding unavailable" };
      const uiWorkspace = ctx.get("uiWorkspace");
      const conversation = ctx.get("conversation");
      return revealMainChat({
        sessionId,
        getBinding: (id) => getBinding(id),
        openSession: typeof uiWorkspace?.openSession === "function" ? (id) => {
          uiWorkspace.openSession?.(id);
        } : void 0,
        tabsIn: (id) => ctx.sidebarRight.tabsIn(id),
        hide: (tabId) => {
          ctx.sidebarRight.hide(tabId);
        },
        isExpanded: () => ctx.sidebarRight.isExpanded(),
        toggleExpanded: () => {
          ctx.sidebarRight.toggleExpanded();
        },
        isFullscreen: () => ctx.sidebarRight.isFullscreen(),
        exitFullscreen: () => {
          ctx.sidebarRight.exitFullscreen();
        },
        archModelKind: ARCH_MODEL_KIND,
        findComposerSeat: () => typeof document === "undefined" ? null : document.querySelector("[data-composer-seat]"),
        waitForLayout: waitForComposerSeat,
        focusInput: (sessionCtx) => {
          conversation?.input?.for(sessionCtx).focus();
        },
        activeElement: () => typeof document === "undefined" ? null : document.activeElement
      });
    },
    feedbackAvailable: () => {
      const feedbackUi = ctx.get("feedbackUi");
      return typeof feedbackUi?.openSession === "function";
    },
    openFeedback: async (sessionId) => {
      const feedbackUi = ctx.get("feedbackUi");
      if (typeof feedbackUi?.openSession !== "function")
        return false;
      try {
        const result = await Promise.resolve(feedbackUi.openSession(sessionId));
        return result !== false;
      } catch {
        return false;
      }
    }
  };
  const webViewFace = {
    wire,
    sendToSession,
    sendDirectToSession,
    stopSession,
    chatHost
  };
  ctx.effect(() => ctx.slots.inject("sidebar.right.pane.tab", () => ctx.slots.register({
    name: "sidebar.right.pane.tab",
    key: ARCH_MODEL_TAB_ID,
    locale: NS,
    inject: () => webViewFace
  }, ArchWebView)), "arch-model-ui: tab body");
  const headerFace = {
    openArchTab: (sessionId) => {
      if (!ctx.sidebarRight.isExpanded()) {
        ctx.sidebarRight.toggleExpanded();
      }
      ctx.sidebarRight.openTabIn(sessionId, ARCH_MODEL_KIND);
    }
  };
  ctx.effect(() => ctx.slots.inject("conversation.session.header.utilities", () => ctx.slots.register({
    name: "conversation.session.header.utilities",
    id: "arch-model",
    order: 15,
    locale: NS,
    inject: () => headerFace
  }, ArchHeaderAction)), "arch-model-ui: header action");
}
return module.exports},meta:()=>({stylesheets:{'src/ui/ArchWebView.module.css':{text:context=>`/* lib/types/ui/ArchWebView.module.css */
.ArchWebView_root,
.ArchWebView_chatDock,
.ArchWebView_threadPopover {
  --bg-primary: var(--dsw-alias-bg-base);
  --bg-secondary: var(--dsw-alias-bg-layer-2);
  --text-primary: var(--dsw-alias-label-primary);
  --text-secondary: var(--dsw-alias-label-secondary);
  --border-color: var(--dsw-alias-border-l2);
  --dsh-surface-base: var(--dsw-alias-bg-base);
  --dsh-surface-elevated: var(--dsw-alias-bg-layer-2);
  --dsw-border-color: var(--dsw-alias-border-l2);
  --dsw-text-secondary: var(--dsw-alias-label-secondary);
  --dsw-surface-elevated: var(--dsw-alias-bg-layer-1);
  --dsw-surface-default: transparent;
  --dsw-accent-color: var(--dsw-alias-state-business-primary);
  --arch-error-text: color-mix(in srgb, var(--dsw-alias-state-error-primary) 85%, var(--dsw-alias-label-primary));
  --arch-error-bg: var(--dsw-alias-interactive-bg-hover-danger);
  --arch-error-border: color-mix(in srgb, var(--dsw-alias-state-error-primary) 35%, transparent);
  --arch-warn-text: color-mix(in srgb, var(--dsw-alias-state-warn-label) 72%, var(--dsw-alias-label-primary));
  --arch-warn-bg: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 12%, transparent);
  --arch-warn-border: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 35%, transparent);
}
.ArchWebView_root {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  min-height: 0;
  min-width: 0;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
}
.ArchWebView_toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 10px;
  border-bottom: 1px solid var(--border-color, rgba(128, 128, 128, 0.2));
  flex-shrink: 0;
  flex-wrap: wrap;
}
.ArchWebView_toolbarGroup {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}
.ArchWebView_pathBreadcrumb {
  font-family:
    ui-monospace,
    SFMono-Regular,
    Menlo,
    Monaco,
    Consolas,
    monospace;
  font-size: 12px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 260px;
  opacity: 0.9;
}
.ArchWebView_liveDot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  flex-shrink: 0;
  background: #9ca3af;
}
.ArchWebView_liveDotOn {
  background: #22c55e;
}
.ArchWebView_btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  height: 26px;
  padding: 0 8px;
  border-radius: 6px;
  border: 1px solid var(--border-color, rgba(128, 128, 128, 0.25));
  background: transparent;
  color: inherit;
  font-size: 12px;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.12s ease, border-color 0.12s ease;
}
.ArchWebView_btn:hover:not(:disabled) {
  background: rgba(128, 128, 128, 0.12);
}
.ArchWebView_btn:disabled {
  opacity: 0.45;
  cursor: default;
}
.ArchWebView_btnActive {
  background: rgba(59, 130, 246, 0.16);
  border-color: rgba(59, 130, 246, 0.45);
}
.ArchWebView_btnDiffActive {
  background: rgba(16, 185, 129, 0.16);
  border-color: rgba(16, 185, 129, 0.5);
  color: #10b981;
  font-weight: 600;
}
.ArchWebView_segmented {
  display: inline-flex;
  border: 1px solid var(--border-color, rgba(128, 128, 128, 0.25));
  border-radius: 6px;
  overflow: hidden;
}
.ArchWebView_segBtn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 24px;
  padding: 0 9px;
  border: none;
  background: transparent;
  color: inherit;
  font-size: 12px;
  cursor: pointer;
}
.ArchWebView_segBtn + .ArchWebView_segBtn {
  border-left: 1px solid var(--border-color, rgba(128, 128, 128, 0.25));
}
.ArchWebView_segBtnActive {
  background: rgba(59, 130, 246, 0.18);
  font-weight: 600;
}
.ArchWebView_diffDot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: #10b981;
}
.ArchWebView_zoomLabel {
  font-variant-numeric: tabular-nums;
  font-size: 12px;
  min-width: 42px;
  text-align: center;
  opacity: 0.85;
}
.ArchWebView_body {
  position: relative;
  display: flex;
  flex: 1;
  min-height: 0;
  min-width: 0;
  overflow: hidden;
}
.ArchWebView_treePane {
  width: 232px;
  min-width: 175px;
  max-width: 40%;
  border-right: 1px solid var(--border-color, rgba(128, 128, 128, 0.2));
  display: flex;
  flex-direction: column;
  min-height: 0;
  flex-shrink: 0;
}
.ArchWebView_treeHeaderRow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 7px 8px 6px 10px;
  border-bottom: 1px solid var(--border-color, rgba(128, 128, 128, 0.12));
  flex-shrink: 0;
}
.ArchWebView_treeHeaderTitle {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  opacity: 0.68;
}
.ArchWebView_treeFilterGroup {
  display: inline-flex;
  border: 1px solid var(--border-color, rgba(128, 128, 128, 0.24));
  border-radius: 5px;
  overflow: hidden;
}
.ArchWebView_treeFilterBtn {
  border: none;
  background: transparent;
  color: inherit;
  font-size: 10.5px;
  padding: 2px 6px;
  cursor: pointer;
  opacity: 0.72;
}
.ArchWebView_treeFilterBtn + .ArchWebView_treeFilterBtn {
  border-left: 1px solid var(--border-color, rgba(128, 128, 128, 0.2));
}
.ArchWebView_treeFilterBtnActive {
  background: rgba(16, 185, 129, 0.18);
  color: #10b981;
  font-weight: 600;
  opacity: 1;
}
.ArchWebView_treeList {
  flex: 1;
  overflow-y: auto;
  padding: 4px 6px 12px;
}
.ArchWebView_treeRow {
  display: flex;
  align-items: center;
  gap: 5px;
  width: 100%;
  padding: 5px 8px;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: inherit;
  text-align: left;
  font-size: 12.5px;
  cursor: pointer;
  line-height: 1.3;
}
.ArchWebView_treeRow:hover {
  background: rgba(128, 128, 128, 0.1);
}
.ArchWebView_treeRowSelected {
  background: rgba(59, 130, 246, 0.16);
  font-weight: 500;
}
.ArchWebView_treeChevron {
  width: 12px;
  text-align: center;
  font-size: 10px;
  opacity: 0.7;
  flex-shrink: 0;
}
.ArchWebView_treeName {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ArchWebView_gitBadgeAdded {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 1px 5px;
  border-radius: 4px;
  background: rgba(16, 185, 129, 0.2);
  color: #10b981;
  font-size: 10px;
  font-weight: 700;
  flex-shrink: 0;
}
.ArchWebView_gitBadgeModified {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 1px 5px;
  border-radius: 4px;
  background: rgba(245, 158, 11, 0.2);
  color: #f59e0b;
  font-size: 10px;
  font-weight: 700;
  flex-shrink: 0;
}
.ArchWebView_gitBadgeDir {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 1px 5px;
  border-radius: 999px;
  background: rgba(245, 158, 11, 0.16);
  color: #f59e0b;
  font-size: 10px;
  font-weight: 700;
  flex-shrink: 0;
}
.ArchWebView_toolbarDiffAdded {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 1px 5px;
  border-radius: 4px;
  background: rgba(16, 185, 129, 0.22);
  color: #10b981;
  font-size: 10.5px;
  font-weight: 700;
  flex-shrink: 0;
}
.ArchWebView_toolbarDiffModified {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 1px 5px;
  border-radius: 4px;
  background: rgba(245, 158, 11, 0.22);
  color: #f59e0b;
  font-size: 10.5px;
  font-weight: 700;
  flex-shrink: 0;
}
.ArchWebView_kindTag {
  font-size: 10px;
  font-weight: 600;
  padding: 1px 5px;
  border-radius: 4px;
  opacity: 0.85;
  flex-shrink: 0;
  background: rgba(128, 128, 128, 0.16);
}
.ArchWebView_kindOverview {
  background: rgba(99, 102, 241, 0.18);
  color: #6366f1;
}
.ArchWebView_kindDomain {
  background: rgba(16, 185, 129, 0.18);
  color: #10b981;
}
.ArchWebView_kindFlow {
  background: rgba(59, 130, 246, 0.18);
  color: #3b82f6;
}
.ArchWebView_kindSequence {
  background: rgba(245, 158, 11, 0.18);
  color: #d97706;
}
.ArchWebView_kindState {
  background: rgba(6, 182, 212, 0.18);
  color: #0891b2;
}
.ArchWebView_kindClass {
  background: rgba(168, 85, 247, 0.18);
  color: #a855f7;
}
.ArchWebView_kindData {
  background: rgba(236, 72, 153, 0.18);
  color: #ec4899;
}
.ArchWebView_dirImplTag {
  font-size: 10px;
  font-weight: 500;
  padding: 1px 5px;
  border-radius: 4px;
  opacity: 0.78;
  flex-shrink: 0;
  background: rgba(100, 116, 139, 0.16);
  color: inherit;
}
.ArchWebView_viewerPane {
  flex: 1;
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.ArchWebView_stageShell {
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.ArchWebView_stage {
  flex: 1;
  min-height: 0;
  overflow: auto;
  position: relative;
  cursor: grab;
  padding: 34px 20px 24px;
}
.ArchWebView_stagePanning {
  cursor: grabbing;
  user-select: none;
}
.ArchWebView_stageWholeSelected {
  box-shadow: inset 0 0 0 2px rgba(16, 185, 129, 0.55);
}
.ArchWebView_selectionBar {
  position: absolute;
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 5;
  display: flex;
  align-items: center;
  gap: 6px;
  max-width: calc(100% - 24px);
  padding: 5px 8px;
  border: 1px solid rgba(16, 185, 129, 0.45);
  border-radius: 8px;
  background: rgba(17, 24, 39, 0.92);
  color: #d1fae5;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.28);
  font-size: 11px;
  white-space: nowrap;
}
.ArchWebView_selectionBarLabel {
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 220px;
  opacity: 0.9;
}
.ArchWebView_selectionBarBtn {
  border: 1px solid rgba(16, 185, 129, 0.35);
  border-radius: 5px;
  background: rgba(16, 185, 129, 0.12);
  color: inherit;
  padding: 2px 6px;
  font-size: 11px;
  cursor: pointer;
}
.ArchWebView_selectionBarBtn:hover:not(:disabled) {
  background: rgba(16, 185, 129, 0.24);
}
.ArchWebView_selectionBarBtn:disabled {
  opacity: 0.4;
  cursor: default;
}
.ArchWebView_stageInner {
  display: flex;
  align-items: flex-start;
  min-width: 100%;
  min-height: 100%;
}
.ArchWebView_svgWrap {
  transform-origin: top left;
  display: inline-block;
  flex-shrink: 0;
  margin: 0 auto;
}
.ArchWebView_svgWrap svg {
  display: block;
}
.ArchWebView_svgWrap svg g.cluster > rect {
  fill: rgba(148, 163, 184, 0.06) !important;
  stroke: rgba(148, 163, 184, 0.34) !important;
  stroke-dasharray: 4 3;
  rx: 10px;
  ry: 10px;
}
.ArchWebView_svgWrap svg a[data-arch-clickable] {
  cursor: pointer;
}
.ArchWebView_svgWrap svg a[data-arch-clickable=true] rect,
.ArchWebView_svgWrap svg a[data-arch-clickable=true] polygon,
.ArchWebView_svgWrap svg a[data-arch-clickable=true] path.ArchWebView_basic,
.ArchWebView_svgWrap svg a[data-arch-clickable=true] .ArchWebView_label-container {
  stroke: #3b82f6 !important;
  stroke-width: 1.8px !important;
  transition: filter 0.14s ease, stroke 0.14s ease;
}
.ArchWebView_svgWrap svg a[data-arch-clickable=true]:hover rect,
.ArchWebView_svgWrap svg a[data-arch-clickable=true]:hover polygon,
.ArchWebView_svgWrap svg a[data-arch-clickable=true]:hover path.ArchWebView_basic,
.ArchWebView_svgWrap svg a[data-arch-clickable=true]:hover .ArchWebView_label-container {
  stroke: #60a5fa !important;
  stroke-width: 2.3px !important;
  filter: drop-shadow(0 0 6px rgba(59, 130, 246, 0.7));
}
.ArchWebView_navNotice {
  margin: 8px 16px 0;
  padding: 7px 11px;
  border-radius: 6px;
  border: 1px solid rgba(245, 158, 11, 0.4);
  background: rgba(245, 158, 11, 0.12);
  font-size: 12px;
  flex-shrink: 0;
}
.ArchWebView_sourceWrap {
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding: 14px 16px;
}
.ArchWebView_sourceCode {
  margin: 0;
  padding: 12px 14px;
  border-radius: 8px;
  border: 1px solid var(--border-color, rgba(128, 128, 128, 0.22));
  background: rgba(128, 128, 128, 0.06);
  font-family:
    ui-monospace,
    SFMono-Regular,
    Menlo,
    Monaco,
    Consolas,
    monospace;
  font-size: 12.5px;
  line-height: 1.55;
  white-space: pre;
  overflow-x: auto;
}
.ArchWebView_diffWrap {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.ArchWebView_diffHeaderBar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  border-bottom: 1px solid var(--border-color, rgba(128, 128, 128, 0.18));
  font-size: 12px;
  flex-shrink: 0;
}
.ArchWebView_diffRefLabel {
  font-family:
    ui-monospace,
    SFMono-Regular,
    Menlo,
    Monaco,
    Consolas,
    monospace;
  opacity: 0.78;
}
.ArchWebView_diffStatAdd {
  color: #10b981;
  font-weight: 700;
  font-family:
    ui-monospace,
    SFMono-Regular,
    Menlo,
    monospace;
}
.ArchWebView_diffStatDel {
  color: #ef4444;
  font-weight: 700;
  font-family:
    ui-monospace,
    SFMono-Regular,
    Menlo,
    monospace;
}
.ArchWebView_diffNodeCount {
  margin-left: auto;
  font-size: 11px;
  opacity: 0.75;
  font-family:
    ui-monospace,
    SFMono-Regular,
    Menlo,
    monospace;
}
.ArchWebView_diffLinesBox {
  flex: 1;
  overflow: auto;
  padding: 8px 0;
  font-family:
    ui-monospace,
    SFMono-Regular,
    Menlo,
    Monaco,
    Consolas,
    monospace;
  font-size: 12px;
  line-height: 1.55;
}
.ArchWebView_diffLine {
  display: flex;
  align-items: flex-start;
  padding: 0 12px;
  white-space: pre;
}
.ArchWebView_diffLineAdd {
  background: rgba(16, 185, 129, 0.14);
}
.ArchWebView_diffLineDel {
  background: rgba(239, 68, 68, 0.14);
}
.ArchWebView_diffLineNum {
  width: 34px;
  text-align: right;
  padding-right: 8px;
  opacity: 0.45;
  user-select: none;
  flex-shrink: 0;
}
.ArchWebView_diffLineSign {
  width: 14px;
  text-align: center;
  font-weight: 700;
  user-select: none;
  flex-shrink: 0;
}
.ArchWebView_diffLineAdd .ArchWebView_diffLineSign {
  color: #10b981;
}
.ArchWebView_diffLineDel .ArchWebView_diffLineSign {
  color: #ef4444;
}
.ArchWebView_diffLineText {
  flex: 1;
}
.ArchWebView_removedNodesStrip {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  padding: 6px 12px;
  border-bottom: 1px solid rgba(239, 68, 68, 0.22);
  background: rgba(239, 68, 68, 0.07);
  font-size: 11.5px;
  flex-shrink: 0;
}
.ArchWebView_removedNodesTag {
  font-weight: 700;
  color: #ef4444;
}
.ArchWebView_removedNodeChip {
  font-family:
    ui-monospace,
    SFMono-Regular,
    Menlo,
    Monaco,
    Consolas,
    monospace;
  font-size: 11px;
  padding: 1px 6px;
  border-radius: 4px;
  background: rgba(239, 68, 68, 0.15);
  color: #ef4444;
  text-decoration: line-through;
}
.ArchWebView_errorBanner {
  margin: 12px 16px 0;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid rgba(239, 68, 68, 0.4);
  background: rgba(239, 68, 68, 0.1);
  color: inherit;
  flex-shrink: 0;
}
.ArchWebView_errorTitle {
  font-weight: 600;
  color: #ef4444;
  margin-bottom: 4px;
  font-size: 12.5px;
}
.ArchWebView_errorDetail {
  font-family:
    ui-monospace,
    SFMono-Regular,
    Menlo,
    Monaco,
    Consolas,
    monospace;
  font-size: 11.5px;
  white-space: pre-wrap;
  word-break: break-word;
  opacity: 0.9;
}
.ArchWebView_emptyState {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 28px 24px;
  gap: 10px;
  opacity: 0.8;
}
.ArchWebView_emptyTitle {
  font-size: 14px;
  font-weight: 600;
  margin: 0;
}
.ArchWebView_emptyBody {
  font-size: 12.5px;
  line-height: 1.6;
  max-width: 380px;
  margin: 0;
  opacity: 0.8;
}
.ArchWebView_headerBtn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 9px;
  border-radius: 7px;
  border: 1px solid var(--border-color, rgba(128, 128, 128, 0.24));
  background: transparent;
  color: inherit;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.12s ease;
}
.ArchWebView_headerBtn:hover {
  background: rgba(128, 128, 128, 0.12);
}
.ArchWebView_btnAnnotateActive {
  background: rgba(147, 51, 234, 0.18);
  border-color: rgba(147, 51, 234, 0.55);
  color: #a855f7;
  font-weight: 600;
}
.ArchWebView_btnPrimary {
  background: #2563eb;
  border-color: #2563eb;
  color: #ffffff;
  font-weight: 500;
}
.ArchWebView_btnPrimary:hover:not(:disabled) {
  background: #1d4ed8;
}
.ArchWebView_toolbarCountBadge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 999px;
  background: #ef4444;
  color: #ffffff;
  font-size: 10px;
  font-weight: 700;
  line-height: 1;
}
.ArchWebView_reviewBadge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 16px;
  height: 16px;
  padding: 0 4px;
  border-radius: 999px;
  background: rgba(239, 68, 68, 0.9);
  color: #ffffff;
  font-size: 10px;
  font-weight: 700;
  flex-shrink: 0;
}
.ArchWebView_reviewBadgeDir {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 16px;
  height: 15px;
  padding: 0 4px;
  border-radius: 999px;
  background: rgba(239, 68, 68, 0.18);
  color: #ef4444;
  font-size: 10px;
  font-weight: 700;
  flex-shrink: 0;
}
.ArchWebView_stageAnnotate {
  cursor: crosshair;
}
.ArchWebView_svgWrapAnnotate svg [data-arch-node-id] {
  cursor: pointer;
}
.ArchWebView_svgWrapAnnotate svg [data-arch-node-id]:hover {
  filter: drop-shadow(0 0 5px rgba(37, 99, 235, 0.65));
}
.ArchWebView_composerBar {
  display: flex;
  flex-direction: column;
  gap: 7px;
  padding: 8px 12px;
  border-bottom: 1px solid var(--border-color, rgba(128, 128, 128, 0.22));
  background: rgba(147, 51, 234, 0.06);
  flex-shrink: 0;
}
.ArchWebView_composerRow {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.ArchWebView_composerTargets {
  display: flex;
  align-items: center;
  gap: 5px;
  flex: 1;
  min-width: 0;
  flex-wrap: wrap;
}
.ArchWebView_targetChip {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 2px 7px;
  border-radius: 999px;
  border: 1px solid rgba(37, 99, 235, 0.45);
  background: rgba(37, 99, 235, 0.14);
  color: #3b82f6;
  font-family:
    ui-monospace,
    SFMono-Regular,
    Menlo,
    Monaco,
    Consolas,
    monospace;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
}
.ArchWebView_targetChipDiagram {
  display: inline-flex;
  align-items: center;
  padding: 2px 7px;
  border-radius: 999px;
  border: 1px dashed rgba(128, 128, 128, 0.45);
  font-size: 11px;
  opacity: 0.85;
}
.ArchWebView_linkBtn {
  border: none;
  background: transparent;
  color: #3b82f6;
  font-size: 11px;
  cursor: pointer;
  padding: 2px 4px;
  text-decoration: underline;
}
.ArchWebView_composerHint {
  font-size: 11.5px;
  opacity: 0.68;
}
.ArchWebView_kindPills {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
}
.ArchWebView_kindPill {
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid transparent;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  opacity: 0.65;
  transition: opacity 0.12s ease, transform 0.12s ease;
}
.ArchWebView_kindPill:hover {
  opacity: 0.92;
}
.ArchWebView_kindPillActive {
  opacity: 1;
  border-color: currentColor;
}
.ArchWebView_composerInput {
  flex: 1;
  min-width: 180px;
  height: 28px;
  padding: 0 10px;
  border-radius: 6px;
  border: 1px solid var(--border-color, rgba(128, 128, 128, 0.3));
  background: var(--bg-primary, transparent);
  color: inherit;
  font-size: 12.5px;
  outline: none;
}
.ArchWebView_composerInput::placeholder,
.ArchWebView_replyInput::placeholder,
.ArchWebView_voiceInput::placeholder {
  color: var(--dsw-alias-label-secondary);
  opacity: 1;
}
.ArchWebView_composerInput:focus {
  border-color: #3b82f6;
}
.ArchWebView_diagramNoteStrip {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 7px 12px 0;
  flex-shrink: 0;
}
.ArchWebView_diagramNoteChip {
  display: flex;
  align-items: center;
  gap: 7px;
  width: 100%;
  padding: 6px 10px;
  border-radius: 7px;
  border: 1px solid currentColor;
  text-align: left;
  font-size: 12px;
  cursor: pointer;
  background: transparent;
}
.ArchWebView_diagramNoteTag {
  font-weight: 700;
  font-size: 11px;
  flex-shrink: 0;
}
.ArchWebView_diagramNoteAuthor {
  font-size: 10.5px;
  opacity: 0.8;
  flex-shrink: 0;
}
.ArchWebView_diagramNoteMsg {
  flex: 1;
  color: var(--text-primary, inherit);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ArchWebView_threadPopover {
  position: absolute;
  z-index: 20;
  width: 320px;
  max-width: calc(100% - 24px);
  max-height: calc(100% - 24px);
  display: flex;
  flex-direction: column;
  border-radius: 10px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
  box-shadow: var(--dsw-elevation-panel, 0 12px 32px rgba(0, 0, 0, 0.32));
  overflow: hidden;
}
.ArchWebView_popoverHeader {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 6px;
  padding: 8px 10px 6px;
  border-bottom: 1px solid var(--border-color, rgba(128, 128, 128, 0.18));
}
.ArchWebView_popoverCloseBtn {
  border: none;
  background: transparent;
  color: inherit;
  font-size: 16px;
  line-height: 1;
  padding: 0 4px;
  cursor: pointer;
  opacity: 0.65;
}
.ArchWebView_popoverCloseBtn:hover {
  opacity: 1;
}
.ArchWebView_popoverBody {
  padding: 8px 10px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 220px;
}
.ArchWebView_popoverFooter {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px 10px;
  border-top: 1px solid var(--border-color, rgba(128, 128, 128, 0.18));
  background: rgba(128, 128, 128, 0.05);
}
.ArchWebView_popoverActionRow {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 5px;
}
.ArchWebView_replyList {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding-left: 8px;
  border-left: 2px solid var(--border-color, rgba(128, 128, 128, 0.28));
  margin-top: 3px;
}
.ArchWebView_replyItem {
  display: flex;
  align-items: baseline;
  gap: 6px;
  font-size: 12px;
  line-height: 1.45;
  flex-wrap: wrap;
}
.ArchWebView_replyText {
  word-break: break-word;
  opacity: 0.92;
}
.ArchWebView_replyCountPill {
  font-size: 10px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(128, 128, 128, 0.18);
  opacity: 0.85;
  flex-shrink: 0;
}
.ArchWebView_replyInputRow {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-top: 3px;
}
.ArchWebView_replyInput {
  flex: 1;
  min-width: 0;
  height: 24px;
  padding: 0 8px;
  border-radius: 5px;
  border: 1px solid var(--border-color, rgba(128, 128, 128, 0.3));
  background: var(--bg-primary, transparent);
  color: inherit;
  font-size: 11.5px;
  outline: none;
}
.ArchWebView_replyInput:focus {
  border-color: #3b82f6;
}
.ArchWebView_reviewPanel {
  display: flex;
  flex-direction: column;
  max-height: 38%;
  min-height: 110px;
  border-top: 1px solid var(--border-color, rgba(128, 128, 128, 0.25));
  background: var(--bg-primary, rgba(128, 128, 128, 0.03));
  flex-shrink: 0;
}
.ArchWebView_reviewPanelHeader {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 10px;
  border-bottom: 1px solid var(--border-color, rgba(128, 128, 128, 0.16));
  flex-shrink: 0;
}
.ArchWebView_reviewPanelTitleGroup {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.ArchWebView_reviewPanelTitle {
  font-size: 12px;
  font-weight: 600;
}
.ArchWebView_reviewSummary {
  font-size: 11.5px;
  opacity: 0.7;
}
.ArchWebView_reviewPanelActions {
  display: flex;
  align-items: center;
  gap: 6px;
}
.ArchWebView_reviewList {
  flex: 1;
  overflow-y: auto;
  padding: 6px 8px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.ArchWebView_reviewEmpty {
  padding: 12px 10px;
  font-size: 12px;
  opacity: 0.7;
  line-height: 1.5;
}
.ArchWebView_reviewItem {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 7px 9px;
  border-radius: 7px;
  border: 1px solid var(--border-color, rgba(128, 128, 128, 0.18));
  cursor: pointer;
  transition: background-color 0.12s ease, border-color 0.12s ease;
}
.ArchWebView_reviewItem:hover {
  background: rgba(128, 128, 128, 0.08);
}
.ArchWebView_reviewItemActive {
  border-color: rgba(59, 130, 246, 0.55);
  background: rgba(59, 130, 246, 0.08);
}
.ArchWebView_reviewItemResolved {
  opacity: 0.58;
}
.ArchWebView_reviewIndex {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  flex-shrink: 0;
  margin-top: 1px;
}
.ArchWebView_reviewItemBody {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.ArchWebView_reviewItemMeta {
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
}
.ArchWebView_reviewKindPill {
  font-size: 10.5px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 4px;
}
.ArchWebView_reviewAuthorPill {
  font-size: 10.5px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 4px;
}
.ArchWebView_authorHuman {
  background: rgba(16, 185, 129, 0.16);
  color: #10b981;
}
.ArchWebView_authorAi {
  background: rgba(99, 102, 241, 0.16);
  color: #818cf8;
}
.ArchWebView_reviewTargetPill {
  font-family:
    ui-monospace,
    SFMono-Regular,
    Menlo,
    Monaco,
    Consolas,
    monospace;
  font-size: 10.5px;
  padding: 1px 5px;
  border-radius: 4px;
  background: rgba(128, 128, 128, 0.14);
  opacity: 0.9;
}
.ArchWebView_reviewMessage {
  font-size: 12.5px;
  line-height: 1.45;
  word-break: break-word;
}
.ArchWebView_reviewItemActions {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}
.ArchWebView_miniBtn {
  height: 22px;
  padding: 0 7px;
  border-radius: 5px;
  border: 1px solid var(--border-color, rgba(128, 128, 128, 0.25));
  background: transparent;
  color: inherit;
  font-size: 11px;
  cursor: pointer;
}
.ArchWebView_miniBtn:hover:not(:disabled) {
  background: rgba(128, 128, 128, 0.14);
}
.ArchWebView_miniBtn:disabled {
  opacity: 0.45;
  cursor: default;
}
.ArchWebView_miniBtnDanger:hover:not(:disabled) {
  border-color: rgba(239, 68, 68, 0.45);
  color: #ef4444;
}
.ArchWebView_annKindProposal {
  background: rgba(16, 185, 129, 0.16);
  color: #10b981;
}
.ArchWebView_annKindImpl {
  background: rgba(6, 182, 212, 0.16);
  color: #06b6d4;
}
.ArchWebView_annKindDrift {
  background: rgba(239, 68, 68, 0.15);
  color: #ef4444;
}
.ArchWebView_annKindCommonality {
  background: rgba(168, 85, 247, 0.16);
  color: #a855f7;
}
.ArchWebView_annKindAccidental {
  background: rgba(236, 72, 153, 0.16);
  color: #ec4899;
}
.ArchWebView_annKindDesign {
  background: rgba(245, 158, 11, 0.16);
  color: #d97706;
}
.ArchWebView_annKindQuestion {
  background: rgba(59, 130, 246, 0.16);
  color: #3b82f6;
}
.ArchWebView_btnEvolve {
  font-weight: 500;
}
.ArchWebView_btnEvolve:hover:not(:disabled) {
  background: rgba(128, 128, 128, 0.14);
}
.ArchWebView_btnEvolveActive {
  background: rgba(128, 128, 128, 0.2);
  border-color: rgba(128, 128, 128, 0.45);
}
.ArchWebView_evolveDrawer {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 12px;
  border-bottom: 1px solid rgba(139, 92, 246, 0.35);
  background: rgba(139, 92, 246, 0.06);
  flex-shrink: 0;
}
.ArchWebView_evolveDrawerHeader {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.ArchWebView_evolveDrawerTitle {
  font-size: 12px;
  font-weight: 700;
  color: #8b5cf6;
}
.ArchWebView_evolveFieldRow {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.ArchWebView_evolveFieldLabel {
  font-size: 11px;
  font-weight: 600;
  opacity: 0.72;
  flex-shrink: 0;
}
.ArchWebView_evolveScopeChips {
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: wrap;
}
.ArchWebView_evolveScopeChip {
  height: 22px;
  padding: 0 8px;
  border-radius: 999px;
  border: 1px solid var(--border-color, rgba(128, 128, 128, 0.28));
  background: transparent;
  color: inherit;
  font-size: 11px;
  font-family:
    ui-monospace,
    SFMono-Regular,
    Menlo,
    Monaco,
    Consolas,
    monospace;
  cursor: pointer;
}
.ArchWebView_evolveScopeChipActive {
  background: rgba(139, 92, 246, 0.16);
  border-color: rgba(139, 92, 246, 0.55);
  color: #7c3aed;
  font-weight: 600;
}
.ArchWebView_evolveLeverPills {
  display: inline-flex;
  gap: 4px;
  flex-wrap: wrap;
}
.ArchWebView_evolveLeverPill {
  height: 22px;
  padding: 0 8px;
  border-radius: 5px;
  border: 1px solid var(--border-color, rgba(128, 128, 128, 0.25));
  background: transparent;
  color: inherit;
  font-size: 11px;
  cursor: pointer;
}
.ArchWebView_evolveLeverPillActive {
  background: rgba(16, 185, 129, 0.16);
  border-color: rgba(16, 185, 129, 0.55);
  color: #059669;
  font-weight: 600;
}
.ArchWebView_evolveHintBadge {
  font-size: 11px;
  padding: 2px 7px;
  border-radius: 999px;
  background: rgba(236, 72, 153, 0.14);
  color: #db2777;
  font-weight: 600;
}
.ArchWebView_lensBar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 10px;
  border-bottom: 1px solid rgba(139, 92, 246, 0.28);
  background:
    linear-gradient(
      90deg,
      rgba(139, 92, 246, 0.08),
      rgba(6, 182, 212, 0.06));
  flex-shrink: 0;
  flex-wrap: wrap;
}
.ArchWebView_lensTabs {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  min-width: 0;
}
.ArchWebView_lensTab {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 26px;
  padding: 0 10px;
  border-radius: 999px;
  border: 1px solid var(--border-color, rgba(128, 128, 128, 0.28));
  background: transparent;
  color: inherit;
  font-size: 12px;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.12s ease, border-color 0.12s ease;
}
.ArchWebView_lensTab:hover {
  background: rgba(128, 128, 128, 0.1);
}
.ArchWebView_lensTabActiveCurrent {
  background: rgba(59, 130, 246, 0.16);
  border-color: rgba(59, 130, 246, 0.55);
  color: #2563eb;
  font-weight: 700;
}
.ArchWebView_lensTabActiveProposal {
  background: rgba(139, 92, 246, 0.18);
  border-color: rgba(139, 92, 246, 0.65);
  color: #7c3aed;
  font-weight: 700;
}
.ArchWebView_lensApprovedBadge {
  font-size: 10px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(16, 185, 129, 0.22);
  color: #34d399;
  border: 1px solid rgba(16, 185, 129, 0.45);
}
.ArchWebView_lensActions {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.ArchWebView_btnAdopt {
  background: rgba(16, 185, 129, 0.16);
  border-color: rgba(16, 185, 129, 0.55);
  color: #059669;
  font-weight: 600;
}
.ArchWebView_btnAdopt:hover:not(:disabled) {
  background: rgba(16, 185, 129, 0.26);
}
.ArchWebView_confirmGroup {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 6px;
  border-radius: 6px;
  background: rgba(245, 158, 11, 0.12);
  border: 1px solid rgba(245, 158, 11, 0.4);
  font-size: 11px;
}
.ArchWebView_decisionStrip {
  position: relative;
  border-bottom: 1px solid var(--border-color, rgba(128, 128, 128, 0.22));
  background: rgba(128, 128, 128, 0.04);
  flex-shrink: 0;
}
.ArchWebView_decisionSummaryRow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  padding: 5px 12px;
  border: none;
  background: transparent;
  color: inherit;
  font-size: 12px;
  cursor: pointer;
  text-align: left;
}
.ArchWebView_decisionSummaryRow:hover {
  background: rgba(128, 128, 128, 0.07);
}
.ArchWebView_decisionSummaryLeft {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  flex: 1;
}
.ArchWebView_strategyBadge {
  font-size: 10.5px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: 4px;
  background: rgba(6, 182, 212, 0.16);
  color: #0891b2;
  flex-shrink: 0;
}
.ArchWebView_decisionSummaryText {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  opacity: 0.9;
}
.ArchWebView_decisionMetrics {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}
.ArchWebView_metricPillAccidental {
  font-size: 10.5px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(236, 72, 153, 0.14);
  color: #db2777;
}
.ArchWebView_metricPillCore {
  font-size: 10.5px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(59, 130, 246, 0.14);
  color: #2563eb;
}
.ArchWebView_metricPillEdge {
  font-size: 10.5px;
  font-weight: 600;
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(245, 158, 11, 0.16);
  color: #d97706;
}
.ArchWebView_decisionBody {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 4px 12px 10px;
  max-height: 220px;
  overflow-y: auto;
}
.ArchWebView_ledgerGrid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 8px;
}
.ArchWebView_ledgerCol {
  padding: 7px 9px;
  border-radius: 7px;
  border: 1px solid var(--border-color, rgba(128, 128, 128, 0.2));
  background: var(--bg-primary, rgba(128, 128, 128, 0.04));
}
.ArchWebView_ledgerColTitle {
  font-size: 11px;
  font-weight: 700;
  margin-bottom: 4px;
  opacity: 0.85;
}
.ArchWebView_ledgerList {
  margin: 0;
  padding-left: 15px;
  font-size: 11.5px;
  line-height: 1.45;
}
.ArchWebView_ledgerZeroTax {
  font-size: 11.5px;
  font-weight: 600;
  color: #059669;
}
.ArchWebView_edgeSection {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.ArchWebView_edgeSectionTitle {
  font-size: 11px;
  font-weight: 700;
  opacity: 0.82;
}
.ArchWebView_edgeRow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 6px 8px;
  border-radius: 6px;
  border: 1px solid var(--border-color, rgba(128, 128, 128, 0.2));
  background: var(--bg-primary, rgba(128, 128, 128, 0.03));
  flex-wrap: wrap;
}
.ArchWebView_edgeInfo {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: 1;
}
.ArchWebView_edgeRuleLine {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
  font-size: 12px;
  font-weight: 600;
}
.ArchWebView_edgeCostLine {
  font-size: 11px;
  opacity: 0.78;
}
.ArchWebView_verdictGroup {
  display: inline-flex;
  border: 1px solid var(--border-color, rgba(128, 128, 128, 0.25));
  border-radius: 6px;
  overflow: hidden;
  flex-shrink: 0;
}
.ArchWebView_verdictBtn {
  height: 22px;
  padding: 0 8px;
  border: none;
  background: transparent;
  color: inherit;
  font-size: 11px;
  cursor: pointer;
}
.ArchWebView_verdictBtn + .ArchWebView_verdictBtn {
  border-left: 1px solid var(--border-color, rgba(128, 128, 128, 0.22));
}
.ArchWebView_verdictKeep {
  background: rgba(59, 130, 246, 0.18);
  color: #2563eb;
  font-weight: 700;
}
.ArchWebView_verdictCut {
  background: rgba(236, 72, 153, 0.18);
  color: #db2777;
  font-weight: 700;
}
.ArchWebView_verdictDiscuss {
  background: rgba(245, 158, 11, 0.2);
  color: #d97706;
  font-weight: 700;
}
.ArchWebView_decisionFooter {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
}
.ArchWebView_treeRowDeleted {
  opacity: 0.65;
  text-decoration: line-through;
}
.ArchWebView_proposalBadgeDeleted {
  font-size: 9.5px;
  font-weight: 700;
  padding: 1px 4px;
  border-radius: 4px;
  background: rgba(236, 72, 153, 0.16);
  color: #db2777;
  text-decoration: none;
  flex-shrink: 0;
}
.ArchWebView_proposalBadgeModified {
  font-size: 9.5px;
  font-weight: 700;
  padding: 1px 5px;
  border-radius: 4px;
  background: rgba(139, 92, 246, 0.22);
  color: #a78bfa;
  border: 1px solid rgba(139, 92, 246, 0.45);
  flex-shrink: 0;
}
.ArchWebView_proposalBadgeAdded {
  font-size: 9.5px;
  font-weight: 700;
  padding: 1px 5px;
  border-radius: 4px;
  background: rgba(16, 185, 129, 0.2);
  color: #34d399;
  border: 1px solid rgba(16, 185, 129, 0.45);
  flex-shrink: 0;
}
.ArchWebView_proposalBadgeDir {
  font-size: 10px;
  font-weight: 700;
  padding: 1px 5px;
  border-radius: 999px;
  background: rgba(139, 92, 246, 0.18);
  color: #a78bfa;
  flex-shrink: 0;
}
.ArchWebView_deletedBanner {
  padding: 7px 12px;
  font-size: 12px;
  font-weight: 600;
  background: rgba(236, 72, 153, 0.11);
  border-bottom: 1px solid rgba(236, 72, 153, 0.35);
  color: #db2777;
  flex-shrink: 0;
}
.ArchWebView_unchangedBanner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 5px 12px;
  font-size: 11.5px;
  background: rgba(148, 163, 184, 0.08);
  border-bottom: 1px solid var(--border-color, rgba(128, 128, 128, 0.2));
  color: var(--text-secondary, rgba(148, 163, 184, 0.92));
  flex-shrink: 0;
}
.ArchWebView_evaporatedInlineRow {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-bottom: 1px solid rgba(236, 72, 153, 0.22);
  background: rgba(236, 72, 153, 0.07);
  overflow-x: auto;
  white-space: nowrap;
  flex-shrink: 0;
  font-size: 11px;
}
.ArchWebView_evaporatedInlineTag {
  font-weight: 700;
  color: #ec4899;
  flex-shrink: 0;
}
.ArchWebView_evaporatedInlineChip {
  font-family:
    ui-monospace,
    SFMono-Regular,
    Menlo,
    Monaco,
    Consolas,
    monospace;
  font-size: 11px;
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(236, 72, 153, 0.14);
  color: #f472b6;
  flex-shrink: 0;
}
.ArchWebView_btnChatDock {
  position: relative;
  font-weight: 500;
}
.ArchWebView_btnChatDock:hover:not(:disabled) {
  background: rgba(128, 128, 128, 0.14);
}
.ArchWebView_btnChatDockActive {
  background: rgba(128, 128, 128, 0.2);
  border-color: rgba(128, 128, 128, 0.45);
}
.ArchWebView_chatToolbarDot {
  display: inline-block;
  width: 6px;
  height: 6px;
  margin-left: 2px;
  border-radius: 50%;
  background: #22c55e;
  animation: ArchWebView_archChatPulse 1.4s ease-in-out infinite;
}
.ArchWebView_chatDock {
  position: relative;
  display: flex;
  flex-direction: column;
  container-type: inline-size;
  flex-shrink: 0;
  min-width: 260px;
  max-width: 640px;
  height: 100%;
  border-left: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  overflow: hidden;
}
.ArchWebView_chatResizeHandle {
  position: absolute;
  top: 0;
  left: -3px;
  width: 6px;
  height: 100%;
  cursor: col-resize;
  z-index: 6;
  transition: background-color 0.14s ease;
}
.ArchWebView_chatResizeHandle:hover {
  background: rgba(148, 163, 184, 0.28);
}
.ArchWebView_chatHeader {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: 36px;
  padding: 0 12px;
  border-bottom: 1px solid var(--border-color, rgba(128, 128, 128, 0.16));
  flex-shrink: 0;
}
.ArchWebView_chatHeaderLeft {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
}
.ArchWebView_chatStatusDot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(148, 163, 184, 0.45);
  flex-shrink: 0;
}
.ArchWebView_chatStatusDotRunning {
  background: #22c55e;
  animation: ArchWebView_archChatPulse 1.2s ease-in-out infinite;
}
.ArchWebView_chatTitle {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.01em;
  white-space: nowrap;
}
.ArchWebView_chatStatusLabel {
  font-size: 11px;
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
}
.ArchWebView_chatCloseBtn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border: none;
  background: transparent;
  color: inherit;
  opacity: 0.55;
  padding: 0;
  border-radius: 5px;
  cursor: pointer;
  transition: opacity 0.12s ease, background-color 0.12s ease;
}
.ArchWebView_chatCloseBtn:hover {
  opacity: 1;
  background: rgba(128, 128, 128, 0.15);
}
.ArchWebView_chatMessages {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 14px 12px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.ArchWebView_chatEmpty {
  margin: auto 0;
  padding: 20px 14px;
  text-align: center;
  color: var(--dsw-alias-label-secondary);
}
.ArchWebView_chatEmptyTitle {
  font-size: 13px;
  font-weight: 500;
  margin-bottom: 6px;
  color: var(--dsw-alias-label-primary);
}
.ArchWebView_chatEmptyHint {
  font-size: 12px;
  line-height: 1.55;
}
.ArchWebView_chatMsgUser {
  align-self: stretch;
  padding: 9px 11px;
  border-radius: 8px;
  background: var(--dsw-alias-interactive-bg-hover);
  border: 1px solid var(--dsw-alias-border-l2);
  font-size: 12.5px;
  line-height: 1.55;
  word-break: break-word;
}
.ArchWebView_chatMsgContextTag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-family:
    ui-monospace,
    SFMono-Regular,
    Menlo,
    Monaco,
    Consolas,
    monospace;
  font-size: 10.5px;
  color: var(--dsw-alias-label-secondary);
  margin-bottom: 5px;
}
.ArchWebView_chatMsgUserBody {
  white-space: pre-wrap;
}
.ArchWebView_chatMsgAssistant {
  align-self: stretch;
  display: flex;
  flex-direction: column;
  gap: 7px;
  padding: 2px 2px;
  font-size: 12.5px;
  line-height: 1.62;
  word-break: break-word;
}
.ArchWebView_chatMsgStreaming {
  padding-left: 9px;
  border-left: 2px solid var(--dsw-alias-border-l3);
}
.ArchWebView_chatMarkdown {
  min-width: 0;
  overflow-x: auto;
}
.ArchWebView_chatTextSegment {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.ArchWebView_chatHeading {
  font-weight: 600;
  font-size: 13px;
  margin-top: 6px;
}
.ArchWebView_chatListItem {
  display: flex;
  gap: 6px;
  padding-left: 2px;
}
.ArchWebView_chatListBullet {
  color: var(--dsw-alias-label-secondary);
  flex-shrink: 0;
}
.ArchWebView_chatBlankLine {
  height: 5px;
}
.ArchWebView_chatInlineCode {
  font-family:
    ui-monospace,
    SFMono-Regular,
    Menlo,
    Monaco,
    Consolas,
    monospace;
  font-size: 11.5px;
  padding: 1px 4px;
  border-radius: 4px;
  background: var(--dsw-alias-markdown-inline-code);
}
.ArchWebView_chatCodeBlock {
  margin: 5px 0;
  padding: 8px 10px;
  border-radius: 7px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-markdown-code-block);
  font-family:
    ui-monospace,
    SFMono-Regular,
    Menlo,
    Monaco,
    Consolas,
    monospace;
  font-size: 11.5px;
  line-height: 1.48;
  overflow-x: auto;
}
.ArchWebView_chatLink {
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;
  opacity: 0.88;
}
.ArchWebView_chatReasoning {
  font-size: 11.5px;
  color: var(--dsw-alias-label-secondary);
  border-left: 1.5px solid var(--dsw-alias-border-l3);
  padding-left: 8px;
}
.ArchWebView_chatReasoningSummary {
  cursor: pointer;
  user-select: none;
  font-weight: 500;
}
.ArchWebView_chatReasoningBody {
  margin-top: 4px;
  white-space: pre-wrap;
  max-height: 180px;
  overflow-y: auto;
  font-size: 11px;
  line-height: 1.5;
  opacity: 0.88;
}
.ArchWebView_chatToolPill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  align-self: flex-start;
  padding: 1px 0;
  font-family:
    ui-monospace,
    SFMono-Regular,
    Menlo,
    Monaco,
    Consolas,
    monospace;
  font-size: 11px;
  color: var(--dsw-alias-label-secondary);
}
.ArchWebView_chatToolRow {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  align-self: flex-start;
  padding: 1px 0;
  font-size: 11px;
  color: var(--dsw-alias-label-secondary);
  max-width: 100%;
}
.ArchWebView_chatToolRowIcon {
  display: inline-flex;
  align-items: center;
  opacity: 0.8;
}
.ArchWebView_chatToolRowRunning {
  opacity: 0.85;
}
.ArchWebView_chatToolRowError {
  color: var(--arch-error-text);
}
.ArchWebView_chatToolName {
  font-family:
    ui-monospace,
    SFMono-Regular,
    Menlo,
    Monaco,
    Consolas,
    monospace;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ArchWebView_chatInterruptedTag {
  font-size: 10.5px;
  color: var(--dsw-alias-label-secondary);
  align-self: flex-start;
}
.ArchWebView_chatTurnError {
  padding: 7px 9px;
  border-radius: 7px;
  background: var(--arch-error-bg);
  border: 1px solid var(--arch-error-border);
  color: var(--arch-error-text);
  font-size: 11.5px;
}
.ArchWebView_chatJumpBottom {
  position: absolute;
  right: 12px;
  bottom: 146px;
  z-index: 4;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
  font-size: 11px;
  cursor: pointer;
  box-shadow: var(--dsw-elevation-panel, 0 4px 12px rgba(0, 0, 0, 0.28));
}
.ArchWebView_chatComposer {
  display: flex;
  flex-direction: column;
  container-type: inline-size;
  gap: 6px;
  padding: 8px 0 10px;
  border-top: 1px solid var(--border-color, rgba(128, 128, 128, 0.14));
  flex-shrink: 0;
}
.ArchWebView_chatComposer > .ArchWebView_voiceLiveBanner,
.ArchWebView_chatComposer > .ArchWebView_chatErrorBanner {
  margin-inline: 10px;
}
.ArchWebView_chatComposerCard {
  display: flex;
  flex-direction: column;
  min-width: 0;
  margin-inline: 10px;
  border-radius: 10px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-1);
  transition: border-color 0.14s ease, background-color 0.14s ease;
}
.ArchWebView_chatComposerCard:focus-within {
  border-color: var(--dsw-alias-state-business-primary);
  background: var(--dsw-alias-bg-layer-2);
}
.ArchWebView_chatContextRow {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px;
  min-width: 0;
  padding: 6px 8px 0;
}
.ArchWebView_chatContextShelf {
  max-height: 96px;
  overflow-y: auto;
  align-content: flex-start;
  padding-bottom: 4px;
  overscroll-behavior: contain;
}
.ArchWebView_chatContextShelfCompact {
  max-height: 36px;
  flex-wrap: nowrap;
  padding-top: 4px;
}
.ArchWebView_chatContextCount {
  flex-shrink: 0;
  font-size: 10px;
  color: var(--dsw-alias-label-secondary);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.ArchWebView_chatComposerNotice {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 6px;
  margin: 6px 8px 0;
  padding: 6px 7px;
  border-radius: 7px;
  border: 1px solid var(--arch-warn-border);
  background: var(--arch-warn-bg);
  color: var(--arch-warn-text);
  font-size: 11px;
  line-height: 1.4;
}
.ArchWebView_chatNoticeClose {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  padding: 0;
  border: none;
  border-radius: 4px;
  background: transparent;
  color: inherit;
  cursor: pointer;
  opacity: 0.7;
}
.ArchWebView_chatNoticeClose:hover {
  opacity: 1;
  background: rgba(128, 128, 128, 0.16);
}
.ArchWebView_chatContextChip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  max-width: 100%;
  padding: 2px 7px;
  border-radius: 5px;
  border: 1px solid transparent;
  background: transparent;
  color: inherit;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  cursor: pointer;
  transition:
    opacity 0.12s ease,
    background-color 0.12s ease,
    border-color 0.12s ease;
}
.ArchWebView_chatContextChip:hover {
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-interactive-bg-hover);
}
.ArchWebView_chatContextChipOn {
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-interactive-bg-hover);
  border-color: var(--dsw-alias-border-l2);
}
.ArchWebView_chatContextPath {
  font-family:
    ui-monospace,
    SFMono-Regular,
    Menlo,
    Monaco,
    Consolas,
    monospace;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ArchWebView_chatContextTargets {
  font-weight: 500;
  opacity: 0.9;
  white-space: nowrap;
}
.ArchWebView_chatContextGroup {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
  min-width: 0;
  padding: 2px 5px;
  border-radius: 5px;
  background: rgba(16, 185, 129, 0.08);
}
.ArchWebView_chatSelectionChip {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 1px 5px;
  border: 1px solid rgba(16, 185, 129, 0.32);
  border-radius: 4px;
  background: rgba(16, 185, 129, 0.12);
  color: inherit;
  font-size: 10.5px;
  cursor: pointer;
}
.ArchWebView_chatSelectionChip:hover {
  background: rgba(16, 185, 129, 0.24);
}
.ArchWebView_chatSelectionClear {
  border: none;
  background: transparent;
  color: inherit;
  opacity: 0.6;
  font-size: 10.5px;
  cursor: pointer;
  padding: 2px 4px;
}
.ArchWebView_chatSelectionClear:hover {
  opacity: 1;
  text-decoration: underline;
}
.ArchWebView_voiceLiveBanner {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 9px;
  border-radius: 7px;
  background: var(--arch-error-bg);
  border: 1px solid var(--arch-error-border);
  font-size: 11.5px;
}
.ArchWebView_voicePulseDot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--dsw-alias-state-error-primary);
  flex-shrink: 0;
  animation: ArchWebView_archChatPulse 0.9s ease-in-out infinite;
}
.ArchWebView_voiceLiveTimer {
  font-family:
    ui-monospace,
    SFMono-Regular,
    Menlo,
    Monaco,
    Consolas,
    monospace;
  font-weight: 500;
  color: var(--arch-error-text);
  flex-shrink: 0;
}
.ArchWebView_voiceInterimText {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  opacity: 0.85;
}
.ArchWebView_voiceCancelLink {
  margin-left: auto;
  border: none;
  background: transparent;
  color: inherit;
  opacity: 0.65;
  font-size: 11px;
  cursor: pointer;
  flex-shrink: 0;
}
.ArchWebView_voiceCancelLink:hover {
  opacity: 1;
}
.ArchWebView_chatErrorBanner {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 6px;
  padding: 6px 9px;
  border-radius: 7px;
  background: var(--arch-error-bg);
  border: 1px solid var(--arch-error-border);
  color: var(--arch-error-text);
  font-size: 11px;
  line-height: 1.45;
}
.ArchWebView_chatTextarea {
  width: 100%;
  box-sizing: border-box;
  resize: none;
  min-height: 56px;
  max-height: 160px;
  padding: 8px 10px 4px;
  border: none;
  background: transparent;
  color: inherit;
  font-family: inherit;
  font-size: 12.5px;
  line-height: 1.5;
  outline: none;
}
.ArchWebView_chatTextarea::placeholder {
  color: var(--dsw-alias-label-secondary);
  opacity: 1;
}
.ArchWebView_chatComposerActions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: nowrap;
  gap: 4px;
  min-width: 0;
  padding: 4px 7px 7px;
}
.ArchWebView_chatVoiceControls,
.ArchWebView_chatSubmitControls {
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: 4px;
  min-width: 0;
}
.ArchWebView_chatVoiceControls {
  flex: 1 1 auto;
}
.ArchWebView_chatSubmitControls {
  flex-shrink: 0;
  margin-left: auto;
}
.ArchWebView_chatStopSlot {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
}
.ArchWebView_chatToolbarLabel {
  flex-shrink: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
}
.ArchWebView_chatVoiceBtn {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  white-space: nowrap;
  gap: 5px;
  height: 26px;
  padding: 0 8px;
  border-radius: 6px;
  border: 1px solid transparent;
  background: transparent;
  color: inherit;
  opacity: 0.78;
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition:
    opacity 0.12s ease,
    background-color 0.12s ease,
    border-color 0.12s ease,
    color 0.12s ease;
}
.ArchWebView_chatVoiceBtn:hover:not(:disabled) {
  opacity: 1;
  background: var(--dsw-alias-interactive-bg-hover);
}
.ArchWebView_chatVoiceBtnRecording {
  opacity: 1;
  border-color: var(--arch-error-border);
  background: var(--arch-error-bg);
  color: var(--arch-error-text);
}
.ArchWebView_chatVoiceBtn:disabled {
  opacity: 0.65;
  cursor: default;
}
.ArchWebView_chatVoiceBtnUnavailable {
  opacity: 0.72;
  cursor: not-allowed;
}
.ArchWebView_chatVoiceBtnUnavailable:hover {
  opacity: 0.85;
}
.ArchWebView_chatVoiceUnavailableDot {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 13px;
  height: 13px;
  border-radius: 50%;
  border: 1px solid var(--arch-warn-text);
  color: var(--arch-warn-text);
  font-size: 9px;
  font-weight: 700;
  line-height: 1;
}
.ArchWebView_chatVoiceGearBtn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 26px;
  height: 26px;
  padding: 0;
  border-radius: 6px;
  border: 1px solid transparent;
  background: transparent;
  color: inherit;
  font-size: 11px;
  opacity: 0.7;
  cursor: pointer;
  white-space: nowrap;
  transition: opacity 0.12s ease, background-color 0.12s ease;
}
.ArchWebView_chatVoiceGearBtn:hover,
.ArchWebView_chatVoiceGearBtnActive {
  opacity: 0.95;
  background: var(--dsw-alias-interactive-bg-hover);
}
.ArchWebView_chatStopBtn {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  gap: 4px;
  white-space: nowrap;
  height: 26px;
  padding: 0 7px;
  border-radius: 6px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-interactive-bg-hover);
  color: inherit;
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.12s ease, border-color 0.12s ease;
}
.ArchWebView_chatStopBtn:hover {
  border-color: var(--arch-error-border);
  color: var(--arch-error-text);
}
.ArchWebView_chatSendBtn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 26px;
  height: 26px;
  padding: 0;
  gap: 0;
  white-space: nowrap;
  border-radius: 999px;
  border: none;
  background: var(--dsw-alias-button-primary-fill);
  color: var(--dsw-alias-bg-base);
  cursor: pointer;
  transition: opacity 0.12s ease, transform 0.1s ease;
}
.ArchWebView_chatSendBtn:hover:not(:disabled) {
  opacity: 0.88;
  background: var(--dsw-alias-button-primary-hover);
}
.ArchWebView_chatSendBtn:disabled {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-secondary);
  opacity: 1;
  cursor: default;
}
.ArchWebView_voiceSettingsPopover {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0 10px 4px;
  padding: 10px 11px;
  border-radius: 9px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
  box-shadow: var(--dsw-elevation-panel, 0 8px 24px rgba(0, 0, 0, 0.28));
  font-size: 11.5px;
  flex-shrink: 0;
}
.ArchWebView_voiceSettingsHeader {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-weight: 500;
  font-size: 12px;
}
.ArchWebView_voiceStatusLine {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 11px;
  line-height: 1.4;
  overflow-wrap: anywhere;
  color: var(--dsw-alias-label-secondary);
}
.ArchWebView_voiceStatusUnavailable {
  color: var(--arch-warn-text);
  opacity: 1;
}
.ArchWebView_voiceField {
  display: flex;
  flex-direction: column;
  gap: 3px;
  flex: 1;
  min-width: 0;
}
.ArchWebView_voiceField > span {
  font-size: 11px;
  color: var(--dsw-alias-label-secondary);
}
.ArchWebView_voiceFieldRow {
  display: flex;
  gap: 6px;
}
.ArchWebView_voiceSelect,
.ArchWebView_voiceInput {
  width: 100%;
  box-sizing: border-box;
  height: 27px;
  padding: 0 8px;
  border-radius: 6px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-1);
  color: inherit;
  font-size: 11.5px;
  outline: none;
}
.ArchWebView_voiceSelect:focus,
.ArchWebView_voiceInput:focus {
  border-color: var(--dsw-alias-state-business-primary);
}
.ArchWebView_voiceCheckbox {
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  user-select: none;
  color: var(--dsw-alias-label-primary);
}
.ArchWebView_chatSpinner {
  display: inline-block;
  animation: ArchWebView_archChatSpin 1.1s linear infinite;
}
@keyframes ArchWebView_archChatPulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.35;
  }
}
@keyframes ArchWebView_archChatSpin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
.ArchWebView_chatPendingCard {
  margin: 8px 10px 0;
  padding: 8px 10px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1);
  font-size: 11.5px;
  flex-shrink: 0;
}
.ArchWebView_chatPendingCardCollapsed {
  padding-block: 5px;
}
.ArchWebView_chatPendingRow {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.ArchWebView_chatPendingLabel {
  font-weight: 600;
  margin-right: auto;
}
.ArchWebView_chatPendingContent {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 6px;
  line-height: 1.45;
}
.ArchWebView_chatPendingQuestion,
.ArchWebView_chatPendingMeta {
  overflow-wrap: anywhere;
}
.ArchWebView_chatPendingOptions {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 3px;
}
.ArchWebView_chatPendingOption {
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 4px;
  padding: 1px 5px;
  font-size: 10.5px;
  opacity: 0.85;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-family: inherit;
}
.ArchWebView_chatPendingOption:disabled {
  cursor: default;
  opacity: 0.7;
}
.ArchWebView_chatPendingOptionSelected {
  border-color: var(--dsw-alias-state-business-primary);
  opacity: 1;
}
.ArchWebView_chatPendingActions {
  display: flex;
  gap: 6px;
  margin-top: 4px;
}
.ArchWebView_chatPendingToggle,
.ArchWebView_chatPendingReveal,
.ArchWebView_chatPendingAction,
.ArchWebView_chatFeedbackBtn,
.ArchWebView_chatImageAddBtn,
.ArchWebView_chatImageRemove {
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 6px;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-size: 11px;
  padding: 2px 6px;
}
.ArchWebView_chatFeedbackBtn {
  margin-right: 6px;
}
.ArchWebView_chatImageAddBtn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 26px;
  height: 26px;
  padding: 0;
  border-color: transparent;
  background: transparent;
  white-space: nowrap;
  opacity: 0.72;
}
.ArchWebView_chatImageAddBtn:hover:not(:disabled) {
  opacity: 1;
  background: var(--dsw-alias-interactive-bg-hover);
}
.ArchWebView_chatImageAddBtn:disabled {
  opacity: 0.4;
  cursor: default;
}
.ArchWebView_chatImageHint {
  margin: 0 0 6px;
  font-size: 11px;
  color: var(--dsw-alias-label-secondary);
}
.ArchWebView_chatImageTray,
.ArchWebView_chatUploadTray {
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: 6px;
  min-width: 0;
  margin: 6px 8px 0;
}
.ArchWebView_chatImageStrip {
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: 6px;
  min-width: 0;
  overflow-x: auto;
  overflow-y: hidden;
  padding-bottom: 2px;
  overscroll-behavior-x: contain;
}
.ArchWebView_chatImageCount {
  flex-shrink: 0;
  font-size: 10px;
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.ArchWebView_chatImageChip,
.ArchWebView_chatUploadItem {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  gap: 4px;
  max-width: 100%;
  padding: 2px 5px;
  border-radius: 6px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-1);
  font-size: 10.5px;
}
.ArchWebView_chatImageChipThumb {
  width: 22px;
  height: 22px;
  object-fit: cover;
  border-radius: 4px;
}
.ArchWebView_chatImageChipName {
  max-width: 110px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ArchWebView_chatImageChipStatus {
  flex-shrink: 0;
  font-size: 9.5px;
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
}
.ArchWebView_chatImageChipStatus[data-arch-upload-status=uploading] {
  color: var(--arch-warn-text);
}
.ArchWebView_chatImageChipStatus[data-arch-upload-status=error] {
  color: var(--arch-error-text);
}
.ArchWebView_chatImageGroup {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 4px 0;
}
.ArchWebView_chatImageThumb {
  max-width: 180px;
  max-height: 180px;
  border-radius: 8px;
  object-fit: cover;
  border: 1px solid var(--dsw-alias-border-l2);
}
.ArchWebView_chatImageFallback {
  display: inline-block;
  padding: 4px 7px;
  border-radius: 6px;
  border: 1px dashed var(--dsw-alias-border-l2);
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
}
@container (max-width: 319px) {
  .ArchWebView_chatToolbarLabel {
    display: none;
  }
}
@container (max-width: 360px) {
  .ArchWebView_chatContextShelf {
    max-height: 72px;
  }
  .ArchWebView_chatContextShelf.ArchWebView_chatContextShelfCompact {
    max-height: 36px;
  }
}
@container (max-width: 380px) {
  .ArchWebView_voiceFieldRow {
    flex-direction: column;
  }
}
`}}})});
