import { useRef } from 'react'
import { useOutlineStore } from '../stores/outline.store'
import { parseOutline } from '../utils/parseOutline'
import { GenerateRequest } from '../types'

export function useOutlineGeneration() {
  const store = useOutlineStore()
  const abortRef = useRef<AbortController | null>(null)

  async function generate(params: GenerateRequest) {
    abortRef.current = new AbortController()
    store.setStreaming()

    try {
      const response = await fetch('/api/outline', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
        signal: abortRef.current.signal,
      })

      if (!response.ok || !response.body) {
        store.setError('Server error. Cuba semula.')
        return
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split('\n')
        buffer = lines.pop() || ''

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue
          const raw = line.slice(6).trim()
          if (!raw) continue

          try {
            const payload = JSON.parse(raw)
            if (payload.chunk) {
              store.appendChunk(payload.chunk)
            } else if (payload.done) {
              const currentBuffer = useOutlineStore.getState().streamBuffer
              const parsed = parseOutline(currentBuffer)
              store.setDone(parsed)
            } else if (payload.error) {
              store.setError(payload.error)
            }
          } catch {
            // bukan JSON, skip
          }
        }
      }
    } catch (err: unknown) {
      if (err instanceof Error && err.name !== 'AbortError') {
        store.setError('Sambungan gagal. Pastikan backend sedang berjalan.')
      }
    }
  }

  function abort() {
    abortRef.current?.abort()
    store.reset()
  }

  return { generate, abort }
}
