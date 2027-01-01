import { useEffect, useState, type CSSProperties, type FormEvent } from "react";
import { ArrowRight, Menu, Pause, Play, X } from "lucide-react";
import "@/landing.css";

const BASE = import.meta.env.BASE_URL;
// Where the walkthrough form and contact links go (the form opens the visitor's email app).
const CONTACT_EMAIL = "daniyal@logistae.com";
const CONTACT_PHONE = "0422 638 604";

const NAV = [
  { id: "why", label: "Why Logistae" },
  { id: "team", label: "Team" },
  { id: "start", label: "Contact" },
];

const SECTORS = [
  { label: "Propulsion", src: "images/rocket-engine.jpg", pos: "28% 50%", caption: "RS-25 engine hot-fire test, Stennis Space Center, October 2023. Image: NASA." },
  { label: "Maritime energy", src: "images/oil-tanker.jpg", pos: "50% 45%", caption: "Product tanker at anchor, aerial view. Image: Pexels." },
  { label: "Orbital systems", src: "images/satellite.jpg", pos: "55% 50%", caption: "Hubble Space Telescope in orbit. Image: NASA." },
  { label: "Medical devices", src: "images/medical-device.jpg", pos: "50% 50%", caption: "Diagnostic imaging suite. Image: Pexels." },
];

// Employers the founders have worked for; h is the display height in px.
const FROM = [
  { name: "AWS", src: "images/logos/aws.png", h: 30 },
  { name: "Atlassian", src: "images/logos/atlassian.png", h: 20 },
  { name: "Accenture", src: "images/logos/accenture.png", h: 26 },
  { name: "SGS", src: "images/logos/sgs.png", h: 26 },
  { name: "Bureau Veritas", src: "images/logos/bv.png", h: 42 },
  { name: "PwC", src: "images/logos/pwc.png", h: 32 },
  { name: "Coles Group", src: "images/logos/coles.png", h: 24 },
];

const WHY = [
  { n: "01", title: "For 2,400 years", text: "Auditors have verified so the world could trust, since the logistae of Athens." },
  { n: "02", title: "Today", text: "Every industry needs more verification, and experienced auditors are scarce." },
  { n: "03", title: "In the age of AI", text: "Logistae exists so the world can keep trusting." },
];

const TEAM = [
  { ini: "DB", name: "Daniyal Baig", role: "CEO and co-founder", bio: "10 years in certification. Lead Auditor for SGS, Bureau Veritas, Citation and others. Founded Edlab, engineering design for GM and Nissan." },
  { ini: "FA", name: "Faraz Ahmed", role: "Technical co-founder", bio: "21 years in software. Engineering leader at Sonic Healthcare, Atlassian and AWS." },
  { ini: "BB", name: "Bilal Baig", role: "CISO and co-founder", bio: "17 years in cyber security. Principal Consultant at Accenture." },
  { ini: "IB", name: "Iftikhar Baig", role: "Co-founder and advisor", bio: "30 years in certification. Bureau Veritas, SGS and PwC." },
];

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Eyebrow({ n, children }: { n: string; children: string }) {
  return (
    <div className="eyebrow"><span className="n">{n}</span><span className="rule" /><span>{children}</span></div>
  );
}

function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`cx-header ${solid || open ? "solid" : ""}`}>
      <div className="bar">
        <a href="#top" className="mark" aria-label="Logistae, back to top">logistæ</a>
        <nav aria-label="Sections">
          {NAV.map((n) => <a key={n.id} href={`#${n.id}`}>{n.label}</a>)}
        </nav>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <a href="#start" className="cta">Book a walkthrough</a>
          <button className="menu" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-nav" aria-label="Toggle menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" className="mobile" aria-label="Sections mobile">
          {NAV.map((n) => <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)}>{n.label}</a>)}
          <a href="#start" onClick={() => setOpen(false)}>Book a walkthrough</a>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  useEffect(() => { if (reducedMotion()) setPlaying(false); }, []);
  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => setIdx((i) => (i + 1) % SECTORS.length), 7000);
    return () => window.clearTimeout(t);
  }, [playing, idx]);
  return (
    <section id="top" className="cx-hero dark" aria-label="Introduction">
      <div className="bg" aria-hidden="true">
        {SECTORS.map((s, i) => (
          <div key={s.src} className="layer" style={{ opacity: i === idx ? 1 : 0 }}>
            <img src={`${BASE}${s.src}`} alt="" loading={i === 0 ? "eager" : "lazy"} className={i === idx ? "ken" : undefined} style={{ objectPosition: s.pos }} />
          </div>
        ))}
        <div className="shade1" />
        <div className="shade2" />
      </div>
      <div className="inner">
        <div className="live cx-rise"><span className="dot-live" />Live with Australian certification bodies</div>
        <h1 className="cx-rise" style={{ animationDelay: "80ms" }}>The AI Auditor for certification bodies.</h1>
        <div className="row cx-rise" style={{ animationDelay: "180ms" }}>
          <p>Auditors verified so the world could trust. Logistae carries that work into the age of AI.</p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a href="#start" className="btn-light">See Logistae audit your client <ArrowRight size={15} /></a>
            <a href="#why" className="btn-ghost">Why Logistae</a>
          </div>
        </div>
        <div className="from cx-rise" style={{ animationDelay: "220ms" }}>
          <div className="t" id="from-label">Built by people from</div>
          <ul aria-labelledby="from-label">
            {FROM.map((f) => <li key={f.name}><img src={`${BASE}${f.src}`} alt={f.name} style={{ "--h": `${f.h}px` } as CSSProperties} /></li>)}
          </ul>
        </div>
        <div className="proof cx-rise" style={{ animationDelay: "260ms" }}>
          <div><div className="t">Built by</div><div className="d">Technologists and certification leaders</div></div>
          <div><div className="t">78 years</div><div className="d">Of experience between four founders</div></div>
          <div><div className="t">In region</div><div className="d">Hosted in Australia</div></div>
        </div>
        <div className="sectors" role="group" aria-label="Industrial contexts">
          {SECTORS.map((s, i) => (
            <button key={s.src} type="button" className={`sector ${i === idx ? "on" : ""}`} onClick={() => setIdx(i)} aria-pressed={i === idx}>
              <span className="bar" aria-hidden="true">{i === idx && <span key={`${idx}-${playing}`} style={playing ? undefined : { animation: "none" }} />}</span>
              <span className="thumb"><img src={`${BASE}${s.src}`} alt="" style={{ objectPosition: s.pos }} /></span>
              <span style={{ minWidth: 0 }}><span className="num">0{i + 1}</span><span className="lab">{s.label}</span></span>
            </button>
          ))}
        </div>
        <div className="foot">
          <p aria-live="polite">{SECTORS[idx].caption} Industry context, not a client.</p>
          <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause image rotation" : "Resume image rotation"}>
            {playing ? <Pause size={12} /> : <Play size={12} />} {playing ? "Pause" : "Play"}
          </button>
        </div>
      </div>
    </section>
  );
}

function Why() {
  return (
    <section id="why">
      <div className="wrap">
        <div className="head">
          <div><Eyebrow n="01">Why Logistae</Eyebrow><h2 className="h2">The world runs on trust. <span className="dim">Someone has to verify it.</span></h2></div>
          <p className="lede">Behind the things people rely on every day, an auditor has checked the evidence.</p>
        </div>
        <div className="cols3">
          {WHY.map((w) => (
            <div key={w.n}><div className="k">{w.n}</div><h3 className="display" style={{ margin: "12px 0 0", fontSize: 26, fontWeight: 600 }}>{w.title}</h3><p>{w.text}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section id="team" style={{ background: "var(--sec)" }}>
      <div className="wrap">
        <Eyebrow n="02">Team</Eyebrow>
        <h2 className="h2" style={{ maxWidth: "22ch" }}>Built by technologists <span className="dim">and certification leaders.</span></h2>
        <div className="grid-lines l2 team">
          {TEAM.map((p) => (
            <div key={p.name} className="person">
              <div className="ini" aria-hidden="true">{p.ini}</div>
              <div><h3>{p.name}</h3><div className="role">{p.role}</div></div>
              <p>{p.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Closing() {
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = [
      `Name: ${d.get("name") ?? ""}`,
      `Email: ${d.get("email") ?? ""}`,
      `Certification body: ${d.get("cb") ?? ""}`,
      `Region: ${d.get("region") ?? ""}`,
    ].join("\n");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Book a walkthrough")}&body=${encodeURIComponent(body)}`;
  };
  return (
    <section id="start" className="cx-close dark">
      <div className="wrap">
        <div className="grid">
          <div className="copy">
            <div className="kick">For certification bodies</div>
            <h2>See Logistae <span>audit your client.</span></h2>
            <p>Book a walkthrough with Daniyal Baig, CEO and co-founder.</p>
            <ul>
              <li><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li>
              <li><a href={`tel:+61${CONTACT_PHONE.replace(/\s/g, "").slice(1)}`}>{CONTACT_PHONE}</a></li>
            </ul>
          </div>
          <form onSubmit={submit}>
            <div className="two">
              <div className="f"><label htmlFor="cx-name">Your name</label><input id="cx-name" name="name" type="text" autoComplete="name" required /></div>
              <div className="f"><label htmlFor="cx-email">Work email</label><input id="cx-email" name="email" type="email" autoComplete="email" required /></div>
            </div>
            <div className="f"><label htmlFor="cx-cb">Certification body</label><input id="cx-cb" name="cb" type="text" autoComplete="organization" /></div>
            <div className="f"><label htmlFor="cx-region">Region</label><select id="cx-region" name="region">{["Australia and NZ", "UK and Europe", "USA and Canada", "Middle East", "Asia", "Other"].map((o) => <option key={o}>{o}</option>)}</select></div>
            <button type="submit" className="btn-light">Book a walkthrough <ArrowRight size={15} /></button>
            <p className="fine">Opens your email app with these details, addressed to Daniyal.</p>
          </form>
        </div>
        <div className="footer">
          <span className="mark">logistæ</span>
          <p>The AI Auditor for certification bodies. Hosted in Australia.</p>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  useEffect(() => {
    document.title = "Logistae | The AI Auditor for certification bodies";
  }, []);
  return (
    <div className="cx" style={{ minHeight: "100dvh" }}>
      <a href="#why" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <Why />
        <Team />
      </main>
      <Closing />
    </div>
  );
}
