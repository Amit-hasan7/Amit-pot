import { useEffect, useRef, useState } from "react"
import { experience, films, moments, now, profile, projects } from "./data/content"
import "./me.css"
import ThemeButton, { useTheme } from "./Theme"

type Pt = { x: number; y: number }

// A pile of cards: tap to send the top one to the back.
function Stack<T>({ items, label, render }: { items: T[]; label: string; render: (t: T) => React.ReactNode }) {
  const [top, setTop] = useState(0)
  return (
    <button className="stack" aria-label={label} onClick={() => setTop((top + 1) % items.length)}>
      {items.map((t, i) => {
        const d = (i - top + items.length) % items.length
        return <span key={i} style={{ zIndex: items.length - d, transform: `translate(${d * 9}px, ${d * -4}px) rotate(${d * 3.5}deg)` }}>{render(t)}</span>
      })}
    </button>
  )
}

// Posters slide upward on their own; swipe or scroll the frame to go up and down.
function Reel() {
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const el = box.current!
    const id = setInterval(() => {
      if (el.matches(":hover, :focus, :active")) return
      const next = Math.round(el.scrollTop / el.clientHeight) + 1
      el.scrollTo({ top: (next % films.length) * el.clientHeight, behavior: "smooth" })
    }, 2600)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="frame">
      <div className="reel" ref={box} tabIndex={0} aria-label="Films I love">
        {films.map((f) => <img key={f.title} src={f.poster} alt={f.title} />)}
      </div>
    </div>
  )
}

const paths: Record<string, string> = {
  Email: "M3 5h18v14H3zM3 6l9 7 9-7",
  WhatsApp: "M4 20l1.3-4A8.5 8.5 0 1 1 8 18.700zM9 8c0 4 3 7 7 7l1-2-3-1-1 1c-1.500-.500-2.500-1.500-3-3l1-1-1-3z",
  LinkedIn: "M5 10v9M5 5v.100M10 19v-9M10 14c0-5 9-6 9 0v5",
  Reddit: "M12 9c11 0 11 11 0 11S1 9 12 9zM12 9l1-5 5 1M9 14v.100M15 14v.100M9 17q3 2 6 0",
}
function Logo({ name }: { name: string }) {
  if (name === "GitHub") return <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.580 0 0 3.580 0 8c0 3.540 2.290 6.530 5.470 7.590.4.070.550-.170.550-.380v-1.340c-2.230.480-2.700-1.070-2.700-1.070-.360-.930-.890-1.180-.890-1.180-.730-.5.050-.490.050-.490.8.060 1.230.820 1.230.820.720 1.220 1.870.870 2.330.660.070-.520.280-.870.510-1.070-1.780-.2-3.640-.890-3.640-3.950 0-.870.310-1.590.820-2.150-.080-.2-.360-1.020.080-2.120 0 0 .670-.210 2.200.820a7.600 7.600 0 0 1 4 0c1.530-1.040 2.200-.820 2.200-.820.440 1.100.160 1.920.080 2.120.510.560.820 1.270.820 2.150 0 3.070-1.870 3.750-3.650 3.950.290.250.540.730.540 1.480v2.200c0 .210.150.460.550.380A8 8 0 0 0 16 8c0-4.420-3.580-8-8-8z" /></svg>
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>
}

export default function Me() {
  const [theme, flip] = useTheme()
  const [open, setOpen] = useState(() => location.hash === "#me")
  const [peek, setPeek] = useState<Pt | null>(null)
  const [from, setFrom] = useState<Pt>({ x: innerWidth / 2, y: innerHeight / 2 })
  const track = useRef<HTMLDivElement>(null)
  const [at, setAt] = useState("m-hi")
  const [moved, setMoved] = useState(false)
  // Which card is in view, for the dock highlight and the swipe hint.
  const seen = () => {
    const el = track.current!, mid = el.getBoundingClientRect().left + el.clientWidth / 2
    const off = (s: Element) => { const r = s.getBoundingClientRect(); return Math.abs(r.left + r.width / 2 - mid) }
    const near = [...el.children].sort((a, b) => off(a) - off(b))[0]
    setMoved(el.scrollLeft > 24)
    setAt(el.scrollLeft > 24 ? near.id || "m-hi" : "m-hi")
  }
  const close = useRef<HTMLButtonElement>(null)
  const shut = () => { history.replaceState(null, "", location.pathname + location.search); setOpen(false) }

  useEffect(() => {
    const hover = (e: Event) => setPeek((e as CustomEvent<Pt | null>).detail)
    const show = (e: Event) => { setFrom((e as CustomEvent<Pt>).detail); location.hash = "me" }
    const hash = () => { setOpen(location.hash === "#me"); setPeek(null) }
    addEventListener("me:hover", hover); addEventListener("me:open", show); addEventListener("hashchange", hash)
    return () => { removeEventListener("me:hover", hover); removeEventListener("me:open", show); removeEventListener("hashchange", hash) }
  }, [])

  useEffect(() => {
    if (!open) return
    setAt("m-hi"); setMoved(false)
    const el = track.current!
    document.documentElement.style.overflow = "hidden"
    close.current?.focus()
    const key = (e: KeyboardEvent) => e.key === "Escape" && shut()
    // Mouse wheel glides sideways on wide screens.
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    let raf = 0, pos = 0, target = 0, last = 0
    const stop = () => { cancelAnimationFrame(raf); raf = 0 }
    const step = (t: number) => {
      pos += (target - pos) * (1 - Math.exp(-Math.min(64, Math.max(0, t - last)) / 120))
      last = t
      el.scrollLeft = pos
      raf = Math.abs(target - pos) > 0.6 ? requestAnimationFrame(step) : 0
    }
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return stop()
      if ((e.target as Element).closest(".reel") || innerWidth <= 760) return
      e.preventDefault()
      const d = e.deltaY * (e.deltaMode === 1 ? 16 : 1)
      if (calm) { el.scrollLeft += d; return }
      if (!raf) { pos = target = el.scrollLeft; last = performance.now() }
      target = Math.min(el.scrollWidth - el.clientWidth, Math.max(0, target + d * 1.2))
      if (!raf) raf = requestAnimationFrame(step)
    }
    addEventListener("keydown", key); addEventListener("pointerdown", stop); el.addEventListener("wheel", wheel, { passive: false })
    return () => { stop(); document.documentElement.style.overflow = ""; removeEventListener("keydown", key); removeEventListener("pointerdown", stop); el.removeEventListener("wheel", wheel) }
  }, [open])

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", inline: innerWidth <= 760 ? "center" : "start", block: "nearest" })
  const links = [["Email", `mailto:${profile.email}`], ["WhatsApp", profile.whatsapp], ...profile.socials]

  return (
    <>
      {peek && !open && (
        <div className="peek" aria-hidden="true" style={{ left: Math.min(peek.x + 18, innerWidth - 230), top: Math.max(12, peek.y - 150) }}>
          <img src="/amit.webp" alt="" />
          <p><b>About</b><span>Click to open</span></p>
        </div>
      )}
      {open && (
        <div className="me" data-theme={theme} role="dialog" aria-modal="true" aria-label="About Amit" style={{ ["--x" as string]: `${from.x}px`, ["--y" as string]: `${from.y}px` }}>
          <button ref={close} className="me-x" onClick={shut}>Close</button>
          <ThemeButton theme={theme} flip={flip} className="me-theme" />
          <div className="me-track" ref={track} onScroll={seen}>
            <section id="m-hi" className="c-photo"><img src="/amit.webp" alt={profile.name} /></section>
            <section id="m-bio" className="c-bio">
              <h2>{profile.name}</h2>
              <p className="big-p">I design and build web products that feel calm and run fast.</p>
              <p>I’m a fullstack developer based in Dhaka. I work from database and APIs all the way to the last pixel of the interface.</p>
              <ul>{now.map((n) => <li key={n}>{n}</li>)}</ul>
            </section>
            <section id="m-contact">
              <h3>Contact</h3>
              <div className="bento">
                {links.map(([n, u]) => <a key={n} href={u} target="_blank" rel="noreferrer"><Logo name={n} /><b className="out" aria-hidden="true">↗</b><span>{n}<i>{n === "Email" ? profile.email : n === "WhatsApp" ? "Chat with me" : u.replace(/\/$/, "").split("/").pop()}</i></span></a>)}
              </div>
            </section>
            <section id="m-work">
              <h3>Work</h3>
              <ul className="jobs">
                {projects.filter((p) => p.url).map((p) => (
                  <li key={p.title}><a href={p.url} target="_blank" rel="noreferrer"><img className="app-ic" src={p.icon} alt="" /><span><b>{p.title}</b><i>{p.kind}</i></span></a></li>
                ))}
              </ul>
              <h3>Experience</h3>
              <ul className="jobs">{experience.map(([when, role, where]) => <li key={when}><a><em>{where[0]}</em><span><b>{where}</b><i>{role}</i></span><small>{when}</small></a></li>)}</ul>
            </section>
            <section id="m-moments">
              <h3>Moments</h3>
              <Stack items={moments} label="Next moment" render={(m) => <span className="polaroid"><img src={m.src} alt={m.text} />{m.text}</span>} />
            </section>
            <section id="m-films">
              <h3>Films I love</h3>
              <Reel />
            </section>
          </div>
          <button className={moved ? "swipe gone" : "swipe"} onClick={() => go("m-bio")}>Swipe for more <span aria-hidden="true">→</span></button>
          <nav className="dock" aria-label="About sections">
            <button onClick={shut}>Meadow</button>
            {[["m-hi", "Me"], ["m-contact", "Contact"], ["m-work", "Work"], ["m-moments", "Moments"], ["m-films", "Films"]].map(([id, n]) => <button key={id} aria-current={(at === "m-bio" ? "m-hi" : at) === id ? "true" : undefined} onClick={() => go(id)}>{n}</button>)}
          </nav>
        </div>
      )}
    </>
  )
}
