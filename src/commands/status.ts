import * as git from "../git";
import { colorize, header, separator, error } from "../formatter";

export function run(): void {
  header("Git Status");

  const branch = git.currentBranch() || "(detached HEAD)";
  console.log(`  ${colorize("Branch:", "white", true)} ${colorize(branch, "magenta", true)}`);

  // Ahead/behind
  const ab = git.exec("rev-list --left-right --count HEAD...@{upstream}", { silent: true });
  if (ab.success) {
    const [ahead, behind] = ab.output.split(/\s+/).map(Number);
    if (ahead > 0) console.log(`  ${colorize(`↑ ${ahead} ahead`, "green")}`);
    if (behind > 0) console.log(`  ${colorize(`↓ ${behind} behind`, "yellow")}`);
    if (ahead === 0 && behind === 0) console.log(`  ${colorize("✓ Up to date with remote", "green")}`);
  } else {
    console.log(`  ${colorize("⊘ No upstream tracking branch", "gray")}`);
  }

  separator();

  // Changed files
  const staged = git.exec("diff --cached --name-only", { silent: true });
  const modified = git.exec("diff --name-only", { silent: true });
  const untracked = git.exec("ls-files --others --exclude-standard", { silent: true });

  const stagedFiles = staged.output ? staged.output.split("\n").filter(Boolean) : [];
  const modifiedFiles = modified.output ? modified.output.split("\n").filter(Boolean) : [];
  const untrackedFiles = untracked.output ? untracked.output.split("\n").filter(Boolean) : [];

  if (stagedFiles.length > 0) {
    console.log(`  ${colorize(`● ${stagedFiles.length} staged`, "green")}`);
    stagedFiles.forEach((f) => console.log(`    ${colorize(f, "green")}`));
  }
  if (modifiedFiles.length > 0) {
    console.log(`  ${colorize(`● ${modifiedFiles.length} modified`, "yellow")}`);
    modifiedFiles.forEach((f) => console.log(`    ${colorize(f, "yellow")}`));
  }
  if (untrackedFiles.length > 0) {
    console.log(`  ${colorize(`● ${untrackedFiles.length} untracked`, "red")}`);
    untrackedFiles.forEach((f) => console.log(`    ${colorize(f, "red")}`));
  }
  if (stagedFiles.length === 0 && modifiedFiles.length === 0 && untrackedFiles.length === 0) {
    console.log(`  ${colorize("✓ Working tree clean", "green")}`);
  }

  separator();

  // Last commit
  const lastCommit = git.exec('log -1 --format="%h %s (%cr)"', { silent: true });
  if (lastCommit.success && lastCommit.output) {
    console.log(`  ${colorize("Last commit:", "white", true)} ${lastCommit.output}`);
  } else {
    console.log(`  ${colorize("No commits yet", "gray")}`);
  }
  console.log();
}
