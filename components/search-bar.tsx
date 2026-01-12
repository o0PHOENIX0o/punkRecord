"use client"

import { useState, useCallback } from "react"
import { Search, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { type Topic, type SearchResult, searchTopics } from "@/lib/knowledgebase"

interface SearchBarProps {
  onSearch: (results: SearchResult[]) => void
  onClear: () => void
}

export function SearchBar({ onSearch, onClear }: SearchBarProps) {
  const [query, setQuery] = useState("")
  const [isOpen, setIsOpen] = useState(false)

  const handleSearch = useCallback(
    (value: string) => {
      setQuery(value)
      if (value.trim()) {
        setIsOpen(true)
        const results = searchTopics(value)
        onSearch(results)
      } else {
        setIsOpen(false)
        onClear()
      }
    },
    [onSearch, onClear],
  )

  return (
    <div className="relative">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search docs..."
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          onFocus={() => query && setIsOpen(true)}
          className={cn(
            "w-full bg-card text-foreground border border-border rounded pl-10 pr-10 py-2 text-sm",
            "focus:outline-none focus:ring-2 focus:ring-ring",
            "transition-colors",
          )}
        />
        {query && (
          <button
            onClick={() => handleSearch("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  )
}
