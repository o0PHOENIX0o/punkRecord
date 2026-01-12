import { Topic, ContentHierarchy, SearchResult } from "./knowledgeBase/types"
import { frontendTopics } from "./knowledgeBase/frontend"
import { backendTopics } from "./knowledgeBase/backend"
import { databaseTopics } from "./knowledgeBase/database"
import { devopsTopics } from "./knowledgeBase/devops"

export * from "./knowledgeBase/types"

export const knowledgebaseTopics: Topic[] = [
  ...frontendTopics,
  ...backendTopics,
  ...databaseTopics,
  ...devopsTopics,
]

export function buildHierarchy(): ContentHierarchy {
  const hierarchy: ContentHierarchy = {
    frontend: {
      label: "Frontend",
      items: {
        react: [],
        nextjs: [],
      },
    },
    backend: {
      label: "Backend",
      items: {
        nodejs: [],
        python: [],
      },
    },
    database: {
      label: "Database",
      items: {
        orm: [],
        nosql: [],
      },
    },
    devops: {
      label: "DevOps",
      items: {
        containers: [],
        webserver: [],
        linux: [],
      },
    },
  }

  knowledgebaseTopics.forEach((topic) => {
    if (!hierarchy[topic.category]) {
      hierarchy[topic.category] = {
        label: topic.category.charAt(0).toUpperCase() + topic.category.slice(1),
        items: {},
      }
    }

    const subcat = topic.subcategory || "General"
    if (!hierarchy[topic.category].items[subcat]) {
      hierarchy[topic.category].items[subcat] = []
    }
    hierarchy[topic.category].items[subcat].push(topic)
  })

  return hierarchy
}

export function searchTopics(query: string): SearchResult[] {
  const lowerQuery = query.toLowerCase()
  const results: SearchResult[] = []

  knowledgebaseTopics.forEach((topic) => {
    const matchesTopic =
      topic.title.toLowerCase().includes(lowerQuery) ||
      topic.description.toLowerCase().includes(lowerQuery) ||
      topic.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))

    // Check sections for matches
    const matchingSections = topic.sections.filter((section) => {
      const sectionTitle = section.title.toLowerCase().includes(lowerQuery)
      const sectionDesc = section.description?.toLowerCase().includes(lowerQuery)
      const commands = section.commands?.some((cmd) => {
        return cmd.name.toLowerCase().includes(lowerQuery) || cmd.description.toLowerCase().includes(lowerQuery)
      })
      const code = section.codeBlocks?.some((block) => block.code.toLowerCase().includes(lowerQuery))

      return sectionTitle || sectionDesc || commands || code
    })

    if (matchingSections.length > 0) {
      matchingSections.forEach((section) => {
        results.push({ topic, section })
      })
    } else if (matchesTopic) {
      results.push({ topic })
    }
  })

  return results
}
