import { ExternalLink } from "lucide-react"

export default function ApiKeyNotice() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
      <h1 className="mb-2 text-3xl font-extrabold tracking-wider text-netflix-red md:text-5xl">
        NEXTFLIX
      </h1>
      <p className="mb-6 text-lg text-foreground">
        Almost there! You need a TMDB API key to fetch movie data.
      </p>
      <div className="w-full max-w-lg rounded-md border border-border bg-card p-6 text-left">
        <h2 className="mb-3 text-base font-semibold text-foreground">
          How to get your free TMDB API key:
        </h2>
        <ol className="mb-4 list-inside list-decimal space-y-2 text-sm leading-relaxed text-netflix-light">
          <li>
            Go to{" "}
            <a
              href="https://www.themoviedb.org/signup"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-netflix-red underline underline-offset-2 hover:opacity-80"
            >
              themoviedb.org/signup
              <ExternalLink className="h-3 w-3" />
            </a>{" "}
            and create a free account
          </li>
          <li>
            Navigate to{" "}
            <a
              href="https://www.themoviedb.org/settings/api"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-netflix-red underline underline-offset-2 hover:opacity-80"
            >
              Settings &rarr; API
              <ExternalLink className="h-3 w-3" />
            </a>
          </li>
          <li>Copy your API Key (v3 auth)</li>
          <li>
            Add it as an environment variable:{" "}
            <code className="rounded-sm bg-secondary px-2 py-0.5 text-xs text-foreground">
              NEXT_PUBLIC_TMDB_API_KEY
            </code>
          </li>
        </ol>
        <p className="text-xs text-muted-foreground">
          In v0, click the <strong>Vars</strong> section in the sidebar to add your
          environment variable, then refresh the preview.
        </p>
      </div>
    </div>
  )
}
