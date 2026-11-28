import { Link } from "react-router-dom"

import { Button } from "@/components/ui/button"

// Shown for unknown URLs, and reused when a case/suspect id is wrong
export default function NotFoundPage({ message = "This page went missing. Suspicious." }) {
  return (
    <div className="text-center py-24">
      <p className="font-type text-7xl text-primary glow-red">404</p>
      <p className="mt-4 text-muted-foreground">{message}</p>
      <Button asChild className="mt-6">
        <Link to="/">Back to case files</Link>
      </Button>
    </div>
  )
}
