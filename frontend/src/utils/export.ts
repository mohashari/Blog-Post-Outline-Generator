import { BlogOutline } from '../types'

export function toMarkdown(outline: BlogOutline): string {
  let md = `# ${outline.title}\n\n`
  for (const section of outline.sections) {
    md += `## ${section.title}\n`
    for (const item of section.items) {
      md += `- ${item.text}\n`
    }
    md += '\n'
  }
  return md.trim()
}

export function toPlainText(outline: BlogOutline): string {
  let txt = `${outline.title}\n${'='.repeat(outline.title.length)}\n\n`
  for (const section of outline.sections) {
    txt += `${section.title}\n${'-'.repeat(section.title.length)}\n`
    for (const item of section.items) {
      txt += `  • ${item.text}\n`
    }
    txt += '\n'
  }
  return txt.trim()
}

export function downloadFile(content: string, filename: string, mime: string) {
  const blob = new Blob([content], { type: mime })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
