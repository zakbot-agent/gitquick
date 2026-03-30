import * as git from "../git";
import { header, error } from "../formatter";

export function run(): void {
  header("Recent Commits");

  const result = git.exec(
    'log --oneline --decorate --graph --color=always -10 --format="%C(yellow)%h%C(reset) %C(white)%s%C(reset) %C(cyan)(%cr)%C(reset) %C(magenta)<%an>%C(reset)"',
    { silent: true }
  );

  if (!result.success) {
    if (result.error.includes("does not have any commits")) {
      console.log("  No commits yet.\n");
      return;
    }
    error(`Failed to get log: ${result.error}`);
    process.exit(1);
  }

  const lines = result.output.split("\n");
  lines.forEach((line) => console.log(`  ${line}`));
  console.log();
}
