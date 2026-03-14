import { create } from 'zustand'
import { BlogOutline, GenerationStatus, OutlineSection } from '../types'

function uuid(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36)
}

interface OutlineState {
  outline: BlogOutline | null
  status: GenerationStatus
  error: string | null
  streamBuffer: string

  setStreaming: () => void
  appendChunk: (chunk: string) => void
  setDone: (parsed: BlogOutline) => void
  setError: (msg: string) => void
  reset: () => void

  updateTitle: (title: string) => void
  updateSectionTitle: (sectionId: string, title: string) => void
  updateItem: (sectionId: string, itemId: string, text: string) => void
  addItem: (sectionId: string) => void
  removeItem: (sectionId: string, itemId: string) => void
  addSection: () => void
  removeSection: (sectionId: string) => void
}

export const useOutlineStore = create<OutlineState>((set) => ({
  outline: null,
  status: 'idle',
  error: null,
  streamBuffer: '',

  setStreaming: () => set({ status: 'streaming', streamBuffer: '', error: null, outline: null }),
  appendChunk: (chunk) => set((s) => ({ streamBuffer: s.streamBuffer + chunk })),
  setDone: (parsed) => set({ status: 'done', outline: parsed }),
  setError: (msg) => set({ status: 'error', error: msg }),
  reset: () => set({ outline: null, status: 'idle', error: null, streamBuffer: '' }),

  updateTitle: (title) =>
    set((s) => s.outline ? { outline: { ...s.outline, title } } : {}),

  updateSectionTitle: (sectionId, title) =>
    set((s) => {
      if (!s.outline) return {}
      return {
        outline: {
          ...s.outline,
          sections: s.outline.sections.map((sec) =>
            sec.id === sectionId ? { ...sec, title } : sec
          ),
        },
      }
    }),

  updateItem: (sectionId, itemId, text) =>
    set((s) => {
      if (!s.outline) return {}
      return {
        outline: {
          ...s.outline,
          sections: s.outline.sections.map((sec) =>
            sec.id === sectionId
              ? { ...sec, items: sec.items.map((it) => (it.id === itemId ? { ...it, text } : it)) }
              : sec
          ),
        },
      }
    }),

  addItem: (sectionId) =>
    set((s) => {
      if (!s.outline) return {}
      return {
        outline: {
          ...s.outline,
          sections: s.outline.sections.map((sec) =>
            sec.id === sectionId
              ? { ...sec, items: [...sec.items, { id: uuid(), text: 'New point' }] }
              : sec
          ),
        },
      }
    }),

  removeItem: (sectionId, itemId) =>
    set((s) => {
      if (!s.outline) return {}
      return {
        outline: {
          ...s.outline,
          sections: s.outline.sections.map((sec) =>
            sec.id === sectionId
              ? { ...sec, items: sec.items.filter((it) => it.id !== itemId) }
              : sec
          ),
        },
      }
    }),

  addSection: () =>
    set((s) => {
      if (!s.outline) return {}
      const newSection: OutlineSection = {
        id: uuid(),
        title: 'New Section',
        items: [{ id: uuid(), text: 'Add your points here' }],
      }
      return { outline: { ...s.outline, sections: [...s.outline.sections, newSection] } }
    }),

  removeSection: (sectionId) =>
    set((s) => {
      if (!s.outline) return {}
      return {
        outline: {
          ...s.outline,
          sections: s.outline.sections.filter((sec) => sec.id !== sectionId),
        },
      }
    }),
}))
