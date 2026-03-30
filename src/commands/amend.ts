import * as git from "../git";
import { success, error } from "../formatter";

export function run(args: string[]): void {
  const message = args.join(" ").trim();

  if (message) {
    const result = git.exec(`commit --amend -m "${message.replace(/"/g, '\\"')}"`);
    if (!result.success) {
      error(`Amend failed: ${result.error}`);
      process.exit(1);
    }
    success(`Amended commit message to: "${message}"`);
  } else {
    const result = git.exec("commit --amend --no-edit");
    if (!result.success) {
      error(`Amend failed: ${result.error}`);
      process.exit(1);
    }
    success("Amended last commit with current staged changes");
  }
}
