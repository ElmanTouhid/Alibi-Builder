import { Label } from "@/components/ui/label"

// Reusable wrapper for one form input.
// It shows a label on top, the input (children) in the middle,
// and an error message (or hint) below.
export default function FormField({ label, htmlFor, error, hint, children }) {
  return (
    <div className="space-y-2">
      {label && <Label htmlFor={htmlFor}>{label}</Label>}
      {children}
      {error ? (
        <p className="text-xs text-primary">⚠ {error}</p>
      ) : (
        hint && <p className="text-xs text-muted-foreground">{hint}</p>
      )}
    </div>
  )
}
