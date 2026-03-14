import { BlogOutline, OutlineSection, OutlineItem } from '../types'

function uuid(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36)
}

export function parseOutline(markdown: string): BlogOutline {
  const lines = markdown.trim().split('\n')
  let title = 'Blog Post Outline'
  const sections: OutlineSection[] = []
  let currentSection: OutlineSection | null = null

  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed) continue

    if (trimmed.startsWith('# ')) {
      title = trimmed.slice(2).trim()
    } else if (trimmed.startsWith('## ')) {
      if (currentSection) sections.push(currentSection)
      currentSection = {
        id: uuid(),
        title: trimmed.slice(3).trim(),
        items: [],
      }
    } else if (trimmed.startsWith('- ') && currentSection) {
      currentSection.items.push({
        id: uuid(),
        text: trimmed.slice(2).trim(),
      })
    }
  }

  if (currentSection) sections.push(currentSection)

  return { title, sections, rawMarkdown: markdown }
}
