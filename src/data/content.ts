export const profile = {
  name: "Amit Hasan",
  email: "amithassan58296v@gmail.com",
  whatsapp: "https://wa.me/880187395984",
  socials: [
    ["GitHub", "https://github.com/Amit-hasan7"],
    ["LinkedIn", "https://www.linkedin.com/in/amit-hassan-93893a217/"],
    ["Reddit", "https://www.reddit.com/user/Amit_hasan97/"],
  ],
}

export const capabilities = [
  ["Front-end engineering", "Semantic HTML, modern CSS and JavaScript that stays fast on real devices. No bloat, no framework tax."],
  ["Product design", "Interface systems, design tokens and component libraries that keep a product coherent as it grows."],
  ["Performance", "Sub-second loads, small payloads and Core Web Vitals that stay green after launch."],
  ["Prototyping", "Clickable prototypes in code, so decisions get made against something real."],
  ["Analytics and testing", "A/B experiments and honest measurement, so the design keeps improving after it ships."],
]

export const skills = "HTML, CSS, JavaScript, Figma, design systems, prototyping, performance, accessibility"

// Projects with a `url` are your real, live work.
// Entries with `placeholder: true` are sample content: replace or delete them.
export const projects: { title: string; kind: string; text: string; url?: string; icon?: string; placeholder?: boolean }[] = [
  { title: "Nike e-commerce interface", kind: "E-commerce, UI/UX", text: "A clean, minimal storefront inspired by Nike, with interactive product displays and a “Try the look” flow.", url: "https://e-commerce22353.netlify.app", icon: "/icons/store.svg" },
  { title: "BizPilot", kind: "Business dashboard", text: "A web dashboard for running a business.", url: "https://bizpilot-theta-weld.vercel.app/dashboard", icon: "/icons/bizpilot.svg" },
  { title: "Bro-Z", kind: "Web app", text: "A web app with user login.", url: "https://bro-z-psi.vercel.app/login.html", icon: "/icons/broz.svg" },
  { title: "Orbit analytics", kind: "Dashboard, design system", text: "A dashboard with reusable chart components and light and dark themes, built on shared design tokens.", placeholder: true },
  { title: "Fieldnotes", kind: "Progressive web app", text: "An offline-first notes app that is fully keyboard-driven and installs like a native app.", placeholder: true },
  { title: "Kaffe House", kind: "Website, ordering UI", text: "A café website with a menu, an online ordering flow and restrained motion.", placeholder: true },
  { title: "Taka tracker", kind: "Finance app, UI/UX", text: "A personal finance tracker for everyday spending in taka, with monthly budgets and clear charts.", placeholder: true },
]

export const experience = [
  ["2024 to now", "Fullstack web developer", "Freelance, remote"],
  ["2023 to 2024", "Fullstack developer and designer", "Northwind Studio, Dhaka"],
]

// ---- About panel. Sample content: change it to yours. ----
export const films = [
  { title: "The Social Network", poster: "/films/social-network.webp" },
  { title: "Interstellar", poster: "/films/interstellar.webp" },
  { title: "Breaking Bad", poster: "/films/breaking-bad.webp" },
  { title: "Dexter", poster: "/films/dexter.webp" },
  { title: "The Mentalist", poster: "/films/mentalist.webp" },
  { title: "True Detective", poster: "/films/true-detective.webp" },
  { title: "Oppenheimer", poster: "/films/oppenheimer.webp" },
]
export const moments = [
  { src: "/moments/1.webp", text: "New GPU day" },
  { src: "/moments/2.webp", text: "Thumbs up gang" },
  { src: "/moments/3.webp", text: "Evening adda" },
  { src: "/moments/4.webp", text: "Roadside selfie" },
]
export const now = ["Building this 3D portfolio", "Learning more three.js", "Drinking too much cha"]
