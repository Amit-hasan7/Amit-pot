import { useEffect, useRef, useState } from "react"

// Speech bubble that follows the 3D character's head.
export default function Hi() {
  const ref = useRef<HTMLButtonElement>(null)
  const [gone, setGone] = useState(() => scrollY > 40)
  useEffect(() => {
    const on = () => setGone(scrollY > 40)
    on()
    addEventListener("scroll", on, { passive: true })
    return () => removeEventListener("scroll", on)
  }, [])
  useEffect(() => {
    const move = (e: Event) => {
      const el = ref.current!, p = (e as CustomEvent<{ x: number; y: number }>).detail
      const half = el.offsetWidth / 2
      const x = Math.min(innerWidth - half - 8, Math.max(half + 8, p.x))
      // Never cover the hero text or button.
      const above = document.querySelector(".me-cta")?.getBoundingClientRect().bottom || document.querySelector(".hero .lede")?.getBoundingClientRect().bottom || 62
      el.style.transform = `translate(${x - half}px, ${Math.max(above + 8, p.y - el.offsetHeight - 14)}px)`
      el.style.visibility = "visible"
    }
    addEventListener("me:pos", move)
    return () => removeEventListener("me:pos", move)
  }, [])
  return (
    <button ref={ref} className={gone ? "hi gone" : "hi"} onClick={(e) => window.dispatchEvent(new CustomEvent("me:open", { detail: { x: e.clientX, y: e.clientY } }))}>
      Hi !! wanna know about me ??
    </button>
  )
}
