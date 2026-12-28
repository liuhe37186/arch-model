// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { AgentChatDock, type AgentChatDockProps } from '../src/ui/AgentChatDock.tsx'
import { zh, type ArchModelLocaleKey } from '../src/ui/locales.ts'

const t = (key: ArchModelLocaleKey): string => zh[key]

const voiceMock = vi.hoisted(() => ({
  current: null as unknown,
  onTranscript: null as ((text: string, autoSend: boolean) => void) | null,
}))

vi.mock('../src/ui/voice-recorder.ts', () => ({
  useVoiceInput: (options: { onTranscript: (text: string, autoSend: boolean) => void }) => {
    voiceMock.onTranscript = options.onTranscript
    return voiceMock.current
  },
}))

interface MockVoice {
  phase: 'idle' | 'recording' | 'transcribing'
  elapsedSec: number
  interimText: string
  error: string | null
  permissionDenied?: boolean
  status: {
    hostSpeechAvailable: boolean
    hostSpeechProviders: []
    customAsrConfigured: boolean
    defaultCustomModel: string
  }
  config: {
    providerMode: 'auto' | 'host' | 'custom' | 'browser'
    customEndpoint: string
    customApiKey: string
    customModel: string
    language: string
    autoSend: boolean
  }
  effectiveEngine: 'host' | 'custom' | 'browser' | 'unconfigured'
  hasBrowserSpeech: boolean
  updateConfig: ReturnType<typeof vi.fn>
  clearError: ReturnType<typeof vi.fn>
  start: ReturnType<typeof vi.fn>
  stop: ReturnType<typeof vi.fn>
  cancel: ReturnType<typeof vi.fn>
}

function makeVoice(overrides: Partial<MockVoice> = {}): MockVoice {
  return {
    phase: 'idle',
    elapsedSec: 0,
    interimText: '',
    error: null,
    permissionDenied: false,
    status: {
      hostSpeechAvailable: false,
      hostSpeechProviders: [],
      customAsrConfigured: false,
      defaultCustomModel: 'whisper-1',
    },
    config: {
      providerMode: 'browser',
      customEndpoint: '',
      customApiKey: '',
      customModel: '',
      language: 'zh',
      autoSend: false,
    },
    effectiveEngine: 'browser',
    hasBrowserSpeech: true,
    updateConfig: vi.fn(),
    clearError: vi.fn(),
    start: vi.fn(),
    stop: vi.fn(),
    cancel: vi.fn(),
    ...overrides,
  }
}

function renderDock(overrides: Partial<AgentChatDockProps> = {}) {
  const onSendMessage = vi.fn(async () => true)
  const onStopSession = vi.fn(async () => true)
  const rendered = render(
    <AgentChatDock
      sessionId="s1"
      running={false}
      legacy={{ nodes: [], partial: null, runningCalls: [] }}
      focus={{ diagramPath: null, selectedTargets: [], activeProposalId: null }}
      wire={{ getVoiceStatus: vi.fn(async () => ({ ok: false, error: { code: 'unavailable', message: 'no voice' } })) } as never}
      onSendMessage={onSendMessage}
      onStopSession={onStopSession}
      onClose={vi.fn()}
      t={t}
      {...overrides}
    />,
  )
  return { ...rendered, onSendMessage, onStopSession }
}

function emitTranscript(text: string, autoSend: boolean): void {
  voiceMock.onTranscript?.(text, autoSend)
}

function pendingSend() {
  let resolve!: (value: boolean) => void
  const promise = new Promise<boolean>((res) => { resolve = res })
  return { promise, resolve }
}

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

beforeEach(() => {
  voiceMock.onTranscript = null
  voiceMock.current = makeVoice()
})

describe('composer five-layer interactions', () => {
  it('keeps running queue-send available and stops the current generation separately', async () => {
    const { promise, resolve } = pendingSend()
    const onSend = vi.fn(() => promise)
    const { onStopSession } = renderDock({ running: true, onSendMessage: onSend })
    const textarea = document.querySelector('[data-arch-chat-input]') as HTMLTextAreaElement
    fireEvent.change(textarea, { target: { value: '排队消息' } })
    fireEvent.click(document.querySelector('[data-arch-chat-send-btn]')!)
    await waitFor(() => expect(onSend).toHaveBeenCalledWith('排队消息'))

    const stop = document.querySelector('[data-arch-chat-stop-btn]') as HTMLButtonElement
    expect(stop).toBeTruthy()
    expect(stop.disabled).toBe(false)
    expect(stop.getAttribute('aria-label')).toBe(zh['chat.stopGeneration'])
    fireEvent.click(stop)
    expect(onStopSession).toHaveBeenCalledTimes(1)
    expect(document.querySelector('[data-arch-chat-send-btn]')?.getAttribute('aria-label')).toBe(zh['chat.sending'])
    resolve(true)
  })

  it('shows no stop slot while sending alone and marks the send slot as sending', async () => {
    const { promise, resolve } = pendingSend()
    const onSend = vi.fn(() => promise)
    renderDock({ running: false, onSendMessage: onSend })
    const textarea = document.querySelector('[data-arch-chat-input]') as HTMLTextAreaElement
    fireEvent.change(textarea, { target: { value: '发送中' } })
    fireEvent.click(document.querySelector('[data-arch-chat-send-btn]')!)
    await waitFor(() => {
      const send = document.querySelector('[data-arch-chat-send-btn]') as HTMLButtonElement
      expect(send.disabled).toBe(true)
      expect(send.getAttribute('aria-label')).toBe(zh['chat.sending'])
    })
    expect(document.querySelector('[data-arch-chat-stop-btn]')).toBeNull()
    resolve(true)
  })

  it('does not render a stop slot without host stop capability', () => {
    renderDock({ running: true, onStopSession: undefined })
    expect(document.querySelector('[data-arch-chat-stop-slot]')).toBeNull()
    expect(document.querySelector('[data-arch-chat-stop-btn]')).toBeNull()
  })

  it('keeps stop-generation available and send/Enter disabled while recording or transcribing', () => {
    for (const phase of ['recording', 'transcribing'] as const) {
      voiceMock.current = makeVoice({ phase })
      const { onStopSession, unmount } = renderDock({ running: true })
      const textarea = document.querySelector('[data-arch-chat-input]') as HTMLTextAreaElement
      fireEvent.change(textarea, { target: { value: '不能发送' } })
      const send = document.querySelector('[data-arch-chat-send-btn]') as HTMLButtonElement
      expect(send.disabled).toBe(true)
      fireEvent.keyDown(textarea, { key: 'Enter' })
      const stop = document.querySelector('[data-arch-chat-stop-btn]') as HTMLButtonElement
      expect(stop).toBeTruthy()
      fireEvent.click(stop)
      expect(onStopSession).toHaveBeenCalledTimes(1)

      const voiceBtn = document.querySelector('[data-arch-voice-btn]') as HTMLButtonElement
      expect(voiceBtn.getAttribute('data-arch-voice-action')).toBe(phase === 'recording' ? 'stop-recording' : 'transcribing')
      if (phase === 'recording') {
        expect(voiceBtn.getAttribute('aria-disabled')).not.toBe('true')
        expect(voiceBtn.getAttribute('aria-label')).toBe(zh['chat.voice.stopRecording'])
        expect(voiceBtn.getAttribute('aria-label')).not.toBe(zh['chat.stopGeneration'])
        fireEvent.click(voiceBtn)
        expect((voiceMock.current as MockVoice).stop).toHaveBeenCalledTimes(1)
      } else {
        expect(voiceBtn.getAttribute('aria-disabled')).toBe('true')
        expect(voiceBtn.getAttribute('aria-label')).toBe(zh['chat.voice.transcribing'])
      }
      unmount()
    }
  })

  it('shows a visible unavailable state and keeps settings reachable when voice is unconfigured', () => {
    voiceMock.current = makeVoice({ phase: 'idle', effectiveEngine: 'unconfigured' })
    renderDock()
    const voiceBtn = document.querySelector('[data-arch-voice-btn]') as HTMLButtonElement
    expect(voiceBtn.getAttribute('aria-disabled')).toBe('true')
    expect(voiceBtn.getAttribute('aria-label')).toContain('尚未配置')
    expect(document.querySelector('[data-arch-voice-unavailable]')).toBeTruthy()
    const settings = document.querySelector('[data-arch-voice-settings-btn]') as HTMLButtonElement
    expect(settings.disabled).toBe(false)
    fireEvent.click(settings)
    expect(document.querySelector('[data-arch-voice-settings]')).toBeTruthy()
    expect(document.querySelector('[data-arch-voice-engine-label]')?.textContent).toContain(zh['chat.voice.engineUnconfigured'])
  })

  it('shows a visible permission state without a native disabled button', () => {
    voiceMock.current = makeVoice({ phase: 'idle', permissionDenied: true })
    renderDock()
    const voiceBtn = document.querySelector('[data-arch-voice-btn]') as HTMLButtonElement
    expect(voiceBtn.disabled).toBe(false)
    expect(voiceBtn.getAttribute('aria-disabled')).toBe('true')
    expect(voiceBtn.getAttribute('aria-label')).toContain('权限')
    expect(document.querySelector('[data-arch-voice-unavailable]')).toBeTruthy()
  })

  it('keeps the full engine/model inside the popover and out of the toolbar', () => {
    voiceMock.current = makeVoice({
      effectiveEngine: 'custom',
      config: {
        providerMode: 'custom',
        customEndpoint: 'http://localhost:9000/v1/audio/transcriptions',
        customApiKey: '',
        customModel: 'qwen3-asr-1-full-model',
        language: 'zh',
        autoSend: false,
      },
    })
    renderDock()
    const toolbarText = document.querySelector('[data-arch-chat-toolbar-left]')?.textContent ?? ''
    expect(toolbarText).not.toContain('qwen3-asr-1')
    fireEvent.click(document.querySelector('[data-arch-voice-settings-btn]')!)
    expect(document.querySelector('[data-arch-voice-engine-label]')?.textContent).toContain('qwen3-asr-1-full-model')
  })

  it('writes autoSend transcript to draft with a visible non-modal notice when busy', async () => {
    renderDock({ running: true })
    emitTranscript('语音内容', true)
    const textarea = document.querySelector('[data-arch-chat-input]') as HTMLTextAreaElement
    await waitFor(() => expect(textarea.value).toBe('语音内容'))
    const notice = document.querySelector('[data-arch-composer-notice]')
    expect(notice?.textContent).toContain(zh['chat.voice.autoFallbackBusy'])
    expect(notice?.getAttribute('role')).toBe('status')
    expect(document.querySelector('[data-arch-chat-send-btn]')?.disabled).toBe(false)
  })

  it('autoSends through the existing send path when not busy', async () => {
    const { onSendMessage } = renderDock({ running: false })
    emitTranscript('自动发送内容', true)
    await waitFor(() => expect(onSendMessage).toHaveBeenCalledWith('自动发送内容'))
  })

  it('also falls back to draft while an in-flight send is pending', async () => {
    const { promise, resolve } = pendingSend()
    const onSend = vi.fn(() => promise)
    renderDock({ running: false, onSendMessage: onSend })
    const textarea = document.querySelector('[data-arch-chat-input]') as HTMLTextAreaElement
    fireEvent.change(textarea, { target: { value: '先发送' } })
    fireEvent.click(document.querySelector('[data-arch-chat-send-btn]')!)
    await waitFor(() => expect(onSend).toHaveBeenCalledTimes(1))
    emitTranscript('忙时语音', true)
    await waitFor(() => {
      expect(textarea.value).toBe('先发送 忙时语音')
      expect(document.querySelector('[data-arch-composer-notice]')?.textContent).toContain(zh['chat.voice.autoFallbackBusy'])
    })
    expect(onSend).toHaveBeenCalledTimes(1)
    resolve(true)
  })

  it('shares Enter/send conditions, ignores IME and keeps Shift+Enter out of sending', async () => {
    const { onSendMessage } = renderDock({ running: false })
    const textarea = document.querySelector('[data-arch-chat-input]') as HTMLTextAreaElement
    fireEvent.change(textarea, { target: { value: '第一行' } })
    fireEvent.keyDown(textarea, { key: 'Enter', keyCode: 229 })
    expect(onSendMessage).not.toHaveBeenCalled()
    fireEvent.keyDown(textarea, { key: 'Enter', shiftKey: true })
    expect(onSendMessage).not.toHaveBeenCalled()
    fireEvent.keyDown(textarea, { key: 'Enter' })
    await waitFor(() => expect(onSendMessage).toHaveBeenCalledWith('第一行'))
  })

  it('renders shelf structure with count, aria and single-item compaction class', () => {
    voiceMock.current = makeVoice()
    const { unmount } = renderDock({
      focus: {
        diagramPath: 'arch-model/context.mmd',
        selectedTargets: [],
        selectionItems: [
          { kind: 'node', diagramPath: 'arch-model/context.mmd', nodeId: 'Board' },
          { kind: 'node', diagramPath: 'arch-model/context.mmd', nodeId: 'Dock' },
        ],
        activeProposalId: null,
      },
    })
    const shelf = document.querySelector('[data-arch-selection-context]') as HTMLElement
    expect(shelf.getAttribute('role')).toBe('group')
    expect(shelf.getAttribute('aria-label')).toBe(zh['selection.shelf'])
    expect(shelf.getAttribute('data-arch-selection-count')).toBe('2')
    expect(shelf.textContent).toContain('2/12')
    expect(document.querySelector('[data-arch-image-tray]')).toBeNull()
    unmount()
    renderDock({
      focus: {
        diagramPath: 'arch-model/context.mmd',
        selectedTargets: [],
        selectionItems: [{ kind: 'node', diagramPath: 'arch-model/context.mmd', nodeId: 'Board' }],
        activeProposalId: null,
      },
    })
    expect(document.querySelector('[data-arch-selection-context]')?.getAttribute('data-arch-selection-compact')).toBe('true')
  })
})
