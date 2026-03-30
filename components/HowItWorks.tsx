import { Download, FileText, LayoutTemplate } from "lucide-react"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function HowItWorks() {
  const steps = [
    {
      id: "1",
      title: "Enter your details",
      description: "Add your information in a simple guided form.",
      icon: FileText,
    },
    {
      id: "2",
      title: "Choose a template",
      description: "Pick from clean, professional resume designs.",
      icon: LayoutTemplate,
    },
    {
      id: "3",
      title: "Download your resume",
      description: "Get a ready-to-use PDF instantly.",
      icon: Download,
    },
  ]

  return (
    <section className="mx-auto max-w-4xl px-4 py-16 md:py-20">
      <div className="space-y-2 text-center">
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl">How it works</h2>
        <p className="text-sm text-muted-foreground">
          Create your resume in 3 simple steps
        </p>
      </div>

      <div className="mt-12 flex flex-col gap-6 md:grid md:grid-cols-3 md:gap-8">
        {steps.map((step) => {
          const Icon = step.icon
          return (
            <Card
              key={step.id}
              className="flex flex-col items-center space-y-4 p-6 text-center shadow-none border-border"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="h-7 w-7" strokeWidth={2} />
              </div>
              <Badge variant="secondary" className="text-xs font-medium text-muted-foreground">
                Step {step.id}
              </Badge>
              <div className="space-y-1.5">
                <h3 className="text-xl font-bold text-foreground tracking-tight">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
