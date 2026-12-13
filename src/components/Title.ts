import { BoxRenderable, TextRenderable, type CliRenderer } from "@opentui/core";
import { COLORS } from "../constants/colors.js";

export function createTitle(renderer: CliRenderer): BoxRenderable {
  const container = new BoxRenderable(renderer, {
    id: "title-container",
    width: "100%",
    height: 1,
    justifyContent: "center",
    alignItems: "center",
  });

  const titleText = new TextRenderable(renderer, {
    id: "title-text",
    content: "PomoShell",
    fg: COLORS.textSecondary,
  });

  container.add(titleText);
  return container;
}
