#!/usr/bin/env node
import { inspectProject, formatReport, formatMarkdown, hasFailures } from '../src/index.js';
import { readFile } from 'node:fs/promises';

const usage = `Usage: devstarter-check [directory] [--json | --markdown] [--strict]

Inspect a Node.js project before sharing it with contributors.

Options:
  --json     Emit a machine-readable JSON report
  --markdown Emit a Markdown table for a GitHub step summary
  --strict   Exit 1 for warnings as well as errors
  --help     Show this help
  --version  Print the package version

Exit codes: 0 = success, 1 = findings, 2 = invalid arguments or unreadable directory.`;

async function main(args) {
  let directory;
  let json = false;
  let markdown = false;
  let strict = false;
  let positional = false;
  for (const arg of args) {
    if (!positional && arg === '--') positional = true;
    else if (!positional && (arg === '--help' || arg === '-h')) {
      console.log(usage);
      return 0;
    } else if (!positional && (arg === '--version' || arg === '-v')) {
      const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
      console.log(pkg.version);
      return 0;
    } else if (!positional && arg === '--json') json = true;
    else if (!positional && arg === '--markdown') markdown = true;
    else if (!positional && arg === '--strict') strict = true;
    else if ((!positional && arg.startsWith('-')) || directory !== undefined) {
      console.error('Unexpected argument: ' + JSON.stringify(arg) + '\nUse --help for usage.');
      return 2;
    } else directory = arg;
  }
  if (json && markdown) {
    console.error('Choose either --json or --markdown, not both.');
    return 2;
  }
  try {
    const report = await inspectProject(directory ?? '.');
    const format = markdown ? formatMarkdown : formatReport;
    console.log(json ? JSON.stringify(report, null, 2) : format(report));
    return hasFailures(report, { strict }) ? 1 : 0;
  } catch {
    // Avoid echoing an OS-specific path or untrusted terminal control characters.
    console.error('Could not inspect the project directory. Make sure it exists and is readable.');
    return 2;
  }
}

process.exitCode = await main(process.argv.slice(2));
