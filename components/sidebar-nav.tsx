"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Topic, ContentHierarchy } from "@/lib/knowledgebase"

interface SidebarNavProps {
  hierarchy: ContentHierarchy
  onSelectTopic: (topic: Topic) => void
  selectedTopicId?: string
  expandedCategories?: Set<string>
}

export function SidebarNav({
  hierarchy,
  onSelectTopic,
  selectedTopicId,
  expandedCategories: initialExpanded,
}: SidebarNavProps) {
  const [expanded, setExpanded] = useState<Set<string>>(initialExpanded || new Set(["docker"]))

  const toggleCategory = (categoryId: string) => {
    const newExpanded = new Set(expanded)
    if (newExpanded.has(categoryId)) {
      newExpanded.delete(categoryId)
    } else {
      newExpanded.add(categoryId)
    }
    setExpanded(newExpanded)
  }

  return (
    <nav className="h-full overflow-y-auto pb-6 px-4 py-4 space-y-1">
      {Object.entries(hierarchy).map(([categoryId, category]) => (
        <div key={categoryId}>
          <button
            onClick={() => toggleCategory(categoryId)}
            className={cn(
              "w-full flex items-center gap-2 px-3 py-2 rounded text-sm font-medium transition-colors",
              "hover:bg-sidebar-accent text-sidebar-foreground",
              expanded.has(categoryId) && "text-sidebar-primary",
            )}
          >
            {expanded.has(categoryId) ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            {category.label}
          </button>

          <AnimatePresence>
            {expanded.has(categoryId) && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="pl-6 space-y-1">
                  {Object.entries(category.items).map(([subcategoryId, topics]) => (
                    <div key={subcategoryId}>
                      {topics.length > 0 && (
                        <div className="space-y-1">
                          {subcategoryId !== "General" && (
                            <div className="text-xs font-semibold text-muted-foreground px-2 py-1 uppercase tracking-wider">
                              {subcategoryId.replace("-", " ")}
                            </div>
                          )}
                          {topics.map((topic) => (
                            <motion.div key={topic.id}>
                              <button
                                onClick={() => onSelectTopic(topic)}
                                className={cn(
                                  "w-full text-left px-3 py-2 rounded text-sm transition-colors",
                                  selectedTopicId === topic.id
                                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                                    : "hover:bg-sidebar-accent text-sidebar-foreground",
                                )}
                              >
                                {topic.title}
                              </button>
                              {selectedTopicId === topic.id && topic.sections && (
                                <div className="ml-4 space-y-1 border-l border-border pl-2 my-1">
                                  {topic.sections.map((section, idx) => {
                                    const sectionId = section.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")
                                    return (
                                      <a
                                        key={idx}
                                        href={`#${sectionId}`}
                                        className="block text-xs text-muted-foreground hover:text-foreground transition-colors py-0.5 truncate"
                                      >
                                        {section.title}
                                      </a>
                                    )
                                  })}
                                </div>
                              )}
                            </motion.div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </nav>
  )
}
