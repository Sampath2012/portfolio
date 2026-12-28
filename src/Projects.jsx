import { projects, earlierProjects } from "./content.js";
import QuoteDemo from "./QuoteDemo.jsx";
import PortalBot from "./PortalBot.jsx";
import FlowRun from "./FlowRun.jsx";

const DEMOS = [QuoteDemo, PortalBot, FlowRun];
const TITLES = ["Quotes for a US telecom giant", "A portal that greets people", "Service work that runs itself"];

// Three sheets, in the colours of a carbon-copy form.
export default function Projects() {
  return (
    <section className="desk" id="projects">
      <div className="wrap"><h2>Three client projects. Try each one.</h2></div>
      <div className="wrap pile">
        {projects.map((p, i) => {
          const Demo = DEMOS[i];
          return (
            <article className={`sheet job job${i}`} key={p.name}>
              <div>
                <p className="when">{p.short}, {p.dates}</p>
                <h3>{TITLES[i]}</h3>
                <ul>{p.did.map((d) => <li key={d}>{d}</li>)}</ul>
                <p className="stack">{p.stack.join(", ")}</p>
              </div>
              <div className="demo"><Demo /></div>
            </article>
          );
        })}
      </div>
      <div className="wrap before">
        <h3>Before Salesforce</h3>
        <div>{earlierProjects.map((p) => <article key={p.name}><h4>{p.name}</h4><p className="when">{p.dates}</p><p>{p.text}</p></article>)}</div>
      </div>
    </section>
  );
}
