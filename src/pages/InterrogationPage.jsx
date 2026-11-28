import { useEffect } from "react"
import { useParams, useNavigate, Link } from "react-router-dom"
import { Search, ShieldAlert, AlertTriangle, CheckCircle2 } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import PageHeader from "@/components/PageHeader"
import VerdictStamp from "@/components/VerdictStamp"
import Timeline from "@/components/Timeline"
import TypewriterText from "@/components/TypewriterText"
import NotFoundPage from "@/pages/NotFoundPage"
import { analyzeSuspect } from "@/utils/detective"

// What the detective "says" depends on the verdict
const detectiveLines = {
  "ALL CLEAR": "Thanks for helping! Your story checks out. Enjoy your day.",
  "NEEDS ANSWERS": "Hmm, a few things don't add up. Mind if I ask a couple more questions?",
  "LIKELY TOOK IT": "Your story has some holes, friend... Did you maybe pick it up by mistake?",
}

// Icon + colour for each clue type
const clueStyle = {
  lie: { icon: ShieldAlert, color: "text-primary" },
  warning: { icon: AlertTriangle, color: "text-amber" },
  info: { icon: CheckCircle2, color: "text-clean" },
}

export default function InterrogationPage({ cases, suspects, onAccuse }) {
  const { caseId, suspectId } = useParams()
  const navigate = useNavigate()

  const caseData = cases.find((c) => c.id === caseId)
  const suspect = suspects.find((s) => s.id === suspectId && s.caseId === caseId)

  useEffect(() => {
    if (suspect) document.title = `Interrogating ${suspect.name} · AlibiBuilder`
  }, [suspect])

  if (!caseData || !suspect) return <NotFoundPage message="This person has left the building." />

  const { score, verdict, clues } = analyzeSuspect(caseData, suspect)
  const isAccused = caseData.accusedId === suspect.id

  function handleAccuse() {
    onAccuse(caseId, suspectId)
    navigate(`/case/${caseId}`)
  }

  return (
    <>
      <Link to={`/case/${caseId}`} className="text-sm text-muted-foreground hover:text-foreground">
        ← Back to {caseData.title}
      </Link>

      <div className="mt-4">
        <PageHeader eyebrow="Interrogation room" title={suspect.name}>
          <VerdictStamp verdict={verdict} />
        </PageHeader>
      </div>

      {/* detective speech with typewriter effect */}
      <Card className="mb-6 border-amber/40 bg-amber/5">
        <CardContent className="font-type text-lg sm:text-xl">
          <span className="text-amber">DETECTIVE: </span>
          <TypewriterText key={verdict} text={detectiveLines[verdict]} />
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        {/* ---------- suspect profile ---------- */}
        <Card>
          <CardHeader>
            <CardTitle className="font-type text-xl">Profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <Row label="Age" value={suspect.age} />
            <Row label="Reason to want it" value={suspect.motive} />
            <Row label="Want level" value={`${suspect.motiveLevel} / 5`} />
            <Row label="Missing item" value={caseData.item} />
            <Row label="Went missing" value={`${caseData.location} at ${caseData.time}`} />

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted-foreground">Doubt level</span>
                <span className="text-primary glow-red">{score}%</span>
              </div>
              <div className="h-3 rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber to-primary transition-all duration-700"
                  style={{ width: `${score}%` }}
                />
              </div>
            </div>

            {caseData.status === "closed" ? (
              <Badge variant={isAccused ? "destructive" : "secondary"} className="text-sm">
                {isAccused ? "Item traced to this person" : "Case already solved"}
              </Badge>
            ) : (
              <Button className="w-full" size="lg" onClick={handleAccuse}>
                <Search /> {suspect.name} has the {caseData.item}
              </Button>
            )}
          </CardContent>
        </Card>

        <div className="space-y-6">
          {/* ---------- timeline ---------- */}
          <Card>
            <CardHeader>
              <CardTitle className="font-type text-xl">Their timeline</CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <Timeline alibis={suspect.alibis} crimeTime={caseData.time} />
            </CardContent>
          </Card>

          {/* ---------- clues found ---------- */}
          <Card>
            <CardHeader>
              <CardTitle className="font-type text-xl">Clues ({clues.length})</CardTitle>
            </CardHeader>
            <CardContent>
              {clues.length === 0 ? (
                <p className="text-muted-foreground text-sm">Nothing odd here.</p>
              ) : (
                <ul className="space-y-3">
                  {clues.map((clue, i) => {
                    const { icon: Icon, color } = clueStyle[clue.type]
                    return (
                      <li key={i} className="flex gap-3 text-sm">
                        <Icon className={`size-4 mt-0.5 shrink-0 ${color}`} />
                        <span>{clue.text}</span>
                      </li>
                    )
                  })}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}

// small helper component used only on this page
function Row({ label, value }) {
  return (
    <div className="flex justify-between gap-4 border-b border-dashed pb-2">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-right">{value}</span>
    </div>
  )
}
