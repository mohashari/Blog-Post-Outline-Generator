import { useOutlineStore } from './stores/outline.store'
import { useOutlineGeneration } from './hooks/useOutlineGeneration'
import { TopicForm } from './components/input/TopicForm'
import { OutlineDisplay } from './components/outline/OutlineDisplay'
import { ExportBar } from './components/export/ExportBar'

export default function App() {
  const { status, error } = useOutlineStore()
  const { generate, abort } = useOutlineGeneration()

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white">
      <header className="border-b bg-white shadow-sm">
        <div className="mx-auto max-w-3xl px-4 py-4">
          <h1 className="text-xl font-bold text-indigo-700">Blog Post Outline Generator</h1>
          <p className="text-xs text-gray-500">Dijana oleh Claude Code CLI</p>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-8">
        <div className="rounded-xl bg-white shadow-sm border p-6">
          <TopicForm
            onGenerate={generate}
            onAbort={abort}
            isStreaming={status === 'streaming'}
          />

          {status === 'error' && (
            <div className="mt-4 rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <OutlineDisplay />
          <ExportBar />
        </div>
      </main>
    </div>
  )
}
