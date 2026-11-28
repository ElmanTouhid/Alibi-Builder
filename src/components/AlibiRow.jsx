import { X } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

// One alibi time slot: place + from + to + witness.
// The parent owns the data; this row just shows it and reports changes.
export default function AlibiRow({ slot, index, errors = {}, onChange, onRemove, canRemove }) {
  // send the changed field back up to the parent
  function handle(e) {
    onChange(slot.id, e.target.name, e.target.value)
  }

  return (
    <div className="rounded-lg border bg-muted/30 p-3 space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs text-amber">Slot #{index + 1}</span>
        {canRemove && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-6"
            onClick={() => onRemove(slot.id)}
            title="Remove slot"
          >
            <X />
          </Button>
        )}
      </div>

      <div className="grid gap-2 sm:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Input
            name="place"
            placeholder="Where were they? (Library, Bus 7...)"
            value={slot.place}
            onChange={handle}
            aria-invalid={!!errors.place}
          />
          {errors.place && <p className="text-xs text-primary mt-1">⚠ {errors.place}</p>}
        </div>
        <div>
          <Input
            name="from"
            type="time"
            value={slot.from}
            onChange={handle}
            aria-invalid={!!errors.from}
          />
          {errors.from && <p className="text-xs text-primary mt-1">⚠ {errors.from}</p>}
        </div>
        <div>
          <Input name="to" type="time" value={slot.to} onChange={handle} aria-invalid={!!errors.to} />
          {errors.to && <p className="text-xs text-primary mt-1">⚠ {errors.to}</p>}
        </div>
      </div>

      <Input
        name="witness"
        placeholder="Witness (optional) — who can confirm this?"
        value={slot.witness}
        onChange={handle}
      />
    </div>
  )
}
