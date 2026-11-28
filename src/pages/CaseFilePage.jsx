import { useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { Clock, UserPlus, Trash2, CheckCircle2, PackageSearch } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import PageHeader from "@/components/PageHeader"
import VerdictStamp from "@/components/VerdictStamp"
import NotFoundPage from "@/pages/NotFoundPage"
import { analyzeSuspect } from "@/utils/detective"
import { getPlace } from "@/utils/places"

export default function CaseFilePage({ cases, suspects, onDeleteSuspect, onReopen }) {
  // useParams reads ":caseId" from the URL, e.g. /case/case-biryani
  const { caseId } = useParams()
  const caseData = cases.find((c) => c.id === caseId)

  useEffect(() => {
    if (caseData) document.title = `${caseData.title} · AlibiBuilder`
  }, [caseData])

  if (!caseData) return <NotFoundPage message="This case file does not exist." />

  const caseSuspects = suspects.filter((s) => s.caseId === caseId)
  const accused = caseSuspects.find((s) => s.id === caseData.accusedId)
  const place = getPlace(caseData.placeType)
  const PlaceIcon = place.icon

  return (
    <>
      <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">
        ← All cases
      </Link>

      <div className="mt-4">
        <PageHeader eyebrow="Case file" title={caseData.title} subtitle={caseData.description}>
          <Button asChild>
            <Link to={`/case/${caseId}/new-suspect`}>
              <UserPlus /> Question someone
            </Link>
          </Button>
        </PageHeader>
      </div>

      <div className="flex flex-wrap gap-6 mb-8 text-sm">
        <span className="flex items-center gap-2 text-amber">
          <PackageSearch className="size-4" /> {caseData.item}
        </span>
        <span className="flex items-center gap-2">
          <PlaceIcon className="size-4 text-primary" /> {place.label} · {caseData.location}
        </span>
        <span className="flex items-center gap-2">
          <Clock className="size-4 text-primary" /> Went missing {caseData.date} at {caseData.time}
        </span>
      </div>

      {caseData.status === "closed" && (
        <Alert className="mb-8 border-clean/50">
          <CheckCircle2 className="text-clean" />
          <AlertTitle>Case solved</AlertTitle>
          <AlertDescription>
            <p>
              You traced the {caseData.item} to{" "}
              <b className="text-foreground">{accused ? accused.name : "someone who was removed"}</b>. Time for a
              friendly chat to get it back!
            </p>
            <Button size="sm" variant="outline" className="mt-2" onClick={() => onReopen(caseId)}>
              Reopen case
            </Button>
          </AlertDescription>
        </Alert>
      )}

      <h2 className="font-type text-2xl mb-4">People questioned ({caseSuspects.length})</h2>

      {caseSuspects.length === 0 ? (
        <p className="text-muted-foreground border border-dashed rounded-xl p-10 text-center">
          Nobody questioned yet. Who was around when it went missing?
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {caseSuspects.map((s) => {
            const { score, verdict } = analyzeSuspect(caseData, s)
            return (
              <Card key={s.id} className="hover:border-amber/60 transition-colors">
                <CardContent className="space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-type text-xl">{s.name}</p>
                      <p className="text-xs text-muted-foreground">
                        Age {s.age} · {s.alibis.length} places mentioned
                      </p>
                    </div>
                    <VerdictStamp verdict={verdict} small />
                  </div>

                  {/* suspicion meter */}
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-muted-foreground">Doubt level</span>
                      <span>{score}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-amber to-primary"
                        style={{ width: `${score}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button asChild variant="outline" className="flex-1">
                      <Link to={`/case/${caseId}/suspect/${s.id}`}>Interrogate →</Link>
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-muted-foreground hover:text-primary"
                      onClick={() => onDeleteSuspect(s.id)}
                      title="Remove person"
                    >
                      <Trash2 />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </>
  )
}
