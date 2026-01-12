export function Footer() {
  return (
    <footer className="border-t border-border bg-card mt-12 pt-8 pb-6">
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex flex-col items-center gap-4 mb-6">
          <h3 className="text-lg font-semibold text-foreground">Developer Knowledge Base</h3>
          <p className="text-sm text-muted-foreground text-center">
            A comprehensive resource for development, devops, and system administration
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 py-6 border-y border-border">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-primary hover:underline flex items-center gap-2"
          >
            GitHub
          </a>
          <span className="hidden sm:block text-border">•</span>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-primary hover:underline flex items-center gap-2"
          >
            LinkedIn
          </a>
          <span className="hidden sm:block text-border">•</span>
          <a
            href="https://yourportfolio.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-primary hover:underline flex items-center gap-2"
          >
            Portfolio
          </a>
        </div>

        <div className="text-center mt-6">
          <p className="text-xs text-muted-foreground">
            Built with{" "}
            <a
              href="https://nextjs.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Next.js
            </a>{" "}
            and{" "}
            <a
              href="https://tailwindcss.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Tailwind CSS
            </a>
          </p>
          <p className="text-xs text-muted-foreground mt-2">© 2026 Your Name. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
