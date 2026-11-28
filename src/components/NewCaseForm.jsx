import { useState } from "react"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import FormField from "@/components/FormField"
import { validateCase, makeId } from "@/utils/detective"
import { PLACE_TYPES } from "@/utils/places"

const emptyForm = {
  title: "",
  item: "",
  placeType: "",
  location: "",
  date: "",
  time: "",
  description: "",
}

// Controlled form: every input's value comes from state,
// and every keystroke updates state through handleChange.
export default function NewCaseForm({ onAddCase, onCancel }) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  // One handler for all inputs, using the input's "name"
  function handleChange(e) {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
    // clear the error of the field the user is fixing
    if (errors[name]) setErrors({ ...errors, [name]: undefined })
  }

  // Place buttons aren't normal inputs, so they get their own handler
  function pickPlace(value) {
    setForm({ ...form, placeType: value })
    if (errors.placeType) setErrors({ ...errors, placeType: undefined })
  }

  function handleSubmit(e) {
    e.preventDefault() // stop the page from reloading
    const found = validateCase(form)
    setErrors(found)
    if (Object.keys(found).length > 0) return // stop if there are errors

    onAddCase({ ...form, id: makeId(), status: "open", accusedId: null })
    setForm(emptyForm)
    onCancel()
  }

  return (
    <Card className="border-amber/40">
      <CardHeader>
        <CardTitle className="font-type text-2xl">Report a missing item</CardTitle>
        <CardDescription>Something went missing on campus? Open a case, then question who was around.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
          <FormField label="Case title" htmlFor="title" error={errors.title}>
            <Input
              id="title"
              name="title"
              placeholder="The Vanishing Calculator"
              value={form.title}
              onChange={handleChange}
              aria-invalid={!!errors.title}
            />
          </FormField>

          <FormField label="What went missing?" htmlFor="item" error={errors.item}>
            <Input
              id="item"
              name="item"
              placeholder="Casio calculator, umbrella, ID card..."
              value={form.item}
              onChange={handleChange}
              aria-invalid={!!errors.item}
            />
          </FormField>

          {/* place picker: one button per place type */}
          <div className="sm:col-span-2">
            <FormField label="Where did it happen?" error={errors.placeType}>
              <div className="flex flex-wrap gap-2">
                {PLACE_TYPES.map(({ value, label, icon: Icon }) => (
                  <Button
                    key={value}
                    type="button"
                    variant={form.placeType === value ? "default" : "outline"}
                    onClick={() => pickPlace(value)}
                  >
                    <Icon /> {label}
                  </Button>
                ))}
              </div>
            </FormField>
          </div>

          <FormField
            label="Exact spot"
            htmlFor="location"
            error={errors.location}
            hint="People who say they were here at that time get flagged."
          >
            <Input
              id="location"
              name="location"
              placeholder="Central Library / Bus 7 / Room 402"
              value={form.location}
              onChange={handleChange}
              aria-invalid={!!errors.location}
            />
          </FormField>

          <div className="grid grid-cols-2 gap-4">
            <FormField label="Date" htmlFor="date" error={errors.date}>
              <Input
                id="date"
                name="date"
                type="date"
                value={form.date}
                onChange={handleChange}
                aria-invalid={!!errors.date}
              />
            </FormField>
            <FormField label="Went missing at" htmlFor="time" error={errors.time}>
              <Input
                id="time"
                name="time"
                type="time"
                value={form.time}
                onChange={handleChange}
                aria-invalid={!!errors.time}
              />
            </FormField>
          </div>

          <div className="sm:col-span-2">
            <FormField label="What happened?" htmlFor="description" error={errors.description}>
              <Textarea
                id="description"
                name="description"
                placeholder="I left it on the table for two minutes and..."
                value={form.description}
                onChange={handleChange}
                aria-invalid={!!errors.description}
              />
            </FormField>
          </div>

          <div className="sm:col-span-2 flex gap-2 justify-end">
            <Button type="button" variant="ghost" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="submit">Open case</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
