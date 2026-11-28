import { BookOpen, Bus, Utensils, School, MapPin } from "lucide-react"

// The places on campus where things usually go missing.
// Each one has a label and an icon (used in forms, cards and filters).
export const PLACE_TYPES = [
  { value: "library", label: "Library", icon: BookOpen },
  { value: "bus", label: "Bus", icon: Bus },
  { value: "cafeteria", label: "Cafeteria", icon: Utensils },
  { value: "classroom", label: "Classroom", icon: School },
  { value: "other", label: "Other", icon: MapPin },
]

// Find one place type by its value, e.g. getPlace("bus")
export function getPlace(value) {
  return PLACE_TYPES.find((p) => p.value === value) || PLACE_TYPES[4]
}