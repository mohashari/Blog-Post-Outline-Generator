import { spawn } from 'child_process'

const CLAUDE_PATH = process.env.CLAUDE_PATH || 'claude'

export function streamOutlineCLI(
  prompt: string,
  onChunk: (text: string) => void,
  onDone: () => void,
  onError: (err: string) => void
): () => void {
  const claude = spawn(CLAUDE_PATH, [
    '--print',
    '--output-format', 'text',
    '-p', prompt
  ])

  claude.stdout.on('data', (chunk: Buffer) => {
    onChunk(chunk.toString())
  })

  claude.stderr.on('data', (err: Buffer) => {
    const msg = err.toString()
    // Ignore benign stderr messages
    if (!msg.includes('Warning') && !msg.includes('info')) {
      onError(msg)
    }
  })

  claude.on('close', (code) => {
    if (code === 0) {
      onDone()
    } else {
      onError(`Claude CLI exited with code ${code}`)
    }
  })

  claude.on('error', (err) => {
    onError(`Failed to start Claude CLI: ${err.message}`)
  })

  // Return abort function
  return () => {
    claude.kill('SIGTERM')
  }
}
