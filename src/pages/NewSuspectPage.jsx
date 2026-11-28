import { useState, useEffect } from "react"
import { useParams, useNavigate, Link } from "react-router-dom"
import { Plus, AlertTriangle } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import PageHeader from "@/components/PageHeader"
import FormField from "@/components/FormField"
import AlibiRow from "@/components/AlibiRow"
import NotFoundPage from "@/pages/NotFoundPage"
import { validateSuspect, findOverlaps, makeId } from "@/utils/detective"

const motiveLabels = ["", "Not at all", "A little", "Maybe", "Quite a lot", "Really badly!"]

function newSlot() {
  return { id: makeId(), place: "", from: "", to: "", witness: "" }
}

export default function NewSuspectPage({ cases, onAddSuspect }) {
  const { caseId } = useParams()
  const navigate = useNavigate() // lets us change page from code
  const caseData = cases.find((c) => c.id === caseId)

  // ---------- controlled form state ----------
  const [form, setForm] = useState({ name: "", age: "", motive: "", motiveLevel: "3" })
  const [alibis, setAlibis] = useState([newSlot()])
  const [submitted, setSubmitted] = useState(false)

  // Errors are calculated from the current form, but only shown after the first submit.
  // So they disappear live as the user fixes them.
  const errors = submitted ? validateSuspect(form, alibis) : {}

  useEffect(() => {
    document.title = "Question someone · AlibiBuilder"
  }, [])

  if (!caseData) return <NotFoundPage message="Can't question anyone for a case that doesn't exist." />

  // Live contradiction check (calculated on every render)
  const contradictions = findOverlaps(alibis)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // update one field of one alibi row
  function updateSlot(id, field, value) {
    setAlibis(alibis.map((s) => (s.id === id ? { ...s, [field]: value } : s)))
  }

  function removeSlot(id) {
    setAlibis(alibis.filter((s) => s.id !== id))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
    const found = validateSuspect(form, alibis)
    if (Object.keys(found).length > 0) return

    const suspect = { ...form, id: makeId(), caseId, alibis }
    onAddSuspect(suspect)
    navigate(`/case/${caseId}/suspect/${suspect.id}`) // go straight to interrogation
  }

  return (
    <>
      <Link to={`/case/${caseId}`} className="text-sm text-muted-foreground hover:text-foreground">
        ← Back to {caseData.title}
      </Link>

      <div className="mt-4">
        <PageHeader
          eyebrow="Friendly questioning"
          title="Where were you?"
          subtitle={`The ${caseData.item} went missing at ${caseData.location} around ${caseData.time}. Ask this person where they were that day.`}
        />
      </div>

      <form onSubmit={handleSubmit} noValidate className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        {/* ---------- left: who is the suspect ---------- */}
        <Card>
          <CardHeader>
            <CardTitle className="font-type text-xl">Who are they?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField label="Name" htmlFor="name" error={errors.name}>
              <Input
                id="name"
                name="name"
                placeholder="e.g. Rafi"
                value={form.name}
                onChange={handleChange}
                aria-invalid={!!errors.name}
              />
            </FormField>

            <FormField label="Age" htmlFor="age" error={errors.age}>
              <Input
                id="age"
                name="age"
                type="number"
                placeholder="21"
                value={form.age}
                onChange={handleChange}
                aria-invalid={!!errors.age}
              />
            </FormField>

            <FormField label="Any reason they'd want it?" htmlFor="motive" error={errors.motive}>
              <Textarea
                id="motive"
                name="motive"
                placeholder="Lost their own one, exam tomorrow, it was raining..."
                value={form.motive}
                onChange={handleChange}
                aria-invalid={!!errors.motive}
              />
            </FormField>

            <FormField
              label={`How badly might they want it: ${motiveLabels[form.motiveLevel]}`}
              htmlFor="motiveLevel"
            >
              <input
                id="motiveLevel"
                name="motiveLevel"
                type="range"
                min="1"
                max="5"
                value={form.motiveLevel}
                onChange={handleChange}
                className="w-full accent-primary"
              />
            </FormField>
          </CardContent>
        </Card>

        {/* ---------- right: the alibi ---------- */}
        <Card>
          <CardHeader>
            <CardTitle className="font-type text-xl">Their story</CardTitle>
            <CardDescription>
              Every place they say they were on {caseData.date}.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {alibis.map((slot, i) => (
              <AlibiRow
                key={slot.id}
                slot={slot}
                index={i}
                errors={errors.alibis?.[i]}
                onChange={updateSlot}
                onRemove={removeSlot}
                canRemove={alibis.length > 1}
              />
            ))}

            {errors.alibiList && <p className="text-xs text-primary">⚠ {errors.alibiList}</p>}

            <Button
              type="button"
              variant="outline"
              className="w-full border-dashed"
              onClick={() => setAlibis([...alibis, newSlot()])}
            >
              <Plus /> Add time slot
            </Button>

            {/* live contradiction warning */}
            {contradictions.length > 0 && (
              <Alert variant="destructive" className="border-primary/60">
                <AlertTriangle />
                <AlertTitle>Contradiction detected!</AlertTitle>
                <AlertDescription>
                  {contradictions.map((c) => (
                    <p key={c}>{c}</p>
                  ))}
                  <p className="text-muted-foreground">
                    You can still save it — the detective will ask them about it.
                  </p>
                </AlertDescription>
              </Alert>
            )}

            <Button type="submit" size="lg" className="w-full">
              Save story &amp; start interrogation →
            </Button>
          </CardContent>
        </Card>
      </form>
    </>
  )
}
