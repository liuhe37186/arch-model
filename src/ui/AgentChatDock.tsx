/**
 * `AgentChatDock`: resizable companion main-agent conversation pane docked
 * right beside the Mermaid architecture canvas.
 *
 * Design invariant: reads the active Session's live transcript directly via
 * `useConversation(s => s.views.get('chat')?.legacy)` and submits through
 * `actx.conversation.send` without mounting a second Lexical `DraftEditor`
 * (avoiding focus/root-element collisions with the host's main composer).
 * Automatically carries current diagram / selected-node focus context and
 * integrates hybrid voice dictation.
 * @module dsh-harness-arch-model-bundle/ui/AgentChatDock
 */

import type {
  AssistantBlock,
  ConversationNode,
  PartialAssistant,
  RunningToolCall,
} from '@deepseek-ai/dsh-client-ui-conversation/client'
import type {
  MessageImageLoader,
  MessageImageSource,
} from '@deepseek-ai/dsh-client-ui-conversation/client'
import type { SessionBinding } from '@deepseek-ai/dsh-api-session-controller/client'
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from 'react'
import type { BoardClient } from './BoardClient.ts'
import type { ArchModelLocaleKey } from './locales.ts'
import {
  CheckSmallIcon,
  CloseSmallIcon,
  FileTargetIcon,
  ImagePlusIcon,
  MicIcon,
  SendArrowIcon,
  SlidersIcon,
  StopSquareIcon,
  TerminalSmallIcon,
  VoiceStopIcon,
} from './ArchIcon.tsx'
import {
  useVoiceInput,
  type EffectiveVoiceEngine,
} from './voice-recorder.ts'
import type { VoiceProviderMode } from './types.ts'
import css from './ArchWebView.module.css'
import {
  admitImageFiles,
  classifyPendingInteraction,
  collectAssistantImages,
  collectContentImages,
  collectPendingEchoes,
  nodeCarriesRequestId,
  sendPreparedImages,
  type ChatConversationCapability,
  type ChatImageLoader,
  type ImageLimitsLike,
  type PendingApprovalDecisionView,
  type PendingInteractionView,
  type PendingQuestionAnswerItemView,
} from './chat-host.ts'
import {
  groupSelectionItems,
  selectionItemKey,
  type DiagramSelectionItem,
} from './selection-context.ts'

export const CHAT_DOCK_WIDTH_STORAGE_KEY = 'archModel.chatDockWidth.v1'
export const DEFAULT_CHAT_DOCK_WIDTH = 360
export const MIN_CHAT_DOCK_WIDTH = 260
export const MAX_CHAT_DOCK_WIDTH = 640

export interface DiagramChatFocus {
  readonly diagramPath: string | null
  readonly selectedTargets: readonly string[]
  readonly selectionItems?: readonly DiagramSelectionItem[] | undefined
  readonly activeProposalId: string | null
  readonly diagramMermaid?: string | null | undefined
}

/** Prefer explicit selection items; accept the legacy single-diagram shape for callers/tests. */
export function selectionItemsOfFocus(focus: DiagramChatFocus): readonly DiagramSelectionItem[] {
  if (focus.selectionItems !== undefined) return focus.selectionItems
  if (focus.diagramPath === null || focus.selectedTargets.length === 0) return []
  return focus.selectedTargets.map(nodeId => ({
    kind: 'node' as const,
    diagramPath: focus.diagramPath!,
    nodeId,
  }))
}

const MERMAID_KEYWORDS = new Set([
  'flowchart', 'graph', 'subgraph', 'end', 'direction', 'classDef', 'class',
  'style', 'linkStyle', 'click', 'stateDiagram', 'sequenceDiagram', 'classDiagram',
  'erDiagram', 'participant', 'actor', 'note', 'loop', 'alt', 'else', 'opt', 'par',
  'activate', 'deactivate', 'state', 'as', 'TD', 'TB', 'LR', 'RL', 'BT', 'true', 'false',
])

/**
 * Extract concise technical vocabulary (selected node IDs, diagram filename,
 * Mermaid node IDs & PascalCase/camelCase identifiers) as ASR hotwords so
 * local/cloud speech models accurately transcribe code & architecture terms.
 */
export function buildDiagramVoicePrompt(focus: DiagramChatFocus): string {
  const seen = new Set<string>()
  const terms: string[] = []
  let totalChars = 0

  const add = (raw: string): void => {
    const token = raw.trim().replace(/^["'`]+|["'`]+$/g, '')
    if (token.length < 2 || token.length > 48) return
    if (MERMAID_KEYWORDS.has(token)) return
    const key = token.toLowerCase()
    if (seen.has(key)) return
    if (terms.length >= 36 || totalChars + token.length + 2 > 520) return
    seen.add(key)
    terms.push(token)
    totalChars += token.length + 2
  }

  const items = selectionItemsOfFocus(focus)
  for (const item of items) {
    if (item.kind === 'node') add(item.nodeId)
    const parts = item.diagramPath.split('/')
    const file = parts[parts.length - 1]
    if (file) add(file)
    for (const seg of parts.slice(0, -1)) add(seg)
  }
  if (items.length > 0 && focus.activeProposalId !== null) add(focus.activeProposalId)

  const src = focus.diagramMermaid
  const sourceSelected = focus.diagramPath !== null
    && items.some(item => item.diagramPath === focus.diagramPath)
  if (src && sourceSelected) {
    for (const line of src.split('\n')) {
      const trimmed = line.trim()
      if (!trimmed || trimmed.startsWith('%%')) continue
      // Node declarations like `AgentChatDock["..."]`, `subgraph ViewStream`, `participant BoardClient`
      const nodeDecl = /^(?:subgraph\s+|participant\s+|actor\s+|class\s+)?([A-Za-z_][A-Za-z0-9_.-]{2,})(?:\s*[\[(<{]|\s+as\s+|\s*$)/.exec(trimmed)
      if (nodeDecl?.[1]) add(nodeDecl[1])
      // Technical English identifiers (CamelCase / snake_case / file.ext) inside labels
      const techMatches = trimmed.matchAll(/\b([A-Z][a-z0-9]+[A-Z][A-Za-z0-9]*|[A-Za-z][A-Za-z0-9_-]*\.(?:ts|tsx|js|mmd|json|py|md|sh)|[A-Z]{2,6})\b/g)
      for (const m of techMatches) {
        if (m[1]) add(m[1])
      }
      if (terms.length >= 36) break
    }
  }

  return terms.join(', ')
}

/** Structural slice matching DSH `ChatSnapshot.legacy`. */
export interface CompanionChatLegacySlice {
  readonly nodes: readonly ConversationNode[]
  readonly partial: PartialAssistant | null
  readonly runningCalls: readonly RunningToolCall[]
}

export interface AgentChatDockProps {
  readonly sessionId: string
  readonly running: boolean
  readonly legacy: CompanionChatLegacySlice | undefined
  readonly focus: DiagramChatFocus
  readonly wire: BoardClient
  readonly onSendMessage: (prompt: string) => Promise<boolean>
  readonly onStopSession?: (() => Promise<boolean>) | undefined
  readonly onClose: () => void
  readonly focusSignal?: number | undefined
  readonly onRemoveSelection?: ((key: string) => void) | undefined
  readonly onClearSelection?: (() => void) | undefined
  readonly t: (key: ArchModelLocaleKey) => string
  readonly imageHost?: AgentChatImageHost | undefined
  readonly pendingInteraction?: PendingInteractionView | undefined
  readonly onSubmitQuestionAnswer?: ((
    key: string,
    answers: readonly PendingQuestionAnswerItemView[],
  ) => Promise<void>) | undefined
  readonly onSubmitApprovalDecision?: ((
    key: string,
    decision: PendingApprovalDecisionView,
  ) => Promise<void>) | undefined
  readonly onRevealMainChat?: (() => Promise<{ readonly ok: boolean; readonly error?: string }>) | undefined
  readonly feedback?: {
    readonly available: boolean
    readonly open: () => Promise<boolean>
  } | undefined
  readonly pendingSubmissions?: readonly {
    readonly requestId: string
    readonly placement: string
    readonly text: string
    readonly attachments: readonly unknown[]
  }[] | undefined
}

export interface AgentChatImageHost {
  readonly capability: ChatConversationCapability | null
  readonly binding: SessionBinding | undefined
  readonly sessionId: string
  readonly uploadImages: boolean
  readonly eligible: boolean
  readonly permission: boolean
  readonly busy: boolean
  readonly limits?: ImageLimitsLike | undefined
  readonly loader: ChatImageLoader | null
  readonly renderImages?: ((props: {
    readonly images: readonly MessageImageSource[]
    readonly loadImage: MessageImageLoader
  }) => ReactNode) | undefined
}

interface DraftImage {
  readonly id: string
  readonly file: File
  readonly previewUrl: string
  readonly name: string
}

const CONTEXT_TAG_PREFIX = '[架构视图上下文:'

/** Compose outgoing message with an optional crisp single-line diagram focus header. */
export function composeDiagramChatPrompt(
  text: string,
  focus: DiagramChatFocus,
  attachContext: boolean,
): string {
  const trimmed = text.trim()
  if (!trimmed) return ''
  const items = selectionItemsOfFocus(focus)
  if (!attachContext || items.length === 0) return trimmed
  const groups = groupSelectionItems(items)
  const parts: string[] = []
  groups.forEach((group, index) => {
    parts.push(`.arch/${group.diagramPath}`)
    if (index === 0 && focus.activeProposalId !== null) {
      parts.push(`演进方案: ${focus.activeProposalId}`)
    }
    if (group.whole) parts.push('整图')
    if (group.nodes.length > 0) {
      parts.push(`选中节点: ${group.nodes.join(', ')}`)
    }
  })
  return `${CONTEXT_TAG_PREFIX} ${parts.join(' | ')}]\n${trimmed}`
}

/** Split our own auto-prepended diagram context tag from a user message for clean bubble display. */
export function splitDiagramContextHeader(raw: string): {
  readonly contextTag: string | null
  readonly body: string
} {
  if (!raw.startsWith(CONTEXT_TAG_PREFIX)) {
    return { contextTag: null, body: raw }
  }
  const nl = raw.indexOf('\n')
  if (nl < 0) return { contextTag: null, body: raw }
  const firstLine = raw.slice(0, nl).trim()
  if (!firstLine.endsWith(']')) return { contextTag: null, body: raw }
  return {
    contextTag: firstLine.slice(CONTEXT_TAG_PREFIX.length, -1).trim(),
    body: raw.slice(nl + 1),
  }
}

function extractTextFromContentBlocks(blocks: readonly unknown[] | undefined): string {
  if (!Array.isArray(blocks)) return ''
  const parts: string[] = []
  for (const block of blocks) {
    if (block !== null && typeof block === 'object' && 'type' in block) {
      const typed = block as { type?: unknown; text?: unknown }
      if (typed.type === 'text' && typeof typed.text === 'string') {
        parts.push(typed.text)
      }
    }
  }
  return parts.join('\n').trim()
}

function formatElapsed(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

function loadDockWidth(): number {
  if (typeof window === 'undefined' || !window.localStorage) return DEFAULT_CHAT_DOCK_WIDTH
  try {
    const raw = Number(window.localStorage.getItem(CHAT_DOCK_WIDTH_STORAGE_KEY))
    if (Number.isFinite(raw) && raw >= MIN_CHAT_DOCK_WIDTH && raw <= MAX_CHAT_DOCK_WIDTH) {
      return raw
    }
  } catch {
    // ignore
  }
  return DEFAULT_CHAT_DOCK_WIDTH
}

function engineLabelKey(engine: EffectiveVoiceEngine): ArchModelLocaleKey {
  switch (engine) {
    case 'host': return 'chat.voice.engineHost'
    case 'custom': return 'chat.voice.engineCustom'
    case 'browser': return 'chat.voice.engineBrowser'
    case 'unconfigured': return 'chat.voice.engineUnconfigured'
  }
}

function renderInlineMarkdown(text: string): ReactNode[] {
  const nodes: ReactNode[] = []
  const pattern = /(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\(https?:\/\/[^)]+\))/g
  let lastIndex = 0
  let match: RegExpExecArray | null
  let key = 0
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index))
    }
    const token = match[0]
    if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(<code key={key++} className={css.chatInlineCode}>{token.slice(1, -1)}</code>)
    } else if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(<strong key={key++}>{renderInlineMarkdown(token.slice(2, -2))}</strong>)
    } else if (token.startsWith('[')) {
      const sep = token.indexOf('](')
      const label = token.slice(1, sep)
      const href = token.slice(sep + 2, -1)
      nodes.push(
        <a key={key++} href={href} target="_blank" rel="noopener noreferrer" className={css.chatLink}>
          {label}
        </a>,
      )
    }
    lastIndex = match.index + token.length
  }
  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex))
  }
  return nodes
}

function CompactMarkdown({ text }: { readonly text: string }): ReactNode {
  const segments = text.split(/(```[\s\S]*?```)/g)
  return (
    <>
      {segments.map((segment, idx) => {
        if (segment.startsWith('```') && segment.endsWith('```')) {
          const inner = segment.slice(3, -3)
          const firstNl = inner.indexOf('\n')
          const code = firstNl >= 0 ? inner.slice(firstNl + 1) : inner
          return (
            <pre key={idx} className={css.chatCodeBlock}>
              <code>{code.replace(/\n$/, '')}</code>
            </pre>
          )
        }
        const lines = segment.split('\n')
        return (
          <div key={idx} className={css.chatTextSegment}>
            {lines.map((line, lineIdx) => {
              const heading = /^(#{1,4})\s+(.+)$/.exec(line)
              if (heading !== null) {
                return (
                  <div key={lineIdx} className={css.chatHeading}>
                    {renderInlineMarkdown(heading[2] ?? '')}
                  </div>
                )
              }
              const list = /^(\s*[-*+]|\s*\d+\.)\s+(.+)$/.exec(line)
              if (list !== null) {
                return (
                  <div key={lineIdx} className={css.chatListItem}>
                    <span className={css.chatListBullet}>{list[1]?.trim()}</span>
                    <span>{renderInlineMarkdown(list[2] ?? '')}</span>
                  </div>
                )
              }
              if (line.trim().length === 0) {
                return <div key={lineIdx} className={css.chatBlankLine} />
              }
              return <div key={lineIdx}>{renderInlineMarkdown(line)}</div>
            })}
          </div>
        )
      })}
    </>
  )
}

function AssistantBlocksView({
  blocks,
  t,
}: {
  readonly blocks: readonly AssistantBlock[]
  readonly t: (key: ArchModelLocaleKey) => string
}): ReactNode {
  const items: ReactNode[] = []
  blocks.forEach((block, idx) => {
    if (block.kind === 'reasoning' && block.text.trim().length > 0) {
      items.push(
        <details key={`r-${idx}`} className={css.chatReasoning}>
          <summary className={css.chatReasoningSummary}>
            {t('chat.reasoning')}
          </summary>
          <div className={css.chatReasoningBody}>{block.text}</div>
        </details>,
      )
    } else if (block.kind === 'text' && block.text.trim().length > 0) {
      items.push(
        <div key={`t-${idx}`} className={css.chatMarkdown}>
          <CompactMarkdown text={block.text} />
        </div>,
      )
    } else if (block.kind === 'tool-call') {
      items.push(
        <span key={`tc-${block.callId || idx}`} className={css.chatToolPill}>
          <TerminalSmallIcon size={11} />
          <span>{block.name}</span>
        </span>,
      )
    }
  })
  if (items.length === 0) return null
  return <>{items}</>
}

const displayScopeTokens = new WeakMap<object, number>()
let nextDisplayScopeToken = 0

function displayScopeToken(value: unknown): string {
  if (value === null || value === undefined) return 'none'
  if (typeof value === 'object' || typeof value === 'function') {
    const object = value as object
    const existing = displayScopeTokens.get(object)
    if (existing !== undefined) return String(existing)
    const token = ++nextDisplayScopeToken
    displayScopeTokens.set(object, token)
    return String(token)
  }
  return `v:${String(value)}`
}

function DurableImageThumb({
  source,
  loader,
  t,
}: {
  readonly source: Extract<MessageImageSource, { readonly attachment: unknown }>
  readonly loader: ChatImageLoader | null
  readonly t: (key: ArchModelLocaleKey) => string
}): ReactNode {
  const [url, setUrl] = useState<string | null>(null)
  const [failed, setFailed] = useState(false)
  const attachment = source.attachment
  const label = source.label ?? attachment.name ?? t('chat.image.fallbackName')
  useEffect(() => {
    let alive = true
    setUrl(null)
    setFailed(false)
    if (loader === null) {
      setFailed(true)
      return
    }
    loader.load(attachment).then(
      (resolved) => { if (alive) setUrl(resolved) },
      () => { if (alive) setFailed(true) },
    )
    return () => { alive = false }
  }, [attachment, loader])
  if (failed) {
    return <span className={css.chatImageFallback} data-arch-image-error>{label} · {t('chat.image.loadFailed')}</span>
  }
  if (url === null) return <span className={css.chatImageFallback}>{label}</span>
  return <img className={css.chatImageThumb} src={url} alt={label} onError={() => { setFailed(true) }} />
}

function PreviewImageThumb({
  source,
  t,
}: {
  readonly source: Extract<MessageImageSource, { readonly preview: unknown }>
  readonly t: (key: ArchModelLocaleKey) => string
}): ReactNode {
  const [failedUrl, setFailedUrl] = useState<string | null>(null)
  const name = source.preview.name ?? t('chat.image.fallbackName')
  if (failedUrl === source.preview.url) {
    return <span className={css.chatImageFallback}>{name} · {t('chat.image.loadFailed')}</span>
  }
  return (
    <img
      className={css.chatImageThumb}
      src={source.preview.url}
      alt={name}
      onError={() => { setFailedUrl(source.preview.url) }}
    />
  )
}

export function ChatImageGroup({
  images,
  imageHost,
  t,
}: {
  readonly images: readonly MessageImageSource[]
  readonly imageHost: AgentChatImageHost | undefined
  readonly t: (key: ArchModelLocaleKey) => string
}): ReactNode {
  if (images.length === 0) return null
  const loader = imageHost?.loader ?? null
  const displayScope = imageHost === undefined
    ? 'none'
    : [
      displayScopeToken(imageHost.sessionId),
      displayScopeToken(imageHost.binding),
      displayScopeToken(imageHost.capability),
      displayScopeToken(loader),
      displayScopeToken(imageHost.renderImages),
    ].join('.')
  const loadImage = ((attachment: Parameters<ChatImageLoader['load']>[0]) => (
    loader === null ? Promise.reject(new Error('image loader unavailable')) : loader.load(attachment)
  )) as MessageImageLoader
  if (loader !== null) {
    loadImage.peek = attachment => loader.peek(attachment)
  }
  if (imageHost?.renderImages !== undefined) {
    return (
      <div key={displayScope} className={css.chatImageGroup} data-arch-chat-images>
        {imageHost.renderImages({ images, loadImage })}
      </div>
    )
  }
  return (
    <div key={displayScope} className={css.chatImageGroup} data-arch-chat-images>
      {images.map((source, index) => {
        if ('preview' in source) {
          return <PreviewImageThumb key={`preview-${displayScope}-${index}`} source={source} t={t} />
        }
        return (
          <DurableImageThumb
            key={`durable-${displayScope}-${source.attachment.attachmentId}`}
            source={source}
            loader={loader}
            t={t}
          />
        )
      })}
    </div>
  )
}

function clipboardImageFiles(data: DataTransfer | null): File[] {
  if (data === null) return []
  const files = Array.from(data.files ?? [])
  const imageFiles = files.filter(file => file.type.startsWith('image/'))
  if (imageFiles.length > 0) return imageFiles
  const images: File[] = []
  for (const item of Array.from(data.items ?? [])) {
    if (item.kind !== 'file' || !item.type.startsWith('image/')) continue
    const file = item.getAsFile()
    if (file !== null) images.push(file)
  }
  return images
}

function PendingInteractionDetail({
  interaction,
  t,
  submitting,
  onAnswer,
  onApproval,
}: {
  readonly interaction: PendingInteractionView
  readonly t: (key: ArchModelLocaleKey) => string
  readonly submitting: boolean
  readonly onAnswer?: ((answers: readonly PendingQuestionAnswerItemView[]) => void) | undefined
  readonly onApproval?: ((decision: PendingApprovalDecisionView) => void) | undefined
}): ReactNode {
  const questions = (interaction.questions ?? []).filter(question => question.question.trim().length > 0)
  const [selectedByQuestion, setSelectedByQuestion] = useState<Record<string, readonly string[]>>({})
  useEffect(() => {
    setSelectedByQuestion({})
  }, [interaction.key])
  if (questions.length > 0) {
    const hasMultiSelect = questions.some(question => question.multiSelect === true)
    const allSelected = questions.every(question => (selectedByQuestion[question.id]?.length ?? 0) > 0)
    return (
      <div className={css.chatPendingContent} data-arch-pending-content>
        {questions.map((question, index) => {
          const options = (question.options ?? []).filter(option => option.label.trim().length > 0)
          const selected = selectedByQuestion[question.id] ?? []
          const choose = (label: string) => {
            if (submitting || onAnswer === undefined) return
            const nextSelection = question.multiSelect === true
              ? selected.includes(label)
                ? selected.filter(value => value !== label)
                : [...selected, label]
              : [label]
            const next = { ...selectedByQuestion, [question.id]: nextSelection }
            setSelectedByQuestion(next)
            if (question.multiSelect === true) return
            if (questions.length === 1) {
              onAnswer([{ id: question.id, selected: nextSelection }])
              return
            }
            if (!hasMultiSelect && questions.every(item => (next[item.id]?.length ?? 0) > 0)) {
              onAnswer(questions.map(item => ({ id: item.id, selected: [...(next[item.id] ?? [])] })))
            }
          }
          return (
            <div key={`${index}-${question.question}`} className={css.chatPendingQuestion} data-arch-pending-question>
              <div>{question.question}</div>
              {options.length > 0 && (
                <div className={css.chatPendingOptions} data-arch-pending-options>
                  {options.map((option, optionIndex) => (
                    <button
                      key={`${optionIndex}-${option.label}`}
                      type="button"
                      className={`${css.chatPendingOption} ${selected.includes(option.label) ? css.chatPendingOptionSelected : ''}`}
                      data-arch-pending-option={option.label}
                      aria-pressed={selected.includes(option.label)}
                      disabled={submitting || onAnswer === undefined}
                      onClick={() => { choose(option.label) }}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )
        })}
        {hasMultiSelect && (
          <div className={css.chatPendingActions}>
            <button
              type="button"
              className={css.chatPendingAction}
              data-arch-pending-submit-answer
              disabled={submitting || onAnswer === undefined || !allSelected}
              onClick={() => {
                if (submitting || onAnswer === undefined || !allSelected) return
                onAnswer(questions.map(question => ({
                  id: question.id,
                  selected: [...(selectedByQuestion[question.id] ?? [])],
                })))
              }}
            >
              {t('chat.pending.submitAnswer')}
            </button>
            {!allSelected && (
              <div className={css.chatPendingMeta} data-arch-pending-selection-hint>
                {t('chat.pending.selectOptions')}
              </div>
            )}
          </div>
        )}
      </div>
    )
  }
  const action = interaction.toolName?.trim() ?? ''
  const reason = (interaction.reason ?? interaction.displayReason?.en ?? '').trim()
  if (action.length > 0 || reason.length > 0 || interaction.kind === 'approval') {
    return (
      <div className={css.chatPendingContent} data-arch-pending-content>
        {action.length > 0 && (
          <div className={css.chatPendingMeta} data-arch-pending-approval-action>
            <span>{t('chat.pending.approvalAction')}: </span>
            <span>{action}</span>
          </div>
        )}
        {reason.length > 0 && (
          <div className={css.chatPendingMeta} data-arch-pending-approval-reason>
            <span>{t('chat.pending.approvalReason')}: </span>
            <span>{reason}</span>
          </div>
        )}
        {action.length === 0 && reason.length === 0 && (
          <div className={css.chatPendingMeta} data-arch-pending-placeholder>
            {t('chat.pending.unknownDetail')}
          </div>
        )}
        {interaction.kind === 'approval' && (
          <div className={css.chatPendingActions} data-arch-pending-approval-actions>
            <button
              type="button"
              className={css.chatPendingAction}
              data-arch-pending-approve
              disabled={submitting || onApproval === undefined}
              onClick={() => {
                if (submitting || onApproval === undefined) return
                onApproval('allowed-once')
              }}
            >
              {t('chat.pending.approve')}
            </button>
            <button
              type="button"
              className={css.chatPendingAction}
              data-arch-pending-reject
              disabled={submitting || onApproval === undefined}
              onClick={() => {
                if (submitting || onApproval === undefined) return
                onApproval('rejected')
              }}
            >
              {t('chat.pending.reject')}
            </button>
          </div>
        )}
      </div>
    )
  }
  return (
    <div className={css.chatPendingContent} data-arch-pending-placeholder>
      {t('chat.pending.unknownDetail')}
    </div>
  )
}

export function AgentChatDock(props: AgentChatDockProps): ReactNode {
  const {
    running,
    legacy,
    focus,
    wire,
    onSendMessage,
    onStopSession,
    onClose,
    focusSignal,
    onRemoveSelection,
    onClearSelection,
    t,
    imageHost,
    pendingInteraction,
    onSubmitQuestionAnswer,
    onSubmitApprovalDecision,
    onRevealMainChat,
    feedback,
    pendingSubmissions,
  } = props
  const [width, setWidth] = useState<number>(() => loadDockWidth())
  const [draft, setDraft] = useState('')
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState<string | null>(null)
  const [attachContext, setAttachContext] = useState(true)
  const [voiceSettingsOpen, setVoiceSettingsOpen] = useState(false)
  const [composerNotice, setComposerNotice] = useState<string | null>(null)
  const [pinnedToBottom, setPinnedToBottom] = useState(true)
  const [draftImages, setDraftImages] = useState<readonly DraftImage[]>([])
  const [uploads, setUploads] = useState<Readonly<Record<string, unknown>>>({})
  const [pendingCollapsed, setPendingCollapsed] = useState(false)
  const [pendingError, setPendingError] = useState<string | null>(null)
  const [pendingSubmitting, setPendingSubmitting] = useState(false)
  const [pendingAnswered, setPendingAnswered] = useState(false)
  const [pendingCanRetry, setPendingCanRetry] = useState(false)
  const pendingBusyRef = useRef(false)
  const pendingRetryRef = useRef<(() => void) | null>(null)
  const [feedbackError, setFeedbackError] = useState<string | null>(null)

  const scrollRef = useRef<HTMLDivElement | null>(null)
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)
  const resizingRef = useRef<{ startX: number; startWidth: number } | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const draftImagesRef = useRef(draftImages)

  useEffect(() => {
    if ((focusSignal ?? 0) > 0) {
      textareaRef.current?.focus()
    }
  }, [focusSignal])

  const draftOwnerCapability = imageHost?.capability ?? null
  const draftOwnerKey = imageHost?.sessionId ?? ''
  const previousDraftOwnerRef = useRef({ key: draftOwnerKey, capability: draftOwnerCapability })
  useEffect(() => {
    const previous = previousDraftOwnerRef.current
    if (previous.key !== draftOwnerKey || previous.capability !== draftOwnerCapability) {
      previousDraftOwnerRef.current = { key: draftOwnerKey, capability: draftOwnerCapability }
      draftImagesRef.current = []
      setDraftImages([])
    }
  }, [draftOwnerCapability, draftOwnerKey])
  useEffect(() => () => {
    if (draftOwnerCapability !== null) {
      for (const item of draftImagesRef.current) {
        try {
          draftOwnerCapability.conversation.releaseDraftAttachment(item.id as never)
        } catch {
          // Session teardown may already have released the draft registry.
        }
      }
    }
    draftImagesRef.current = []
  }, [draftOwnerCapability, draftOwnerKey])

  useEffect(() => {
    setPendingCollapsed(false)
    setPendingError(null)
    pendingBusyRef.current = false
    pendingRetryRef.current = null
    setPendingSubmitting(false)
    setPendingAnswered(false)
    setPendingCanRetry(false)
  }, [pendingInteraction?.key])

  const submitPending = (action: () => Promise<void>) => {
    if (pendingBusyRef.current) return
    pendingBusyRef.current = true
    pendingRetryRef.current = null
    setPendingSubmitting(true)
    setPendingCanRetry(false)
    setPendingError(null)
    void Promise.resolve().then(action).then(
      () => {
        pendingBusyRef.current = false
        pendingRetryRef.current = null
        setPendingSubmitting(false)
        setPendingAnswered(true)
        setPendingCanRetry(false)
        setPendingError(null)
      },
      () => {
        pendingBusyRef.current = false
        pendingRetryRef.current = () => { submitPending(action) }
        setPendingSubmitting(false)
        setPendingCanRetry(true)
        setPendingError(t('chat.pending.submitFailed'))
      },
    )
  }

  const uploadCapability = imageHost?.capability ?? null
  useEffect(() => {
    if (uploadCapability === null) {
      setUploads({})
      return
    }
    setUploads(uploadCapability.readUploads())
    return uploadCapability.subscribeUploads(() => { setUploads(uploadCapability.readUploads()) })
  }, [uploadCapability])

  useEffect(() => {
    const capability = imageHost?.capability ?? null
    if (capability === null || sending || draftImages.length === 0) return
    const failed = draftImages.filter((item) => {
      const upload = uploads[item.id] as { readonly status?: string } | undefined
      return upload?.status === 'error'
    })
    if (failed.length === 0) return
    for (const item of failed) {
      try {
        capability.conversation.releaseDraftAttachment(item.id as never)
      } catch {
        // Best-effort per-item release; a failed release must not keep sibling failures.
      }
    }
    const failedIds = new Set(failed.map(item => item.id))
    const next = draftImagesRef.current.filter(item => !failedIds.has(item.id))
    draftImagesRef.current = next
    setDraftImages(next)
    setSendError(t('chat.image.uploadFailed'))
  }, [draftImages, imageHost, sending, t, uploads])

  const canUploadImages = imageHost !== undefined
    && imageHost.capability !== null
    && imageHost.binding !== undefined
    && imageHost.permission
    && imageHost.eligible
    && !imageHost.busy

  const intakeImageFiles = useCallback((files: readonly File[], directories?: ReadonlySet<File>) => {
    if (imageHost === undefined || files.length === 0) return
    if (imageHost.capability === null) return
    if (sending) {
      setSendError(t('chat.image.notAvailable'))
      return
    }
    // Filter (image only; no directories) precedes session admission.
    const filtered = admitImageFiles(files, { directories })
    if (!filtered.ok) {
      setSendError(t(filtered.error ?? 'image.nonImage'))
      return
    }
    const capability = imageHost.capability
    if (capability === null || imageHost.binding === undefined) return
    const liveBusy = ['adjudicating', 'submitting', 'sending', 'unavailable'].includes(
      capability.readInputPhase(imageHost.binding),
    )
    if (!canUploadImages || !imageHost.eligible || !imageHost.permission
      || liveBusy || capability.readComposerBlock(imageHost.binding)) {
      setSendError(t('chat.image.notAvailable'))
      return
    }
    const existing = draftImagesRef.current
    const existingBytes = existing.reduce((sum, item) => sum + item.file.size, 0)
    const admission = admitImageFiles(files, {
      limits: imageHost.limits,
      directories,
      existingImageCount: existing.length,
      existingImageBytes: existingBytes,
    })
    if (!admission.ok) {
      setSendError(t(admission.error ?? 'image.nonImage'))
      return
    }
    setSendError(null)
    const created: DraftImage[] = []
    try {
      for (const file of admission.files) {
        const batch = capability.conversation.createDrafts(
          imageHost.sessionId as never,
          [file],
          imageHost.uploadImages,
        )
        const first = batch[0]
        if (first === undefined || first.kind !== 'image') {
          for (const item of batch) {
            try { capability.conversation.releaseDraftAttachment(item.id) } catch { /* best-effort */ }
          }
          throw new Error('image draft was not created')
        }
        created.push({ id: first.id, file, previewUrl: first.previewUrl, name: file.name })
      }
      const next = [...draftImagesRef.current, ...created]
      draftImagesRef.current = next
      setDraftImages(next)
    } catch {
      for (const item of created) {
        try { capability.conversation.releaseDraftAttachment(item.id as never) } catch { /* best-effort */ }
      }
      setSendError(t('chat.sendFailed'))
    }
  }, [canUploadImages, imageHost, sending, t])

  const voicePrompt = useMemo(() => buildDiagramVoicePrompt(focus), [focus])
  const selectionItems = useMemo(() => selectionItemsOfFocus(focus), [focus])
  const selectionGroups = useMemo(() => groupSelectionItems(selectionItems), [selectionItems])
  const sendTextRef = useRef<((rawText: string) => Promise<void>) | null>(null)

  const voice = useVoiceInput({
    wire,
    prompt: voicePrompt,
    onTranscript: (text, autoSend) => {
      if (autoSend) {
        const combined = draft.trim() ? `${draft.trim()} ${text}` : text
        if (running || sending) {
          setDraft(prev => (prev.trim() ? `${prev.trim()} ${text}` : text))
          setComposerNotice(t('chat.voice.autoFallbackBusy'))
          requestAnimationFrame(() => { textareaRef.current?.focus() })
          return
        }
        void sendTextRef.current?.(combined)
      } else {
        setDraft(prev => (prev.trim() ? `${prev.trim()} ${text}` : text))
        setComposerNotice(null)
        requestAnimationFrame(() => { textareaRef.current?.focus() })
      }
    },
  })

  const voiceBusy = voice.phase === 'recording' || voice.phase === 'transcribing'
  const voicePermissionBlocked = voice.permissionDenied === true
  const voiceUnavailable = voice.effectiveEngine === 'unconfigured' || voicePermissionBlocked
  const voiceUnavailableHint = voicePermissionBlocked
    ? t('chat.voice.permissionHint')
    : t('chat.voice.unavailableHint')
  const voiceUnavailableShort = voicePermissionBlocked
    ? t('chat.voice.permissionUnavailableShort')
    : t('chat.voice.unavailableShort')
  const imagesReady = draftImages.length > 0 && draftImages.every((item) => {
    if (imageHost?.uploadImages !== true) return true
    const upload = uploads[item.id] as { readonly status?: string } | undefined
    return upload === undefined || upload.status === 'ready'
  })
  const hasContent = draft.trim().length > 0 || imagesReady
  const canSend = hasContent && !sending && !voiceBusy

  const sendText = useCallback(async (rawText: string) => {
    const prompt = composeDiagramChatPrompt(rawText, focus, attachContext)
    if (sending || (rawText.trim().length === 0 && !imagesReady)) return
    setComposerNotice(null)
    setSending(true)
    setSendError(null)
    try {
      if (draftImages.length > 0) {
        const host = imageHost
        if (host === undefined || host.capability === null || host.binding === undefined) {
          setSendError(t('chat.image.hostUnavailable'))
          return
        }
        const attachmentIds = draftImages.map(item => item.id as never)
        // From here ownership of pre-accept release moves to sendPreparedImages,
        // so an unmount cannot revoke drafts after Host acceptance.
        draftImagesRef.current = []
        const result = await sendPreparedImages({
          capability: host.capability,
          binding: host.binding,
          attachmentIds,
          text: prompt,
          uploadImages: host.uploadImages,
        })
        if (result.ok) {
          // Accepted ids now belong to the official echo; never release them.
          draftImagesRef.current = []
          setDraftImages([])
          setDraft('')
          setPinnedToBottom(true)
        } else {
          // Unaccepted drafts were released; keep only the text draft.
          draftImagesRef.current = []
          setDraftImages([])
          setSendError(result.stage === 'upload' ? t('chat.image.uploadFailed') : t('chat.sendFailed'))
        }
        return
      }
      const ok = await onSendMessage(prompt)
      if (ok) {
        setDraft('')
        setPinnedToBottom(true)
      } else {
        setSendError(t('chat.sendFailed'))
      }
    } catch (err) {
      setSendError(err instanceof Error ? err.message : t('chat.sendFailed'))
    } finally {
      setSending(false)
    }
  }, [attachContext, draftImages, focus, imageHost, imagesReady, onSendMessage, sending, t])
  sendTextRef.current = sendText

  const engineBadgeText = useMemo(() => {
    if (voice.effectiveEngine === 'custom') {
      const modelName = voice.config.customModel.trim() || voice.status?.defaultCustomModel?.trim()
      if (modelName && modelName !== 'whisper-1') return modelName
    }
    return t(engineLabelKey(voice.effectiveEngine))
  }, [t, voice.config.customModel, voice.effectiveEngine, voice.status?.defaultCustomModel])

  // Auto-scroll when pinned to bottom
  const nodes = legacy?.nodes ?? []
  const partial = legacy?.partial ?? null
  const runningCalls = legacy?.runningCalls ?? []

  const streamSignature = useMemo(() => {
    const lastNode = nodes.length > 0 ? nodes[nodes.length - 1] : undefined
    const partialLen = partial?.blocks.reduce((sum: number, b: AssistantBlock) => (
      sum + (b.kind === 'text' || b.kind === 'reasoning' ? b.text.length : 1)
    ), 0) ?? 0
    return `${nodes.length}:${lastNode?.seq ?? 0}:${partialLen}:${runningCalls.length}:${running ? 1 : 0}`
  }, [nodes, partial, runningCalls.length, running])

  useEffect(() => {
    if (!pinnedToBottom) return
    const el = scrollRef.current
    if (el !== null) {
      el.scrollTop = el.scrollHeight
    }
  }, [pinnedToBottom, streamSignature])

  const handleScroll = useCallback(() => {
    const el = scrollRef.current
    if (el === null) return
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight
    setPinnedToBottom(distanceFromBottom <= 36)
  }, [])

  // Resize handle drag
  const handleResizeStart = useCallback((ev: ReactMouseEvent<HTMLDivElement>) => {
    ev.preventDefault()
    resizingRef.current = { startX: ev.clientX, startWidth: width }
    const onMove = (moveEvent: MouseEvent): void => {
      const state = resizingRef.current
      if (state === null) return
      const delta = state.startX - moveEvent.clientX
      const next = Math.max(MIN_CHAT_DOCK_WIDTH, Math.min(MAX_CHAT_DOCK_WIDTH, Math.round(state.startWidth + delta)))
      setWidth(next)
    }
    const onUp = (): void => {
      resizingRef.current = null
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
      setWidth((finalW) => {
        try { window.localStorage.setItem(CHAT_DOCK_WIDTH_STORAGE_KEY, String(finalW)) } catch { /* ignore */ }
        return finalW
      })
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
  }, [width])

  const handleKeyDown = useCallback((ev: KeyboardEvent<HTMLTextAreaElement>) => {
    if (ev.nativeEvent.isComposing || ev.keyCode === 229) return
    if (ev.key === 'Enter' && !ev.shiftKey) {
      ev.preventDefault()
      if (canSend) void sendText(draft)
    } else if (ev.key === 'Escape' && voice.phase === 'recording') {
      ev.preventDefault()
      voice.cancel()
    }
  }, [canSend, draft, sendText, voice])

  const visibleMessages = useMemo(() => {
    const out: ReactNode[] = []
    for (const node of nodes) {
      if (node.kind === 'user' || node.kind === 'steering') {
        const text = extractTextFromContentBlocks(node.content as readonly unknown[])
        const nodeImages = collectContentImages(node.content as readonly unknown[])
        if (!text && nodeImages.length === 0) continue
        const { contextTag, body } = splitDiagramContextHeader(text)
        out.push(
          <div key={`u-${node.seq}`} className={css.chatMsgUser}>
            {contextTag !== null && (
              <div className={css.chatMsgContextTag}>
                <FileTargetIcon size={11} />
                <span>{contextTag}</span>
              </div>
            )}
            <ChatImageGroup images={nodeImages} imageHost={imageHost} t={t} />
            {body.length > 0 && <div className={css.chatMsgUserBody}>{body}</div>}
          </div>,
        )
      } else if (node.kind === 'assistant') {
        const assistantImages = collectAssistantImages(node.blocks)
        const content = (
          <>
            <AssistantBlocksView blocks={node.blocks} t={t} />
            <ChatImageGroup images={assistantImages} imageHost={imageHost} t={t} />
          </>
        )
        const hasVisible = node.blocks.some((b: AssistantBlock) =>
          (b.kind === 'text' && b.text.trim().length > 0)
          || (b.kind === 'reasoning' && b.text.trim().length > 0)
          || b.kind === 'tool-call'
          || (b.kind === 'image' && collectAssistantImages([b]).length > 0))
        if (!hasVisible) continue
        out.push(
          <div key={`a-${node.seq}`} className={css.chatMsgAssistant}>
            {content}
            {node.interrupted && (
              <span className={css.chatInterruptedTag}>{t('chat.interrupted')}</span>
            )}
          </div>,
        )
      } else if (node.kind === 'tool-result') {
        out.push(
          <div
            key={`tr-${node.seq}`}
            className={`${css.chatToolRow} ${node.isError ? css.chatToolRowError : ''}`}
            title={node.name}
          >
            <span className={css.chatToolRowIcon}>
              {node.isError ? <CloseSmallIcon size={11} /> : <CheckSmallIcon size={11} />}
            </span>
            <span className={css.chatToolName}>{node.name || 'tool'}</span>
          </div>,
        )
      } else if (node.kind === 'turn-error') {
        out.push(
          <div key={`err-${node.seq}`} className={css.chatTurnError}>
            {node.message || node.code || t('chat.turnError')}
          </div>,
        )
      }
    }
    return out
  }, [imageHost, nodes, t])

  const pendingEchoes = useMemo(() => {
    return collectPendingEchoes(pendingSubmissions ?? [])
      .filter(echo => !nodes.some(node => nodeCarriesRequestId(node, echo.requestId)))
  }, [nodes, pendingSubmissions])

  const pendingKind = classifyPendingInteraction(pendingInteraction?.kind)

  return (
    <aside
      className={css.chatDock}
      style={{ width }}
      data-arch-chat-dock
      data-drop-zone
      aria-label={t('chat.title')}
      onDragOver={(ev) => {
        ev.preventDefault()
        ev.stopPropagation()
      }}
      onDrop={(ev) => {
        ev.preventDefault()
        ev.stopPropagation()
        if (ev.dataTransfer === null) return
        const items = Array.from(ev.dataTransfer.items ?? [])
        const hasDirectory = items.some((item) => {
          const entry = (item as DataTransferItem & { webkitGetAsEntry?: () => { isDirectory?: boolean } | null })
            .webkitGetAsEntry?.()
          return entry?.isDirectory === true
        })
        if (hasDirectory) {
          if (imageHost !== undefined && imageHost.capability !== null) {
            setSendError(t('image.directory'))
          }
          return
        }
        const directories = new Set<File>()
        for (const item of items) {
          const entry = (item as DataTransferItem & { webkitGetAsEntry?: () => { isDirectory?: boolean } | null })
            .webkitGetAsEntry?.()
          if (entry?.isDirectory === true) {
            const file = item.getAsFile()
            if (file !== null) directories.add(file)
          }
        }
        intakeImageFiles(Array.from(ev.dataTransfer.files), directories)
      }}
      onPaste={(ev) => {
        if (imageHost === undefined || imageHost.capability === null || imageHost.binding === undefined) return
        const files = clipboardImageFiles(ev.clipboardData)
        if (files.length === 0) return
        ev.preventDefault()
        intakeImageFiles(files)
      }}
    >
      <div
        className={css.chatResizeHandle}
        onMouseDown={handleResizeStart}
        title={t('chat.resizeTooltip')}
        role="separator"
        aria-orientation="vertical"
      />

      {pendingInteraction !== undefined && !pendingAnswered && (
        <div
          className={`${css.chatPendingCard} ${pendingCollapsed ? css.chatPendingCardCollapsed : ''}`}
          data-arch-pending-card
          data-pending-kind={pendingKind}
          aria-busy={pendingSubmitting}
          role="status"
        >
          <div className={css.chatPendingRow}>
            <span className={css.chatPendingLabel}>
              {pendingKind === 'approval'
                ? t('chat.pending.approval')
                : pendingKind === 'question'
                  ? t('chat.pending.question')
                  : t('chat.pending.unknown')}
            </span>
            <button
              type="button"
              className={css.chatPendingToggle}
              aria-expanded={!pendingCollapsed}
              onClick={() => { setPendingCollapsed(value => !value) }}
            >
              {pendingCollapsed ? t('chat.pending.expand') : t('chat.pending.collapse')}
            </button>
            {!pendingCollapsed && (
              <button
                type="button"
                className={css.chatPendingReveal}
                onClick={() => {
                  setPendingError(null)
                  if (onRevealMainChat === undefined) {
                    setPendingError(t('chat.pending.revealFailed'))
                    return
                  }
                  void onRevealMainChat().then(
                    (result) => { if (!result.ok) setPendingError(t('chat.pending.revealFailed')) },
                    () => { setPendingError(t('chat.pending.revealFailed')) },
                  )
                }}
              >
                {t('chat.pending.reveal')}
              </button>
            )}
          </div>
          {!pendingCollapsed && (
            <PendingInteractionDetail
              interaction={pendingInteraction}
              t={t}
              submitting={pendingSubmitting}
              onAnswer={onSubmitQuestionAnswer === undefined
                ? undefined
                : (answers) => {
                    submitPending(() => onSubmitQuestionAnswer(pendingInteraction.key, answers))
                  }}
              onApproval={onSubmitApprovalDecision === undefined
                ? undefined
                : (decision) => {
                    submitPending(() => onSubmitApprovalDecision(pendingInteraction.key, decision))
                  }}
            />
          )}
          {!pendingCollapsed && pendingSubmitting && (
            <div className={css.chatPendingMeta} data-arch-pending-submitting>
              {t('chat.pending.submitting')}
            </div>
          )}
          {pendingError !== null && (
            <div className={css.chatErrorBanner} role="alert" data-arch-pending-error>
              <span>{pendingError}</span>
            </div>
          )}
          {!pendingCollapsed && pendingCanRetry && !pendingSubmitting && (
            <button
              type="button"
              className={css.chatPendingReveal}
              data-arch-pending-retry
              onClick={() => {
                const retry = pendingRetryRef.current
                if (retry !== null) retry()
              }}
            >
              {t('chat.pending.retry')}
            </button>
          )}
        </div>
      )}

      <div className={css.chatHeader}>
        <div className={css.chatHeaderLeft}>
          <span className={`${css.chatStatusDot} ${running ? css.chatStatusDotRunning : ''}`} />
          <span className={css.chatTitle}>{t('chat.title')}</span>
          <span className={css.chatStatusLabel}>
            {running ? t('chat.statusRunning') : t('chat.statusIdle')}
          </span>
        </div>
        {feedback?.available === true && (
          <button
            type="button"
            className={css.chatFeedbackBtn}
            data-arch-chat-feedback-btn
            onClick={() => {
              setFeedbackError(null)
              void Promise.resolve(feedback.open()).then(
                (opened) => { if (!opened) setFeedbackError(t('chat.feedbackFailed')) },
                () => { setFeedbackError(t('chat.feedbackFailed')) },
              )
            }}
          >
            {t('chat.feedback')}
          </button>
        )}
        <button
          type="button"
          className={css.chatCloseBtn}
          onClick={onClose}
          title={t('chat.close')}
          aria-label={t('chat.close')}
        >
          <CloseSmallIcon size={13} />
        </button>
      </div>

      {feedbackError !== null && (
        <div className={css.chatErrorBanner} role="alert" data-arch-feedback-error>
          <span>{feedbackError}</span>
        </div>
      )}

      <div
        ref={scrollRef}
        className={css.chatMessages}
        onScroll={handleScroll}
        data-arch-chat-messages
      >
        {visibleMessages.length === 0 && pendingEchoes.length === 0 && partial === null && runningCalls.length === 0 ? (
          <div className={css.chatEmpty}>
            <div className={css.chatEmptyTitle}>{t('chat.emptyTitle')}</div>
            <div className={css.chatEmptyHint}>{t('chat.emptyHint')}</div>
          </div>
        ) : (
          <>
            {visibleMessages}
            {pendingEchoes.map((echo) => {
              const { contextTag, body } = splitDiagramContextHeader(echo.text)
              return (
                <div key={`echo-${echo.requestId}`} className={css.chatMsgUser} data-arch-pending-echo>
                  {contextTag !== null && (
                    <div className={css.chatMsgContextTag}>
                      <FileTargetIcon size={11} />
                      <span>{contextTag}</span>
                    </div>
                  )}
                  <ChatImageGroup images={echo.images} imageHost={imageHost} t={t} />
                  {body.length > 0 && <div className={css.chatMsgUserBody}>{body}</div>}
                </div>
              )
            })}
            {partial !== null && (
              <div className={`${css.chatMsgAssistant} ${css.chatMsgStreaming}`}>
                <AssistantBlocksView blocks={partial.blocks} t={t} />
              </div>
            )}
            {runningCalls.map(call => (
              <div key={`rc-${call.callId}`} className={`${css.chatToolRow} ${css.chatToolRowRunning}`}>
                <span className={css.chatSpinner}>◌</span>
                <span className={css.chatToolName}>{call.name}</span>
              </div>
            ))}
          </>
        )}
      </div>

      {!pinnedToBottom && (
        <button
          type="button"
          className={css.chatJumpBottom}
          onClick={() => {
            setPinnedToBottom(true)
            if (scrollRef.current !== null) {
              scrollRef.current.scrollTop = scrollRef.current.scrollHeight
            }
          }}
        >
          ↓ {t('chat.jumpBottom')}
        </button>
      )}

      {voiceSettingsOpen && (
        <div className={css.voiceSettingsPopover} data-arch-voice-settings>
          <div className={css.voiceSettingsHeader}>
            <span>{t('chat.voice.settingsTitle')}</span>
            <button
              type="button"
              className={css.chatCloseBtn}
              onClick={() => { setVoiceSettingsOpen(false) }}
              aria-label={t('chat.close')}
            >
              <CloseSmallIcon size={13} />
            </button>
          </div>
          <div
            className={`${css.voiceStatusLine} ${voiceUnavailable ? css.voiceStatusUnavailable : ''}`}
            data-arch-voice-engine-label
          >
            <span>
              {t('chat.voice.currentEngine')}: {voice.effectiveEngine === 'unconfigured' ? t('chat.voice.engineUnconfigured') : engineBadgeText}
            </span>
            {voiceUnavailable && (
              <span>{voiceUnavailableHint}</span>
            )}
          </div>
          <label className={css.voiceField}>
            <span>{t('chat.voice.engineLabel')}</span>
            <select
              className={css.voiceSelect}
              value={voice.config.providerMode}
              onChange={(ev) => {
                voice.updateConfig({ providerMode: ev.target.value as VoiceProviderMode })
              }}
            >
              <option value="auto">{t('chat.voice.modeAuto')}</option>
              <option value="host" disabled={!voice.status?.hostSpeechAvailable}>
                {t('chat.voice.modeHost')}
                {!voice.status?.hostSpeechAvailable ? ` (${t('chat.voice.notInstalled')})` : ''}
              </option>
              <option value="custom">{t('chat.voice.modeCustom')}</option>
              <option value="browser" disabled={!voice.hasBrowserSpeech}>
                {t('chat.voice.modeBrowser')}
              </option>
            </select>
          </label>
          <label className={css.voiceField}>
            <span>{t('chat.voice.languageLabel')}</span>
            <select
              className={css.voiceSelect}
              value={voice.config.language}
              onChange={(ev) => { voice.updateConfig({ language: ev.target.value }) }}
            >
              <option value="zh">中文 (zh)</option>
              <option value="en">English (en)</option>
              <option value="auto">{t('chat.voice.langAuto')}</option>
            </select>
          </label>
          <label className={css.voiceField}>
            <span>{t('chat.voice.endpointLabel')}</span>
            <input
              type="text"
              className={css.voiceInput}
              value={voice.config.customEndpoint}
              onChange={(ev) => { voice.updateConfig({ customEndpoint: ev.target.value }) }}
              placeholder={
                voice.status?.customAsrConfigured
                  ? t('chat.voice.endpointConfiguredByHost')
                  : 'https://api.openai.com/v1/audio/transcriptions'
              }
            />
          </label>
          <div className={css.voiceFieldRow}>
            <label className={css.voiceField}>
              <span>{t('chat.voice.modelLabel')}</span>
              <input
                type="text"
                className={css.voiceInput}
                value={voice.config.customModel}
                onChange={(ev) => { voice.updateConfig({ customModel: ev.target.value }) }}
                placeholder={voice.status?.defaultCustomModel ?? 'whisper-1'}
              />
            </label>
            <label className={css.voiceField}>
              <span>{t('chat.voice.apiKeyLabel')}</span>
              <input
                type="password"
                className={css.voiceInput}
                value={voice.config.customApiKey}
                onChange={(ev) => { voice.updateConfig({ customApiKey: ev.target.value }) }}
                placeholder={t('chat.voice.optional')}
              />
            </label>
          </div>
          <label className={css.voiceCheckbox}>
            <input
              type="checkbox"
              checked={voice.config.autoSend}
              onChange={(ev) => { voice.updateConfig({ autoSend: ev.target.checked }) }}
            />
            <span>{t('chat.voice.autoSend')}</span>
          </label>
        </div>
      )}

      <div className={css.chatComposer}>
        {voice.phase === 'recording' && (
          <div className={css.voiceLiveBanner} data-arch-voice-recording>
            <span className={css.voicePulseDot} />
            <span className={css.voiceLiveTimer}>
              {t('chat.voice.recording')} {formatElapsed(voice.elapsedSec)}
            </span>
            {voice.interimText && (
              <span className={css.voiceInterimText}>{voice.interimText}</span>
            )}
            <button
              type="button"
              className={css.voiceCancelLink}
              onClick={voice.cancel}
            >
              {t('chat.voice.cancel')}
            </button>
          </div>
        )}

        {voice.phase === 'transcribing' && (
          <div className={css.voiceLiveBanner}>
            <span className={css.chatSpinner}>◌</span>
            <span>{t('chat.voice.transcribing')}</span>
            <button
              type="button"
              className={css.voiceCancelLink}
              onClick={voice.cancel}
            >
              {t('chat.voice.cancel')}
            </button>
          </div>
        )}

        {(voice.error !== null || sendError !== null) && (
          <div className={css.chatErrorBanner}>
            <span>{voice.error ?? sendError}</span>
            <button
              type="button"
              className={css.chatCloseBtn}
              onClick={() => {
                voice.clearError()
                setSendError(null)
              }}
              aria-label={t('chat.close')}
            >
              <CloseSmallIcon size={12} />
            </button>
          </div>
        )}

        <div className={css.chatComposerCard}>
          {composerNotice !== null && (
            <div className={css.chatComposerNotice} role="status" data-arch-composer-notice>
              <span>{composerNotice}</span>
              <button
                type="button"
                className={css.chatNoticeClose}
                onClick={() => { setComposerNotice(null) }}
                aria-label={t('chat.close')}
              >
                <CloseSmallIcon size={11} />
              </button>
            </div>
          )}
          {selectionGroups.length > 0 && (
            <div
              className={`${css.chatContextRow} ${css.chatContextShelf} ${selectionItems.length === 1 ? css.chatContextShelfCompact : ''}`}
              data-arch-selection-context
              data-arch-selection-count={selectionItems.length}
              data-arch-selection-compact={selectionItems.length === 1 ? 'true' : undefined}
              role="group"
              aria-label={t('selection.shelf')}
            >
              <span className={css.chatContextCount} data-arch-selection-count-label>
                {selectionItems.length}/12
              </span>
              <button
                type="button"
                className={`${css.chatContextChip} ${attachContext ? css.chatContextChipOn : ''}`}
                onClick={() => { setAttachContext(v => !v) }}
                title={t('chat.contextTooltip')}
                data-arch-chat-context-toggle
              >
                <FileTargetIcon size={11} />
                <span>{attachContext ? t('chat.contextOn') : t('chat.contextOff')}</span>
              </button>
              {selectionGroups.map(group => (
                <span
                  key={group.diagramPath}
                  className={css.chatContextGroup}
                  data-arch-selection-group={group.diagramPath}
                >
                  <span className={css.chatContextPath}>.arch/{group.diagramPath}</span>
                  {group.whole && (
                    <button
                      type="button"
                      className={css.chatSelectionChip}
                      data-arch-selection-remove
                      data-arch-selection-key={selectionItemKey({ kind: 'diagram', diagramPath: group.diagramPath })}
                      onClick={() => { onRemoveSelection?.(selectionItemKey({ kind: 'diagram', diagramPath: group.diagramPath })) }}
                    >
                      {t('chat.whole')} ×
                    </button>
                  )}
                  {group.nodes.map(nodeId => {
                    const key = selectionItemKey({ kind: 'node', diagramPath: group.diagramPath, nodeId })
                    return (
                      <button
                        key={key}
                        type="button"
                        className={css.chatSelectionChip}
                        data-arch-selection-remove
                        data-arch-selection-key={key}
                        onClick={() => { onRemoveSelection?.(key) }}
                      >
                        {nodeId} ×
                      </button>
                    )
                  })}
                </span>
              ))}
              <button
                type="button"
                className={css.chatSelectionClear}
                data-arch-selection-clear
                onClick={() => { onClearSelection?.() }}
              >
                {t('chat.clearSelection')}
              </button>
            </div>
          )}

          {imageHost !== undefined && imageHost.capability === null && (
            <div className={css.chatImageHint} data-arch-image-unavailable>
              {t('chat.image.hostUnavailable')}
            </div>
          )}

          {draftImages.length > 0 && (
            <div
              className={css.chatImageTray}
              data-arch-image-tray
              data-arch-upload-tray={imageHost?.uploadImages === true && draftImages.some(item => uploads[item.id] !== undefined) ? 'true' : undefined}
              role="group"
              aria-label={t('chat.image.tray')}
            >
              <span className={css.chatImageCount} data-arch-image-count>
                {t('chat.image.count')} {draftImages.length}
              </span>
              <div className={css.chatImageStrip}>
                {draftImages.map(item => {
                  const upload = imageHost?.uploadImages === true
                    ? uploads[item.id] as { status?: string } | undefined
                    : undefined
                  const status = upload === undefined
                    ? undefined
                    : upload.status === 'ready'
                      ? 'ready'
                      : upload.status === 'error'
                        ? 'error'
                        : 'uploading'
                  return (
                    <span key={item.id} className={css.chatImageChip}>
                      {item.previewUrl.length > 0 && (
                        <img className={css.chatImageChipThumb} src={item.previewUrl} alt={item.name} />
                      )}
                      <span className={css.chatImageChipName}>{item.name}</span>
                      {status !== undefined && (
                        <span className={css.chatImageChipStatus} data-arch-upload-status={status}>
                          {status === 'uploading'
                            ? t('chat.image.uploading')
                            : status === 'ready'
                              ? t('chat.image.uploadReady')
                              : t('chat.image.uploadFailed')}
                        </span>
                      )}
                      <button
                        type="button"
                        className={css.chatImageRemove}
                        aria-label={`${t('chat.image.remove')} ${item.name}`}
                        disabled={sending}
                        onClick={() => {
                          if (imageHost?.capability !== null && imageHost?.capability !== undefined) {
                            try {
                              imageHost.capability.conversation.releaseDraftAttachment(item.id as never)
                            } catch {
                              // Draft may already be gone with its binding.
                            }
                          }
                          const next = draftImagesRef.current.filter(entry => entry.id !== item.id)
                          draftImagesRef.current = next
                          setDraftImages(next)
                        }}
                      >
                        ×
                      </button>
                    </span>
                  )
                })}
              </div>
            </div>
          )}

          <textarea
            ref={textareaRef}
            className={css.chatTextarea}
            rows={3}
            value={draft}
            onChange={(ev) => { setDraft(ev.target.value) }}
            onKeyDown={handleKeyDown}
            placeholder={t('chat.placeholder')}
            disabled={sending}
            data-arch-chat-input
          />

          <div className={css.chatComposerActions} data-arch-composer-toolbar>
            <div className={css.chatVoiceControls} data-arch-chat-toolbar-left>
              {canUploadImages && (
                <>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept={(imageHost?.limits?.mediaTypes ?? ['image/png', 'image/jpeg', 'image/webp', 'image/gif']).join(',')}
                    multiple
                    hidden
                    data-arch-image-input
                    onChange={(ev) => {
                      const picked = Array.from(ev.target.files ?? [])
                      ev.target.value = ''
                      intakeImageFiles(picked)
                    }}
                  />
                  <button
                    type="button"
                    className={css.chatImageAddBtn}
                    onClick={() => { fileInputRef.current?.click() }}
                    title={t('chat.image.add')}
                    aria-label={t('chat.image.add')}
                    disabled={sending}
                    data-arch-image-add-btn
                  >
                    <ImagePlusIcon size={13} />
                  </button>
                </>
              )}
              <button
                type="button"
                className={`${css.chatVoiceBtn} ${voice.phase === 'recording' ? css.chatVoiceBtnRecording : ''} ${voiceUnavailable ? css.chatVoiceBtnUnavailable : ''}`}
                onClick={() => {
                  if (voiceUnavailable) {
                    setComposerNotice(voiceUnavailableHint)
                    void voice.start()
                  } else if (voice.phase === 'recording') voice.stop()
                  else if (voice.phase === 'idle') void voice.start()
                }}
                aria-disabled={voiceUnavailable || voice.phase === 'transcribing'}
                title={voiceUnavailable
                  ? voiceUnavailableHint
                  : voice.phase === 'recording'
                    ? t('chat.voice.stopRecordingTooltip')
                    : voice.phase === 'transcribing'
                      ? t('chat.voice.transcribing')
                      : t('chat.voice.startTooltip')}
                aria-label={voiceUnavailable
                  ? voiceUnavailableHint
                  : voice.phase === 'recording'
                    ? t('chat.voice.stopRecording')
                    : voice.phase === 'transcribing'
                      ? t('chat.voice.transcribing')
                      : t('chat.voice.start')}
                data-arch-voice-btn
                data-arch-voice-state={voiceUnavailable ? 'unavailable' : voice.phase}
                data-arch-voice-action={voice.phase === 'recording'
                  ? 'stop-recording'
                  : voice.phase === 'transcribing'
                    ? 'transcribing'
                    : 'start-voice'}
              >
                {voice.phase === 'recording' ? (
                  <>
                    <VoiceStopIcon size={12} />
                    <span className={css.chatToolbarLabel}>{t('chat.voice.stopRecordingShort')}</span>
                  </>
                ) : voice.phase === 'transcribing' ? (
                  <>
                    <span className={css.chatSpinner}>◌</span>
                    <span className={css.chatToolbarLabel}>{t('chat.voice.transcribingShort')}</span>
                  </>
                ) : (
                  <>
                    <MicIcon size={13} />
                    <span className={css.chatToolbarLabel}>
                      {voiceUnavailable ? voiceUnavailableShort : t('chat.voice.start')}
                    </span>
                  </>
                )}
                {voiceUnavailable && (
                  <span
                    className={css.chatVoiceUnavailableDot}
                    data-arch-voice-unavailable
                    aria-hidden="true"
                  >
                    !
                  </span>
                )}
              </button>
              <button
                type="button"
                className={`${css.chatVoiceGearBtn} ${voiceSettingsOpen ? css.chatVoiceGearBtnActive : ''}`}
                onClick={() => { setVoiceSettingsOpen(v => !v) }}
                title={t('chat.voice.settingsTitle')}
                aria-label={t('chat.voice.settingsTitle')}
                data-arch-voice-settings-btn
              >
                <SlidersIcon size={12} />
              </button>
            </div>

            <div className={css.chatSubmitControls} data-arch-chat-toolbar-right>
              {onStopSession !== undefined && (
                <div className={css.chatStopSlot} data-arch-chat-stop-slot>
                  {running && (
                    <button
                      type="button"
                      className={css.chatStopBtn}
                      onClick={() => { void onStopSession() }}
                      title={t('chat.stopGenerationTooltip')}
                      aria-label={t('chat.stopGeneration')}
                      data-arch-chat-stop-btn
                    >
                      <StopSquareIcon size={11} />
                      <span className={css.chatToolbarLabel}>{t('chat.stopGenerationShort')}</span>
                    </button>
                  )}
                </div>
              )}
              <button
                type="button"
                className={css.chatSendBtn}
                onClick={() => { if (canSend) void sendText(draft) }}
                disabled={!canSend}
                title={sending ? t('chat.sendingTooltip') : t('chat.send')}
                aria-label={sending ? t('chat.sending') : t('chat.send')}
                data-arch-chat-send-btn
              >
                {sending ? <span className={css.chatSpinner}>◌</span> : <SendArrowIcon size={14} />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </aside>
  )
}
