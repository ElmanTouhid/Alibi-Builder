import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

// shadcn helper: merges Tailwind class names without conflicts
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}