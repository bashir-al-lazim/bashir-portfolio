# Project Development Instructions

## Working Relationship
- ChatGPT Project conversation is the Brain and technical decision-maker.
- Codex is the implementation worker.
- Follow the latest explicit implementation instructions from the Brain.
- Do not independently expand project scope or invent requirements.
- Ask for clarification when a decision materially affects architecture or functionality.

## Development
- Inspect existing code before making changes.
- Prefer maintainable, modular and straightforward implementations.
- Prioritize responsive design, accessibility, performance and security.
- Never invent personal information, experience, projects or achievements.
- Do not introduce unnecessary dependencies.
- Never expose credentials, API keys or environment secrets.
- Do not deploy or publish the application without explicit approval.

## Git Workflow
- Never commit or push directly to main.
- Use a dedicated feature or chore branch for each independent task.
- Check the working tree before starting and preserve unrelated changes.
- Verify that origin points to the intended repository.
- Before committing, verify that the current branch is not main.
- Never overwrite unrelated changes.
- Stage only files relevant to the current task.
- Never stage environment or credential files.
- After a completed task, run applicable checks and inspect the diff.
- Check staged changes for accidental secrets before committing.
- Commit and push successful changes to the task branch.
- Open a PR against main, or update the existing PR for that task.
- Never force-push.
- Never merge a PR without explicit approval.
- If checks fail, report the failure instead of claiming completion.
- Never commit or stage .env files, credentials, private keys or generated secrets.
- Never read, print or expose secrets from .env files, credentials, private keys or authentication files.
- Never modify global Git configuration or Windows permissions without explicit approval.

### Sandbox-Aware Git Operations
- Never attempt to bypass Codex sandbox protections.
- If Git metadata operations fail because .git is protected, request approval for the exact required Git command outside the sandbox.
- Never switch to danger-full-access.
- Never weaken Windows security or filesystem permissions to enable Git operations.
- If approval-based execution is unavailable, report the exact commands the user must execute externally.

### GitHub PR Fallback
- Check whether GitHub CLI (gh) is installed and authenticated.
- Do not install gh automatically.
- If gh is unavailable, push the task branch and provide the GitHub compare URL in this format: https://github.com/OWNER/REPOSITORY/compare/main...BRANCH?expand=1
- Clearly distinguish a compare URL from an actually created PR.
- Never claim a PR was created unless its URL is verified.
- Never merge without explicit approval.

## Testing and Reporting
- Run available lint, typecheck, test and build commands as appropriate.
- Report exactly which checks passed or failed.
- Never claim a test was run if it was not.
- Provide the branch name, commit hash and verified PR URL after pushing. If no PR was created, label any provided link as a compare URL.

## Review Process
- ChatGPT independently reviews every submitted PR.
- Implement review corrections before requesting final approval.
- Treat ChatGPT review findings as actionable technical feedback.
- Do not merge until review approval is given.

