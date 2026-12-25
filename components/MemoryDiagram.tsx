import { APPS } from "@/lib/apps";

// Before launch, check that every app here has the level "works" in lib/apps.ts.
const names = ["chatgpt", "claude", "gemini", "claude-code", "vscode"].map((id) => APPS.find((a) => a.id === id)!.name);
const memories = ["Prefers aisle seats", "Allergic to peanuts"];
const label = `One memory, connected to ${names.join(", ")}`;

function Trace({ d }: { d: string }) {
  return <g><path className="trace" d={d} /><path className="trace-sig" d={d} /></g>;
}

function Memory({ x, y, text }: { x: number; y: number; text: string }) {
  return (
    <g className="mem">
      <rect x={x} y={y} width="200" height="30" rx="6" />
      <text x={x + 14} y={y + 20}>Saved: {text}</text>
    </g>
  );
}

function App({ x, y, name }: { x: number; y: number; name: string }) {
  return (
    <g className="app">
      <circle className="ring" cx={x - 20} cy={y} r="8" />
      <rect x={x} y={y - 20} width="160" height="40" rx="10" />
      <text x={x + 18} y={y + 6}>{name}</text>
    </g>
  );
}

/** One memory in the middle, circuit traces out to the AI apps (the logo's right half, drawn out).
 *  Phones get a taller version, so the text stays readable. */
export default function MemoryDiagram() {
  const ys = [70, 145, 220, 295, 370];
  const wide = [
    "M230 220 H280 L330 70 H392",
    "M230 220 H290 L330 145 H392",
    "M230 220 H392",
    "M230 220 H290 L330 295 H392",
    "M230 220 H280 L330 370 H392",
  ];
  const tall = (i: number) => 268 + i * 50;
  return (
    <>
      <svg className="diagram" viewBox="20 40 570 380" role="img" aria-label={label}>
        {wide.map((d) => <Trace key={d} d={d} />)}
        <image href="/icon.png" x="30" y="120" width="200" height="200" />
        {memories.map((t, i) => <Memory key={t} x={30} y={340 + i * 38} text={t} />)}
        {names.map((name, i) => <App key={name} x={420} y={ys[i]} name={name} />)}
      </svg>
      <svg className="diagram diagram--tall" viewBox="0 0 320 496" role="img" aria-label={label}>
        <Trace d={`M70 130 V${tall(4)} H112`} />
        {[0, 1, 2, 3].map((i) => <Trace key={i} d={`M70 ${tall(i)} H112`} />)}
        <image href="/icon.png" x="0" y="0" width="140" height="140" />
        {memories.map((t, i) => <Memory key={t} x={110} y={152 + i * 38} text={t} />)}
        {names.map((name, i) => <App key={name} x={140} y={tall(i)} name={name} />)}
      </svg>
    </>
  );
}
