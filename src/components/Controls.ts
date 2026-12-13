import { BoxRenderable, TextRenderable, type CliRenderer } from "@opentui/core";
import { COLORS } from "../constants/colors.js";

export function createControls(renderer: CliRenderer): BoxRenderable {
  const container = new BoxRenderable(renderer, {
    id: "controls-container",
    width: "100%",
    height: 1,
    justifyContent: "center",
    alignItems: "center",
  });

  const text = new TextRenderable(renderer, {
    id: "controls-text",
    content: "space start/pause  •  s skip  •  q quit",
    fg: COLORS.textSecondary,
  });

  container.add(text);
  return container;
}
