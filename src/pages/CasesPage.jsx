import { useState, useEffect } from "react"
import { Plus, FolderSearch } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { PLACE_TYPES } from "@/utils/places"
import PageHeader from "@/components/PageHeader"
import CaseCard from "@/components/CaseCard"
import NewCaseForm from "@/components/NewCaseForm"

export default function CasesPage({ cases, suspects, onAddCase, onDeleteCase }) {
  const [showForm, setShowForm] = useState(false)
  const [search, setSearch] = useState("")
  const [placeFilter, setPlaceFilter] = useState("all")

  // useEffect: change the browser tab title when this page opens
  useEffect(() => {
    document.title = "Missing Items · AlibiBuilder"
  }, [])

  // Filter by search box + place buttons (no extra state needed, just calculate it)
  const visibleCases = cases.filter((c) => {
    const matchesText = (c.title + c.item + c.location).toLowerCase().includes(search.toLowerCase())
    const matchesPlace = placeFilter === "all" || c.placeType === placeFilter
    return matchesText && matchesPlace
  })

  function handleDelete(caseId) {
    if (window.confirm("Delete this case? Everyone questioned in it will be removed too.")) {
      onDeleteCase(caseId)
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="IIUC Campus Detective"
        title="Missing Items"
        subtitle="Calculator gone from the library? Umbrella vanished on the bus? Open a case, ask people where they were, and let the detector spot the story that doesn't add up."
      >
        {!showForm && (
          <Button onClick={() => setShowForm(true)}>
            <Plus /> Report missing item
          </Button>
        )}
      </PageHeader>

      {showForm && (
        <div className="mb-8">
          <NewCaseForm onAddCase={onAddCase} onCancel={() => setShowForm(false)} />
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <Input
          placeholder="Search by title, item or spot..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="sm:max-w-xs"
        />
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant={placeFilter === "all" ? "secondary" : "ghost"}
            onClick={() => setPlaceFilter("all")}
          >
            All
          </Button>
          {PLACE_TYPES.map(({ value, label, icon: Icon }) => (
            <Button
              key={value}
              size="sm"
              variant={placeFilter === value ? "secondary" : "ghost"}
              onClick={() => setPlaceFilter(value)}
            >
              <Icon /> {label}
            </Button>
          ))}
        </div>
      </div>

      {visibleCases.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground border border-dashed rounded-xl">
          <FolderSearch className="mx-auto size-10 mb-3 text-amber" />
          {cases.length === 0 ? "Nothing reported missing yet. Lucky campus!" : "No case matches your filter."}
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2">
          {visibleCases.map((c) => (
            <CaseCard
              key={c.id}
              caseData={c}
              suspectCount={suspects.filter((s) => s.caseId === c.id).length}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </>
  )
}
