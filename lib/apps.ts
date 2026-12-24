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
    level: "works",
    note: "Tested on claude.ai and in the Windows desktop app in December 2026. Claude's Free plan allows one custom connector.",
    steps: [
      "On claude.ai or in the desktop app, open **Plugins** in the sidebar.",
      "Click **Add**, then **Add custom connector**.",
      "Paste your MCP URL, click **Continue**, name it AI Recall and click **Add**.",
      "A page with a number opens. When AI Recall shows the same number on your computer, click **Allow**.",
    ],
    instructions: "Settings, then Your Claude, then Instructions for Claude",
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
    level: "works",
    note: "Tested with the Free plan in December 2026, on chatgpt.com and in the Windows desktop app.",
    steps: [
      "On chatgpt.com or in the desktop app, open **Plugins** in the sidebar.",
      "Click **Add**, then **Add custom MCP server**.",
      "Name it AI Recall and paste your MCP URL under **Server URL**. Leave Authentication on OAuth.",
      "Tick **I understand and want to continue**, then click **Create as a plugin**.",
      "Click **Continue to AI Recall**. When AI Recall shows the same number on your computer, click **Allow**.",
      "It then works on the web and in the desktop app. In the app, choose **ChatGPT**, not Codex, in the menu at the top left.",
    ],
    instructions: "Settings, then Personalization, then Custom instructions",
  },
  {
    id: "codex",
    name: "Codex",
    level: "works",
    note: "OpenAI's coding tool. The command line is tested on Windows, December 2026; Codex inside the ChatGPT desktop app isn't tested yet.",
    steps: [
      "Run the command below. It opens your browser to connect.",
      "When AI Recall shows the same number on your computer, click **Allow**.",
      "Codex may ask before it uses AI Recall's tools. Allow them.",
    ],
    code: { label: "Terminal", text: 'codex mcp add airecall --url "<MCP_URL>"' },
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
