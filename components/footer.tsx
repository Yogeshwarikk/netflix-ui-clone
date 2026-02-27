export default function Footer() {
  return (
    <footer className="mx-auto max-w-5xl px-4 py-10 md:px-12">
      <div className="grid grid-cols-2 gap-4 text-xs text-muted-foreground md:grid-cols-4">
        {[
          "Audio Description",
          "Help Center",
          "Gift Cards",
          "Media Center",
          "Investor Relations",
          "Jobs",
          "Terms of Use",
          "Privacy",
          "Legal Notices",
          "Cookie Preferences",
          "Corporate Information",
          "Contact Us",
        ].map((link) => (
          <button
            key={link}
            className="text-left underline underline-offset-2 transition-colors hover:text-foreground"
          >
            {link}
          </button>
        ))}
      </div>
      <p className="mt-6 text-xs text-muted-foreground">
        Built with Next.js & TMDB API. This is a portfolio project and is not affiliated with Netflix.
      </p>
    </footer>
  )
}
