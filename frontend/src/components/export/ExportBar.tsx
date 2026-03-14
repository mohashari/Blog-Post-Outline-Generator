import { useState } from 'react'
import { Copy, Download, FileText, RotateCcw } from 'lucide-react'
import { useOutlineStore } from '../../stores/outline.store'
import { toMarkdown, toPlainText, downloadFile } from '../../utils/export'

export function ExportBar() {
  const { outline, reset } = useOutlineStore()
  const [copied, setCopied] = useState(false)

  if (!outline) return null

  async function copyMarkdown() {
    if (!outline) return
    await navigator.clipboard.writeText(toMarkdown(outline))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  function downloadMd() {
    if (!outline) return
    downloadFile(toMarkdown(outline), 'outline.md', 'text/markdown')
  }

  function downloadTxt() {
    if (!outline) return
    downloadFile(toPlainText(outline), 'outline.txt', 'text/plain')
  }

  return (
    <div className="mt-4 flex flex-wrap gap-2 border-t pt-4">
      <button
        onClick={copyMarkdown}
        className="flex items-center gap-1.5 rounded-lg bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
      >
        <Copy size={14} />
        {copied ? 'Disalin!' : 'Salin Markdown'}
      </button>
      <button
        onClick={downloadMd}
        className="flex items-center gap-1.5 rounded-lg bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
      >
        <Download size={14} /> Muat turun .md
      </button>
      <button
        onClick={downloadTxt}
        className="flex items-center gap-1.5 rounded-lg bg-gray-100 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
      >
        <FileText size={14} /> Muat turun .txt
      </button>
      <button
        onClick={reset}
        className="flex items-center gap-1.5 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-500 hover:bg-gray-50 ml-auto"
      >
        <RotateCcw size={14} /> Outline Baru
      </button>
    </div>
  )
}
