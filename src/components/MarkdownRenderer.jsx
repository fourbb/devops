function parseInline(text) {
  const parts = []
  const regex = /`([^`]+)`/g
  let lastIndex = 0
  let match
  let key = 0

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(<span key={`text-${key++}`}>{text.slice(lastIndex, match.index)}</span>)
    }

    parts.push(
      <code
        key={`code-${key++}`}
        className="px-1.5 py-0.5 rounded-md bg-gray-200 text-pink-700 dark:bg-gray-800 dark:text-pink-300 text-[0.95em] font-mono"
      >
        {match[1]}
      </code>
    )

    lastIndex = regex.lastIndex
  }

  if (lastIndex < text.length) {
    parts.push(<span key={`text-${key++}`}>{text.slice(lastIndex)}</span>)
  }

  return parts
}

function renderParagraphBlock(block, index) {
  const lines = block.split('\n')

  return (
    <div key={index} className="space-y-2">
      {lines.map((line, lineIndex) => {
        const trimmed = line.trim()

        if (!trimmed) return <div key={lineIndex} className="h-2" />

        if (trimmed.startsWith('### ')) {
          return (
            <h3 key={lineIndex} className="text-lg font-bold text-gray-900 dark:text-white">
              {parseInline(trimmed.slice(4))}
            </h3>
          )
        }

        if (trimmed.startsWith('## ')) {
          return (
            <h2 key={lineIndex} className="text-xl font-bold text-gray-900 dark:text-white">
              {parseInline(trimmed.slice(3))}
            </h2>
          )
        }

        if (trimmed.startsWith('# ')) {
          return (
            <h1 key={lineIndex} className="text-2xl font-bold text-gray-900 dark:text-white">
              {parseInline(trimmed.slice(2))}
            </h1>
          )
        }

        if (trimmed.startsWith('- ')) {
          return (
            <ul key={lineIndex} className="list-disc pl-6 text-sm leading-7 text-gray-700 dark:text-gray-300">
              <li>{parseInline(trimmed.slice(2))}</li>
            </ul>
          )
        }

        if (trimmed.startsWith('> ')) {
          return (
            <blockquote
              key={lineIndex}
              className="border-l-4 border-blue-400 bg-blue-50/60 dark:bg-blue-950/20 px-4 py-2 rounded-r-xl text-sm text-gray-700 dark:text-gray-300"
            >
              {parseInline(trimmed.slice(2))}
            </blockquote>
          )
        }

        return (
          <p key={lineIndex} className="text-sm leading-7 text-gray-700 dark:text-gray-300">
            {parseInline(line)}
          </p>
        )
      })}
    </div>
  )
}

export default function MarkdownRenderer({ content }) {
  if (!content?.trim()) {
    return (
      <p className="text-sm text-gray-500 dark:text-gray-400">
        İçerik bulunmuyor.
      </p>
    )
  }

  const codeBlockRegex = /```(\w+)?\n?([\s\S]*?)```/g
  const blocks = []
  let lastIndex = 0
  let match
  let key = 0

  while ((match = codeBlockRegex.exec(content)) !== null) {
    if (match.index > lastIndex) {
      const textPart = content.slice(lastIndex, match.index).trim()
      if (textPart) {
        blocks.push({
          type: 'text',
          value: textPart,
          key: `text-${key++}`,
        })
      }
    }

    blocks.push({
      type: 'code',
      language: match[1] || 'code',
      value: match[2].trimEnd(),
      key: `code-${key++}`,
    })

    lastIndex = codeBlockRegex.lastIndex
  }

  if (lastIndex < content.length) {
    const textPart = content.slice(lastIndex).trim()
    if (textPart) {
      blocks.push({
        type: 'text',
        value: textPart,
        key: `text-${key++}`,
      })
    }
  }

  return (
    <div className="space-y-5">
      {blocks.map((block, index) => {
        if (block.type === 'code') {
          return (
            <div
              key={block.key}
              className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-950"
            >
              <div className="flex items-center justify-between px-4 py-2 border-b border-gray-800 bg-gray-900">
                <span className="text-xs font-medium uppercase tracking-wider text-gray-400">
                  {block.language}
                </span>
              </div>
              <pre className="overflow-x-auto p-4 text-sm leading-6 text-gray-100 font-mono">
                <code>{block.value}</code>
              </pre>
            </div>
          )
        }

        return renderParagraphBlock(block.value, index)
      })}
    </div>
  )
}