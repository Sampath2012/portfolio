import { useEffect, useState } from "react";

const SOQL = 100, DML = 150; // Salesforce limits for one synchronous transaction
const CODE = {
  loop: `trigger FollowUp on Opportunity (after insert) {
  for (Opportunity o : Trigger.new) {
    // One query and one insert for every record
    Account a = [SELECT Name FROM Account
                 WHERE Id = :o.AccountId];
    insert new Task(WhatId = o.Id,
                    Subject = 'Call ' + a.Name);
  }
}`,
  bulk: `trigger FollowUp on Opportunity (after insert) {
  Set<Id> ids = new Set<Id>();
  for (Opportunity o : Trigger.new) ids.add(o.AccountId);

  // One query for the whole batch
  Map<Id, Account> accounts = new Map<Id, Account>(
    [SELECT Name FROM Account WHERE Id IN :ids]);

  List<Task> tasks = new List<Task>();
  for (Opportunity o : Trigger.new) {
    Account a = accounts.get(o.AccountId);
    if (a != null) tasks.add(new Task(
      WhatId = o.Id, Subject = 'Call ' + a.Name));
  }
  insert tasks; // One insert for the whole batch
}`,
};

// Shows why triggers are written for batches: the same work, with and without queries inside the loop.
export default function TriggerLab() {
  const [way, setWay] = useState("loop");
  const [count, setCount] = useState(200);
  const [at, setAt] = useState(0);
  const [on, setOn] = useState(false);
  const loop = way === "loop";
  const stop = loop ? Math.min(count, SOQL + 1) : count;
  const over = at >= stop && at > 0;
  const failed = over && loop && count > SOQL;

  useEffect(() => {
    if (!on) return;
    if (at >= stop) { setOn(false); return; }
    const t = setTimeout(() => setAt(Math.min(stop, at + (loop ? 3 : 12))), 40);
    return () => clearTimeout(t);
  }, [on, at, stop, loop]);

  const reset = () => { setAt(0); setOn(false); };
  const run = () => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setAt(stop); return; }
    setAt(0); setOn(true);
  };
  const queries = loop ? at : at ? 1 : 0;
  const inserts = loop ? (failed ? SOQL : at) : over ? 1 : 0;

  return (
    <div className="run lab-box">
      <div className="run-top">
        <div className="tabs" role="group" aria-label="Trigger version">
          <button type="button" aria-pressed={loop} onClick={() => { setWay("loop"); reset(); }}>Query in the loop</button>
          <button type="button" aria-pressed={!loop} onClick={() => { setWay("bulk"); reset(); }}>Written for batches</button>
        </div>
        <button type="button" className="btn hot" onClick={run} disabled={on}>{on ? "Running" : over ? "Run again" : "Insert the records"}</button>
      </div>
      <div className="lab-grid">
        <pre className="code" tabIndex="0" aria-label="Apex code"><code>{CODE[way]}</code></pre>
        <div>
          <label className="slide">Opportunities inserted at once: <b>{count}</b>
            <input type="range" min="1" max="200" value={count} onChange={(e) => { setCount(+e.target.value); reset(); }} />
          </label>
          <div className="records" aria-hidden="true">
            {Array.from({ length: count }, (_, i) => <i key={i} className={failed ? (i === SOQL ? "bad" : i < SOQL ? "undone" : "") : i < at ? "good" : ""} />)}
          </div>
          <dl className="meters">
            {[["SOQL queries", queries, SOQL], ["DML statements", inserts, DML]].map(([n, v, max]) => (
              <div key={n} className={v > max ? "bad" : ""}><dt>{n}</dt><dd>{v} of {max}</dd><span><i style={{ width: `${Math.min(100, (v / max) * 100)}%` }} /></span></div>
            ))}
          </dl>
          <p className={"verdict" + (failed ? " bad" : "")} role="status">
            {!over ? "Run it to see how many queries and inserts it uses."
              : failed ? "Too many SOQL queries: 101. Salesforce rolls everything back, so no records are saved."
              : loop ? `Saved ${count}, but it used ${count} ${count === 1 ? "query" : "queries"}. Above 100 records it fails.`
              : `Saved ${count} with one query and one insert.`}
          </p>
        </div>
      </div>
      <p className="fine">A simulation in your browser. The limits are Salesforce's own for one synchronous transaction, and triggers receive up to 200 records at a time.</p>
    </div>
  );
}
