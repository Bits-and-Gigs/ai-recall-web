import { readFileSync } from "node:fs";
import { join } from "node:path";

const guide = () => readFileSync(join(process.cwd(), "public", "install.md"), "utf8");

/** The note people add to their AI app, taken from install.md so there's one copy of it here. */
export function standingInstructions(): string {
  const note = guide().match(/```markdown\n(## AI Recall\n[\s\S]*?)\n```/);
  if (!note) throw new Error("public/install.md no longer has the standing instructions block");
  return note[1];
}

/** Gemini refuses the full note, so it gets these four shorter ones instead. */
export function geminiNotes(): string[] {
  const section = guide().split("### Gemini\n")[1]?.split("\n### ")[0] ?? "";
  const notes = [...section.matchAll(/```\n([\s\S]*?)\n```/g)].map((m) => m[1]);
  if (notes.length !== 4) throw new Error("public/install.md no longer has Gemini's four notes");
  return notes;
}
