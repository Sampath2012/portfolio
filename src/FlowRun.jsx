import { useEffect, useState } from "react";

const NODES = { start: [180, 30, "Case created"], ask: [180, 118, "Urgent?"], alert: [85, 212, "Alert an agent"], reply: [275, 212, "Send auto-reply"], log: [180, 300, "Update the record"] };
const LINKS = [["start", "ask"], ["ask", "alert"], ["ask", "reply"], ["alert", "log"], ["reply", "log"]];
const ROUTE = { urgent: ["start", "ask", "alert", "log"], normal: ["start", "ask", "reply", "log"] };
const SAY = {
  start: "A new case starts the Flow.", ask: "A Decision checks the priority.", alert: "Urgent, so an agent is alerted.",
  reply: "Not urgent, so the customer gets a reply.", log: "The record is updated. Nobody had to touch it.",
};

export default function FlowRun() {
  const [kind, setKind] = useState("urgent");
  const [at, setAt] = useState(-1);
  const route = ROUTE[kind], done = at === route.length - 1, busy = at >= 0 && !done;
  useEffect(() => {
    if (!busy) return;
    const t = setTimeout(() => setAt(at + 1), 800);
    return () => clearTimeout(t);
  }, [at, busy]);
  const run = (k) => { setKind(k); setAt(matchMedia("(prefers-reduced-motion: reduce)").matches ? 3 : 0); };
  const on = (n) => at >= 0 && route.indexOf(n) >= 0 && route.indexOf(n) <= at;

  return (
    <div className="flow" role="group" aria-label="Flow demo">
      <p className="demo-title"><b>Send a case through a Flow</b><span>Demo, not the client's</span></p>
      <svg viewBox="0 0 360 330" role="img" aria-label="A Flow that alerts an agent for urgent cases, sends an auto-reply for others, then updates the record">
        {LINKS.map(([a, b]) => <line key={a + b} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} className={on(a) && on(b) ? "on" : ""} />)}
        {Object.entries(NODES).map(([k, [x, y, t]]) => (
          <g key={k} className={(on(k) ? "on" : "") + (route[at] === k ? " now" : "")}>
            {k === "ask" ? <path d={`M${x} ${y - 38}L${x + 78} ${y}L${x} ${y + 38}L${x - 78} ${y}Z`} /> : <rect x={x - 78} y={y - 24} width="156" height="48" rx={k === "start" ? 24 : 5} />}
            <text x={x} y={y + 5}>{t}</text>
          </g>
        ))}
      </svg>
      <p className="say" role="status">{at < 0 ? "Pick a case to see which path it takes." : SAY[route[at]]}</p>
      <div className="row"><button type="button" className="btn hot" disabled={busy} onClick={() => run("urgent")}>Urgent case</button><button type="button" className="btn" disabled={busy} onClick={() => run("normal")}>Normal case</button></div>
    </div>
  );
}
