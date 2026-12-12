#!/usr/bin/env node

import { Command } from "commander";

import { initRenderer, Body } from "../src/lib/opentui_renderer.js";

const program = new Command();
program.name('pomoshell').description('A CLI pomodoro tool').version('1.0.0');

// New Session Start command

program
    .description('Start a new working session')
    .option(
        '-w | --work <work_duration>',
        'Duration of current working session',
        '25',
    )
    .option(
        '-b | --break <break_duration>', 'Duration of a break session', '5')
    .action(async function () {
        const options = this.opts();

        console.log(options);
    }
    )

program.parse();