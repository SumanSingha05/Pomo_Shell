import { BoxRenderable, createCliRenderer } from "@opentui/core";
import { createControls } from "../components/Controls.js";
import { createProgressBar } from "../components/Progress.js";
import { createTimerView } from "../components/Timer.js";
import { createTitle } from "../components/Title.js";
import { COLORS } from "../constants/colors.js";
import { mapKeyToAction } from "../keymap/index.js";
import { sendSessionNotification } from "./notify.js";
import { formatRemainingTime, PomodoroTimer } from "./timer.js";
function resolveAccentColor(session, isLastThirtySeconds) {
    if (isLastThirtySeconds) {
        return COLORS.warning;
    }
    return session === "work" ? COLORS.work : COLORS.break;
}
export async function startPomoShell(config) {
    if (!process.stdout.isTTY) {
        throw new Error("PomoShell requires an interactive TTY terminal.");
    }
    const renderer = await createCliRenderer({
        exitOnCtrlC: false,
        backgroundColor: COLORS.background,
    });
    const timer = new PomodoroTimer(config, (completedSession) => {
        sendSessionNotification(completedSession);
    });
    const rootLayout = new BoxRenderable(renderer, {
        id: "root-layout",
        width: "100%",
        height: "100%",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
        paddingY: 1,
        paddingX: 2,
        backgroundColor: COLORS.background,
    });
    const centerGroup = new BoxRenderable(renderer, {
        id: "center-group",
        width: "100%",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 2,
    });
    const initialSnapshot = timer.getSnapshot();
    const title = createTitle(renderer);
    const timerView = createTimerView(renderer, formatRemainingTime(initialSnapshot.remainingMs));
    const progressBar = createProgressBar(renderer);
    const controls = createControls(renderer);
    centerGroup.add(timerView.container);
    centerGroup.add(progressBar.container);
    rootLayout.add(title);
    rootLayout.add(centerGroup);
    rootLayout.add(controls);
    renderer.root.add(rootLayout);
    const renderSnapshot = () => {
        const snapshot = timer.tick();
        const color = resolveAccentColor(snapshot.session, snapshot.isLastThirtySeconds);
        timerView.update(formatRemainingTime(snapshot.remainingMs), snapshot.session, snapshot.isRunning, color);
        progressBar.update(snapshot.progress, color);
    };
    let isShuttingDown = false;
    let tickInterval = null;
    const cleanupAndExit = (exitCode = 0) => {
        if (isShuttingDown)
            return;
        isShuttingDown = true;
        if (tickInterval !== null) {
            clearInterval(tickInterval);
            tickInterval = null;
        }
        try {
            renderer.destroy();
        }
        catch {
            // Ignore cleanup errors during shutdown.
        }
        process.exit(exitCode);
    };
    renderer.keyInput.on("keypress", (event) => {
        const action = mapKeyToAction(event);
        if (action === "toggle") {
            timer.toggle();
            renderSnapshot();
        }
        else if (action === "skip") {
            timer.skip();
            renderSnapshot();
        }
        else if (action === "quit") {
            cleanupAndExit(0);
        }
    });
    process.on("SIGINT", () => cleanupAndExit(0));
    process.on("SIGTERM", () => cleanupAndExit(0));
    renderSnapshot();
    tickInterval = setInterval(renderSnapshot, 100);
}
