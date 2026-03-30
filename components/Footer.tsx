import Link from "next/link"

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 md:flex-row md:justify-between md:px-6">
        {/* Left Section */}
        <div className="flex flex-col items-center gap-2 md:items-start md:gap-1">
          <span className="text-lg font-bold tracking-tight text-foreground">
            Resume<span className="text-primary">Bee</span>
          </span>
          <p className="text-sm text-muted-foreground">
            Build professional resumes in minutes
          </p>
        </div>

        {/* Right Section */}
        <nav className="flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <Link href="/about" className="transition-colors hover:text-foreground">
            About
          </Link>
          <Link href="/contact" className="transition-colors hover:text-foreground">
            Contact
          </Link>
          <Link href="/privacy" className="transition-colors hover:text-foreground">
            Privacy
          </Link>
        </nav>
      </div>
    </footer>
  )
}
