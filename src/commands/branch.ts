import * as git from "../git";
import { success, error, warn, info } from "../formatter";

export function create(name: string): void {
  if (!name) {
    error("Branch name required: gq branch <name>");
    process.exit(1);
  }

  const result = git.exec(`checkout -b ${name}`);
  if (!result.success) {
    error(`Failed to create branch: ${result.error}`);
    process.exit(1);
  }
  success(`Created and switched to branch: ${name}`);
}

export function switchTo(name: string): void {
  if (!name) {
    error("Branch name required: gq switch <name>");
    process.exit(1);
  }

  // Try exact match first
  const exact = git.exec(`checkout ${name}`);
  if (exact.success) {
    success(`Switched to branch: ${name}`);
    return;
  }

  // Fuzzy: find branches containing the string
  info(`Exact branch "${name}" not found, searching...`);
  const listResult = git.exec("branch -a --format=%(refname:short)", { silent: true });
  if (!listResult.success) {
    error("Could not list branches");
    process.exit(1);
  }

  const branches = listResult.output.split("\n").filter(Boolean);
  const matches = branches.filter((b) => b.toLowerCase().includes(name.toLowerCase()));

  if (matches.length === 0) {
    error(`No branch matching "${name}" found`);
    process.exit(1);
  }

  if (matches.length === 1) {
    const target = matches[0].replace(/^origin\//, "");
    const sw = git.exec(`checkout ${target}`);
    if (sw.success) {
      success(`Switched to branch: ${target}`);
    } else {
      error(`Failed to switch: ${sw.error}`);
      process.exit(1);
    }
    return;
  }

  warn(`Multiple matches for "${name}":`);
  matches.forEach((m) => console.log(`    - ${m}`));
  info("Be more specific.");
}
