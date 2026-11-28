import { Link } from "react-router-dom"
import { Clock, Users, Trash2, PackageSearch } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getPlace } from "@/utils/places"

// One case shown as a "file" on the Cases page. Gets its data via props.
export default function CaseCard({ caseData, suspectCount, onDelete }) {
  const isClosed = caseData.status === "closed"
  const place = getPlace(caseData.placeType) // { label, icon }
  const PlaceIcon = place.icon

  return (
    <Card className="group hover:border-primary/60 transition-colors relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-1 police-tape opacity-60" />
      <CardHeader>
        <div className="flex items-center justify-between gap-2">
          <Badge variant={isClosed ? "secondary" : "destructive"}>
            {isClosed ? "SOLVED" : "STILL MISSING"}
          </Badge>
          <Button
            variant="ghost"
            size="icon"
            className="size-7 text-muted-foreground hover:text-primary"
            onClick={() => onDelete(caseData.id)}
            title="Delete case"
          >
            <Trash2 />
          </Button>
        </div>
        <CardTitle className="font-type text-xl mt-2">{caseData.title}</CardTitle>
        <p className="flex items-center gap-1.5 text-sm text-amber">
          <PackageSearch className="size-4" /> {caseData.item}
        </p>
        <CardDescription className="line-clamp-2">{caseData.description}</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <PlaceIcon className="size-3" /> {place.label} · {caseData.location}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="size-3" /> {caseData.date} · {caseData.time}
          </span>
          <span className="flex items-center gap-1">
            <Users className="size-3" /> {suspectCount} {suspectCount === 1 ? "person" : "people"} questioned
          </span>
        </div>
        <Button asChild variant="outline" className="w-full">
          <Link to={`/case/${caseData.id}`}>Open case file →</Link>
        </Button>
      </CardContent>
    </Card>
  )
}
