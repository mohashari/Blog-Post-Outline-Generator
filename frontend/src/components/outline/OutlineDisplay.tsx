import { Plus, Trash2 } from 'lucide-react'
import { useOutlineStore } from '../../stores/outline.store'
import { EditableItem } from './EditableItem'

export function OutlineDisplay() {
  const { outline, streamBuffer, status, updateTitle, updateSectionTitle, updateItem, addItem, removeItem, addSection, removeSection } = useOutlineStore()

  if (status === 'streaming' && !outline) {
    return (
      <div className="mt-6">
        <div className="flex items-center gap-2 text-sm text-indigo-600 mb-2">
          <span className="animate-pulse">Menjana outline</span>
          <span className="inline-block w-2 h-4 bg-indigo-500 animate-pulse rounded" />
        </div>
        <pre className="font-mono text-sm bg-gray-50 rounded-lg p-4 whitespace-pre-wrap text-gray-700 leading-relaxed max-h-96 overflow-y-auto">
          {streamBuffer}
        </pre>
      </div>
    )
  }

  if (!outline) return null

  return (
    <div className="mt-6 space-y-4" aria-live="polite">
      <EditableItem
        value={outline.title}
        onChange={updateTitle}
        tag="h1"
        className="text-2xl font-bold text-gray-900"
      />

      {outline.sections.map((section) => (
        <div key={section.id} className="rounded-lg border border-gray-200 p-4 space-y-2">
          <div className="flex items-center justify-between">
            <EditableItem
              value={section.title}
              onChange={(val) => updateSectionTitle(section.id, val)}
              tag="h2"
              className="text-base font-semibold text-gray-800 flex-1"
            />
            <button
              onClick={() => removeSection(section.id)}
              className="ml-2 text-gray-400 hover:text-red-500"
              title="Padam seksyen"
            >
              <Trash2 size={14} />
            </button>
          </div>

          <ul className="space-y-1 pl-2">
            {section.items.map((item) => (
              <li key={item.id} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="mt-1 text-indigo-400">•</span>
                <EditableItem
                  value={item.text}
                  onChange={(val) => updateItem(section.id, item.id, val)}
                  onRemove={() => removeItem(section.id, item.id)}
                  className="flex-1"
                />
                <button
                  onClick={() => removeItem(section.id, item.id)}
                  className="text-gray-300 hover:text-red-400 mt-0.5"
                >
                  <Trash2 size={12} />
                </button>
              </li>
            ))}
          </ul>

          <button
            onClick={() => addItem(section.id)}
            className="flex items-center gap-1 text-xs text-indigo-500 hover:text-indigo-700 mt-1"
          >
            <Plus size={12} /> Tambah poin
          </button>
        </div>
      ))}

      <button
        onClick={addSection}
        className="flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-800 border border-dashed border-indigo-300 rounded-lg px-4 py-2 w-full justify-center hover:bg-indigo-50"
      >
        <Plus size={14} /> Tambah seksyen
      </button>
    </div>
  )
}
