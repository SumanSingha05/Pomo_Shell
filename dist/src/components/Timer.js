import { ASCIIFontRenderable, BoxRenderable, TextRenderable, } from "@opentui/core";
import { COLORS } from "../constants/colors.js";
export function createTimerView(renderer, initialTime) {
    const container = new BoxRenderable(renderer, {
        id: "timer-container",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 1,
        width: "100%",
    });
    const clock = new ASCIIFontRenderable(renderer, {
        id: "timer-clock",
        text: initialTime,
        font: "block",
        color: COLORS.work,
    });
    const sessionLabel = new TextRenderable(renderer, {
        id: "session-label",
        content: "Work session  •  Paused",
        fg: COLORS.textPrimary,
    });
    container.add(clock);
    container.add(sessionLabel);
    return {
        container,
        update(formattedTime, session, isRunning, color) {
            clock.text = formattedTime;
            clock.color = color;
            const sessionName = session === "work" ? "Work session" : "Break session";
            const stateText = isRunning ? "Running" : "Paused";
            sessionLabel.content = `${sessionName}  •  ${stateText}`;
            sessionLabel.fg = color;
        },
    };
}
