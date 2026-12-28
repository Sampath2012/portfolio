import { useState } from "react";
import { priceQuote } from "./quote.js";

const rupees = (n) => `${n < 0 ? "−" : ""}₹${Math.abs(Math.round(n)).toLocaleString("en-IN")}`;

export default function QuoteDemo() {
  const [q, setQ] = useState({ qty: 6, term: 24, extra: 12, beans: true });
  const set = (k, v) => setQ({ ...q, [k]: v });
  const { lines, rules, approval, total } = priceQuote(q);
  return (
    <div className="quote" role="group" aria-label="CPQ quote demo">
      <p className="demo-title"><b>Try the CPQ rules</b><span>Demo with made-up products</span></p>
      <div className="controls">
        <label>Coffee machines: <b>{q.qty}</b><input type="range" min="1" max="15" value={q.qty} onChange={(e) => set("qty", +e.target.value)} /></label>
        <label>Extra discount: <b>{q.extra}%</b><input type="range" min="0" max="30" value={q.extra} onChange={(e) => set("extra", +e.target.value)} /></label>
        <label>Contract term
          <select value={q.term} onChange={(e) => set("term", +e.target.value)}>{[12, 24, 36].map((m) => <option key={m} value={m}>{m} months</option>)}</select>
        </label>
        <label className="check"><input type="checkbox" checked={q.beans} onChange={(e) => set("beans", e.target.checked)} />Add bean subscription</label>
      </div>
      <dl className="lines">{lines.map(([n, v]) => <div key={n}><dt>{n}</dt><dd>{rupees(v)}</dd></div>)}</dl>
      <p className="total"><span>Contract total</span><strong>{rupees(total)}</strong></p>
      <ul className="fired" aria-live="polite">
        {rules.map(([k, t]) => <li key={t}><b>{k}:</b> {t}</li>)}
        <li className="approval"><b>Approval:</b> {approval}</li>
      </ul>
    </div>
  );
}
