export interface PromptOptions {
  topic: string
  tone: 'professional' | 'casual' | 'educational'
  depth: 'quick' | 'standard' | 'deep-dive'
  targetAudience?: string
  wordCountHint?: number
}

export function buildPrompt(options: PromptOptions): string {
  const { topic, tone, depth, targetAudience, wordCountHint } = options

  const depthMap = {
    quick: '3-4 main sections, 2-3 bullet points each',
    standard: '5-6 main sections, 3-4 bullet points each',
    'deep-dive': '7-8 main sections, 4-5 bullet points each',
  }

  return `You are an expert blog content strategist. Generate a structured blog post outline in markdown format.

STRICT FORMAT RULES:
- First line must be: # [Compelling Blog Title]
- Each section heading: ## [Section Title]
- Each bullet point: - [point]
- Sections: Introduction, [main sections], Conclusion
- ${depthMap[depth]}
- Output ONLY the outline, no explanations or preamble

Topic: ${topic}
Tone: ${tone}
Depth: ${depth}
${targetAudience ? `Target audience: ${targetAudience}` : ''}
${wordCountHint ? `Estimated final article word count: ${wordCountHint} words` : ''}

Generate the blog post outline now:`
}
