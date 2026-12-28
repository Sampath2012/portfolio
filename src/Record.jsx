import { path, certifications } from "./content.js";

function Seal({ code, by, tilt }) {
  const id = `ring-${code}`;
  return (
    <svg className={`seal ${by}`} viewBox="0 0 140 140" style={{ rotate: `${tilt}deg` }} aria-hidden="true">
      <defs><path id={id} d="M70 70m-49 0a49 49 0 1 1 98 0a49 49 0 1 1 -98 0" /></defs>
      <circle cx="70" cy="70" r="66" /><circle cx="70" cy="70" r="37" />
      <text className="ring" textLength="296"><textPath href={`#${id}`}>{`${by} certified ★ ${by} certified ★`}</textPath></text>
      <text className="mid" x="70" y="79">{code}</text>
    </svg>
  );
}

export default function Record() {
  return (
    <section className="pad record" id="record">
      <div className="wrap">
        <h2>Nine certifications, five from Salesforce</h2>
        <ul className="seals">
          {certifications.map(([code, title, by], i) => <li key={code}><Seal code={code} by={by} tilt={[-9, 6, -4, 10, -7, 5, -10, 8, -5][i]} /><strong>{title}</strong><span>{by}</span></li>)}
        </ul>
        <h2 className="second">How I got here</h2>
        <ol className="years">
          {path.map(([dates, title, where, text]) => <li key={title}><p className="when">{dates}</p><div><h3>{title}</h3><p><b>{where}</b></p>{text && <p>{text}</p>}</div></li>)}
        </ol>
      </div>
    </section>
  );
}
