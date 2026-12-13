#!/usr/bin/env bun

import { Command, InvalidArgumentError } from "commander";
import { startPomoShell } from "../src/lib/opentui_renderer.js";

function parsePositiveMinutes(value: string): number {
  if (!/^\d+(\.\d+)?$/.test(value.trim())) {
    throw new InvalidArgumentError("Duration must be a positive number of minutes.");
  }

  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    throw new InvalidArgumentError("Duration must be greater than zero.");
  }

  return parsed;
}

const program = new Command();

program
  .name("pomoshell")
  .description("Minimal, keyboard-driven terminal Pomodoro timer")
  .version("1.0.0")
  .option("-w, --work <minutes>", "Work session duration in minutes", parsePositiveMinutes, 25)
  .option("-b, --break <minutes>", "Break session duration in minutes", parsePositiveMinutes, 5)
  .action(async (options: { work: number; break: number }) => {
    try {
      await startPomoShell({
        workMinutes: options.work,
        breakMinutes: options.break,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.error(`Error: ${message}`);
      process.exit(1);
    }
  });

program.parse();
