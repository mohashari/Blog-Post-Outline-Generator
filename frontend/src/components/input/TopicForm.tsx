import { useState } from 'react'
import { Loader2, Sparkles, StopCircle } from 'lucide-react'
import { GenerateRequest } from '../../types'

interface Props {
  onGenerate: (params: GenerateRequest) => void
  onAbort: () => void
  isStreaming: boolean
}

export function TopicForm({ onGenerate, onAbort, isStreaming }: Props) {
  const [topic, setTopic] = useState('')
  const [tone, setTone] = useState<GenerateRequest['tone']>('professional')
  const [depth, setDepth] = useState<GenerateRequest['depth']>('standard')
  const [audience, setAudience] = useState('')
  const [wordCount, setWordCount] = useState('')
  const [showOptions, setShowOptions] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!topic.trim()) return
    onGenerate({
      topic: topic.trim(),
      tone,
      depth,
      targetAudience: audience || undefined,
      wordCountHint: wordCount ? Number(wordCount) : undefined,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Topik Blog
        </label>
        <textarea
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          disabled={isStreaming}
          placeholder="Contoh: Cara belajar TypeScript untuk pembangun JavaScript"
          rows={3}
          className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 disabled:bg-gray-50 resize-none"
        />
      </div>

      <button
        type="button"
        onClick={() => setShowOptions(!showOptions)}
        className="text-sm text-indigo-600 hover:underline"
      >
        {showOptions ? '▾ Sembunyikan' : '▸ Pilihan Lanjutan'}
      </button>

      {showOptions && (
        <div className="space-y-3 rounded-lg bg-gray-50 p-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Ton</label>
            <div className="flex gap-3">
              {(['professional', 'casual', 'educational'] as const).map((t) => (
                <label key={t} className="flex items-center gap-1 text-sm cursor-pointer">
                  <input
                    type="radio"
                    name="tone"
                    value={t}
                    checked={tone === t}
                    onChange={() => setTone(t)}
                    disabled={isStreaming}
                  />
                  {t === 'professional' ? 'Profesional' : t === 'casual' ? 'Santai' : 'Pendidikan'}
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Kedalaman</label>
            <div className="flex gap-3">
              {(['quick', 'standard', 'deep-dive'] as const).map((d) => (
                <label key={d} className="flex items-center gap-1 text-sm cursor-pointer">
                  <input
                    type="radio"
                    name="depth"
                    value={d}
                    checked={depth === d}
                    onChange={() => setDepth(d)}
                    disabled={isStreaming}
                  />
                  {d === 'quick' ? 'Ringkas' : d === 'standard' ? 'Standard' : 'Mendalam'}
                </label>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Sasaran Pembaca
              </label>
              <input
                type="text"
                value={audience}
                onChange={(e) => setAudience(e.target.value)}
                disabled={isStreaming}
                placeholder="cth: pembangun junior"
                className="w-full rounded border border-gray-300 px-3 py-1.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Anggaran Patah Perkataan
              </label>
              <input
                type="number"
                value={wordCount}
                onChange={(e) => setWordCount(e.target.value)}
                disabled={isStreaming}
                placeholder="cth: 1500"
                min={100}
                max={10000}
                className="w-full rounded border border-gray-300 px-3 py-1.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>
        </div>
      )}

      <div className="flex gap-2">
        {isStreaming ? (
          <button
            type="button"
            onClick={onAbort}
            className="flex items-center gap-2 rounded-lg bg-red-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-red-600"
          >
            <StopCircle size={16} /> Henti
          </button>
        ) : (
          <button
            type="submit"
            disabled={!topic.trim()}
            className="flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 disabled:bg-indigo-300"
          >
            {isStreaming ? (
              <><Loader2 size={16} className="animate-spin" /> Menjana...</>
            ) : (
              <><Sparkles size={16} /> Jana Outline</>
            )}
          </button>
        )}
      </div>
    </form>
  )
}
