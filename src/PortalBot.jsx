import { useEffect, useRef, useState } from "react";

// A small intent bot: it matches words to an intent, and falls back when nothing fits.
const INTENTS = [
  { ask: "What did you build?", words: ["build", "built", "portal", "login", "work", "project"], say: "The community login pages, the chatbot on them, the Apex behind the portal and reusable Lightning Web Components." },
  { ask: "Are you certified?", words: ["certified", "certification", "certifications", "certificate", "exam"], say: "Yes, five times: Platform Developer I, Platform App Builder, Administrator, Agentforce Specialist and AI Associate." },
  { ask: "What's next for you?", words: ["next", "learning", "agentforce", "data", "future"], say: "I'm going deeper into Agentforce and Data Cloud, especially identity resolution." },
  { ask: "How do I reach you?", words: ["reach", "contact", "email", "hire", "talk", "call"], say: "Approve the quote at the end of this page, or message me on LinkedIn." },
];

export default function PortalBot() {
  const [chat, setChat] = useState([["bot", "Hi! I'm a small demo bot. Ask me about Guna."]]);
  const [text, setText] = useState("");
  const log = useRef();
  useEffect(() => { log.current.scrollTop = log.current.scrollHeight; }, [chat]);

  function send(q) {
    const heard = q.toLowerCase().split(/[^a-z]+/);
    const best = INTENTS.map((i) => [i.words.filter((w) => heard.includes(w)).length, i]).sort((a, b) => b[0] - a[0])[0];
    const hit = INTENTS.find((i) => i.ask === q) ?? (best[0] ? best[1] : null);
    setChat((c) => [...c, ["you", q], ["bot", hit ? hit.say : "I didn't catch that, so here's my fallback: try one of the questions below."]]);
    setText("");
  }
  return (
    <div className="bot" role="group" aria-label="Portal chatbot demo">
      <p className="demo-title"><b>Talk to a portal bot</b><span>Demo, not the client's</span></p>
      <div className="chat" ref={log} role="log" tabIndex="0" aria-label="Conversation">{chat.map(([who, t], i) => <p key={i} className={who}>{t}</p>)}</div>
      <div className="quick">{INTENTS.map((i) => <button type="button" key={i.ask} onClick={() => send(i.ask)}>{i.ask}</button>)}</div>
      <form onSubmit={(e) => { e.preventDefault(); if (text.trim()) send(text.trim()); }}>
        <input aria-label="Your question" maxLength="120" placeholder="Type a question" value={text} onChange={(e) => setText(e.target.value)} /><button className="btn hot">Ask</button>
      </form>
    </div>
  );
}
