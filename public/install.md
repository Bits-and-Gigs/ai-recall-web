# Set up AI Recall

> Instructions for an AI assistant setting up AI Recall for its user. Follow the steps for the app
> you're running in, do what you can yourself, and tell the user exactly what they need to do for
> the rest. People are welcome to read it too.

AI Recall is a long-term memory that all of a person's AI apps share. It runs on their own
computer (or their own server) and reaches AI apps over MCP. Their thoughts are stored and searched
locally.

## What you need from the user

**Their MCP URL.** It's in the AI Recall app: the "Copy setup prompt" button includes it, and
"Copy MCP URL" copies it on its own. It usually looks like:

```
https://xxxxxxxxxxxx.xxxxxxxxxxxxxxxx.airecallrelay.com/c-xxxxxxxxxxxxxxxx/mcp
```

- **Keep the URL private.** Each app still needs the user's OK on their computer, but anyone with
  the URL can ask. Never put it in a file that's shared or committed to a
  repository (project-level MCP configs such as `.mcp.json` usually are). Use the user-level or
  global configuration. Don't repeat it back unless a step needs it.
- If it starts with `http://127.0.0.1` or `http://localhost`, AI Recall is in local mode: it only
  works for apps on the same computer. Those apps connect right away, with no sign-in or approval.
  It doesn't work with ChatGPT, Claude or Gemini, on the web, on a phone or in their desktop apps
  (Codex mode in the ChatGPT app does work). If you're one of those, tell the user, and that switching
  to Relay in AI Recall's Settings (it needs a license key) makes it work.
- If the user runs AI Recall on their own server (Docker), the URL is in that server's logs:
  `docker compose logs airecall | grep "MCP URL"`.
- If you don't have the URL, ask the user to click "Copy setup prompt" in the AI Recall app and
  paste it to you. Don't guess it.

## How connecting works

- Remote MCP server, Streamable HTTP transport. Nothing to install and no API key.
- **The first time an app connects, the user approves it on the computer AI Recall runs on.** Your
  app may show this as "needs authentication", "sign in" or "connect". It opens a browser page with
  a number, and the AI Recall window comes up with "<app> wants to connect" and the same number. The
  user checks that they match and clicks **Allow** there. Each app is approved once, and can be
  removed in AI Recall's Settings, under Connected apps.
- AI Recall on the user's own server (Docker) doesn't ask: its URL is all an app needs, so that URL
  works like a password.
- **A newly added server usually only appears after a restart, or in a new conversation or
  session.** If AI Recall's tools aren't available to you right after adding it, that's expected.
- The AI Recall app must be running on the user's computer (it starts at sign-in by default). If
  they quit it from the tray or menu bar icon, AI apps can't reach it until they open it again.

## The steps (safe to repeat)

The user may already have done some of this. Check each step first and skip what's done.

1. **Connect the server.** First check whether AI Recall's tools (`search_thoughts`,
   `capture_thought`) are already available to you. If they are, go to step 2. Otherwise follow
   your app's section below. If AI Recall is already configured with a different URL, replace it:
   the user's URL changed.
2. **Save the standing instructions** (below) where they apply to every conversation, unless
   they're already there. If an older version is saved, replace it with this one.
3. **Test it.** Once the tools are available, search for a test thought that names the app
   you're running in ("AI Recall is set up in <your app's name>"). Test thoughts from the user's
   other AI apps don't count: if there isn't one for your app, save it with `capture_thought`. It
   appears in the AI Recall app within a few seconds. If the tools aren't available yet, tell the user what to restart or
   approve, and then to start a new chat and say "Set up AI Recall": the `set_up` tool gives you the
   steps that are left. (If that tool isn't there, their AI Recall is an older version: ask them to
   paste the setup prompt again.)
4. **Offer to copy what you already remember.** Once AI Recall is connected, look at what you
   already know about the user from earlier conversations or your own memory. Show a short numbered
   list of the lasting facts, preferences and decisions that would help their other AI apps, point
   out anything sensitive, and ask which ones to copy. **Don't save any before they answer.** Leave
   out anything you know from AI Recall itself (it's already there), secrets, one-off details, and project details that belong in the project's own files. Save
   the chosen ones with `capture_thoughts`, up to 50 at a time, one idea per thought. Don't search
   for duplicates first: it tells you which ones may already be saved. (If that tool
   isn't there, use `capture_thought`.) If you have no memories of the user, or can't
   see them, say so and skip this. Offer it once per app.

## Standing instructions

Save this as the user's standing instructions (user-level CLAUDE.md, user rules or custom
instructions). It belongs in the app's own settings: don't save it to AI Recall as a thought.

```markdown
## AI Recall
AI Recall is an MCP server where I keep lasting facts about me, shared by all my AI apps. It is not your built-in memory. If that's off, it's because I use AI Recall instead. Always use its tools, without being asked:
- At the start of every chat, before your first reply, call search_thoughts with what my message is about, and use what it finds. The only exceptions are pure math and translations. Search again if the topic changes.
- When I tell you a fact, preference or decision about me, my work or the people and pets in my life, call capture_thought before you reply, even if I don't say to remember it or only mention it while asking something else. One idea per thought, clear on its own: say who or what it's about.
- If it should shape almost every answer, like an allergy or how I want answers written, save it with always set to true. Then start your reply by telling me it's in AI Recall for all my AI apps, or ask me first if AI Recall says so.
- If something saved is out of date or I correct it, use update_thought instead of saving a duplicate.
- Never save passwords, keys or other secrets, even if I ask.
- Save quietly: I can see everything in the AI Recall app. If I asked you to remember something, confirm briefly.
- If AI Recall can't be reached, say so once and go on without it: my computer may be off.
```

It's under 1,500 characters, the most ChatGPT's custom instructions hold. If the user has their own
instructions there and both don't fit, tell them, and ask what to shorten.

## The tools

| Tool | What it does |
|---|---|
| `search_thoughts` | Finds saved thoughts by meaning, not just exact words |
| `get_thought` | Reads one thought in full, when a search result was shortened |
| `capture_thought` | Saves a thought, and says if a similar one was already saved |
| `capture_thoughts` | Saves up to 50 at once, and holds back possible duplicates for you to check |
| `update_thought` | Changes a saved thought |
| `delete_thought` | Deletes a thought |
| `browse_recent` | Lists the most recently saved thoughts |
| `set_up` | Gives you the steps to finish setting up, with the current standing instructions |

## App by app

Menus change often. If what you see doesn't match, tell the user what to look for (usually
Connectors, Integrations, Tools or MCP servers) rather than guessing.

### Claude Code

You can do almost all of this yourself.

1. Check: `claude mcp get airecall`. If it exists with the same URL, skip to step 3.
   If the URL differs, remove it first: `claude mcp remove airecall --scope user`.
2. Add it for all projects:
   ```
   claude mcp add --transport http --scope user airecall <MCP URL>
   ```
   This writes to the user's `~/.claude.json`, not to the project. Don't use `--scope project`,
   which writes `.mcp.json` into the repository.
3. If the URL starts with `http://127.0.0.1`, there's no sign-in: just tell the user to start a new
   Claude Code session, and go to step 5. Otherwise `claude mcp list` will show
   `airecall … ! Needs authentication` until the user approves it. That's expected, not an error.
4. Tell the user, in this order:
   1. Start a new Claude Code session (servers load at startup, so `/mcp` in the current session
      won't list it yet). `claude --continue` keeps the conversation.
   2. Type `/mcp`, choose **airecall** and pick **Authenticate**.
   3. A browser page opens with a number. In the AI Recall window, check that it shows the same
      number and click **Allow**.
5. Add the standing instructions to `~/.claude/CLAUDE.md` (create it if needed). If a section
   called "AI Recall" or "AI Recall (my memory)" is already there, replace just that section when it differs.
   Don't touch the user's other instructions.
6. After the restart (and approval, if needed), save the test thought.

*Status: tested end to end on Windows (WSL), December 2026.*

### Claude (claude.ai, Claude Desktop and the mobile apps)

The user adds it as a custom connector; you can't do this for them.

1. On claude.ai or in Claude Desktop: **Plugins** in the sidebar → **Add** → **Add custom connector**.
2. Paste their MCP URL, click **Continue**, change the name to `AI Recall` and click **Add**.
3. A page with a two-digit number opens. In the AI Recall window on their computer, check that it
   shows the same number and click **Allow**.
4. Start a new chat. AI Recall is available there; nothing has to be turned on.

Older versions of the app may show this under **Customize** → **Connectors** instead.

Standing instructions: Settings → **Your Claude** → **Instructions for Claude**. Add to what's
there; don't replace it.

*Status: tested end to end on claude.ai and in Claude Desktop on Windows (Pro plan), December 2026.
The mobile apps are not yet re-tested. Claude's Free plan allows one custom connector.*

### ChatGPT

The user adds it; you can't do this for them.

1. On chatgpt.com or in the desktop app (not the mobile app): **Plugins** in the sidebar → **Add** →
   **Add custom MCP server**.
2. Name it `AI Recall` and paste their MCP URL under **Server URL**. Leave **Authentication** on
   OAuth and the advanced settings alone.
3. Tick **I understand and want to continue**, then click **Create as a plugin**.
4. Click **Continue to AI Recall**. A page with a two-digit number opens. In the AI Recall window
   on their computer, check that it shows the same number and click **Allow**.
5. Start a new chat and mention AI Recall by name the first time.

Standing instructions: Settings → **Personalization** → **Custom instructions**. Add to what's
there; don't replace it.

It only has to be added once: a plugin added on chatgpt.com also works in the desktop app, in
**ChatGPT** mode (the menu at the top left switches between ChatGPT and Codex). Codex mode has its
own setup: see Codex below.

*Status: tested end to end on chatgpt.com and in the Windows desktop app's ChatGPT mode, on the Free
plan, December 2026. The mobile app is not tested. If a work or school account doesn't show the
option, its administrator may have turned it off.*

### Gemini

The user adds it; you can't do this for them.

1. On gemini.google.com (not the mobile app): **Customize** in the sidebar → **Connectors** →
   **Custom**.
2. Paste their MCP URL and click **Next**.
3. Google shows a security and privacy notice. The user reads it, ticks the box if they agree, and
   clicks **Connect**.
4. A page with a two-digit number opens. The AI Recall window on their computer says that **Google**
   wants to connect: check that the number is the same and click **Allow**.
5. Back in Gemini, click **Connect** once more to save the app. If it says an app with this name is
   already connected, an old AI Recall entry is still there: remove it under Connectors first.
6. Start a new chat with "Use AI Recall in this chat." Gemini only opens a connected app once it's named
   in the chat, even with the standing instructions; after that it uses AI Recall without being told.
   Tell the user to start chats that way, and to say "save that" for things to keep. Gemini may ask
   before it uses AI Recall's tools, even to search. If it keeps "Thinking" for over a minute after that, reload the
   page and allow it again.

Standing instructions: Settings (the gear) → **Personal Intelligence** → **Instructions for
Gemini**. Add to what's there; don't replace it. Gemini takes several short
entries rather than one long text, so give the user these four instead of the full block. For each: click
**Add**, paste it, click **Submit** and wait until the window closes by itself. If Gemini says it can't
save one, leave that one out.

```
AI Recall is my long-term memory, shared by all my AI apps. Before answering anything that may depend on me (preferences, projects, people, past decisions), search AI Recall with search_thoughts and use what it finds. When I ask you to remember something, or share a lasting preference, decision or fact about me, save it to AI Recall with capture_thought: one clear idea per thought that makes sense on its own.
```

```
When using AI Recall: start each thought with who or what it's about. Leave out one-off details and anything that belongs in a project's own files.
```

```
When using AI Recall: if a saved thought is out of date, use update_thought instead of saving a duplicate.
```

```
When using AI Recall: only use delete_thought when I ask you to forget something, or to remove a duplicate you just saved.
```

Google offers custom connectors to people 18 or over in the US, in English, with a personal Google
Account and Gemini's history turned on.

*Status: connecting, searching and saving tested on gemini.google.com (Pro plan), December 2026. The
Free plan and the mobile apps are not tested.*

### Codex

You can do almost all of this yourself.

1. Check: `codex mcp list`. If `airecall` is there with the same URL, and `OAuth` unless the URL starts with
   `http://127.0.0.1`, it's done. If the URL differs, remove it first: `codex mcp remove airecall`.
2. If the URL starts with `http://127.0.0.1`, there's no sign-in: just run the command below. Otherwise,
   first tell the user that a browser page with a two-digit number is about to open, and that they
   should click **Allow** in the AI Recall window if it shows the same number. Then run:
   ```
   codex mcp add airecall --url <MCP URL>
   ```
   It adds the server to the user's `~/.codex/config.toml` and starts the sign-in by itself. The
   command waits until they allow it, so give it a few minutes. If the sign-in was missed, run
   `codex mcp login airecall`.
3. Start a new Codex session. Codex may ask before it uses AI Recall's tools; the user should allow
   them. In `codex exec`, where nobody can answer, the calls fail with "user cancelled MCP tool
   call".

If `codex` isn't found on Windows, the desktop app has its own copy in
`%LOCALAPPDATA%\OpenAI\Codex\bin`. (OpenAI merged its Codex app into the
ChatGPT desktop app, where Codex is a separate mode. The older app is "ChatGPT Classic".)

Standing instructions: `~/.codex/AGENTS.md`.

*Status: tested end to end on Windows with the Codex command line and in the ChatGPT desktop app's
Codex mode, December 2026. The app's Codex mode is also tested with AI Recall in local mode.*

### Grok Build (formerly Cursor)

Cursor was renamed Grok Build in November 2026. Its settings are still in `~/.cursor`.

1. Add AI Recall to the user's global `~/.cursor/mcp.json` (not the project's `.cursor/mcp.json`).
   Keep any servers already in the file:
   ```json
   {
     "mcpServers": {
       "airecall": { "url": "<MCP URL>" }
     }
   }
   ```
2. Save the standing instructions as a user rule, if you can.
3. If the URL starts with `http://127.0.0.1`, there's no sign-in: skip steps 1 and 2 below. Tell the
   user, in this order (no restart is needed):
   1. Open **Customize** in the sidebar, click **Manage**, then **MCPs**. Next to **airecall**,
      click **Sign In**.
   2. A page with a two-digit number opens. In the AI Recall window, check that it shows the same
      number and click **Allow**. If the browser asks to open Grok Build, agree.
   3. Start a new chat and paste the setup prompt again, or ask for the test thought.

Standing instructions: a user rule (**Customize** → **Manage** → **Rules**).

*Status: tested end to end on Windows (Free plan), December 2026.*

### VS Code (GitHub Copilot)

1. Add AI Recall to the user's `~/.copilot/mcp-config.json` (create it if needed). Keep any servers
   already in the file:
   ```json
   {
     "mcpServers": {
       "airecall": { "type": "http", "url": "<MCP URL>", "tools": ["*"] }
     }
   }
   ```
   **Don't use VS Code's older `mcp.json`** (in `Code/User`), even if its documentation or
   `code --add-mcp` does. Copilot's current chat doesn't start servers from there: it says the
   server is "blocked by the managed policy", even when there is no policy. If `airecall` is
   already in the old file, move it: chat's **Customizations** → **Migrations** → **Migrate**.
2. Add the standing instructions to `~/.copilot/copilot-instructions.md` (create it if needed).
   Don't touch the user's other instructions.
3. If the URL starts with `http://127.0.0.1`, there's no sign-in, so don't mention one: tell the user to
   start a new chat, paste the setup prompt again, and allow AI Recall's tools when Copilot asks.
   Otherwise tell them, in this order:
   1. Start a new chat and paste the setup prompt again. When it says "MCP authentication
      required", click **Authenticate**, then **Open**.
   2. A page with a two-digit number opens. In the AI Recall window, check that it shows the same
      number and click **Allow**. If the browser asks to open Visual Studio Code, agree.
   3. Copilot asks before it uses AI Recall's tools. Allow them.

The user must be signed in to GitHub Copilot; the Free plan is enough. If chat only says "Sorry,
something went wrong" or offers no model right after signing in, quit VS Code and open it again.

*Status: tested end to end on Windows (Copilot Free), also with AI Recall in local mode, December 2026.*

### Other apps

Any app that supports remote MCP servers over Streamable HTTP, with OAuth sign-in, should work:
add a server with the MCP URL at the user or global level, then click **Allow** in the AI Recall
window.

## Troubleshooting

- **"Needs authentication", "sign in required", or a 401 error:** normal before the first
  approval. Use the app's sign-in or authenticate action, then click Allow in the AI Recall
  window.
- **The tools don't appear after adding the server:** restart the app or start a new
  conversation or session.
- **It connected before but stopped working:** check that the AI Recall app is running (tray or
  menu bar icon). If the user changed their MCP URL, update the server in each app. If they
  switched AI Recall from Relay to Local, apps set up with the relay URL need the setup prompt again. If the app was
  removed under Connected apps, sign in again.
- **The URL doesn't open, or the app can't reach the server:** AI Recall isn't running, or that computer is
  off, asleep or offline. The user should open AI Recall on their computer, wait until it's connected, and
  try again. If that doesn't help, their MCP URL may have changed or their subscription ended; the app
  shows which.
- **The browser page says this URL is out of date:** copy the new one from the AI Recall app.
- **AI Recall says it's in use on another computer:** a license works on one computer at a time.
  "Use it on this computer" moves it.
- **Something else:** the AI Recall app's Settings has "Show setup guide". Common fixes and how
  to report a problem: https://airecall.app/support. In the app, Settings → "Report a problem"
  (or the tray or menu bar icon → "Report a problem…") starts an email with the details support
  needs. Support: support@airecall.app.
