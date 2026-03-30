import * as git from "../git";
import { success, error } from "../formatter";

export function stash(args: string[]): void {
  const message = args.join(" ").trim();
  const cmd = message ? `stash push -m "${message.replace(/"/g, '\\"')}"` : "stash push";

  const result = git.exec(cmd);
  if (!result.success) {
    error(`Stash failed: ${result.error}`);
    process.exit(1);
  }

  if (result.output.includes("No local changes")) {
    success("Nothing to stash — working tree clean");
  } else {
    success(message ? `Stashed: "${message}"` : "Changes stashed");
  }
}

export function unstash(): void {
  const result = git.exec("stash pop");
  if (!result.success) {
    if (result.error.includes("No stash entries")) {
      error("No stash entries found");
    } else {
      error(`Unstash failed: ${result.error}`);
    }
    process.exit(1);
  }
  success("Stash popped — changes restored");
}
