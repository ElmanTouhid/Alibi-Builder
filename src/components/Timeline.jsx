import { toMinutes } from "@/utils/detective"

// Draws the suspect's alibi slots as bars on a time line,
// with a red line at the time the item went missing.
export default function Timeline({ alibis, crimeTime }) {
  // Work out the visible range: from the earliest to the latest time (+ padding)
  const times = [...alibis.flatMap((a) => [toMinutes(a.from), toMinutes(a.to)]), toMinutes(crimeTime)]
  const start = Math.max(0, Math.min(...times) - 30)
  const end = Math.min(24 * 60, Math.max(...times) + 30)
  const total = end - start

  // turn a time into a % position across the bar
  const pos = (t) => ((toMinutes(t) - start) / total) * 100
  const label = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`

  return (
    <div className="space-y-3">
      <div className="relative">
        {alibis.map((slot) => (
          <div key={slot.id} className="relative h-9 mb-2 rounded-md bg-muted/60">
            <div
              className="absolute top-0 h-full rounded-md bg-amber/20 border border-amber/60 flex items-center px-2 text-xs overflow-hidden whitespace-nowrap"
              style={{ left: `${pos(slot.from)}%`, width: `${pos(slot.to) - pos(slot.from)}%` }}
              title={`${slot.place} ${slot.from}–${slot.to}`}
            >
              {slot.place}
            </div>
          </div>
        ))}

        {/* red "went missing" marker */}
        <div
          className="absolute -top-2 -bottom-2 w-0.5 bg-primary shadow-[0_0_12px_#ff2e4d]"
          style={{ left: `${pos(crimeTime)}%` }}
        >
          <span className="absolute -top-5 -translate-x-1/2 text-[10px] text-primary whitespace-nowrap">
            MISSING {crimeTime}
          </span>
        </div>
      </div>

      <div className="flex justify-between text-[10px] text-muted-foreground">
        <span>{label(start)}</span>
        <span>{label(end)}</span>
      </div>
    </div>
  )
}
