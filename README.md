# ⚡ openclaw-tui

A fire multi-panel terminal UI for OpenClaw, built with [Ink](https://github.com/vadimdemedes/ink) + TypeScript.

## Features

- **4-panel 2×2 grid** — two chat panels, session manager, model picker
- **Keyboard-first navigation** — tab between panels, arrows within
- **Session manager** — switch between OpenClaw sessions on the fly
- **Model picker** — swap models mid-session (sonnet, opus, gpt-4o, kimi)
- **Help overlay** — `?` to toggle
- **Hot terminal aesthetic** — colored borders, glyphs, zero gray box energy

## Install

```bash
npm install
npm run dev
```

## Keybindings

| Key       | Action              |
|-----------|---------------------|
| `Tab`     | Cycle panel focus   |
| `↑ / ↓`  | Navigate within panel |
| `Enter`   | Confirm selection   |
| `N`       | New session         |
| `?`       | Toggle help overlay |
| `Q`       | Quit                |

## Stack

- [Ink v5](https://github.com/vadimdemedes/ink) — React for CLIs
- TypeScript + tsx for dev
- Zero runtime deps beyond ink + react
