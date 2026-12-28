import { useState } from "react";
import { evidence, links, skills } from "./content.js";
import { callTool } from "./mcp-client.js";

const OFFER = ["Apex", "LWC", "Salesforce CPQ", "Flows", "Revenue Cloud", "Experience Cloud", "Service Cloud", "Bots", "Data Cloud", "Data Loader", "Copado", "Agentforce"];
const FULL = { LWC: "Lightning Web Components", "Data Loader": "Data migration" };
const SAMPLE = "Salesforce Developer with 2+ years in Apex, LWC and Flows. Salesforce CPQ or Revenue Cloud, Copado and Data Loader experience. Agentforce is a plus. MuleSoft preferred.";
const proof = (s) => {
  const [where, what] = (evidence[s]?.[0] ?? "Listed on my resume").split(": ");
  return [where.split(",")[0], what];
};

export default function Configurator({ needs, setNeeds, team, setTeam }) {
  const [paste, setPaste] = useState(false);
  const [jd, setJd] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const flip = (s) => setNeeds(needs.includes(s) ? needs.filter((n) => n !== s) : [...needs, s]);
  const extra = needs.filter((n) => !OFFER.includes(n));

  async function read(description) {
    setJd(description); setBusy(true); setNote("");
    try {
      const { matched } = await callTool("match_job_description", { description });
      if (matched.length) setNeeds(matched.map((m) => m.skill));
      setNote(matched.length ? `Added the ${matched.length} skills I have from that role. Ask me about anything else it needs.` : "I didn't find any of my listed skills in that text.");
    } catch {
      setNote("That didn't work. Pick the skills above instead.");
    }
    setBusy(false);
  }

  return (
    <section className="wrap config" id="start">
      <div className="ask">
        <h1>Configure your Salesforce developer</h1>
        <p className="lead">I'm Guna. I build quoting, portals and automation at Accenture in Hyderabad. Pick what your team needs and I'll quote you the proof.</p>
        <div className="needs" role="group" aria-label="Skills your team needs">
          {[...OFFER, ...extra].map((s) => <button type="button" key={s} aria-pressed={needs.includes(s)} onClick={() => flip(s)}>{FULL[s] ?? s}</button>)}
        </div>
        <button type="button" className="link" aria-expanded={paste} onClick={() => setPaste(!paste)}>{paste ? "Close job description" : "Paste a job description instead"}</button>
        {paste && (
          <form className="jd" onSubmit={(e) => { e.preventDefault(); read(jd.trim()); }}>
            <label htmlFor="jd">Job description</label>
            <textarea id="jd" rows="4" maxLength="6000" required value={jd} onChange={(e) => setJd(e.target.value)} />
            <div className="row"><button className="btn paper" disabled={busy}>{busy ? "Reading" : "Build my quote"}</button><button type="button" className="link" onClick={() => read(SAMPLE)}>Use a sample role</button></div>
          </form>
        )}
        <p className="note" role="status">{note}</p>
      </div>

      <div className="copies">
        <div className="sheet doc">
          <div className="doc-top"><strong>Quote</strong>
            <dl><div><dt>For</dt><dd><input aria-label="Your team or company" placeholder="Your team" maxLength="40" value={team} onChange={(e) => setTeam(e.target.value)} /></dd></div>
              <div><dt>From</dt><dd>Guna Sai Sampath Yelleti</dd></div></dl>
          </div>
          <div className="doc-lines" aria-live="polite">
            {needs.length === 0 && <p className="blank">Nothing on this quote yet. Pick a skill to start.</p>}
            <ol>{needs.map((s) => {
              const [where, what] = proof(s);
              return <li key={s}><b>{FULL[s] ?? s}</b><span>{where}{what && <small>{what}</small>}</span></li>;
            })}</ol>
          </div>
          <dl className="doc-sum">
            <div><dt>Included</dt><dd>5 Salesforce certifications</dd></div>
            <div><dt>Experience</dt><dd>About 2 years, 3 client projects</dd></div>
          </dl>
          <div className="row"><a className="btn hot" href="#approve">Approve this quote</a>{links.resume && <a className="btn" href={links.resume} target="_blank" rel="noreferrer">View resume</a>}</div>
        </div>
      </div>
    </section>
  );
}
