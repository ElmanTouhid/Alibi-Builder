import { useState } from "react"
import { Bug, X } from "lucide-react"

import { Button } from "@/components/ui/button"

// A tiny "inspector" that prints the current app state.
// Helps debug state & props without opening DevTools.
export default function DebugPanel({ data, onResetDemo }) {
  const [open, setOpen] = useState(false)

  if (!open) {
    return (
      <Button
        size="icon"
        variant="outline"
        className="fixed bottom-4 right-4 z-30 rounded-full bg-card"
        onClick={() => setOpen(true)}
        title="Open debug panel"
      >
        <Bug className="text-amber" />
      </Button>
    )
  }

  return (
    <div className="fixed bottom-4 right-4 z-30 w-[min(92vw,380px)] rounded-xl border bg-card shadow-2xl">
      <div className="flex items-center justify-between px-4 py-2 border-b">
        <span className="text-sm text-amber flex items-center gap-2">
          <Bug className="size-4" /> State inspector
        </span>
        <button onClick={() => setOpen(false)} className="text-muted-foreground cursor-pointer">
          <X className="size-4" />
        </button>
      </div>
      <p className="px-4 pt-2 text-xs text-muted-foreground">
        {data.cases.length} cases · {data.suspects.length} suspects
      </p>
      <pre className="px-4 py-2 max-h-72 overflow-auto text-[11px] leading-relaxed text-clean">
        {JSON.stringify(data, null, 2)}
      </pre>
      <div className="px-4 pb-3">
        <Button size="sm" variant="secondary" onClick={onResetDemo}>
          Reset demo data
        </Button>
      </div>
    </div>
  )
}
