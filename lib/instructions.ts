import { readFileSync } from "node:fs";
import { join } from "node:path";

/** The note people add to their AI app, taken from install.md so there's one copy of it here. */
export function standingInstructions(): string {
  const guide = readFileSync(join(process.cwd(), "public", "install.md"), "utf8");
  const note = guide.match(/```markdown\n(## AI Recall \(my memory\)[\s\S]*?)\n```/);
  if (!note) throw new Error("public/install.md no longer has the standing instructions block");
  return note[1];
}
