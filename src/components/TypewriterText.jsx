import { useState, useEffect } from "react"

// Types out "text" one letter at a time, like an old typewriter.
// Shows how useEffect + a timer + cleanup work.
// Tip: give it key={text} so it restarts from zero when the text changes.
export default function TypewriterText({ text, speed = 30 }) {
  const [shown, setShown] = useState("")

  useEffect(() => {
    let i = 0
    const timer = setInterval(() => {
      i++
      setShown(text.slice(0, i))
      if (i >= text.length) clearInterval(timer)
    }, speed)

    // cleanup: stop the timer if the component disappears or text changes
    return () => clearInterval(timer)
  }, [text, speed])

  return (
    <span>
      {shown}
      <span className="cursor text-amber">▌</span>
    </span>
  )
}
