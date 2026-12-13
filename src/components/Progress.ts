import { BoxRenderable, type CliRenderer } from "@opentui/core";
import { COLORS } from "../constants/colors.js";

export interface ProgressBarView {
  container: BoxRenderable;
  update: (progress: number, color: string) => void;
}

export function createProgressBar(renderer: CliRenderer): ProgressBarView {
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
    update(progress: number, color: string) {
      const clamped = Math.max(0, Math.min(1, progress));
      const percent = Math.round(clamped * 100);
      fill.width = `${percent}%`;
      fill.backgroundColor = color;
    },
  };
}
