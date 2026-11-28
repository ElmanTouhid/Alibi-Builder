// A rotated "rubber stamp" that shows the verdict.
// Colour depends on the verdict prop.
const styles = {
  "ALL CLEAR": "text-clean border-clean",
  "NEEDS ANSWERS": "text-amber border-amber",
  "LIKELY TOOK IT": "text-primary border-primary",
}

export default function VerdictStamp({ verdict, small = false }) {
  return (
    <span
      className={`stamp inline-block border-4 rounded-md font-type uppercase tracking-widest ${
        styles[verdict]
      } ${small ? "text-xs px-2 py-0.5 border-2" : "text-2xl px-4 py-2"}`}
    >
      {verdict}
    </span>
  )
}
