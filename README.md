# gitquick

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg) ![License](https://img.shields.io/badge/license-MIT-green.svg) ![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6.svg)

> Smart git shortcuts. Common git workflows in one command.

## Features

- CLI tool
- TypeScript support

## Tech Stack

**Runtime:**
- TypeScript v5.9.3

## Prerequisites

- Node.js >= 18.0.0
- npm or yarn

## Installation

```bash
cd gitquick
npm install
```

Or install globally:

```bash
npm install -g gitquick
```

## Usage

### CLI

```bash
gq
```

### Available Scripts

| Script | Command |
|--------|---------|
| `npm run build` | `tsc` |
| `npm run dev` | `tsc --watch` |

## Project Structure

```
├── src
│   ├── commands
│   │   ├── amend.ts
│   │   ├── branch.ts
│   │   ├── clean.ts
│   │   ├── init.ts
│   │   ├── log.ts
│   │   ├── save.ts
│   │   ├── stash.ts
│   │   ├── status.ts
│   │   ├── sync.ts
│   │   └── undo.ts
│   ├── formatter.ts
│   ├── git.ts
│   └── index.ts
├── package.json
├── README.md
└── tsconfig.json
```

## License

This project is licensed under the **MIT** license.

## Author

**Zakaria Kone**
