import type { KeyEvent } from "@opentui/core";

export type KeyAction = "toggle" | "skip" | "quit" | null;

/**
 * Maps terminal key events to PomoShell actions while ignoring key repeats
 * and unrelated keys.
 */
export function mapKeyToAction(event: KeyEvent): KeyAction {
  if (event.repeated) {
    return null;
  }

  if (event.ctrl && event.name === "c") {
    return "quit";
  }

  const keyName = event.name?.toLowerCase();
  if (keyName === "space" || event.sequence === " ") {
    return "toggle";
  }
  if (keyName === "s") {
    return "skip";
  }
  if (keyName === "q") {
    return "quit";
  }

  return null;
}
