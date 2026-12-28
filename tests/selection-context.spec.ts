import { describe, expect, it } from 'vitest'
import {
  DiagramSelection,
  MAX_SELECTION_ITEMS,
  diagramSelectionKey,
  groupSelectionItems,
  isWholeDiagramSelected,
  nodeSelectionKey,
  selectionTargetsForDiagram,
} from '../src/ui/selection-context.ts'

describe('DiagramSelection (explicit cross-diagram context)', () => {
  it('toggles nodes across diagrams without losing prior selections', () => {
    const selection = new DiagramSelection()
    selection.toggleNode('a.mmd', 'A')
    selection.toggleNode('b.mmd', 'B')
    expect(selection.getSnapshot()).toEqual([
      { kind: 'node', diagramPath: 'a.mmd', nodeId: 'A' },
      { kind: 'node', diagramPath: 'b.mmd', nodeId: 'B' },
    ])
    expect(selectionTargetsForDiagram(selection.getSnapshot(), 'b.mmd')).toEqual(['B'])

    selection.toggleNode('a.mmd', 'A')
    expect(selectionTargetsForDiagram(selection.getSnapshot(), 'a.mmd')).toEqual([])
    expect(selection.getSnapshot()).toHaveLength(1)
  })

  it('keeps whole-diagram identity unique and separate from its nodes', () => {
    const selection = new DiagramSelection()
    selection.toggleNode('a.mmd', 'A')
    selection.toggleWholeDiagram('a.mmd')
    selection.toggleWholeDiagram('a.mmd')
    expect(selection.getSnapshot()).toEqual([
      { kind: 'node', diagramPath: 'a.mmd', nodeId: 'A' },
    ])
    selection.toggleWholeDiagram('a.mmd')
    expect(isWholeDiagramSelected(selection.getSnapshot(), 'a.mmd')).toBe(true)
    expect(selection.getSnapshot()).toHaveLength(2)
    expect(groupSelectionItems(selection.getSnapshot())).toEqual([
      { diagramPath: 'a.mmd', nodes: ['A'], whole: true },
    ])
  })

  it('caps new items at 12 but always allows cancelling/removing at the limit', () => {
    const selection = new DiagramSelection()
    for (let i = 0; i < MAX_SELECTION_ITEMS; i++) {
      const result = selection.toggleNode('a.mmd', `N${i}`)
      expect(result.limited).toBe(false)
    }
    const limited = selection.toggleNode('a.mmd', 'N12')
    expect(limited.limited).toBe(true)
    expect(limited.changed).toBe(false)
    expect(selection.getSnapshot()).toHaveLength(MAX_SELECTION_ITEMS)

    const cancelled = selection.toggleNode('a.mmd', 'N0')
    expect(cancelled.changed).toBe(true)
    expect(cancelled.limited).toBe(false)
    expect(selection.getSnapshot()).toHaveLength(MAX_SELECTION_ITEMS - 1)

    const removed = selection.remove(nodeSelectionKey('a.mmd', 'N1'))
    expect(removed.changed).toBe(true)
    expect(selection.getSnapshot()).toHaveLength(MAX_SELECTION_ITEMS - 2)
    expect(selection.remove(diagramSelectionKey('a.mmd')).changed).toBe(false)
  })

  it('clears to an empty explicit context and never derives from a current diagram', () => {
    const selection = new DiagramSelection()
    selection.toggleNode('context.mmd', 'Board')
    selection.toggleWholeDiagram('context.mmd')
    expect(selection.grouped()).toEqual([
      { diagramPath: 'context.mmd', nodes: ['Board'], whole: true },
    ])
    selection.clear()
    expect(selection.getSnapshot()).toEqual([])
    expect(selection.grouped()).toEqual([])
    expect(selectionTargetsForDiagram(selection.getSnapshot(), 'context.mmd')).toEqual([])
    expect(isWholeDiagramSelected(selection.getSnapshot(), 'context.mmd')).toBe(false)
  })
})
