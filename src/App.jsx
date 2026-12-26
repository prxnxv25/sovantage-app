import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { CONTACT, DIFFERENTIATORS, CONTENT_CAPABILITIES, CONTENT_ROLES, JOURNEY, MEASURES, NAV, ORGANIC_CAPABILITIES, PILLARS, PREMISE, STEPS, USE_CASES } from "./content.js";
import { scrollToId, setScrollLocked, useActiveIndex, useDarkSection, useNavState, useReveal, useScrub, useSmoothScroll } from "./hooks.js";
import { sceneState } from "./three/store.js";

const Scene = lazy(() => import("./three/Scene.jsx"));
const pad = (n) => String(n + 1).padStart(2, "0");

function Link({ to, className, children, onClick }) {
  return <a href={to === "top" ? "/" : `/${to}`} className={className} onClick={(e) => { e.preventDefault(); onClick?.(); setTimeout(() => scrollToId(to), 30); }}>{children}</a>;
}

function Nav() {
  const { hidden, scrolled } = useNavState();
  const [open, setOpen] = useState(false);
  useEffect(() => { document.documentElement.classList.toggle("menu-open", open); setScrollLocked(open); }, [open]);
  const links = <>{NAV.map((n, i) => <Link key={n.id} to={n.id} onClick={() => setOpen(false)}><span className="nav-idx">{pad(i)}</span>{n.label}</Link>)}<Link to="contact" className="nav-cta" onClick={() => setOpen(false)}>Start a conversation <span aria-hidden>→</span></Link></>;
  return <>
    <header className={`nav ${hidden && !open ? "is-hidden" : ""} ${scrolled && !open ? "is-scrolled" : ""}`}>
      <Link to="top" className="logo" onClick={() => setOpen(false)} aria-label="SOVantage home">
        <img src="/sovantage-logo.png" alt="SOVantage — Turning Share of Voice into Brand Advantage" />
      </Link>
      <nav className="nav-links" aria-label="Primary">{links}</nav>
      <button className="menu-btn" aria-expanded={open} aria-controls="menu-sheet" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}><span /><span /></button>
    </header>
    <nav id="menu-sheet" className={`menu-sheet ${open ? "open" : ""}`} aria-label="Menu" inert={!open}>{links}</nav>
  </>;
}

function SectionHead({ n, label }) { return <div className="section-head" data-reveal><span className="idx">({pad(n)})</span><span className="rule" /><span className="eyebrow">{label}</span></div>; }

function Hero() {
  return <section className="hero" data-stage id="top">
    <p className="eyebrow hero-meta"><span className="dot" />Integrated brand communications · Strategy · Stories · Influence</p>
    <h1 className="hero-title">{["Earn trust.", "Widen reach.", "Move people."].map((w, i) => <span key={w} className={`line ${i === 1 ? "it" : ""}`} style={{ "--d": `${0.15 + i * 0.12}s` }}><span>{w}</span></span>)}</h1>
    <div className="hero-foot"><p className="lead">Organic media outreach earns trust.<br />Branded content widens reach.<br /><em>One story, moving people to action.</em></p><div className="ctas"><Link to="contact" className="btn btn-solid">Talk to us <span aria-hidden>→</span></Link><Link to="services" className="btn btn-ghost">Explore our capabilities</Link></div></div>
    <div className="scroll-cue" aria-hidden><span>Scroll to explore</span><i /></div>
  </section>;
}

function Premise() {
  const ref = useRef(null), p = useScrub(ref), words = PREMISE.split(" ");
  return <section className="premise section" data-stage id="about"><SectionHead n={0} label="Our point of view" />
    <h2 className="display" data-reveal>One story, taken to<br /><em>the audiences that matter.</em></h2>
    <p className="scrub" ref={ref}>{words.map((w, i) => <span key={i} className={i / words.length < p ? "lit" : ""}>{w} </span>)}</p>
    <div className="premise-turn" data-reveal><p>Organic earns credibility where the story lands.</p><p><em>Branded content carries it further.</em></p></div>
    <Journey />
  </section>;
}

function Journey() { return <ol className="journey">{JOURNEY.map((x, i) => <li key={x.name} data-reveal style={{ "--d": `${i * 0.08}s` }}><span className="step-n">{pad(i)}</span><h3>{x.name}</h3><p>{x.line}</p></li>)}</ol>; }

function Pillars() {
  const refs = useRef([]), active = useActiveIndex(refs), [hovered, setHovered] = useState(-1);
  const selected = hovered >= 0 ? hovered : active;
  useEffect(() => { sceneState.active = selected < 0 ? -1 : selected % 3; }, [selected]);
  useEffect(() => () => { sceneState.active = -1; }, []);
  return <section className="pillars section" data-stage id="services"><SectionHead n={1} label="An integrated communications model" />
    <h2 className="display" data-reveal>A story travels furthest<br /><em>when every channel carries it.</em></h2>
    <p className="section-intro" data-reveal>We design communications as an ecosystem: the same strategic idea, expressed in the right format, through the right voice, on the right channel.</p>
    <ol className="pillar-list">{PILLARS.map((p, i) => <li key={p.name} ref={(el) => refs.current[i] = el} className="pillar" data-active={selected === i || undefined} data-reveal onPointerEnter={() => setHovered(i)} onPointerLeave={() => setHovered(-1)}><span className="pillar-n">{pad(i)}</span><div><h3>{p.name}</h3><p>{p.line}</p><ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul></div></li>)}</ol>
    <p className="pillar-close" data-reveal>One narrative. Multiple expressions. <em>Consistent brand meaning.</em></p>
    <div className="capability-groups"><CapabilityGroup number={0} title="Strategy, reputation & earned voice" items={ORGANIC_CAPABILITIES} /><CapabilityGroup number={1} title="Content, digital & influence" items={CONTENT_CAPABILITIES} /></div>
  </section>;
}

function CapabilityGroup({ number, title, items }) { return <div className="capability-group" data-reveal><div className="capability-heading"><span className="capability-group-number" aria-hidden>{pad(number)}</span><div><span className="capability-kicker">Capability group</span><h3>{title}</h3></div></div><ul className="capability-list">{items.map((x) => <li key={x.name}><strong>{x.name}</strong><span className="capability-description">{x.line}</span></li>)}</ul></div>; }

function Marquee() { const row = ["One story", "Wider reach", "Brand advantage"]; return <div className="marquee" aria-hidden><div className="marquee-track">{Array.from({ length: 4 }).flatMap((_, k) => row.map((w, i) => <span key={`${k}-${i}`}>{i === 1 ? <em>{w}</em> : w}<i>✦</i></span>))}</div></div>; }

function Content() { return <section className="content section" data-stage id="content"><SectionHead n={2} label="Content is not a support act" />
  <h2 className="display" data-reveal>Content is how a brand<br /><em>shows up in the world.</em></h2>
  <p className="section-intro" data-reveal>Turn strategy into stories people want to watch, read, share, discuss and remember — from one sharp idea to a content universe built for the audience, platform and moment.</p>
  <ul className="role-grid">{CONTENT_ROLES.map((x, i) => <li key={x.name} data-reveal style={{ "--d": `${i * 0.07}s` }}><span className="step-n">{pad(i)}</span><h3>{x.name}</h3><p>{x.line}</p></li>)}</ul>
  </section>; }

function Engage() { return <section className="engage section" data-stage id="engage"><SectionHead n={3} label="How we work" />
  <h2 className="display" data-reveal>Start with the change<br /><em>you want to create.</em></h2><p className="section-intro" data-reveal>We work backwards from the business and communication outcome — not forwards from a list of deliverables.</p>
  <ol className="steps">{STEPS.map((s, i) => <li key={s.name} data-reveal style={{ "--d": `${i * 0.08}s` }}><span className="step-n">{pad(i)}</span><h3>{s.name}</h3><p>{s.line}</p></li>)}</ol>
  <p className="pillar-close" data-reveal>Strategic enough to set direction. <em>Agile enough to move at the speed of culture.</em></p>
  </section>; }

function Impact() { return <section className="impact section" data-stage id="impact"><SectionHead n={4} label="Impact over activity" />
  <h2 className="display" data-reveal>We measure what communications<br /><em>makes possible.</em></h2>
  <p className="section-intro impact-intro" data-reveal>Credibility earned and reach extended are measured as one journey — from attention through to action.</p>
  <div className="impact-orbit" data-reveal>
    <div className="impact-center"><span>THE GOAL</span><strong>Brand<br />advantage</strong><i>earned together</i></div>
    <ol className="impact-stages">{MEASURES.map((x, i) => <li key={x.name}><span className="step-n">{pad(i)}</span><strong>{x.name}</strong><span>{x.line}</span></li>)}</ol>
    <p className="impact-note">A tailored framework, with clear baselines, meaningful indicators and regular learning.</p>
  </div>
  <div className="impact-challenges">
    <div className="impact-challenges-head"><div><h3 className="eyebrow">Where SOVantage creates value</h3><p className="impact-challenges-title">Different challenges.<br /><em>One connected mindset.</em></p></div><span aria-hidden><strong>06</strong> use cases</span></div>
    <div className="use-cases">{USE_CASES.map((x, i) => <article key={x.name} className="use-card"><span className="use-case-index">{pad(i)}</span><h4>{x.name}</h4><p>{x.line}</p></article>)}</div>
  </div>
  </section>; }

function Why() { return <section className="outcomes section" data-stage id="why">
  <div className="why-content">
    <div className="why-copy">
      <SectionHead n={5} label="Why SOVantage" />
      <h2 className="display" data-reveal>The advantage is in how<br /><em>the pieces come together.</em></h2>
      <p className="section-intro why-summary" data-reveal>A partner that sees the full communications opportunity — and brings the right capabilities to realise it.</p>
    </div>
    <div className="why-map" role="list" aria-label="Why choose SOVantage">
      {DIFFERENTIATORS.map((o, i) => <article key={o.name} className="outcome-node" role="listitem" data-reveal style={{ "--d": `${i * 0.08}s` }}><span>{pad(i)}</span><div><h3>{o.name}</h3><p>{o.line}</p></div></article>)}
    </div>
  </div>
  </section>; }

function Contact() { const ref = useRef(null); useDarkSection(ref); return <section className="contact section" data-stage id="contact" ref={ref}>
  <SectionHead n={6} label="Start a conversation"/><h2 className="contact-title" data-reveal>Let's make<br /><em>your story travel.</em></h2>
  {/* Email contact temporarily hidden.
  <a className="contact-mail" href={`mailto:${CONTACT.email}?subject=Let's%20talk%20about%20SOVantage`} data-reveal>{CONTACT.email}<span aria-hidden>↗</span></a>
  */}
  <div className="contact-meta" data-reveal><div><span className="eyebrow">Brand promise</span><span>Turning Share of Voice into Brand Advantage</span></div><div><span className="eyebrow">Location</span><span>{CONTACT.city}</span></div></div>
  <footer className="foot"><span>© {new Date().getFullYear()} SOVantage</span><span className="foot-mark">One story — <em>moving people to action</em></span><Link to="top">Back to top ↑</Link></footer>
  </section>; }

export default function App() { useSmoothScroll(); useReveal(); return <><div className="bg" aria-hidden/><Suspense fallback={null}><Scene/></Suspense><div className="grain" aria-hidden/><Nav/><main><Hero/><Premise/><Pillars/><Content/><Marquee/><Engage/><Impact/><Why/><Contact/></main></>; }
