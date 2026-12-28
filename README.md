# DevStarter Check

A small, offline readiness checker for Node.js projects. It explains common project setup problems in plain language and suggests what to do next.

New contributors often have to guess which Node.js version to use, how to run tests, or which package manager is expected. DevStarter Check puts those conventions into a single, actionable checklist. It is designed for students, teachers, maintainers of small libraries, and teams that want an easy onboarding check.

## Quick start

Requires Node.js 20 or newer. From a clone or an extracted source archive:

```sh
npm ci
npm test
npm run check
```

Check another project:

```sh
node bin/devstarter-check.js /path/to/project
node bin/devstarter-check.js /path/to/project --json --strict
```

You can also install a local development build:

```sh
npm pack
npm install -g ./devstarter-check-0.1.0.tgz
devstarter-check /path/to/project
```

The package is prepared for registry publication but has not yet been published. The npm package name is provisional until availability is confirmed.

## Example

A newly initialized project might produce a report like this:

```text
DevStarter project check

[PASS] package.json contains a valid JSON object.
[PASS] Project has a package name.
[WARN] A meaningful test script is missing.
  → Add tests and a test script so contributors can verify changes.
...
```

## What it checks

- Valid JSON object in package.json
- Package name, test script, and Node.js runtime declaration
- Package license declaration and license file
- Dependency lockfiles and conflicting package managers
- README and .gitignore
- Presence of local environment files, without reading their contents

Checks only the selected directory. This is a lightweight convention checker, not a vulnerability scanner, secret detector, exhaustive JSON schema validator, or guarantee that a project can build. It never installs dependencies, executes project scripts, or modifies files. It has no runtime dependencies or telemetry.

## CLI options

| Option | Description |
| --- | --- |
| `[directory]` | Project directory; default is the current directory |
| `--json` | Output a JSON report for integration |
| `--strict` | Treat warnings as failing checks |
| `--help` | Print help |
| `--version` | Print package version |

Exit code 0 means no errors (and no warnings in strict mode). Exit code 1 means checks failed. Exit code 2 means invalid arguments or an unreadable directory.

## Library API

Install the packed tarball locally first (or use the source path during development). The package is ESM and includes TypeScript declarations.

```js
import { inspectProject, formatReport, hasFailures } from 'devstarter-check';

const report = await inspectProject('.');
console.log(formatReport(report));

if (hasFailures(report, { strict: true })) {
  process.exitCode = 1;
}
```

The report exposes a stable format version, an array of identified checks with status and optional suggestions, and status totals. Read-only inspection resolves the directory to an absolute path, which is included in JSON output; be mindful when sharing those reports publicly.

## Development

```sh
npm ci
npm test
npm run check
npm pack --dry-run
```

The tests cover the library, error handling, safe inspection, and CLI exit codes. CI is configured to run tests and check the package on Node.js 20, 22, and 24.

See [CONTRIBUTING.md](CONTRIBUTING.md) to get involved, [ROADMAP.md](ROADMAP.md) for proposed improvements and [SECURITY.md](SECURITY.md) for security reporting.

## Status

Version 0.1.0 is an initial implementation. Adoption, dependents, community contributions, and registry download counts are not yet established. Current impact should be measured from the public repository and registry after release, not estimated from this source archive.

## License

MIT. See [LICENSE](LICENSE).
