import { BoxRenderable } from "@opentui/core";
import { COLORS } from "../constants/colors.js";
export function createProgressBar(renderer) {
    const container = new BoxRenderable(renderer, {
        id: "progress-container",
        width: "80%",
        height: 1,
        backgroundColor: COLORS.progressTrack,
        flexDirection: "row",
    });
    const fill = new BoxRenderable(renderer, {
        id: "progress-fill",
        width: "0%",
        height: 1,
        backgroundColor: COLORS.work,
    });
    container.add(fill);
    return {
        container,
        update(progress, color) {
            const clamped = Math.max(0, Math.min(1, progress));
            const percent = Math.round(clamped * 100);
            fill.width = `${percent}%`;
            fill.backgroundColor = color;
        },
    };
}
