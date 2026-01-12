"use client"

import { useState, useEffect, useRef } from "react"
import { Copy, Check } from "lucide-react"
import Prism from "prismjs"
import "prismjs/components/prism-javascript"
import "prismjs/components/prism-typescript"
import "prismjs/components/prism-bash"
import "prismjs/components/prism-json"
import "prismjs/components/prism-yaml"
import { cn } from "@/lib/utils"
import type { CodeBlock as CodeBlockType } from "@/lib/knowledgebase"

interface CodeBlockProps {
  codeBlock: CodeBlockType
}

export function CodeBlock({ codeBlock }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)
  const codeRef = useRef<HTMLElement>(null)

  // Normalize language for Prism
  const getLanguage = (lang: string) => {
    const normalized = lang.toLowerCase()
    if (normalized === "js") return "javascript"
    if (normalized === "ts") return "typescript"
    if (normalized === "sh") return "bash"
    return normalized || "javascript" // Default to javascript
  }

  const language = getLanguage(codeBlock.language)

  useEffect(() => {
    if (codeRef.current) {
      Prism.highlightElement(codeRef.current)
    }
  }, [codeBlock.code, language])

  const copyToClipboard = () => {
    navigator.clipboard.writeText(codeBlock.code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="relative group rounded border border-border overflow-hidden bg-card">
      <div className="flex items-center justify-between px-4 py-2 bg-secondary border-b border-border">
        <span className="text-xs font-mono text-muted-foreground">{language}</span>
        <button
          onClick={copyToClipboard}
          className={cn(
            "p-1.5 rounded transition-colors",
            copied ? "bg-green-500/20 text-green-400" : "hover:bg-card text-muted-foreground hover:text-foreground",
          )}
        >
          {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-sm text-foreground" suppressHydrationWarning>
        <code ref={codeRef} className={`language-${language}`} suppressHydrationWarning>{codeBlock.code}</code>
      </pre>
    </div>
  )
}
