import { useState } from "react";
import { links } from "./content.js";

export default function Contact({ needs, team, setTeam }) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState("");
  const [stamped, setStamped] = useState(false);

  function send(e) {
    e.preventDefault();
    const s = encodeURIComponent(`Salesforce role${team ? ` at ${team}` : ""}: quote approved`);
    const list = needs.length ? `\n\nWe need: ${needs.join(", ")}.` : "";
    const b = encodeURIComponent(`Hi Guna,\n\nI saw your portfolio and I'd like to talk about a Salesforce role.${list}${message ? `\n\n${message}` : ""}\n\n${name}${team ? `\n${team}` : ""}`);
    setStamped(true);
    if (e.nativeEvent.submitter?.value === "app") window.location.href = `mailto:${links.email}?subject=${s}&body=${b}`;
    else window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${links.email}&su=${s}&body=${b}`, "_blank", "noopener");
  }
  async function copy() {
    try { await navigator.clipboard.writeText(links.email); setCopied("Copied"); } catch { setCopied("Select the address and copy it"); }
  }

  return (
    <section className="blue pad" id="approve">
      <div className="wrap approve">
        <div>
          <h2>Happy with the quote? Sign it.</h2>
          <p className="lead">It becomes an email to me, with your list filled in. You press send.</p>
          <p className="mail">{links.email}</p>
          <div className="row"><button type="button" className="btn paper" onClick={copy}>Copy email</button><a className="btn ghost" href={links.linkedin} target="_blank" rel="noreferrer">Message on LinkedIn</a><span role="status">{copied}</span></div>
        </div>
        <form className="sheet sign" onSubmit={send}>
          <p className="wants"><b>Your team needs</b>{needs.length ? needs.join(", ") : "Nothing picked yet. That's fine, just say hello."}</p>
          <div><label htmlFor="c-team">Company (optional)</label><input id="c-team" autoComplete="organization" maxLength="40" value={team} onChange={(e) => setTeam(e.target.value)} /></div>
          <div><label htmlFor="c-msg">Anything to add? (optional)</label><textarea id="c-msg" rows="3" maxLength="1200" value={message} onChange={(e) => setMessage(e.target.value)} /></div>
          <div className="signature"><input id="c-name" autoComplete="name" maxLength="60" required value={name} onChange={(e) => setName(e.target.value)} /><label htmlFor="c-name">Sign with your name</label></div>
          <div className="row"><button className="btn hot" value="gmail">Approve in Gmail</button><button className="btn" value="app">Use my email app</button></div>
          {stamped && <span className="stamp" role="status">Approved</span>}
        </form>
      </div>
    </section>
  );
}
