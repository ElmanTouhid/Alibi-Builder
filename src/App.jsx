import { useState, useEffect } from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"

import Layout from "@/components/Layout"
import CasesPage from "@/pages/CasesPage"
import CaseFilePage from "@/pages/CaseFilePage"
import NewSuspectPage from "@/pages/NewSuspectPage"
import InterrogationPage from "@/pages/InterrogationPage"
import HowToPlayPage from "@/pages/HowToPlayPage"
import NotFoundPage from "@/pages/NotFoundPage"
import { demoCases, demoSuspects } from "@/utils/demoData"

// Read saved data from localStorage, or use the fallback (demo data)
function loadFromStorage(key, fallback) {
  const saved = localStorage.getItem(key)
  return saved ? JSON.parse(saved) : fallback
}

export default function App() {
  // ---------- STATE: the single source of truth for the whole app ----------
  const [cases, setCases] = useState(() => loadFromStorage("campus-cases", demoCases))
  const [suspects, setSuspects] = useState(() => loadFromStorage("campus-suspects", demoSuspects))

  // ---------- EFFECTS: save to localStorage whenever data changes ----------
  useEffect(() => {
    localStorage.setItem("campus-cases", JSON.stringify(cases))
  }, [cases])

  useEffect(() => {
    localStorage.setItem("campus-suspects", JSON.stringify(suspects))
  }, [suspects])

  // ---------- ACTIONS: functions we pass down to pages as props ----------
  function addCase(newCase) {
    setCases([newCase, ...cases])
  }

  function deleteCase(caseId) {
    setCases(cases.filter((c) => c.id !== caseId))
    setSuspects(suspects.filter((s) => s.caseId !== caseId)) // remove its suspects too
  }

  function addSuspect(newSuspect) {
    setSuspects([...suspects, newSuspect])
  }

  function deleteSuspect(suspectId) {
    setSuspects(suspects.filter((s) => s.id !== suspectId))
  }

  function accuseSuspect(caseId, suspectId) {
    setCases(
      cases.map((c) => (c.id === caseId ? { ...c, status: "closed", accusedId: suspectId } : c))
    )
  }

  function reopenCase(caseId) {
    setCases(cases.map((c) => (c.id === caseId ? { ...c, status: "open", accusedId: null } : c)))
  }

  function resetDemo() {
    setCases(demoCases)
    setSuspects(demoSuspects)
  }

  return (
    <BrowserRouter>
      {/* Layout wraps every page using "children" */}
      <Layout debugData={{ cases, suspects }} onResetDemo={resetDemo}>
        <Routes>
          <Route
            path="/"
            element={
              <CasesPage
                cases={cases}
                suspects={suspects}
                onAddCase={addCase}
                onDeleteCase={deleteCase}
              />
            }
          />
          <Route
            path="/case/:caseId"
            element={
              <CaseFilePage
                cases={cases}
                suspects={suspects}
                onDeleteSuspect={deleteSuspect}
                onReopen={reopenCase}
              />
            }
          />
          <Route
            path="/case/:caseId/new-suspect"
            element={<NewSuspectPage cases={cases} onAddSuspect={addSuspect} />}
          />
          <Route
            path="/case/:caseId/suspect/:suspectId"
            element={
              <InterrogationPage cases={cases} suspects={suspects} onAccuse={accuseSuspect} />
            }
          />
          <Route path="/how-to-play" element={<HowToPlayPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
