import * as git from "../git";
import { success, error, warn, info } from "../formatter";

export function run(): void {
  const branch = git.currentBranch();
  if (!branch) {
    error("Cannot determine current branch");
    process.exit(1);
  }

  // Pull with rebase
  info("Pulling with rebase...");
  const pull = git.exec(`pull --rebase origin ${branch}`);
  if (!pull.success) {
    if (pull.error.includes("no tracking information") || pull.error.includes("Couldn't find remote ref")) {
      warn(`No remote branch origin/${branch}. Pushing...`);
    } else {
      error(`Pull failed: ${pull.error}`);
      process.exit(1);
    }
  } else {
    success("Pulled latest changes");
  }

  // Push
  info("Pushing...");
  const push = git.exec(`push origin ${branch}`);
  if (!push.success) {
    const pushUp = git.exec(`push --set-upstream origin ${branch}`);
    if (!pushUp.success) {
      warn(`Push failed: ${pushUp.error}`);
      return;
    }
  }
  success(`Synced with origin/${branch}`);
}
