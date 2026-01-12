import { Topic } from './types';

export const frontendTopics: Topic[] = [
  {
    id: 'react-basics',
    title: 'React Fundamentals',
    description: 'Core React concepts including components, hooks, and state management',
    category: 'frontend',
    subcategory: 'react',
    tags: ['react', 'javascript', 'hooks', 'components'],
    sections: [
      {
        title: 'Essential Hooks',
        description: 'Most commonly used React hooks for managing state and side effects',
        commands: [
          { name: 'useState', description: 'Add state to functional components for managing local state' },
          { name: 'useEffect', description: 'Run side effects like data fetching, subscriptions, or DOM updates' },
          { name: 'useContext', description: 'Consume context values without prop drilling' },
          { name: 'useReducer', description: 'Complex state management with reducer pattern' },
        ],
        resources: [
          {
            label: 'React Hooks Documentation',
            url: 'https://react.dev/reference/react/hooks',
            type: 'documentation',
          },
          {
            label: 'React Hooks Tutorial',
            url: 'https://react.dev/learn',
            type: 'tutorial',
          },
        ],
      },
      {
        title: 'Component Patterns',
        codeBlocks: [
          {
            language: 'jsx',
            code: `function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = \`Count: \${count}\`;
  }, [count]);

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}`,
          },
        ],
      },
      {
        title: 'Hooks & Custom Hooks',
        description: 'Deep dive into React Hooks and how to build your own',
        codeBlocks: [
          {
            language: 'javascript',
            code: `import { useState, useEffect } from 'react';

function useWindowSize() {
  const [size, setSize] = useState([window.innerWidth, window.innerHeight]);

  useEffect(() => {
    const handleResize = () =>
      setSize([window.innerWidth, window.innerHeight]);

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return size;
}`,
          },
        ],
      },
      {
        title: 'Routing (React Router)',
        description: 'Client-side routing for Single Page Applications',
        commands: [
          {
            name: 'npm install react-router-dom',
            description: 'Install React Router DOM package',
          },
        ],
        codeBlocks: [
          {
            language: 'jsx',
            code: `import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}`,
          },
        ],
      },
      {
        title: 'API Calls',
        description: 'Fetching data in React applications',
        codeBlocks: [
          {
            language: 'javascript',
            code: `useEffect(() => {
  const fetchData = async () => {
    try {
      const response = await fetch('https://api.example.com/data');
      const json = await response.json();
      setData(json);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  fetchData();
}, []);`,
          },
        ],
      },
      {
        title: 'Common React Problems',
        description: 'Frequent issues and how to solve them',
        commands: [
          {
            name: 'Infinite Renders',
            description: 'Caused by setting state inside useEffect without correct dependencies',
          },
          {
            name: 'Stale Closures',
            description: 'Fix with dependency arrays or functional updates',
          },
          {
            name: 'Prop Drilling',
            description: 'Fix using Context API or state management libraries',
          },
        ],
      },
    ],
  },

  {
    id: 'nextjs-basics',
    title: 'Next.js Essentials',
    description: 'Next.js App Router, server components, and API routes fundamentals',
    category: 'frontend',
    subcategory: 'nextjs',
    tags: ['nextjs', 'react', 'ssr', 'app-router'],
    sections: [
      {
        title: 'App Router Structure',
        description: 'File-based routing system in Next.js App Router',
        commands: [
          { name: 'app/layout.tsx', description: 'Root layout wrapper' },
          { name: 'app/page.tsx', description: 'Home page at /' },
          { name: 'app/[slug]/page.tsx', description: 'Dynamic route' },
          { name: 'app/api/route.ts', description: 'API route handler' },
        ],
        resources: [
          {
            label: 'Next.js Documentation',
            url: 'https://nextjs.org/docs',
            type: 'documentation',
          },
          {
            label: 'App Router Guide',
            url: 'https://nextjs.org/docs/app',
            type: 'documentation',
          },
        ],
      },
      {
        title: 'Server vs Client Components',
        codeBlocks: [
          {
            language: 'tsx',
            code: `export default async function Page() {
  const data = await fetch('https://api.example.com/data');
  return <div>{data}</div>;
}

'use client';
import { useState } from 'react';

export function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}`,
          },
        ],
      },
      {
        title: 'Database Connection',
        description: 'Connecting to databases in Next.js',
        codeBlocks: [
          {
            language: 'typescript',
            code: `import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== 'production')
  globalForPrisma.prisma = prisma;`,
          },
        ],
      },
      {
        title: 'API Routes & Fetching',
        description: 'Creating and consuming APIs',
        codeBlocks: [
          {
            language: 'typescript',
            code: `import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ users: ['Alice', 'Bob'] });
}

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({ received: body });
}`,
          },
        ],
      },
      {
        title: 'Real-time (Sockets)',
        description: 'Implementing real-time features',
        commands: [
          {
            name: 'Custom Server',
            description: 'Required for persistent Socket.io connections',
          },
          {
            name: 'Third-party Services',
            description: 'Use Pusher, Ably, or Supabase Realtime',
          },
        ],
      },
      {
        title: 'Data Fetching & Caching',
        description: 'Control how data is cached and revalidated',
        codeBlocks: [
          {
            language: 'typescript',
            code: `// app/page.tsx
async function getData() {
  // Default: Force cache (Static)
  const staticData = await fetch('https://api.example.com/obj', { cache: 'force-cache' });

  // No store (Dynamic)
  const dynamicData = await fetch('https://api.example.com/obj', { cache: 'no-store' });

  // Revalidate (ISR)
  const revalidatedData = await fetch('https://api.example.com/obj', { next: { revalidate: 3600 } });
}`,
          },
        ],
      },
      {
        title: 'Server Actions',
        description: 'Execute server-side code directly from components',
        codeBlocks: [
          {
            language: 'tsx',
            code: `// app/actions.ts
'use server'

export async function createPost(formData: FormData) {
  const title = formData.get('title');
  await db.post.create({ data: { title } });
}

// app/page.tsx
import { createPost } from './actions';

export default function Page() {
  return (
    <form action={createPost}>
      <input type="text" name="title" />
      <button type="submit">Create</button>
    </form>
  );
}`,
          },
        ],
      },
      {
        title: 'Middleware',
        description: 'Intercept and modify requests before they complete',
        codeBlocks: [
          {
            language: 'typescript',
            code: `// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith('/dashboard')) {
    // Redirect unauthenticated users
    return NextResponse.rewrite(new URL('/login', request.url));
  }
}`,
          },
        ],
      },
      {
        title: 'Optimizations',
        description: 'Built-in performance optimizations',
        content: [
          {
            type: 'text',
            content: 'Next.js provides several built-in components and features to optimize your application performance automatically.',
          },
          {
            type: 'alert',
            variant: 'note',
            content: 'Most of these optimizations work out of the box with the App Router.',
          },
          {
            type: 'text',
            content: 'Key optimization components:',
          },
          {
            type: 'list',
            items: [
              '<Image>: Automatic image optimization, lazy loading, and blur placeholders',
              '<Script>: Control third-party script loading (lazyOnload, beforeInteractive)',
              'next/font: Optimize Google Fonts and standard fonts with zero layout shift',
            ],
          },
          {
            type: 'text',
            content: 'Example usage of the Image component:',
          },
          {
            type: 'code',
            language: 'tsx',
            code: `import Image from 'next/image';
import hero from './hero.png';

export default function Page() {
  return (
    <Image
      src={hero}
      alt="Hero Image"
      placeholder="blur" // Optional blur-up while loading
    />
  );
}`,
          },
        ],
      },
      {
        title: 'Common Next.js Problems',
        description: 'Troubleshooting common issues',
        commands: [
          {
            name: 'Hydration Mismatch',
            description: 'Server HTML does not match client HTML',
          },
          {
            name: "'use client'",
            description: 'Required when using hooks in components',
          },
          {
            name: 'Window is not defined',
            description: 'Avoid accessing browser globals on the server',
          },
        ],
      },
    ],
  },
];
