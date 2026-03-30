import { writeFileSync, existsSync } from "fs";
import * as git from "../git";
import { success, error, info } from "../formatter";

const GITIGNORE = `# Dependencies
node_modules/
.pnp.*
.yarn/

# Build
dist/
build/
out/
*.tsbuildinfo

# Environment
.env
.env.*
!.env.example

# IDE
.vscode/
.idea/
*.swp
*.swo
*~

# OS
.DS_Store
Thumbs.db

# Logs
*.log
npm-debug.log*

# Coverage
coverage/
.nyc_output/

# Temp
tmp/
temp/
`;

export function run(): void {
  if (existsSync(".git")) {
    error("Git repo already exists here");
    process.exit(1);
  }

  // Init
  const initResult = git.exec("init");
  if (!initResult.success) {
    error(`git init failed: ${initResult.error}`);
    process.exit(1);
  }
  success("Initialized git repository");

  // Create .gitignore
  if (!existsSync(".gitignore")) {
    writeFileSync(".gitignore", GITIGNORE);
    success("Created .gitignore");
  } else {
    info(".gitignore already exists, skipping");
  }

  // Initial commit
  git.exec("add -A");
  const commit = git.exec('commit -m "Initial commit"');
  if (commit.success) {
    success("Created initial commit");
  } else {
    error(`Initial commit failed: ${commit.error}`);
  }
}
