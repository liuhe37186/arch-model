/**
 * `DiagramSelection`: explicit cross-diagram selection context shared by the
 * board stage and companion chat dock. Items are not persisted and are never
 * derived from the currently visible diagram.
 * @module dsh-harness-arch-model-bundle/ui/selection-context
 */

export const MAX_SELECTION_ITEMS = 12

export interface NodeSelectionItem {
  readonly kind: 'node'
  readonly diagramPath: string
  readonly nodeId: string
}

export interface WholeDiagramSelectionItem {
  readonly kind: 'diagram'
  readonly diagramPath: string
}

export type DiagramSelectionItem = NodeSelectionItem | WholeDiagramSelectionItem

export interface SelectionGroup {
  readonly diagramPath: string
  readonly nodes: readonly string[]
  readonly whole: boolean
}

export interface SelectionChange {
  readonly items: readonly DiagramSelectionItem[]
  readonly limited: boolean
  readonly changed: boolean
}

export function diagramSelectionKey(diagramPath: string): string {
  return `diagram:${diagramPath}`
}

export function nodeSelectionKey(diagramPath: string, nodeId: string): string {
  return `node:${diagramPath}:${nodeId}`
}

export function selectionItemKey(item: DiagramSelectionItem): string {
  return item.kind === 'node'
    ? nodeSelectionKey(item.diagramPath, item.nodeId)
    : diagramSelectionKey(item.diagramPath)
}

export function groupSelectionItems(items: readonly DiagramSelectionItem[]): readonly SelectionGroup[] {
  const groups = new Map<string, { diagramPath: string; nodes: string[]; whole: boolean }>()
  for (const item of items) {
    let group = groups.get(item.diagramPath)
    if (group === undefined) {
      group = { diagramPath: item.diagramPath, nodes: [], whole: false }
      groups.set(item.diagramPath, group)
    }
    if (item.kind === 'node') {
      if (!group.nodes.includes(item.nodeId)) group.nodes.push(item.nodeId)
    } else {
      group.whole = true
    }
  }
  return Array.from(groups.values()).map(group => ({
    diagramPath: group.diagramPath,
    nodes: group.nodes,
    whole: group.whole,
  }))
}

export function selectionTargetsForDiagram(
  items: readonly DiagramSelectionItem[],
  diagramPath: string | null,
): readonly string[] {
  if (diagramPath === null) return []
  return items
    .filter((item): item is NodeSelectionItem => item.kind === 'node' && item.diagramPath === diagramPath)
    .map(item => item.nodeId)
}

export function isWholeDiagramSelected(
  items: readonly DiagramSelectionItem[],
  diagramPath: string | null,
): boolean {
  if (diagramPath === null) return false
  return items.some(item => item.kind === 'diagram' && item.diagramPath === diagramPath)
}

/**
 * React-compatible observable selection store. Item identity is stable:
 * nodes are unique by (diagramPath, nodeId), whole diagrams by diagramPath.
 */
export class DiagramSelection {
  private items: readonly DiagramSelectionItem[] = []
  private readonly listeners = new Set<() => void>()

  readonly subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener)
    return () => { this.listeners.delete(listener) }
  }

  readonly getSnapshot = (): readonly DiagramSelectionItem[] => this.items

  private setItems(next: readonly DiagramSelectionItem[]): void {
    this.items = next
    for (const listener of Array.from(this.listeners)) listener()
  }

  private toggle(item: DiagramSelectionItem): SelectionChange {
    const key = selectionItemKey(item)
    const index = this.items.findIndex(existing => selectionItemKey(existing) === key)
    if (index >= 0) {
      const next = [...this.items.slice(0, index), ...this.items.slice(index + 1)]
      this.setItems(next)
      return { items: next, limited: false, changed: true }
    }
    if (this.items.length >= MAX_SELECTION_ITEMS) {
      return { items: this.items, limited: true, changed: false }
    }
    const next = [...this.items, item]
    this.setItems(next)
    return { items: next, limited: false, changed: true }
  }

  toggleNode(diagramPath: string, nodeId: string): SelectionChange {
    if (diagramPath.length === 0 || nodeId.length === 0) {
      return { items: this.items, limited: false, changed: false }
    }
    return this.toggle({ kind: 'node', diagramPath, nodeId })
  }

  toggleWholeDiagram(diagramPath: string): SelectionChange {
    if (diagramPath.length === 0) {
      return { items: this.items, limited: false, changed: false }
    }
    return this.toggle({ kind: 'diagram', diagramPath })
  }

  remove(key: string): SelectionChange {
    const index = this.items.findIndex(item => selectionItemKey(item) === key)
    if (index < 0) return { items: this.items, limited: false, changed: false }
    const next = [...this.items.slice(0, index), ...this.items.slice(index + 1)]
    this.setItems(next)
    return { items: next, limited: false, changed: true }
  }

  clear(): SelectionChange {
    if (this.items.length === 0) return { items: this.items, limited: false, changed: false }
    this.setItems([])
    return { items: [], limited: false, changed: true }
  }

  grouped(): readonly SelectionGroup[] {
    return groupSelectionItems(this.items)
  }
}
