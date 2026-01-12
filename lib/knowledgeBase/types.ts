export interface Command {
    name: string
    description: string
}

export interface CodeBlock {
    language: string
    code: string
}

export interface Resource {
    label: string
    url: string
    type?: "link" | "documentation" | "tutorial"
}

export type ContentBlock =
    | { type: "text"; content: string }
    | { type: "list"; items: string[] }
    | { type: "image"; url: string; alt?: string; caption?: string }
    | { type: "code"; language: string; code: string; title?: string }
    | { type: "command"; commands: Command[] }
    | { type: "alert"; variant: "note" | "warning" | "tip"; content: string }
    | { type: "html"; content: string }

export interface Section {
    title: string
    description?: string
    content?: ContentBlock[]
    commands?: Command[]
    codeBlocks?: CodeBlock[]
    resources?: Resource[]
}

export interface Topic {
    id: string
    title: string
    description: string
    sections: Section[]
    tags: string[]
    category: string
    subcategory?: string
}

export interface ContentHierarchy {
    [category: string]: {
        label: string
        icon?: string
        items: {
            [subcategory: string]: Topic[]
        }
    }
}

export interface SearchResult {
    topic: Topic
    section?: Section
}
