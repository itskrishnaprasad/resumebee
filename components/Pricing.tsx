import { Check } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function Pricing() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-16 md:py-20">
      <div className="space-y-2 text-center">
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
          Simple pricing
        </h2>
        <p className="text-sm text-muted-foreground">
          Start free. Upgrade when you need more.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 md:gap-8">
        {/* Free Plan */}
        <Card className="flex flex-col border-border p-6 shadow-none">
          <h3 className="text-xl font-bold">Free</h3>
          <div className="mt-4 text-4xl font-bold tracking-tight">₹0</div>
          <p className="mt-2 text-sm text-muted-foreground">Always free</p>

          <ul className="mt-8 flex-1 space-y-4">
            <li className="flex items-center gap-3 text-sm text-muted-foreground">
              <Check className="h-4 w-4 text-primary" strokeWidth={3} />
              <span>Build resume</span>
            </li>
            <li className="flex items-center gap-3 text-sm text-muted-foreground">
              <Check className="h-4 w-4 text-primary" strokeWidth={3} />
              <span>2 professional templates</span>
            </li>
            <li className="flex items-center gap-3 text-sm text-muted-foreground">
              <Check className="h-4 w-4 text-primary" strokeWidth={3} />
              <span>Instant preview</span>
            </li>
          </ul>

          <Button variant="outline" className="mt-8 w-full" size="lg">
            Start Free
          </Button>
        </Card>

        {/* Premium Plan */}
        <Card className="relative flex flex-col overflow-visible border-primary p-6 shadow-sm">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2">
            <Badge className="px-3 py-0.5 text-xs font-medium uppercase tracking-wider">
              Most Popular
            </Badge>
          </div>

          <h3 className="text-xl font-bold text-primary">Premium</h3>
          <div className="mt-4 text-4xl font-bold tracking-tight">₹89</div>
          <p className="mt-2 text-sm text-muted-foreground">One-time payment</p>

          <ul className="mt-8 flex-1 space-y-4">
            <li className="flex items-center gap-3 text-sm text-muted-foreground">
              <Check className="h-4 w-4 text-primary" strokeWidth={3} />
              <span className="font-medium text-foreground">All templates unlocked</span>
            </li>
            <li className="flex items-center gap-3 text-sm text-muted-foreground">
              <Check className="h-4 w-4 text-primary" strokeWidth={3} />
              <span className="font-medium text-foreground">More professional designs</span>
            </li>
            <li className="flex items-center gap-3 text-sm text-muted-foreground">
              <Check className="h-4 w-4 text-primary" strokeWidth={3} />
              <span className="font-medium text-foreground">Better customization</span>
            </li>
          </ul>

          <Button className="mt-8 w-full" size="lg">
            Upgrade to Premium
          </Button>
        </Card>
      </div>
    </section>
  )
}
