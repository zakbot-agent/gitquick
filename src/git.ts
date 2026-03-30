import { execSync } from "child_process";
import { step } from "./formatter";

export interface GitResult {
  success: boolean;
  output: string;
  error: string;
}

/**
 * Execute a git command, log it, return result.
 * Single responsibility: wraps child_process for git.
 */
export function exec(command: string, options: { silent?: boolean; cwd?: string } = {}): GitResult {
  const fullCmd = `git ${command}`;
  if (!options.silent) {
    step(fullCmd);
  }

  try {
    const output = execSync(fullCmd, {
      encoding: "utf-8",
      cwd: options.cwd,
      stdio: ["pipe", "pipe", "pipe"],
    }).trim();

    return { success: true, output, error: "" };
  } catch (err: unknown) {
    const e = err as { stdout?: Buffer | string; stderr?: Buffer | string; message?: string };
    const stdout = typeof e.stdout === "string" ? e.stdout.trim() : (e.stdout?.toString().trim() ?? "");
    const stderr = typeof e.stderr === "string" ? e.stderr.trim() : (e.stderr?.toString().trim() ?? "");
    return { success: false, output: stdout, error: stderr || e.message || "Unknown git error" };
  }
}

/** Check if current directory is inside a git repo. */
export function isRepo(): boolean {
  return exec("rev-parse --is-inside-work-tree", { silent: true }).success;
}

/** Get current branch name. */
export function currentBranch(): string {
  const result = exec("branch --show-current", { silent: true });
  return result.success ? result.output : "";
}

/** Get the primary branch name (main or master). */
export function primaryBranch(): string {
  for (const name of ["main", "master"]) {
    const check = exec(`show-ref --verify --quiet refs/heads/${name}`, { silent: true });
    if (check.success) return name;
  }
  return "main";
}
