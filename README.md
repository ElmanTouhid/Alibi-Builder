# Alibi-Builder
# 🔍 AlibiBuilder — Campus Mystery Solver

At IIUC, things go missing all the time: from the **library**, the **bus**, the **cafeteria**, and sometimes **classrooms**.
AlibiBuilder is a friendly detective game. You **report a missing item**, **question the people who were around**, and a contradiction detector **spots the story that doesn't add up**: someone in two places at once, someone right at the spot when the item vanished, someone who can't say where they were, or someone nobody can vouch for.

**Live demo:** _add your Netlify link here_

**Stack:** React + Vite · Tailwind CSS v4 · shadcn/ui · React Router · localStorage

---

## ▶️ Run it locally

```bash
npm install
npm run dev
```
Open the link it prints (usually http://localhost:5173).

---

## 🗺️ Pages (React Router)

| Route | Page | What it does |
|---|---|---|
| `/` | Missing Items | List of cases, search + filter by place (Library / Bus / Cafeteria / Classroom), "Report missing item" form |
| `/case/:caseId` | Case File | The missing item, people questioned, doubt meters |
| `/case/:caseId/new-suspect` | Question someone | "Where were you?" form with dynamic time slots |
| `/case/:caseId/suspect/:suspectId` | Interrogation | Timeline, clues, verdict stamp, "solve the case" button |
| `/how-to-play` | How to play | Rules and scoring |
| `*` | 404 | Unknown URL |

---

## ✅ Where each requirement is shown

| Requirement | Where |
|---|---|
| Vite project | `vite.config.js`, `npm create vite` |
| Controlled inputs | `NewCaseForm.jsx`, `NewSuspectPage.jsx`, `AlibiRow.jsx`: every `value` comes from state and every `onChange` updates it |
| Form validation | `utils/detective.js` → `validateCase()`, `validateSuspect()` (required fields, place must be picked, length, age 12–100, end time after start time) |
| Live contradiction check | `findOverlaps()`: warns while you type |
| Props | `CaseCard`, `AlibiRow`, `VerdictStamp`, `Timeline` all receive their data as props |
| Reusable data | `utils/places.js`: one list of places (with icons) used by the form, the filter and the cards |
| Children | `Layout` (wraps every page), `FormField` (wraps each input), `PageHeader` (buttons as children) |
| `useState` | everywhere: cases, suspects, form fields, errors, alibi rows, debug panel open/closed |
| `useEffect` | `App.jsx` saves to localStorage · every page sets `document.title` · `TypewriterText` runs a timer with cleanup |
| React Router | `App.jsx` (`Routes`, `Route`), `useParams`, `useNavigate`, `Link`, `NavLink` |
| Debugging | 🐞 button (bottom right) = live state inspector; see the section below |
| Tailwind + shadcn/ui | `components/ui/*` (Button, Card, Input, Textarea, Label, Badge, Alert) |

---

## 🧠 How the detector scores a person

| Clue | Points |
|---|---|
| Says they were in two places at once | +40 |
| Was right at the spot when the item went missing | +50 |
| Can't say where they were at that time | +30 |
| Nobody can confirm where they were | +15 |
| How badly they wanted it (1–5) | +5 each |

0–29 = **ALL CLEAR** · 30–59 = **NEEDS ANSWERS** · 60+ = **LIKELY TOOK IT** (capped at 100)

---

## 🐞 Debugging notes (state, props, components)

1. **State inspector**: click the 🐞 button to see the live `cases` and `suspects` state. Question someone and watch them appear.
2. **React DevTools** (browser extension) → *Components* tab → click `CaseCard` to see its props, or `NewSuspectPage` to watch form state change as you type.
3. Bugs I hit and fixed:
   - **Page reloaded on submit, so data was lost.** Fixed with `e.preventDefault()` in `handleSubmit`.
   - **Typed in an alibi row and nothing changed.** The row had `value` but its `onChange` wasn't updating the parent's state. Fixed with `updateSlot()` in the parent, passed down as a prop.
   - **Refreshing `/case/...` on Netlify gave a 404.** Fixed with `public/_redirects` → `/* /index.html 200`.
   - **Errors stayed visible after fixing the input.** Fixed by calculating errors from the current form instead of storing old errors in state.
   - **"Cascading renders" warning from `setState` inside `useEffect`.** Fixed by deriving the value during render instead.

---

## 🚀 Deploy (Netlify)

1. Push to GitHub.
2. Netlify → **Add new site → Import from Git** → pick the repo.
3. Build command: `npm run build` · Publish directory: `dist`
4. Deploy. `public/_redirects` makes page refresh work on every route.

---

Built by **Md. Elman Touhid** · IIUC CSE · CSE-2340 Week 13 Challenge