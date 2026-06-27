import { useMemo, useState } from "react";
import "./App.css";

type Item = { id: number; label: string; done: boolean };

const starterItems: Item[] = [
  { id: 1, label: "Choose the first launch bet", done: true },
  { id: 2, label: "Map the demo path", done: false },
  { id: 3, label: "Ship the next issue", done: false },
];

export default function App() {
  const [items, setItems] = useState<Item[]>(starterItems);
  const completed = useMemo(() => items.filter((item) => item.done).length, [items]);

  return (
    <main className="shell">
      <section className="hero">
        <p className="eyebrow">Genesis build</p>
        <h1>Solar Drift Launch Planner</h1>
        <p className="lede">
          A tiny founder launch room generated from an idea, built as Vite + React + TypeScript, pushed to a fresh repo, and published as a preview.
        </p>
      </section>
      <section className="panel" aria-label="Launch checklist">
        <div className="panelHeader">
          <div>
            <p className="eyebrow">Launch checklist</p>
            <h2>{completed}/{items.length} complete</h2>
          </div>
          <span className="badge">{Math.round((completed / items.length) * 100)}%</span>
        </div>
        <div className="items">
          {items.map((item) => (
            <button key={item.id} type="button" className={item.done ? "item done" : "item"} onClick={() => setItems((current) => current.map((next) => next.id === item.id ? { ...next, done: !next.done } : next))}>
              <span className="checkbox">{item.done ? "✓" : ""}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
