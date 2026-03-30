import * as git from "../git";
import { success, error, warn, info } from "../formatter";

const PROTECTED = ["main", "master", "develop"];

export function run(): void {
  const branch = git.currentBranch();
  const primary = git.primaryBranch();

  // Switch to primary branch if not already there
  if (branch !== primary && PROTECTED.includes(primary)) {
    info(`Switching to ${primary} first...`);
    git.exec(`checkout ${primary}`);
  }

  const result = git.exec("branch --merged");
  if (!result.success) {
    error(`Failed to list merged branches: ${result.error}`);
    process.exit(1);
  }

  const branches = result.output
    .split("\n")
    .map((b) => b.replace("*", "").trim())
    .filter((b) => b && !PROTECTED.includes(b));

  if (branches.length === 0) {
    warn("No merged branches to clean up");
    return;
  }

  let deleted = 0;
  for (const b of branches) {
    const del = git.exec(`branch -d ${b}`);
    if (del.success) {
      success(`Deleted branch: ${b}`);
      deleted++;
    } else {
      warn(`Could not delete ${b}: ${del.error}`);
    }
  }

  info(`Cleaned ${deleted}/${branches.length} merged branches`);
}
