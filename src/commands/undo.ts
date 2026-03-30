import * as git from "../git";
import { success, error, warn } from "../formatter";

export function run(args: string[]): void {
  const hard = args.includes("--hard");

  if (hard) {
    warn("This will DISCARD all changes from the last commit!");
    // In a non-interactive context, proceed. In TTY, we'd prompt.
    const result = git.exec("reset --hard HEAD~1");
    if (!result.success) {
      error(`Hard reset failed: ${result.error}`);
      process.exit(1);
    }
    success("Last commit undone — changes DISCARDED");
  } else {
    const result = git.exec("reset --soft HEAD~1");
    if (!result.success) {
      error(`Soft reset failed: ${result.error}`);
      process.exit(1);
    }
    success("Last commit undone — changes kept staged");
  }
}
