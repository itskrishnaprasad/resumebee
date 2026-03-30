import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-4 py-16 text-center md:max-w-3xl md:py-24 lg:py-32">
      {/* Optional Badge */}
      <Badge variant="secondary" className="px-3 py-1 text-sm font-normal text-muted-foreground">
        Free to start
      </Badge>

      {/* Heading */}
      <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
        Build your perfect resume
        <br />
        with Resume<span className="text-primary">Bee</span>
      </h1>

      {/* Subtext */}
      <p className="max-w-[85%] text-sm leading-normal text-muted-foreground sm:text-base sm:leading-7">
        Create professional resumes in minutes. Clean templates, simple flow, built for job seekers.
      </p>

      {/* Action Buttons */}
      <div className="mt-4 flex w-full flex-col gap-3 px-4 sm:mt-6 sm:w-auto sm:flex-row sm:justify-center sm:px-0">
        <Button size="lg" className="w-full sm:w-auto" asChild>
          <Link href="/build">Build Resume</Link>
        </Button>
        <Button variant="outline" size="lg" className="w-full sm:w-auto" asChild>
          <Link href="/login">Login</Link>
        </Button>
      </div>
    </section>
  )
}
