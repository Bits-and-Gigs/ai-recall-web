import { APPS } from "@/lib/apps";

/** One memory in the middle, circuit traces out to the AI apps (the logo's right half, drawn out). */
export default function MemoryDiagram() {
  // ChatGPT is left out until we know which plans can connect it. Before launch, check that every
  // app here has the level "works" in lib/apps.ts.
  const apps = ["claude", "claude-code", "codex", "cursor", "vscode"].map((id) => APPS.find((a) => a.id === id)!.name);
  const ys = [70, 145, 220, 295, 370];
  const traces = [
    "M230 220 H280 L330 70 H392",
    "M230 220 H290 L330 145 H392",
    "M230 220 H392",
    "M230 220 H290 L330 295 H392",
    "M230 220 H280 L330 370 H392",
  ];
  return (
    <svg className="diagram" viewBox="20 40 570 380" role="img" aria-label={`One memory, connected to ${apps.join(", ")}`}>
      {traces.map((d) => (
        <g key={d}>
          <path className="trace" d={d} />
          <path className="trace-sig" d={d} />
        </g>
      ))}
      <image href="/icon.png" x="30" y="120" width="200" height="200" />
      {["Prefers aisle seats", "Launch is in March"].map((t, i) => (
        <g key={t} className="mem">
          <rect x="30" y={340 + i * 38} width="200" height="30" rx="6" />
          <text x="44" y={360 + i * 38}>Saved: {t}</text>
        </g>
      ))}
      {apps.map((name, i) => (
        <g key={name} className="app">
          <circle className="ring" cx="400" cy={ys[i]} r="8" />
          <rect x="420" y={ys[i] - 20} width="160" height="40" rx="10" />
          <text x="438" y={ys[i] + 6}>{name}</text>
        </g>
      ))}
    </svg>
  );
}
