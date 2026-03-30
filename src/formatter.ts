// ANSI color codes — zero dependencies
const RESET = "\x1b[0m";
const BOLD = "\x1b[1m";
const DIM = "\x1b[2m";

const FG = {
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  magenta: "\x1b[35m",
  cyan: "\x1b[36m",
  white: "\x1b[37m",
  gray: "\x1b[90m",
} as const;

type Color = keyof typeof FG;

export function colorize(text: string, color: Color, bold = false): string {
  const prefix = bold ? BOLD + FG[color] : FG[color];
  return `${prefix}${text}${RESET}`;
}

export function success(msg: string): void {
  console.log(colorize(`  ✓ ${msg}`, "green"));
}

export function error(msg: string): void {
  console.error(colorize(`  ✗ ${msg}`, "red"));
}

export function warn(msg: string): void {
  console.log(colorize(`  ⚠ ${msg}`, "yellow"));
}

export function info(msg: string): void {
  console.log(colorize(`  → ${msg}`, "cyan"));
}

export function dim(msg: string): void {
  console.log(`${DIM}    ${msg}${RESET}`);
}

export function step(cmd: string): void {
  console.log(`${DIM}    $ ${cmd}${RESET}`);
}

export function header(title: string): void {
  console.log();
  console.log(colorize(`  ${title}`, "white", true));
  console.log();
}

export function separator(): void {
  console.log(colorize("  " + "─".repeat(40), "gray"));
}
