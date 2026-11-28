import { useEffect } from "react"
import { Link } from "react-router-dom"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import PageHeader from "@/components/PageHeader"

const steps = [
  ["Report the missing item", "What went missing, where (library, bus, cafeteria, classroom), and around what time."],
  ["Question people nearby", "Ask everyone who was around where they were, and who can confirm it."],
  ["Spot what doesn't add up", "The detector flags two-places-at-once stories, gaps, and being right at the spot."],
  ["Interrogate", "See their timeline, the clues and a doubt level out of 100."],
  ["Solve it", "Pick who most likely has the item, then go get it back (nicely)."],
]

const rules = [
  ["Says they were in two places at once", "+40"],
  ["Was right at the spot when it went missing", "+50"],
  ["Can't say where they were at that time", "+30"],
  ["Nobody can confirm where they were", "+15"],
  ["How badly they wanted it (1–5)", "+5 each"],
]

export default function HowToPlayPage() {
  useEffect(() => {
    document.title = "How to play · AlibiBuilder"
  }, [])

  return (
    <>
      <PageHeader
        eyebrow="Briefing"
        title="How to play"
        subtitle="Things go missing at IIUC all the time. Be the campus detective — friendly, but sharp."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-3">
          {steps.map(([title, text], i) => (
            <Card key={title} className="py-4">
              <CardContent className="flex gap-4">
                <span className="font-type text-3xl text-primary">{i + 1}</span>
                <div>
                  <p className="font-medium">{title}</p>
                  <p className="text-sm text-muted-foreground">{text}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardContent className="space-y-4">
            <p className="font-type text-xl">Doubt points</p>
            {rules.map(([rule, pts]) => (
              <div key={rule} className="flex justify-between gap-4 border-b border-dashed pb-2 text-sm">
                <span>{rule}</span>
                <span className="text-primary shrink-0">{pts}</span>
              </div>
            ))}
            <p className="text-sm text-muted-foreground">
              0–29 <span className="text-clean">All clear</span> · 30–59{" "}
              <span className="text-amber">Needs answers</span> · 60+{" "}
              <span className="text-primary">Likely took it</span>
            </p>
            <Button asChild className="w-full">
              <Link to="/">Start investigating →</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
