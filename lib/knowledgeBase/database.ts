import { Topic } from "./types";

export const databaseTopics: Topic[] = [
  {
    id: "prisma-orm",
    title: "Prisma ORM",
    description:
      "Prisma setup, schema definition, and database queries with type safety",
    category: "database",
    // subcategory: "orm",
    tags: ["prisma", "orm", "database", "sql"],
    sections: [
      {
        title: "1. What is Prisma?",
        content: [
          {
            type: "html",
            content:
              "<p><strong>Q:</strong> What is Prisma?<br><strong>A:</strong> Prisma is a <strong>next-generation ORM (Object Relational Mapper)</strong> for Node.js and TypeScript. It lets you work with databases using an <strong>auto-generated, type-safe client</strong> instead of writing raw SQL.</p>",
          },
        ],
      },
      {
        title: "2. How does Prisma work?",
        content: [
          {
            type: "html",
            content:
              "<p><strong>Q:</strong> How does Prisma work internally?<br><strong>A:</strong></p>",
          },
          {
            type: "html",
            content:
              "<ul><li>You define your <strong>data models</strong> in a <code>schema.prisma</code> file.</li><li>Prisma <strong>generates a client</strong> with strongly-typed functions.</li><li>You query the database using <code>prisma.user.findMany()</code> instead of SQL.</li><li>Prisma Migrate handles <strong>schema migrations</strong>.</li></ul>",
          },
        ],
      },
      {
        title: "3. Prisma vs Other ORMs",
        content: [
          {
            type: "html",
            content:
              "<ul><li><strong>Type safety</strong> via generated TypeScript client</li><li><strong>Auto-generated queries</strong></li><li><strong>Modern API</strong> with less boilerplate</li><li><strong>Database introspection</strong></li><li><strong>Prisma Studio GUI</strong></li></ul>",
          },
        ],
      },
      {
        title: "4. Setup Guide",
        content: [
          { type: "html", content: "<p><strong>1. Install dependencies</strong></p>" },
          {
            type: "code",
            language: "bash",
            code: "npm init -y\nnpm i prisma --save-dev @prisma/client",
          },
          { type: "html", content: "<p><strong>2. Initialize Prisma</strong></p>" },
          {
            type: "code",
            language: "bash",
            code: "npx prisma init",
          },
          {
            type: "html",
            content: "<p>This creates <code>prisma/schema.prisma</code> and <code>.env</code>.</p>",
          },
          { type: "html", content: "<p><strong>3. Configure Database (.env)</strong></p>" },
          {
            type: "code",
            language: "env",
            code:
              'DATABASE_URL="postgresql://user:password@localhost:5432/mydb?schema=public"',
          },
          { type: "html", content: "<p><strong>4. Define a model</strong></p>" },
          {
            type: "code",
            language: "prisma",
            code: `model User {
  id    Int     @id @default(autoincrement())
  name  String
  email String  @unique
}`,
          },
          { type: "html", content: "<p><strong>5. Run migration</strong></p>" },
          {
            type: "code",
            language: "bash",
            code: "npx prisma migrate dev --name init",
          },
        ],
      },
      {
        title: "5. Using Prisma Client",
        content: [
          {
            type: "code",
            language: "typescript",
            code: `import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.create({
    data: { name: "Alice", email: "alice@example.com" }
  });
  console.log(user);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());`,
          },
        ],
      },
      {
        title: "6. Querying with Prisma",
        content: [
          { type: "html", content: "<p><strong>Create</strong></p>" },
          {
            type: "code",
            language: "typescript",
            code: `await prisma.user.create({
  data: { name: "Alice", email: "alice@example.com" }
});`,
          },
          { type: "html", content: "<p><strong>Read</strong></p>" },
          {
            type: "code",
            language: "typescript",
            code: `await prisma.user.findMany({
  where: { name: { contains: "A" } },
  select: { id: true, name: true }
});`,
          },
          { type: "html", content: "<p><strong>Update</strong></p>" },
          {
            type: "code",
            language: "typescript",
            code: `await prisma.user.update({
  where: { email: "alice@example.com" },
  data: { name: "Alicia" }
});`,
          },
        ],
      },
      {
        title: "7. Common Commands & Errors",
        content: [
          {
            type: "command",
            commands: [
              {
                name: "npx prisma generate",
                description: "Generate Prisma client",
              },
              {
                name: "npx prisma migrate dev",
                description: "Run migrations",
              },
              {
                name: "npx prisma studio",
                description: "Open Prisma Studio",
              },
            ],
          },
          {
            type: "alert",
            variant: "warning",
            content:
              "Unique constraint failed → Check `@unique` fields.",
          },
          {
            type: "alert",
            variant: "warning",
            content:
              "Can’t reach database → Ensure DB is running and `.env` is correct.",
          },
        ],
      },
      {
        title: "8. Best Practices",
        content: [
          {
            type: "html",
            content:
              "<ul><li>Use migrations in production</li><li>Run <code>prisma generate</code> after schema changes</li><li>Always disconnect the client</li><li>Wrap queries in try/catch</li></ul>",
          },
        ],
      },
      {
        title: "9. Advanced Usage",
        content: [
          {
            type: "code",
            language: "typescript",
            code: `await prisma.$transaction([
  prisma.user.create({ data: { name: "Bob", email: "bob@test.com" } }),
  prisma.post.create({ data: { title: "Hello", authorId: 1 } })
]);`,
          },
        ],
      },
    ],
  },
  {
    id: "mongodb-basics",
    title: "MongoDB Essentials",
    description:
      "MongoDB document model, operations, and best practices",
    category: "database",
    subcategory: "nosql",
    tags: ["mongodb", "nosql", "database", "javascript"],
    sections: [
      {
        title: "Core Concepts",
        commands: [
          {
            name: "db.collection.insertOne()",
            description: "Insert a document",
          },
          {
            name: "db.collection.find()",
            description: "Query documents",
          },
          {
            name: "db.collection.updateOne()",
            description: "Update a document",
          },
          {
            name: "db.collection.deleteOne()",
            description: "Delete a document",
          },
        ],
      },
    ],
  },
];
