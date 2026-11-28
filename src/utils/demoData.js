// Starter cases so the app is not empty on first visit.
// Shown only when localStorage has nothing saved yet.

export const demoCases = [
  {
    id: "case-calculator",
    title: "The Vanishing Calculator",
    item: "Casio fx-991EX calculator",
    placeType: "library",
    location: "Central Library",
    date: "2026-11-26",
    time: "11:15",
    description:
      "Left it on the reading table to grab a book from the shelf. Came back two minutes later — gone. Exam is tomorrow!",
    status: "open",
    accusedId: null,
  },
  {
    id: "case-umbrella",
    title: "Umbrella Gone on the Bus",
    item: "Blue umbrella",
    placeType: "bus",
    location: "Bus 7 (Chawkbazar route)",
    date: "2026-11-27",
    time: "08:10",
    description: "Hung it on the seat hook on the morning bus. When I got off at campus it wasn't there.",
    status: "open",
    accusedId: null,
  },
  {
    id: "case-biryani",
    title: "The Missing Biryani",
    item: "Plate of kacchi biryani",
    placeType: "cafeteria",
    location: "IIUC Cafeteria",
    date: "2026-11-28",
    time: "13:30",
    description: "Turned around to get water and the whole plate disappeared. Only a single bone was left behind.",
    status: "open",
    accusedId: null,
  },
]

export const demoSuspects = [
  {
    id: "sus-rafi",
    caseId: "case-calculator",
    name: "Rafi",
    age: "21",
    motive: "Lost his own calculator last week, same exam tomorrow",
    motiveLevel: "5",
    alibis: [
      { id: "a1", place: "CSE Lab 3", from: "10:30", to: "11:30", witness: "" },
      { id: "a2", place: "Central Library", from: "11:00", to: "11:20", witness: "" },
    ],
  },
  {
    id: "sus-nabila",
    caseId: "case-calculator",
    name: "Nabila",
    age: "20",
    motive: "Already has the same calculator",
    motiveLevel: "1",
    alibis: [
      { id: "b1", place: "Classroom 402", from: "10:00", to: "12:00", witness: "Sir (attendance taken)" },
    ],
  },
  {
    id: "sus-tanvir",
    caseId: "case-umbrella",
    name: "Tanvir",
    age: "22",
    motive: "Forgot his own umbrella, and it was raining",
    motiveLevel: "3",
    alibis: [{ id: "c1", place: "Walked to campus", from: "07:30", to: "08:30", witness: "" }],
  },
]
