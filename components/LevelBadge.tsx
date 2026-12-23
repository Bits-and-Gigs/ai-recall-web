import { LEVELS, type Level } from "@/lib/apps";

export default function LevelBadge({ level }: { level: Level }) {
  return <span className={`badge badge--${level}`}>{LEVELS[level]}</span>;
}
