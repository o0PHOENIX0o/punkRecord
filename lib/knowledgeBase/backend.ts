import { Topic } from "./types"

export const backendTopics: Topic[] = [
    {
        id: "nodejs-basics",
        title: "Node.js Fundamentals",
        description: "Core Node.js concepts, async/await, and event-driven architecture",
        category: "backend",
        subcategory: "nodejs",
        tags: ["nodejs", "javascript", "async", "backend"],
        sections: [
            {
                title: "Essential Concepts",
                description: "Core Node.js patterns and best practices",
                commands: [
                    {
                        name: "async/await",
                        description: "Handle asynchronous operations with cleaner syntax than callbacks",
                    },
                    {
                        name: "Event Emitter",
                        description: "Implement pub/sub pattern using EventEmitter for loose coupling",
                    },
                    {
                        name: "Streams",
                        description: "Process large data efficiently by reading/writing in chunks",
                    },
                    {
                        name: "Worker Threads",
                        description: "Run heavy computations in separate threads without blocking",
                    },
                ],
                resources: [
                    {
                        label: "Node.js Official Documentation",
                        url: "https://nodejs.org/docs",
                        type: "documentation",
                    },
                    {
                        label: "Node.js Best Practices",
                        url: "https://github.com/goldbergyoni/nodebestpractices",
                        type: "documentation",
                    },
                ],
            },
            {
                title: "Async Pattern Example",
                codeBlocks: [
                    {
                        language: "javascript",
                        code: `// Async/Await Pattern
async function fetchData(url) {
  try {
    const response = await fetch(url);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Fetch failed:', error);
    throw error;
  }
}

// Usage
fetchData('https://api.example.com/data')
  .then(data => console.log(data))
  .catch(error => console.error(error));\`,
          },
        ],
      },
    ],
  },
  {
    id: "python-basics",
    title: "Python Essentials",
    description: "Python syntax, virtual environments, and common backend patterns",
    category: "backend",
    subcategory: "python",
    tags: ["python", "backend", "scripting"],
    sections: [
      {
        title: "Virtual Environments & Dependencies",
        description: "Manage Python project dependencies and environments",
        commands: [
          {
            name: "python -m venv venv",
            description: "Create a new virtual environment for isolated dependencies",
          },
          {
            name: "source venv/bin/activate",
            description: "Activate virtual environment on Unix/Mac systems",
          },
          {
            name: "pip install -r requirements.txt",
            description: "Install all project dependencies from requirements file",
          },
          {
            name: "pip freeze > requirements.txt",
            description: "Save current environment dependencies to requirements file",
          },
        ],
        resources: [
          {
            label: "Python Official Documentation",
            url: "https://docs.python.org/3",
            type: "documentation",
          },
          {
            label: "Virtual Environments Guide",
            url: "https://docs.python.org/3/tutorial/venv.html",
            type: "tutorial",
          },
        ],
      },
      {
        title: "Common Patterns",
        codeBlocks: [
          {
            language: "python",
            code: \`# List comprehension - concise way to create lists
numbers = [1, 2, 3, 4, 5]
squares = [x**2 for x in numbers]

# Dictionary comprehension
word_lengths = {word: len(word) for word in ['python', 'is', 'cool']}

# Working with files
with open('file.txt', 'r') as f:
    content = f.read()

# Exception handling
try:
    result = 10 / 0
except ZeroDivisionError as e:
    print(f"Error: {e}")`,
          },
        ],
      },
    ],
  },
]
