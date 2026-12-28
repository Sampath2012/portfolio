import { useEffect, useRef, useState } from "react";
import Configurator from "./Configurator.jsx";
import Projects from "./Projects.jsx";
import TriggerLab from "./TriggerLab.jsx";
import Record from "./Record.jsx";
import McpExplorer from "./McpExplorer.jsx";
import Contact from "./Contact.jsx";
import { links } from "./content.js";
import { tools } from "./mcp-catalog.js";

const NAV = [["projects", "Projects"], ["apex", "Apex"], ["record", "Track record"], ["mcp", "Ask with AI"]];

export default function App() {
  // The quote follows the visitor down the page: hero, reminder bar, then the approval form.
  const [needs, setNeeds] = useState(["Apex", "LWC", "Salesforce CPQ", "Flows"]);
  const [team, setTeam] = useState("");
  const [bar, setBar] = useState(false);
  const hero = useRef(), end = useRef();
  useEffect(() => {
    const seen = new Map();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => seen.set(e.target, e.isIntersecting));
      setBar(!seen.get(hero.current) && !seen.get(end.current));
    });
    io.observe(hero.current); io.observe(end.current);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <a className="skip" href="#projects">Skip to projects</a>
      <div className="blue" ref={hero}>
        <header className="wrap top">
          <a className="brand" href="#start">Guna Sai Sampath</a>
          <nav aria-label="Main">{NAV.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
          <a className="btn paper" href="#approve">Contact</a>
        </header>
        <Configurator needs={needs} setNeeds={setNeeds} team={team} setTeam={setTeam} />
      </div>
      <main>
        <Projects />
        <section className="blue pad" id="apex">
          <div className="wrap">
            <h2>200 records in. Only one trigger survives.</h2>
            <p className="lead">Both create a follow-up task for each new opportunity. Run them and watch Salesforce's limits.</p>
            <TriggerLab />
          </div>
        </section>
        <Record />
        <section className="pad" id="mcp">
          <div className="wrap">
            <h2>Let your AI check my work</h2>
            <p className="lead">This site is also an MCP server with {tools.length} tools. Try one here, or connect Claude, Cursor or VS Code.</p>
            <McpExplorer />
          </div>
        </section>
      </main>
      <div ref={end}><Contact needs={needs} team={team} setTeam={setTeam} /></div>
      <footer className="wrap foot"><span>Guna Sai Sampath Yelleti, Hyderabad</span>
        <span><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>{links.github && <a href={links.github} target="_blank" rel="noreferrer">GitHub</a>}{links.resume && <a href={links.resume} target="_blank" rel="noreferrer">Resume</a>}</span>
      </footer>
      {bar && needs.length > 0 && (
        <aside className="reminder" aria-label="Your quote"><span><b>{needs.length}</b> {needs.length === 1 ? "skill" : "skills"} on your quote</span><a className="btn hot" href="#approve">Approve it</a></aside>
      )}
    </>
  );
}
