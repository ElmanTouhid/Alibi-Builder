import { NavLink } from "react-router-dom"
import { Search } from "lucide-react"

import DebugPanel from "@/components/DebugPanel"

// Layout = the frame around every page.
// Whatever we put between <Layout> ... </Layout> arrives here as "children".
export default function Layout({ children, debugData, onResetDemo }) {
  // NavLink gives us "isActive" so we can highlight the current page
  const linkClass = ({ isActive }) =>
    `px-3 py-1.5 rounded-md text-sm transition-colors ${
      isActive ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground"
    }`

  return (
    <div className="min-h-screen flex flex-col">
      <div className="police-tape h-2" />

      <header className="border-b bg-background/80 backdrop-blur sticky top-0 z-20">
        <nav className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <NavLink to="/" className="flex items-center gap-2">
            <Search className="size-6 text-primary" />
            <span className="font-type text-2xl tracking-wide">
              Alibi<span className="text-primary glow-red">Builder</span>
            </span>
          </NavLink>

          <div className="flex gap-1">
            <NavLink to="/" end className={linkClass}>
              Cases
            </NavLink>
            <NavLink to="/how-to-play" className={linkClass}>
              How to play
            </NavLink>
          </div>
        </nav>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-8">{children}</main>

      <footer className="border-t py-6 text-center text-xs text-muted-foreground">
        AlibiBuilder · Campus Mystery Solver for IIUC · React + Vite + Tailwind + shadcn/ui · Built by Md. Elman Touhid
      </footer>

      {/* Floating debug button: shows the live state (great for the demo) */}
      <DebugPanel data={debugData} onResetDemo={onResetDemo} />
    </div>
  )
}
