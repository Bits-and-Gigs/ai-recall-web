"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { APPS } from "@/lib/apps";
import CodeBlock from "./CodeBlock";
import LevelBadge from "./LevelBadge";
import Rich from "./Rich";

export default function AppTabs() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: KeyboardEvent) {
    const next =
      e.key === "ArrowRight" ? active + 1
      : e.key === "ArrowLeft" ? active - 1
      : e.key === "Home" ? 0
      : e.key === "End" ? APPS.length - 1
      : null;
    if (next === null) return;
    e.preventDefault();
    const i = (next + APPS.length) % APPS.length;
    setActive(i);
    tabs.current[i]?.focus();
  }

  return (
    <div className="tabs">
      <div role="tablist" aria-label="AI app" onKeyDown={onKeyDown}>
        {APPS.map((app, i) => (
          <button
            key={app.id}
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`tab-${app.id}`}
            aria-controls={`panel-${app.id}`}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
          >
            {app.name}
          </button>
        ))}
      </div>
      {APPS.map((app, i) => (
        <div key={app.id} role="tabpanel" id={`panel-${app.id}`} aria-labelledby={`tab-${app.id}`} hidden={i !== active}>
          <p className="level"><LevelBadge level={app.level} /> <span className="small">{app.note}</span></p>
          <ol>{app.steps.map((s) => <li key={s}><Rich text={s} /></li>)}</ol>
          {app.code && <CodeBlock label={app.code.label} text={app.code.text} />}
        </div>
      ))}
    </div>
  );
}
