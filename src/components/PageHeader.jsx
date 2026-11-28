// Reusable page title.
// "children" = optional buttons shown on the right side.
export default function PageHeader({ eyebrow, title, subtitle, children }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
      <div>
        {eyebrow && (
          <p className="text-xs uppercase tracking-[0.3em] text-amber mb-2">{eyebrow}</p>
        )}
        <h1 className="font-type text-3xl sm:text-4xl">{title}</h1>
        {subtitle && <p className="text-muted-foreground mt-2 max-w-xl">{subtitle}</p>}
      </div>
      {children && <div className="flex gap-2 shrink-0">{children}</div>}
    </div>
  )
}
