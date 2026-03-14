import { useState, useRef, useEffect } from 'react'

interface Props {
  value: string
  onChange: (val: string) => void
  onRemove?: () => void
  className?: string
  tag?: 'h1' | 'h2' | 'p'
}

export function EditableItem({ value, onChange, onRemove, className = '', tag = 'p' }: Props) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(value)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (editing && textareaRef.current) {
      textareaRef.current.focus()
      textareaRef.current.select()
      autoResize()
    }
  }, [editing])

  function autoResize() {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px'
    }
  }

  function commit() {
    const trimmed = draft.trim()
    if (trimmed) {
      onChange(trimmed)
    } else {
      onRemove?.()
    }
    setEditing(false)
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      commit()
    }
    if (e.key === 'Escape') {
      setDraft(value)
      setEditing(false)
    }
    if (e.key === 'Backspace' && draft === '') {
      onRemove?.()
    }
  }

  if (editing) {
    return (
      <textarea
        ref={textareaRef}
        value={draft}
        onChange={(e) => { setDraft(e.target.value); autoResize() }}
        onBlur={commit}
        onKeyDown={handleKeyDown}
        rows={1}
        className={`w-full resize-none bg-indigo-50 rounded px-1 py-0.5 outline-none border border-indigo-300 ${className}`}
      />
    )
  }

  const Tag = tag
  return (
    <Tag
      onClick={() => { setDraft(value); setEditing(true) }}
      title="Klik untuk edit"
      className={`cursor-text hover:bg-gray-100 rounded px-1 py-0.5 ${className}`}
    >
      {value}
    </Tag>
  )
}
