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
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) : fallback
  } catch {
    // corrupted or blocked storage: start fresh instead of crashing
    return fallback
  }
}

// Save to localStorage without crashing if the browser blocks it
function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // storage unavailable (private mode, embedded browser): the app still works, just without saving
  }
}

export default function App() {
  // ---------- STATE: the single source of truth for the whole app ----------
  const [cases, setCases] = useState(() => loadFromStorage("campus-cases", demoCases))
  const [suspects, setSuspects] = useState(() => loadFromStorage("campus-suspects", demoSuspects))

  // ---------- EFFECTS: save to localStorage whenever data changes ----------
  useEffect(() => {
    saveToStorage("campus-cases", cases)
  }, [cases])

  useEffect(() => {
    saveToStorage("campus-suspects", suspects)
  }, [suspects])

  // ---------- ACTIONS: functions we pass down to pages as props ----------
  function addCase(newCase) {
    setCases((prev) => [newCase, ...prev])
  }

  function deleteCase(caseId) {
    setCases((prev) => prev.filter((c) => c.id !== caseId))
    setSuspects((prev) => prev.filter((s) => s.caseId !== caseId)) // remove its suspects too
  }

  function addSuspect(newSuspect) {
    setSuspects((prev) => [...prev, newSuspect])
  }

  function deleteSuspect(suspectId) {
    setSuspects((prev) => prev.filter((s) => s.id !== suspectId))
  }

  function accuseSuspect(caseId, suspectId) {
    setCases((prev) =>
      prev.map((c) => (c.id === caseId ? { ...c, status: "closed", accusedId: suspectId } : c))
    )
  }

  function reopenCase(caseId) {
    setCases((prev) =>
      prev.map((c) => (c.id === caseId ? { ...c, status: "open", accusedId: null } : c))
    )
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