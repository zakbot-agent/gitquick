import * as git from "../git";
import { success, error, info, warn } from "../formatter";

function autoMessage(): string {
  const result = git.exec("diff --name-only HEAD", { silent: true });
  // If HEAD doesn't exist yet (first commit), get all staged files
  const fallback = !result.success
    ? git.exec("diff --name-only --cached", { silent: true })
    : result;

  const files = (fallback.output || "")
    .split("\n")
    .map((f) => f.trim())
    .filter(Boolean);

  if (files.length === 0) {
    // Check for untracked files
    const untracked = git.exec("ls-files --others --exclude-standard", { silent: true });
    const untrackedFiles = (untracked.output || "")
      .split("\n")
      .map((f) => f.trim())
      .filter(Boolean);

    if (untrackedFiles.length === 0) return "Update files";
    const names = untrackedFiles.slice(0, 5).map((f) => f.split("/").pop()).join(", ");
    return `Add ${untrackedFiles.length} file${untrackedFiles.length > 1 ? "s" : ""}: ${names}`;
  }

  const names = files.slice(0, 5).map((f) => f.split("/").pop()).join(", ");
  const suffix = files.length > 5 ? ` (+${files.length - 5} more)` : "";
  return `Update ${files.length} file${files.length > 1 ? "s" : ""}: ${names}${suffix}`;
}

export function run(args: string[]): void {
  const message = args.join(" ").trim() || null;

  // Step 1: Add all
  const addResult = git.exec("add -A");
  if (!addResult.success) {
    error(`Failed to stage files: ${addResult.error}`);
    process.exit(1);
  }
  success("Staged all changes");

  // Generate message after staging so diff --cached works
  const commitMsg = message || autoMessage();
  info(`Commit message: "${commitMsg}"`);

  // Step 2: Commit
  const commitResult = git.exec(`commit -m "${commitMsg.replace(/"/g, '\\"')}"`);
  if (!commitResult.success) {
    if (commitResult.output.includes("nothing to commit") || commitResult.error.includes("nothing to commit")) {
      warn("Nothing to commit — working tree clean");
      return;
    }
    error(`Commit failed: ${commitResult.error}`);
    process.exit(1);
  }
  success("Committed");

  // Step 3: Push
  const branch = git.currentBranch();
  const pushResult = git.exec(`push origin ${branch}`);
  if (!pushResult.success) {
    // Try push with set-upstream
    const pushUp = git.exec(`push --set-upstream origin ${branch}`);
    if (!pushUp.success) {
      warn(`Push failed (no remote?): ${pushUp.error}`);
      info("Commit saved locally. Push manually when remote is set up.");
      return;
    }
  }
  success(`Pushed to origin/${branch}`);
}
