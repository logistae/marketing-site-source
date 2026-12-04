import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Menu, Pause, Play, X } from "lucide-react";
import "@/landing.css";

const BASE = import.meta.env.BASE_URL;
// Where the parallel-audit request form sends enquiries (opens the visitor's email app).
const CONTACT_EMAIL = "daniyal.baig@cncservices.com.au";

const NAV = [
  { id: "session", label: "Inside a session" },
  { id: "platform", label: "Platform" },
  { id: "economics", label: "Economics" },
  { id: "regulation", label: "Regulation" },
  { id: "faq", label: "FAQ" },
];

const SECTORS = [
  { label: "Propulsion", src: "images/rocket-engine.jpg", pos: "28% 50%", caption: "RS-25 engine hot-fire test, Stennis Space Center, October 2023. Image: NASA." },
  { label: "Maritime energy", src: "images/oil-tanker.jpg", pos: "50% 45%", caption: "Product tanker at anchor, aerial view. Image: Pexels." },
  { label: "Orbital systems", src: "images/satellite.jpg", pos: "55% 50%", caption: "Hubble Space Telescope in orbit. Image: NASA." },
  { label: "Medical devices", src: "images/medical-device.jpg", pos: "50% 50%", caption: "Diagnostic imaging suite. Image: Pexels." },
];

const LOG = [
  { t: "10:41:02", text: "Session opened · Lead Auditor joined", kind: "sys" },
  { t: "10:41:18", text: "Evidence received · LOG-31 Access Review Q3.pdf", kind: "sys" },
  { t: "10:41:40", text: "Sampling 25 of 212 access changes", kind: "sys" },
  { t: "10:42:07", text: "Lead Auditor: confirm the leaver process with HR", kind: "human" },
  { t: "10:42:31", text: "Annex A 5.18 · 3 of 25 samples lack an approval record", kind: "sys" },
  { t: "10:42:55", text: "Draft finding F-03 · Minor · evidence p.4, rows 12–14", kind: "finding" },
  { t: "10:43:10", text: "Queued for Lead Auditor sign-off", kind: "sys" },
];
const CHAIN = [
  { label: "Evidence", hash: "#a3f9…27c1", at: 1 },
  { label: "Clause", hash: "#7be0…9a04", at: 4 },
  { label: "Finding", hash: "#c41d…e8b2", at: 5 },
  { label: "Sign-off", hash: "#0f6a…3d57", at: 8 },
];

const LAYERS = [
  { n: "01", title: "Standards", text: "ISO 9001, 14001, 45001, 27001, 42001, IEC 62443 and more." },
  { n: "02", title: "Accreditation body", text: "Approves and oversees CBs, such as JAS-ANZ and UKAS." },
  { n: "03 · Our customer", title: "Certification bodies", text: "Independently audit, test, inspect and certify.", hi: true },
  { n: "04 · Our user", title: "The Lead Auditor", text: "Runs the audit and signs off the conclusion.", hi: true },
  { n: "05", title: "The audited organisation", text: "Served by compliance tools that help it prepare." },
];

const STAGES: [string, string, string, boolean?][] = [
  ["Auditor onboarding", "CVs and competence records in spreadsheets.", "Competence by standard and sector, with a signed AI accountability attestation."],
  ["Client intake", "Application forms by email, re-keyed into systems.", "One intake record, pulled from your CRM."],
  ["Application and contract review", "Manual review of scope, sites and conflicts.", "Structured review, with impartiality checks recorded."],
  ["Duration and auditor allocation", "IAF MD 5 tables worked by hand; allocation checked manually.", "Duration calculated with adjustments on record; only competent, conflict-free auditors can be allocated.", true],
  ["Audit plan", "Word template, emailed for approval.", "Generated plan, dual approval by CB and Lead Auditor, ICT disclosure included."],
  ["Document review", "The auditor samples and reads documents.", "Every document reviewed; findings cite evidence; auditor edits flagged."],
  ["Audit execution", "The auditor runs sessions and takes notes.", "Logistae conducts the session under live Lead Auditor oversight. Every intervention is timestamped."],
  ["Reporting", "Written up after the audit, often days later.", "Drafted in your template; every finding linked to evidence and clause."],
  ["Technical review", "A reviewer re-reads the file to check findings.", "The reviewer follows the traceable chain: evidence, clause, finding.", true],
  ["Decision and issuance", "Separate decision maker; certificate issued manually.", "Separation enforced. The decision stays with a person at the CB.", true],
];

const TIMELINE = [
  { w: "2020", x: "COVID makes remote audit normal." },
  { w: "Jan 2025", x: "IAF MD 4:2025 names AI as permitted ICT.", key: true },
  { w: "Jun 2025", x: "UKAS Technical Bulletin on AI." },
  { w: "Jan 2026", x: "Global ACI unifies IAF and ILAC." },
  { w: "Feb 2026", x: "TIC Council framework defines human-in-the-loop." },
  { w: "Mar 2026", x: "UKAS and DAkkS joint position on AI." },
  { w: "2026", x: "ISO 19011:2026 adds AI competence to audit programmes." },
];



const TEAM = [
  { ini: "DB", name: "Daniyal Baig", role: "CEO and Co-founder", bio: "10+ years as a Lead Auditor (ISO 9001, 14001, 45001, 42001). Former SGS. Australia’s first certified SIRI Assessor. Contributor to the ISO 56001 committee." },
  { ini: "IB", name: "Iftikhar Baig", role: "Managing Director and Co-founder", bio: "25+ years in ISO certification. Certification Manager at SGS Australia and Bureau Veritas ANZ; Senior Manager Certification at PwC Australia." },
  { ini: "FA", name: "Faraz Ahmed", role: "Technical Co-founder", bio: "20+ years in software engineering. Head of Engineering at Sonic Healthcare; previously Atlassian, AWS Redshift and Telstra Health." },
  { ini: "BB", name: "Bilal Baig", role: "CISO and Co-founder", bio: "Operational technology and critical infrastructure security. Senior OT Digital Security Specialist at Coles Group. Leads Logistae’s security programme." },
];

const FAQS = [
  ["Does Logistae need to be accredited, or do we extend our accreditation?", "No to both. Accreditation applies to certification bodies, not the tools they use. Your processes, competence and decisions don’t change."],
  ["Who is responsible for the audit conclusion?", "Your Lead Auditor, always. The report can’t be issued without their signature, and the certification decision stays with the CB."],
  ["Is our auditor still there?", "Yes, in a different seat. The Lead Auditor approves the plan, oversees the session live and can step in at any point. Every intervention is timestamped."],
  ["Does this create an impartiality problem?", "No. Logistae records findings against evidence and never suggests causes or solutions, so it can’t consult (ISO/IEC 17021-1 Cl. 4.2)."],
  ["Does it replace our existing systems?", "No, it works alongside them. Logistae pulls client and scope data from your CRM and pushes results back to your systems of record."],
  ["Can we start small?", "Yes. Start with one audit in parallel, configured by hand, then extend across your portfolio."],
];

const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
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
          <a href="#start" className="cta">Run a parallel audit</a>
          <button className="menu" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-nav" aria-label="Toggle menu">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" className="mobile" aria-label="Sections mobile">
          {NAV.map((n) => <a key={n.id} href={`#${n.id}`} onClick={() => setOpen(false)}>{n.label}</a>)}
          <a href="#start" onClick={() => setOpen(false)}>Run a parallel audit</a>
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
        <div className="live cx-rise"><span className="dot-live" />Live in accredited audits since 3 September 2026</div>
        <h1 className="cx-rise" style={{ animationDelay: "80ms" }}>The system the audit never had.</h1>
        <div className="row cx-rise" style={{ animationDelay: "180ms" }}>
          <p>Logistae runs the audit work for certification bodies, from client intake to signed report, under your accreditation. Your Lead Auditor oversees every session live and makes the call.</p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a href="#start" className="btn-light">Run one audit in parallel <ArrowRight size={15} /></a>
            <a href="#session" className="btn-ghost">Watch a session</a>
          </div>
        </div>
        <div className="proof cx-rise" style={{ animationDelay: "260ms" }}>
          <div><div className="t">Signed</div><div className="d">First paying certification body, Sep 2026</div></div>
          <div><div className="t">Live</div><div className="d">First accredited audit on the platform, 3 Sep 2026</div></div>
          <div><div className="t">Aligned</div><div className="d">IAF MD 4:2025 · ISO/IEC 17021-1 · ISO 19011</div></div>
          <div><div className="t">In region</div><div className="d">Hosted in Australia, the EU and the US</div></div>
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

function Session() {
  const [tick, setTick] = useState(reducedMotion() ? 10 : 0);
  useEffect(() => {
    if (reducedMotion()) return;
    const t = window.setInterval(() => setTick((x) => (x + 1) % 11), 1300);
    return () => window.clearInterval(t);
  }, []);
  const lines = LOG.slice(0, Math.min(tick + 1, LOG.length));
  return (
    <section id="session" className="cx-session">
      <div className="wrap dark" style={{ background: "transparent" }}>
        <div className="copy">
          <Eyebrow n="01">Inside a session</Eyebrow>
          <h2 className="h2">Logistae runs the session. Your Lead Auditor stays in charge.</h2>
          <p className="lede">Evidence comes in, samples are drawn, findings are graded against clauses. The Lead Auditor watches live and can step in at any point. Every intervention is timestamped, and nothing is issued without their signature.</p>
          <div className="tag-demo"><i />Illustrative demo · fictional client</div>
        </div>
        <div className="cx-console" aria-label="Sample audit session">
          <div className="top">
            <div className="std"><span>ISO/IEC 27001</span>Stage 2 audit</div>
            <div className="on"><i className="dot-live" />LIVE · Lead Auditor present</div>
          </div>
          <div className="log" aria-live="off">
            {lines.map((l) => (
              <div key={l.t} className={`line ${l.kind}`}><span className="t">{l.t}</span><span>{l.text}</span></div>
            ))}
          </div>
          <div className="chain-wrap">
            <div className="lbl">Traceable chain</div>
            <div className="chain">
              {CHAIN.map((c) => {
                const lit = tick >= c.at;
                const signed = c.label === "Sign-off";
                return (
                  <div key={c.label} className={`link ${lit ? "lit" : ""} ${signed ? "signed" : ""}`}>
                    <b>{c.label}</b><small>{signed && !lit ? "pending" : c.hash}</small>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


function WhoWeServe() {
  return (
    <section style={{ background: "var(--sec)" }}>
      <div className="wrap">
        <div className="head">
          <div><Eyebrow n="02">Who we serve</Eyebrow><h2 className="h2">We work for the auditor, <span className="dim">not the auditee.</span></h2></div>
          <p className="lede">Compliance tools help organisations prepare for an audit. Logistae powers the independent bodies that audit, test, inspect and certify them.</p>
        </div>
        <div className="grid-lines l2 layers">
          {LAYERS.map((l) => (
            <div key={l.title} className={`layer-card ${l.hi ? "hi" : ""}`}><div className="n">{l.n}</div><h3>{l.title}</h3><p>{l.text}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Platform() {
  const [stage, setStage] = useState(6);
  const cur = STAGES[stage];
  return (
    <section id="platform">
      <div className="wrap">
        <div className="head">
          <div><Eyebrow n="03">Platform</Eyebrow><h2 className="h2">Not a wrapper. An auditor's discipline, built in.</h2></div>
          <p className="lede">A general AI model can read documents. Logistae is built to audit them under accreditation rules, and to leave a record an accreditation body can inspect.</p>
        </div>
        <div className="cols3">
          <div><div className="k">01</div><h3 className="display" style={{ margin: "12px 0 0", fontSize: 26, fontWeight: 600 }}>Structure</h3><p>Intake, planning, conduct, evidence, findings and report in one audit record.</p></div>
          <div><div className="k">02</div><h3 className="display" style={{ margin: "12px 0 0", fontSize: 26, fontWeight: 600 }}>Authority</h3><p>The Lead Auditor signs off. Logistae removes the work before the decision and never takes the decision.</p></div>
          <div><div className="k">03</div><h3 className="display" style={{ margin: "12px 0 0", fontSize: 26, fontWeight: 600 }}>Record</h3><p>Evidence, clause, finding, decision. A traceable chain, defensible at accreditation review.</p></div>
        </div>
        <div className="stages-head"><h3>The ten stages, from intake to certificate</h3><span className="lede" style={{ fontSize: 14 }}>Select a stage to compare</span></div>
        <div className="grid-lines stages" role="group" aria-label="Audit stages">
          {STAGES.map((s, i) => (
            <button key={s[0]} type="button" className={`stage ${i === stage ? "on" : ""}`} onClick={() => setStage(i)} aria-pressed={i === stage}>
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              <span className="nm">{s[0]}</span>
              {s[3] && <span className="soon">Coming soon</span>}
            </button>
          ))}
        </div>
        <div className="compare" aria-live="polite">
          <div className="before"><div className="k">Conventional</div><p>{cur[1]}</p></div>
          <div className="after"><div className="k">On Logistae · {cur[0]}{cur[3] ? " (coming soon)" : ""}</div><p>{cur[2]}</p></div>
        </div>
      </div>
    </section>
  );
}

function Economics() {
  const [audits, setAudits] = useState(1000);
  const [days, setDays] = useState(2);
  const [rate, setRate] = useState(1225);
  const [cost, setCost] = useState(665);
  const billed = rate * days;
  const costBefore = cost * days + 52.5 * days;
  const costAfter = Math.round(cost / 2) + 400;
  const keepBefore = billed - costBefore;
  const keepAfter = billed - costAfter;
  const gain = keepAfter - keepBefore;
  const max = Math.max(costBefore, costAfter, 1);
  const fields = [
    { id: "audits", label: "Audits per year", v: audits, set: setAudits, min: 100, max: 10000, step: 100, show: audits.toLocaleString("en-US") },
    { id: "days", label: "Average audit length", v: days, set: setDays, min: 1, max: 6, step: 0.5, show: `${days} ${days === 1 ? "day" : "days"}` },
    { id: "rate", label: "You bill per audit day", v: rate, set: setRate, min: 800, max: 2000, step: 25, show: money(rate) },
    { id: "cost", label: "Lead Auditor cost per day", v: cost, set: setCost, min: 400, max: 1200, step: 5, show: money(cost) },
  ];
  return (
    <section id="economics" className="dark">
      <div className="wrap">
        <div className="head">
          <div><Eyebrow n="04">Economics</Eyebrow><h2 className="h2">Your audit margin, transformed.</h2></div>
          <p className="lede">Logistae does the audit work. Your Lead Auditor reviews and signs off in about half a day. Your client price stays the same.</p>
        </div>
        <div className="calc">
          <div className="inputs">
            {fields.map((f) => (
              <div className="field" key={f.id}>
                <label htmlFor={`cx-${f.id}`}><span>{f.label}</span><span>{f.show}</span></label>
                <input id={`cx-${f.id}`} type="range" min={f.min} max={f.max} step={f.step} value={f.v} onChange={(e) => f.set(Number(e.target.value))} />
              </div>
            ))}
            <p className="note">Illustrative, in USD. Defaults use Australian rates converted at about 0.70. Not an industry statistic.</p>
          </div>
          <div className="out" aria-live="polite">
            <div className="pair">
              <div><div className="k">Margin today</div><div className="v">{Math.round((keepBefore / billed) * 100)}%</div><div className="s">{money(keepBefore)} per audit</div></div>
              <div className="hi"><div className="k">With Logistae</div><div className="v">{Math.round((keepAfter / billed) * 100)}%</div><div className="s">{money(keepAfter)} per audit</div></div>
            </div>
            <div>
              <div style={{ fontSize: 14, color: "rgba(246,245,243,.7)" }}>Back in your business every year</div>
              <div className="big">{money(gain * audits)}</div>
              <div style={{ marginTop: 12, fontSize: 15, color: "rgba(246,245,243,.75)" }}>{money(gain)} more on every audit. Keep it as margin, or pass some on and win clients on price.</div>
            </div>
            <div className="bars">
              <div className="r"><span>Cost per audit today</span><span className="mono">{money(costBefore)}</span></div>
              <div className="track"><div className="fill" style={{ width: `${(costBefore / max) * 100}%`, background: "rgba(246,245,243,.45)" }} /></div>
              <div className="r" style={{ marginTop: 8 }}><span>With Logistae: half-day sign-off plus $400 fee</span><span className="mono">{money(costAfter)}</span></div>
              <div className="track"><div className="fill" style={{ width: `${(costAfter / max) * 100}%`, background: "var(--ver)" }} /></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Regulation() {
  return (
    <section id="regulation">
      <div className="wrap">
        <Eyebrow n="05">Regulatory foundation</Eyebrow>
        <h2 className="h2" style={{ maxWidth: "24ch" }}>AI in auditing is not a grey area. <span className="dim">IAF MD 4:2025 names it explicitly.</span></h2>
        <ol className="timeline">
          {TIMELINE.map((t) => <li key={t.w + t.x} className={t.key ? "key" : undefined}><span className="w">{t.w}</span><span className="x">{t.x}</span></li>)}
        </ol>
        <div className="grid-lines principles">
          <div><div className="k">IAF MD 4:2025</div><div className="t">AI is permitted as ICT</div></div>
          <div><div className="k">ISO/IEC TS 17012 · TIC Council</div><div className="t">Human review and judgement remain mandatory</div></div>
          <div><div className="k">ISO/IEC 17021-1</div><div className="t">The certification body retains responsibility</div></div>
          <div><div className="k">ISO 19011:2026</div><div className="t">Use, oversight and competence are documented</div></div>
        </div>
        <div className="adopt">
          <div className="top"><h3>Adopt with five documents. We draft all five.</h3><span>No re-accreditation. No scope extension.</span></div>
          <ol>
            {["QMS procedure update", "ICT risk assessment", "Data processing agreement", "Client disclosure in the audit plan", "Report disclosure field"].map((d, i) => <li key={d}><span>{i + 1}</span>{d}</li>)}
          </ol>
        </div>
      </div>
    </section>
  );
}



function Team() {
  return (
    <section style={{ background: "var(--sec)" }}>
      <div className="wrap">
        <Eyebrow n="06">Team</Eyebrow>
        <h2 className="h2" style={{ maxWidth: "22ch" }}>Built by auditors and technologists, for certification bodies.</h2>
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

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="cx-faq">
      <div className="wrap">
        <div className="side"><Eyebrow n="07">FAQ</Eyebrow><h2 className="h2">What certification bodies ask us.</h2></div>
        <div className="list">
          {FAQS.map(([q, a], i) => (
            <div className="item" key={q}>
              <button type="button" className="q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} aria-controls={`faq-${i}`}>
                <span>{q}</span><span className="ic" aria-hidden="true">{open === i ? "−" : "+"}</span>
              </button>
              {open === i && <p className="a" id={`faq-${i}`}>{a}</p>}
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
      `Audits per year: ${d.get("volume") ?? ""}`,
    ].join("\n");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Parallel audit request")}&body=${encodeURIComponent(body)}`;
  };
  return (
    <section id="start" className="cx-close dark">
      <div className="wrap">
        <div className="grid">
          <div className="copy">
            <div className="kick">For certification bodies and their auditors</div>
            <h2>Start with one audit. <span>In parallel.</span></h2>
            <p>Run Logistae alongside your normal process on a single audit, configured by hand. Compare the record, the report and the time. Then decide.</p>
            <ul>
              <li>Trial tier: $0 platform fee, no commitment</li>
              <li>We draft your five adoption documents</li>
              <li>Your Lead Auditor stays in charge throughout</li>
            </ul>
          </div>
          <form onSubmit={submit}>
            <div className="two">
              <div className="f"><label htmlFor="cx-name">Your name</label><input id="cx-name" name="name" type="text" autoComplete="name" required /></div>
              <div className="f"><label htmlFor="cx-email">Work email</label><input id="cx-email" name="email" type="email" autoComplete="email" required /></div>
            </div>
            <div className="f"><label htmlFor="cx-cb">Certification body</label><input id="cx-cb" name="cb" type="text" autoComplete="organization" /></div>
            <div className="two">
              <div className="f"><label htmlFor="cx-region">Region</label><select id="cx-region" name="region">{["Australia and NZ", "UK and Europe", "USA and Canada", "Middle East", "Asia", "Other"].map((o) => <option key={o}>{o}</option>)}</select></div>
              <div className="f"><label htmlFor="cx-vol">Audits per year</label><select id="cx-vol" name="volume">{["Under 200", "200 to 1,000", "1,000 to 5,000", "5,000+"].map((o) => <option key={o}>{o}</option>)}</select></div>
            </div>
            <button type="submit" className="btn-light">Request a parallel audit <ArrowRight size={15} /></button>
            <p className="fine">Opens your email app with these details, addressed to our founders.</p>
          </form>
        </div>
        <div className="footer">
          <span className="mark">logistæ</span>
          <p>The AI platform for auditing, testing, inspection and certification. Logistae does not make certification decisions or issue certificates.</p>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  useEffect(() => {
    document.title = "Logistae — The AI audit platform for certification bodies";
  }, []);
  return (
    <div className="cx" style={{ minHeight: "100dvh" }}>
      <a href="#session" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <Session />
        <WhoWeServe />
        <Platform />
        <Economics />
        <Regulation />
        <Team />
        <Faq />
      </main>
      <Closing />
    </div>
  );
}
