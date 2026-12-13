# PomoShell

A minimal, keyboard-driven, full-screen terminal Pomodoro timer built with TypeScript and OpenTUI.

## Features

- Full-screen terminal UI with large ASCII block typography
- Timestamp-accurate Pomodoro timer engine (`Work -> Break -> Work`)
- Continuous horizontal progress bar with color-coded session states:
  - **White** for Work sessions
  - **Green** for Break sessions
  - **Red** during the final 30 seconds
- Native desktop notifications on session completion (Windows, macOS, Linux)
- Keyboard-first controls with no mouse required

## Requirements

- **Bun** `1.3.14+` (recommended runtime for running `bin/cli.ts` directly)
- **Node.js** `22+` (for building with `tsc` / `npm link`)
- An interactive TTY terminal (Windows Terminal, PowerShell, macOS Terminal, or Linux terminal)

## Installation

```bash
git clone <repository-url>
cd Pomo_Shell
npm install
npm run build
npm link
```

## Usage

Run the linked CLI:

```bash
pomoshell
```

Or run directly with Bun:

```bash
bun bin/cli.ts
```

### Examples

50-minute work session and 10-minute break:

```bash
pomoshell --work 50 --break 10
```

Short 1-minute test session:

```bash
pomoshell -w 1 -b 1
```

## CLI Options

| Option                  | Description                       | Default |
| ----------------------- | --------------------------------- | ------- |
| `-w, --work <minutes>`  | Work session duration in minutes  | `25`    |
| `-b, --break <minutes>` | Break session duration in minutes | `5`     |
| `-V, --version`         | Display application version       |         |
| `-h, --help`            | Display help                      |         |

## Keyboard Shortcuts

| Key            | Action                   |
| -------------- | ------------------------ |
| `Space`        | Start / Pause timer      |
| `S`            | Skip to the next session |
| `Q` / `Ctrl+C` | Quit application         |

## Session Lifecycle

1. PomoShell launches in a **paused** Work session.
2. Press `Space` to start the countdown.
3. When the timer reaches `00:00`, a native desktop notification is sent, the session switches (`Work` <-> `Break`), and the next session waits **paused** until you press `Space`.

## Desktop Notifications

- **Windows**: PowerShell Windows Toast notification
- **macOS**: `osascript` notification
- **Linux**: `notify-send`

Notification failures or missing utilities are handled gracefully without interrupting the timer.

## Development

```bash
npm run typecheck
npm run format
npm run build
```

## Project Structure

```text
Pomo_Shell/
├── bin/
│   └── cli.ts
├── src/
│   ├── components/
│   │   ├── Controls.ts
│   │   ├── Progress.ts
│   │   ├── Timer.ts
│   │   └── Title.ts
│   ├── constants/
│   │   └── colors.ts
│   ├── keymap/
│   │   └── index.ts
│   └── lib/
│       ├── notify.ts
│       ├── opentui_renderer.ts
│       └── timer.ts
├── package.json
├── tsconfig.json
├── .prettierrc
├── LICENSE
└── README.md
```

## Contributing

Contributions are welcome. Please run `npm run typecheck` and `npm run format` before submitting changes.

## License

Licensed under the [Apache-2.0](LICENSE) License.
