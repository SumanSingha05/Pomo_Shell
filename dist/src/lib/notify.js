import { spawn } from "node:child_process";
function escapeSingleQuotes(value) {
    return value.replace(/'/g, "''");
}
function escapeAppleScript(value) {
    return value.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
}
/**
 * Sends a non-blocking native desktop notification when a session completes.
 * Failures or missing utilities are silently ignored so the timer never crashes.
 */
export function sendSessionNotification(completedSession) {
    const title = "PomoShell";
    const label = completedSession === "work" ? "Work" : "Break";
    const message = `Your ${label} session has been completed.`;
    try {
        switch (process.platform) {
            case "win32": {
                const psTitle = escapeSingleQuotes(title);
                const psMessage = escapeSingleQuotes(message);
                const script = [
                    "[Windows.UI.Notifications.ToastNotificationManager, Windows.UI.Notifications, ContentType = WindowsRuntime] > $null;",
                    "$template = [Windows.UI.Notifications.ToastNotificationManager]::GetTemplateContent([Windows.UI.Notifications.ToastTemplateType]::ToastText02);",
                    "$textNodes = $template.GetElementsByTagName('text');",
                    `$textNodes.Item(0).AppendChild($template.CreateTextNode('${psTitle}')) > $null;`,
                    `$textNodes.Item(1).AppendChild($template.CreateTextNode('${psMessage}')) > $null;`,
                    "$toast = [Windows.UI.Notifications.ToastNotification]::new($template);",
                    "[Windows.UI.Notifications.ToastNotificationManager]::CreateToastNotifier('PomoShell').Show($toast);",
                ].join(" ");
                const child = spawn("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", script], {
                    detached: true,
                    stdio: "ignore",
                    windowsHide: true,
                });
                child.on("error", () => { });
                child.unref();
                break;
            }
            case "darwin": {
                const script = `display notification "${escapeAppleScript(message)}" with title "${escapeAppleScript(title)}"`;
                const child = spawn("osascript", ["-e", script], {
                    detached: true,
                    stdio: "ignore",
                });
                child.on("error", () => { });
                child.unref();
                break;
            }
            case "linux": {
                const child = spawn("notify-send", [title, message], {
                    detached: true,
                    stdio: "ignore",
                });
                child.on("error", () => { });
                child.unref();
                break;
            }
            default:
                break;
        }
    }
    catch {
        // Notification failures must never interrupt the timer engine.
    }
}
