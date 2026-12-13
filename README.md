<div align="center">

# ⏱️ PomoShell

**A minimal, keyboard-driven, full-screen terminal Pomodoro timer.**

Built with TypeScript, [OpenTUI](https://github.com/sst/opentui), and Commander.js.

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6.svg)](tsconfig.json)
[![Runtime: Bun](https://img.shields.io/badge/Bun-1.3.14%2B-black.svg)](https://bun.sh)
[![Node.js](https://img.shields.io/badge/Node.js-22%2B-339933.svg)](https://nodejs.org)

</div>

---

## ✨ Overview

PomoShell brings the Pomodoro Technique directly into your terminal with a distraction-free, full-screen interface. It features large ASCII block typography, a continuous progress bar, color-coded session states, and native desktop notifications—all controlled entirely from your keyboard.

```text
                                   PomoShell

                            ██████╗ ███████╗██╗ ██████╗  ██████╗
                            ╚════██╗██╔════╝╚═╝██╔═████╗██╔═████╗
                             █████╔╝███████╗   ██║██╔██║██║██╔██║
                            ██╔═══╝ ╚════██║██╗████╔╝██║████╔╝██║
                            ███████╗███████║╚═╝╚██████╔╝╚██████╔╝
                            ╚══════╝╚══════╝    ╚═════╝  ╚═════╝

                                  Work session  •  Paused

                ████████████████████████████████████████░░░░░░░░░░░░░░░░

                         space start/pause  •  s skip  •  q quit
```

---

## 🚀 Features

- **Full-Screen Terminal UI** — Clean, centered layout that adapts to terminal resizing.
- **Large ASCII Block Clock** — High-contrast digital countdown using OpenTUI's `block` font.
- **Timestamp-Accurate Engine** — Wall-clock delta calculation prevents drift under CPU load or when backgrounded.
- **Color-Coded States**:
  - ⚪ **White** — Work session
  - 🟢 **Green** — Break session
  - 🔴 **Red** — Final 30 seconds warning
- **Continuous Progress Bar** — Full-width horizontal bar tracking elapsed session time.
- **Native Desktop Notifications** — Non-blocking alerts on Windows, macOS, and Linux.
- **Keyboard-First Controls** — Zero mouse interaction required.

---

## 📋 Requirements

- **Bun** `1.3.14+` (recommended for running `bin/cli.ts` directly)
- **Node.js** `22+` (for compiling with `tsc` and global `npm link`)
- An interactive TTY terminal (Windows Terminal, PowerShell, macOS Terminal, or Linux terminal)

---

## 📦 Installation

```bash
git clone <repository-url>
cd Pomo_Shell
npm install
npm run build
npm link
```

---

## 🎯 Usage

Launch with default settings (25-minute work, 5-minute break):

```bash
pomoshell
```

Or run directly with Bun:

```bash
bun bin/cli.ts
```

### Examples

```bash
# 50-minute work session, 10-minute break
pomoshell --work 50 --break 10

# Short 1-minute test session
pomoshell -w 1 -b 1
```

---

## ⚙️ CLI Options

| Option | Description | Default |
|---|---|---|
| `-w, --work <minutes>` | Work session duration in minutes | `25` |
| `-b, --break <minutes>` | Break session duration in minutes | `5` |
| `-V, --version` | Display application version | — |
| `-h, --help` | Display help | — |

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|---|---|
| `Space` | Start / Pause timer |
| `S` | Skip to the next session |
| `Q` / `Ctrl+C` | Quit application |

---

## 🔄 Session Lifecycle

1. PomoShell launches in a **paused** Work session (`25:00` by default).
2. Press `Space` to start the countdown.
3. When the timer reaches `00:00`, a native desktop notification is sent, the session switches (`Work` ↔ `Break`), and the next session waits **paused** until you press `Space`.

---

## 🔔 Desktop Notifications

PomoShell uses native OS notification mechanisms without blocking the timer:

- **Windows** — PowerShell Windows Toast notifications
- **macOS** — `osascript` notifications
- **Linux** — `notify-send`

Missing notification utilities or errors are handled gracefully so the timer never crashes.

---

## 🛠️ Development

```bash
# Type-check with TypeScript
npm run typecheck

# Format code with Prettier
npm run format

# Build to dist/
npm run build
```

---

## 📁 Project Structure

```text
Pomo_Shell/
├── bin/
│   └── cli.ts                    # CLI entry point & argument validation
├── src/
│   ├── components/
│   │   ├── Controls.ts           # Bottom keyboard shortcut bar
│   │   ├── Progress.ts           # Full-width horizontal progress bar
│   │   ├── Timer.ts              # ASCII block clock & session label
│   │   └── Title.ts              # Minimal top header
│   ├── constants/
│   │   └── colors.ts             # Theme & state color palette
│   ├── keymap/
│   │   └── index.ts              # Keyboard event mapping
│   └── lib/
│       ├── notify.ts             # Cross-platform desktop notifications
│       ├── opentui_renderer.ts   # OpenTUI layout, render loop & cleanup
│       └── timer.ts              # Timestamp-based Pomodoro state machine
├── package.json
├── tsconfig.json
├── .prettierrc
├── LICENSE
└── README.md
```

---

## 🤝 Contributing

Contributions are welcome! Please run `npm run typecheck` and `npm run format` before submitting a pull request.

---

## 📄 License

Licensed under the [Apache-2.0](LICENSE) License.
