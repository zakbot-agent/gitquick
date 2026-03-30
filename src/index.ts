#!/usr/bin/env node

import { isRepo } from "./git";
import { header, error, colorize } from "./formatter";
import * as save from "./commands/save";
import * as undo from "./commands/undo";
import * as amend from "./commands/amend";
import * as clean from "./commands/clean";
import * as status from "./commands/status";
import * as log from "./commands/log";
import * as branch from "./commands/branch";
import * as stash from "./commands/stash";
import * as sync from "./commands/sync";
import * as init from "./commands/init";

const HELP = `
  ${colorize("gitquick (gq)", "white", true)} — Smart git shortcuts

  ${colorize("Usage:", "cyan", true)}
    gq <command> [options]

  ${colorize("Commands:", "cyan", true)}
    ${colorize("save", "green")} [message]      Add all + commit + push (auto-message if omitted)
    ${colorize("undo", "green")} [--hard]        Undo last commit (soft by default)
    ${colorize("amend", "green")} [message]      Amend last commit message or add staged changes
    ${colorize("clean", "green")}                Delete all merged branches (except main/master/develop)
    ${colorize("status", "green")}               Enhanced git status with branch & remote info
    ${colorize("log", "green")}                  Pretty git log (last 10 commits)
    ${colorize("branch", "green")} <name>        Create and checkout new branch
    ${colorize("switch", "green")} <name>        Switch branch (fuzzy match if exact not found)
    ${colorize("stash", "green")} [description]  Stash changes with optional message
    ${colorize("unstash", "green")}              Pop last stash
    ${colorize("sync", "green")}                 Pull rebase + push
    ${colorize("init", "green")}                 Init repo + .gitignore + initial commit
    ${colorize("help", "green")}                 Show this help

  ${colorize("Examples:", "cyan", true)}
    gq save "fix login bug"
    gq save
    gq undo
    gq undo --hard
    gq status
    gq branch feature/auth
    gq switch auth
`;

// Commands that don't require an existing repo
const NO_REPO_COMMANDS = new Set(["init", "help"]);

function main(): void {
  const args = process.argv.slice(2);
  const command = args[0] || "help";
  const commandArgs = args.slice(1);

  // Ensure we're in a git repo (except for init and help)
  if (!NO_REPO_COMMANDS.has(command) && !isRepo()) {
    error("Not a git repository. Run 'gq init' to create one.");
    process.exit(1);
  }

  switch (command) {
    case "save":
      save.run(commandArgs);
      break;
    case "undo":
      undo.run(commandArgs);
      break;
    case "amend":
      amend.run(commandArgs);
      break;
    case "clean":
      clean.run();
      break;
    case "status":
    case "s":
      status.run();
      break;
    case "log":
    case "l":
      log.run();
      break;
    case "branch":
    case "b":
      branch.create(commandArgs[0]);
      break;
    case "switch":
    case "sw":
      branch.switchTo(commandArgs[0]);
      break;
    case "stash":
      stash.stash(commandArgs);
      break;
    case "unstash":
      stash.unstash();
      break;
    case "sync":
      sync.run();
      break;
    case "init":
      init.run();
      break;
    case "help":
    case "--help":
    case "-h":
      console.log(HELP);
      break;
    default:
      error(`Unknown command: "${command}"`);
      console.log(`  Run ${colorize("gq help", "cyan")} to see available commands.\n`);
      process.exit(1);
  }
}

main();
