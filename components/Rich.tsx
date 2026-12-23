/** Renders the small markup used in lib/apps.ts: **bold** and `code`. */
export default function Rich({ text }: { text: string }) {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/).map((part, i) =>
    part.startsWith("**") ? <b key={i}>{part.slice(2, -2)}</b>
    : part.startsWith("`") ? <code key={i}>{part.slice(1, -1)}</code>
    : part,
  );
}
