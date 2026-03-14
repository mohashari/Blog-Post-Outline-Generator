export interface OutlineItem {
  id: string
  text: string
}

export interface OutlineSection {
  id: string
  title: string
  items: OutlineItem[]
}

export interface BlogOutline {
  title: string
  sections: OutlineSection[]
  rawMarkdown: string
}

export interface GenerateRequest {
  topic: string
  tone: 'professional' | 'casual' | 'educational'
  depth: 'quick' | 'standard' | 'deep-dive'
  targetAudience?: string
  wordCountHint?: number
}

export type GenerationStatus = 'idle' | 'streaming' | 'done' | 'error'
