import { Download, FileCheck, GraduationCap, Layout, Unlock, Zap } from "lucide-react"

export default function Features() {
  const features = [
    {
      title: "ATS-friendly format",
      description: "Optimized for modern hiring systems.",
      icon: FileCheck,
    },
    {
      title: "Clean templates",
      description: "Professional designs that stand out.",
      icon: Layout,
    },
    {
      title: "Fast and simple",
      description: "Build your resume in minutes.",
      icon: Zap,
    },
    {
      title: "No signup required",
      description: "Start instantly without creating an account.",
      icon: Unlock,
    },
    {
      title: "Instant download",
      description: "Get your resume as a PDF quickly.",
      icon: Download,
    },
    {
      title: "Built for freshers",
      description: "Perfect for students and job seekers.",
      icon: GraduationCap,
    },
  ]

  return (
    <section className="mx-auto max-w-5xl px-4 py-16 md:py-20">
      <div className="space-y-2 text-center">
        <h2 className="text-xl font-semibold md:text-2xl">
          Everything you need to build a professional resume
        </h2>
        <p className="text-sm text-muted-foreground">
          Simple tools designed for job seekers
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 md:grid-cols-3 md:gap-8">
        {features.map((feature, idx) => {
          const Icon = feature.icon
          return (
            <div key={idx} className="flex items-start gap-4 rounded-lg p-2 transition-colors">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="h-5 w-5" strokeWidth={2} />
              </div>
              <div className="space-y-1">
                <h3 className="font-semibold text-foreground tracking-tight">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-snug">
                  {feature.description}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
