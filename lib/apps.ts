/**
 * Which AI apps work with AI Recall, and how to add it to each. The setup and pricing pages and the
 * FAQ all read this list. A level comes from a real test on the current version, never from a guess.
 * Steps for AI agents are in public/install.md: keep the two in line.
 */
export type Level = "works" | "partial" | "retesting" | "untested" | "broken";

export const LEVELS: Record<Level, string> = {
  works: "Tested, works",
  partial: "Partly works",
  retesting: "Being re-tested",
  untested: "Not tested yet",
  broken: "Doesn't work yet",
};

export type AiApp = {
  id: string;
  name: string;
  level: Level;
  /** One line about plans or limits, shown wherever the level is shown. */
  note: string;
  /** `code` marks inline code, **bold** marks bold. */
  steps: string[];
  code?: { label: string; text: string };
  /** Where this app keeps the note that tells it how to use AI Recall. */
  instructions: string;
};

export const APPS: AiApp[] = [
  {
    id: "claude",
    name: "Claude",
    level: "retesting",
    note: "Web and desktop. Worked with an earlier version. Claude's Free plan allows one custom connector.",
    steps: [
      "Open **Customize**, then **Connectors**.",
      "Click **+ Add**, then **Add custom connector**.",
      "Paste your MCP URL, click **Continue**, name it AI Recall and click **Add**.",
      "Click **Connect** if you see it. When AI Recall asks on your computer, click **Allow**.",
      "In a chat, turn AI Recall on from the **+** button, under **Connectors**.",
    ],
    instructions: "Personal preferences, in Settings",
  },
  {
    id: "claude-code",
    name: "Claude Code",
    level: "works",
    note: "Tested end to end in December 2026.",
    steps: [
      "Run the command below once. It adds AI Recall to every project and keeps your URL out of project files.",
      "Start a new session, type `/mcp`, choose **airecall** and pick **Authenticate**.",
      "When AI Recall asks on your computer, click **Allow**.",
    ],
    code: { label: "Terminal", text: 'claude mcp add --transport http --scope user airecall "<MCP_URL>"' },
    instructions: "~/.claude/CLAUDE.md",
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    level: "untested",
    note: "OpenAI lists custom MCP servers for Business, Enterprise and Edu plans, on the web only. We haven't confirmed other plans.",
    steps: [
      "On chatgpt.com, open **Plugins**.",
      "Click **+**, then **Add custom MCP server**.",
      "Name it AI Recall and paste your MCP URL.",
      "Confirm, then choose **Create as a plugin** and install it.",
      "When AI Recall asks on your computer, click **Allow**.",
    ],
    instructions: "Custom instructions, in Settings",
  },
  {
    id: "codex",
    name: "Codex",
    level: "retesting",
    note: "Worked with an earlier version.",
    steps: [
      "Run the commands below. The second one opens your browser to sign in.",
      "When AI Recall asks on your computer, click **Allow**.",
    ],
    code: { label: "Terminal", text: 'codex mcp add airecall --url "<MCP_URL>"\ncodex mcp login airecall' },
    instructions: "~/.codex/AGENTS.md",
  },
  {
    id: "cursor",
    name: "Cursor",
    level: "untested",
    note: "Should work, because it supports remote MCP servers.",
    steps: [
      "Add AI Recall to `~/.cursor/mcp.json`, your own settings file, next to any servers already there.",
      "In Cursor's MCP settings, check that **airecall** is on, and sign in if it asks.",
      "When AI Recall asks on your computer, click **Allow**.",
    ],
    code: { label: "~/.cursor/mcp.json", text: '{\n  "mcpServers": {\n    "airecall": { "url": "<MCP_URL>" }\n  }\n}' },
    instructions: "User Rules, in Cursor's settings",
  },
  {
    id: "vscode",
    name: "VS Code",
    level: "untested",
    note: "With GitHub Copilot. Should work, because it supports remote MCP servers.",
    steps: [
      "Open the Command Palette and run **MCP: Add Server**.",
      "Pick **HTTP**, paste your MCP URL and name it `airecall`.",
      "Save it to your user settings, not the workspace, which you may share with others.",
      "When AI Recall asks on your computer, click **Allow**.",
    ],
    instructions: "Your user-level Copilot instructions",
  },
];
