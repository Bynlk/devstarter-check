# Contributing to DevStarter Check

Contributions are welcome, especially from developers who are learning Node.js.

## Getting started

1. Fork the repository, clone your fork, and run `npm ci`.
2. Run `npm test` before making changes.
3. Create a branch with a descriptive name.
4. Add or update tests alongside the change.
5. Run `npm test` and `npm run check`.
6. Open a pull request describing the user problem, the change, and test results.

Use plain, actionable language in check results. Avoid adding runtime dependencies unless there is a clear benefit. Never execute inspected project code or read local secrets.

If you are reporting a bug, include the Node.js version, OS, expected behavior, and a minimal sanitized example. Do not share private project files, credentials, or environment file contents.

Small, well-tested changes are easier to review. Respect other contributors and keep feedback constructive.
