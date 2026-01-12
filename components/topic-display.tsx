"use client"

import { motion } from "framer-motion"
import { Tag } from "lucide-react"
import type { Topic } from "@/lib/knowledgebase"
import { CodeBlock } from "./code-block"
import { cn } from "@/lib/utils"

interface TopicDisplayProps {
  topic: Topic
}

export function TopicDisplay({ topic }: TopicDisplayProps) {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 },
    },
  }

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
      <motion.div variants={itemVariants}>
        <h1 className="text-3xl font-bold text-foreground mb-2">{topic.title}</h1>
        <p className="text-muted-foreground">{topic.description}</p>
      </motion.div>

      {topic.tags.length > 0 && (
        <motion.div variants={itemVariants} className="flex flex-wrap gap-2">
          {topic.tags.map((tag) => (
            <div key={tag} className="flex items-center gap-1 px-3 py-1 bg-secondary text-foreground rounded text-sm">
              <Tag className="w-3 h-3" />
              {tag}
            </div>
          ))}
        </motion.div>
      )}

      {topic.sections.map((section, idx) => {
        const sectionId = section.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")
        return (
          <motion.section
            key={idx}
            id={sectionId}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={itemVariants}
            className="space-y-3 scroll-mt-20"
          >
            <h2 className="text-xl font-semibold text-foreground border-b border-border pb-2">
              <a href={`#${sectionId}`} className="hover:underline decoration-muted-foreground/50">
                {section.title}
              </a>
            </h2>

            {section.description && <p className="text-muted-foreground text-sm">{section.description}</p>}

            {section.content ? (
              <div className="space-y-4">
                {section.content.map((block, blockIdx) => {
                  switch (block.type) {
                    case "text":
                      return (
                        <p key={blockIdx} className="text-muted-foreground text-sm leading-relaxed">
                          {block.content}
                        </p>
                      )
                    case "list":
                      return (
                        <ul key={blockIdx} className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                          {block.items.map((item, itemIdx) => (
                            <li key={itemIdx}>{item}</li>
                          ))}
                        </ul>
                      )
                    case "image":
                      return (
                        <div key={blockIdx} className="rounded-lg overflow-hidden border border-border bg-card">
                          <img src={block.url || "/placeholder.svg"} alt={block.alt} className="w-full h-auto" />
                          {block.caption && (
                            <p className="p-2 text-xs text-center text-muted-foreground bg-secondary/50">
                              {block.caption}
                            </p>
                          )}
                        </div>
                      )
                    case "code":
                      return (
                        <CodeBlock
                          key={blockIdx}
                          codeBlock={{ language: block.language, code: block.code }}
                        />
                      )
                    case "command":
                      return (
                        <div key={blockIdx} className="space-y-2">
                          {block.commands.map((cmd, cmdIdx) => (
                            <div key={cmdIdx} className="space-y-2">
                              {typeof cmd !== "string" && cmd.description && (
                                <p className="text-sm text-foreground font-medium">{cmd.description}</p>
                              )}
                              <div className="bg-zinc-950 border border-zinc-800 rounded px-4 py-3 font-mono text-sm text-green-400 hover:border-primary/50 transition-colors shadow-sm">
                                $ {typeof cmd === "string" ? cmd : cmd.name}
                              </div>
                            </div>
                          ))}
                        </div>
                      )
                    case "alert":
                      return (
                        <div
                          key={blockIdx}
                          className={cn(
                            "p-4 rounded-lg border text-sm",
                            block.variant === "warning" && "bg-yellow-500/10 border-yellow-500/20 text-yellow-500",
                            block.variant === "note" && "bg-blue-500/10 border-blue-500/20 text-blue-500",
                            block.variant === "tip" && "bg-green-500/10 border-green-500/20 text-green-500",
                          )}
                        >
                          <span className="font-semibold uppercase text-xs opacity-70 mb-1 block">
                            {block.variant}
                          </span>
                          {block.content}
                        </div>
                      )
                    case "html":
                      return (
                        <div
                          key={blockIdx}
                          className="prose prose-sm dark:prose-invert max-w-none"
                          dangerouslySetInnerHTML={{ __html: block.content }}
                        />
                      )
                    default:
                      return null
                  }
                })}
              </div>
            ) : (
              // Legacy rendering fallback
              <>
                {section.commands && section.commands.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-sm font-semibold text-foreground">Commands:</h3>
                    <div className="space-y-2">
                      {section.commands.map((cmd, cmdIdx) => (
                        <div key={cmdIdx} className="space-y-2">
                          {typeof cmd !== "string" && cmd.description && (
                            <p className="text-sm text-foreground font-medium">{cmd.description}</p>
                          )}
                          <div className="bg-zinc-950 border border-zinc-800 rounded px-4 py-3 font-mono text-sm text-green-400 hover:border-primary/50 transition-colors shadow-sm">
                            $ {typeof cmd === "string" ? cmd : cmd.name}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {section.codeBlocks && section.codeBlocks.length > 0 && (
                  <div className="space-y-2">
                    {section.codeBlocks.map((block, blockIdx) => (
                      <CodeBlock key={blockIdx} codeBlock={block} />
                    ))}
                  </div>
                )}

                {section.resources && section.resources.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="text-sm font-semibold text-foreground">Resources:</h3>
                    <ul className="space-y-2">
                      {section.resources.map((resource, resIdx) => (
                        <li key={resIdx}>
                          <a
                            href={resource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:underline text-sm flex items-center gap-2"
                          >
                            {resource.label}
                            {resource.type && (
                              <span className="text-xs bg-secondary px-2 py-0.5 rounded text-muted-foreground">
                                {resource.type}
                              </span>
                            )}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}
          </motion.section>
        )
      })}
    </motion.div>
  )
}
