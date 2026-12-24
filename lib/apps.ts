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
    id: "gemini",
    name: "Gemini",
    level: "works",
    note: "Tested on gemini.google.com with the Pro plan in December 2026. Google offers custom connectors to adults in the US, in English, with a personal account.",
    steps: [
      "On gemini.google.com, open **Customize** in the sidebar, then **Connectors**.",
      "Click **Custom**, paste your MCP URL and click **Next**.",
      "Read Google's notice, tick the box if you agree and click **Connect**.",
      "A page with a number opens. AI Recall shows that **Google** wants to connect. If the number is the same, click **Allow**.",
      "Gemini asks before it uses AI Recall. Allow it.",
    ],
    instructions: "Settings, then Personal Intelligence, then Instructions for Gemini",
  },
  {
    id: "codex",
    name: "Codex",
    level: "works",
    note: "OpenAI's coding tool. Tested on Windows in December 2026, on the command line and in the ChatGPT desktop app's Codex mode.",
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
    name: "Grok Build (formerly Cursor)",
    level: "works",
    note: "Tested with the Free plan on Windows in December 2026. Cursor was renamed Grok Build in November 2026.",
    steps: [
      "Add AI Recall to `~/.cursor/mcp.json`, your own settings file, next to any servers already there.",
      "Open **Customize** in the sidebar, click **Manage**, then **MCPs**. Next to **airecall**, click **Sign In**.",
      "When AI Recall shows the same number on your computer, click **Allow**.",
      "If your browser asks to open Grok Build, agree. Then start a new chat.",
    ],
    code: { label: "~/.cursor/mcp.json", text: '{\n  "mcpServers": {\n    "airecall": { "url": "<MCP_URL>" }\n  }\n}' },
    instructions: "Customize, then Manage, then Rules",
  },
  {
    id: "vscode",
    name: "VS Code",
    level: "works",
    note: "With GitHub Copilot. Tested with Copilot Free on Windows in December 2026.",
    steps: [
      "Sign in to GitHub Copilot in VS Code first. If you've only just signed in, quit VS Code and open it again.",
      "Add AI Recall to `~/.copilot/mcp-config.json`, your own settings file, next to any servers already there.",
      "Start a new chat and ask Copilot to search AI Recall. When it says authentication is required, click **Authenticate**, then **Open**.",
      "When AI Recall shows the same number on your computer, click **Allow**. If your browser asks to open Visual Studio Code, agree.",
      "Copilot asks before it uses AI Recall's tools. Allow them.",
    ],
    code: { label: "~/.copilot/mcp-config.json", text: '{\n  "mcpServers": {\n    "airecall": { "type": "http", "url": "<MCP_URL>", "tools": ["*"] }\n  }\n}' },
    instructions: "~/.copilot/copilot-instructions.md",
  },
];
